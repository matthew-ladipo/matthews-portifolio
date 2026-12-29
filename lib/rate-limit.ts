export interface RateLimitResult {
  allowed: boolean
  remaining: number
  retryAfterSeconds: number
  backend: "upstash" | "memory"
}

export interface RateLimiter {
  check(key: string): Promise<RateLimitResult>
}

export interface BoundedRateLimiter extends RateLimiter {
  getTrackedKeyCount(): number
}

export interface RateLimitConfig {
  maxRequests: number
  windowMs: number
  maxEntries?: number
}

export class RateLimitConfigurationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "RateLimitConfigurationError"
  }
}

export class RateLimitBackendError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "RateLimitBackendError"
  }
}

const DEFAULT_CONFIG: Required<RateLimitConfig> = {
  maxRequests: 5,
  windowMs: 15 * 60 * 1000, // 15 minutes
  maxEntries: 1000,
}

const DEFAULT_UPSTASH_TIMEOUT_MS = 3_000

/**
 * Bounded in-memory sliding-window limiter for local development and single-instance fallback.
 * Enforces a hard key cap (LRU eviction + expiry pruning) to prevent unbounded memory growth.
 * NOTE: Not globally effective across stateless serverless instances.
 * For production serverless deployments, configure UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN or enforce rate limiting at the hosting firewall/edge layer.
 */
export function createMemoryRateLimiter(
  config: Partial<RateLimitConfig> = {}
): BoundedRateLimiter {
  const maxRequests = config.maxRequests ?? DEFAULT_CONFIG.maxRequests
  const windowMs = config.windowMs ?? DEFAULT_CONFIG.windowMs
  const maxEntries = Math.max(1, config.maxEntries ?? DEFAULT_CONFIG.maxEntries)
  const buckets = new Map<string, number[]>()

  function pruneExpired(cutoff: number) {
    for (const [entryKey, timestamps] of buckets.entries()) {
      const active = timestamps.filter((ts) => ts > cutoff)
      if (active.length === 0) {
        buckets.delete(entryKey)
      } else if (active.length !== timestamps.length) {
        buckets.set(entryKey, active)
      }
    }
  }

  return {
    getTrackedKeyCount() {
      return buckets.size
    },

    async check(key: string): Promise<RateLimitResult> {
      const now = Date.now()
      const cutoff = now - windowMs
      const existing = buckets.get(key)
      const timestamps = existing ? existing.filter((ts) => ts > cutoff) : []

      if (timestamps.length >= maxRequests) {
        // Refresh LRU order
        buckets.delete(key)
        buckets.set(key, timestamps)
        const oldest = timestamps[0] ?? now
        const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds,
          backend: "memory",
        }
      }

      if (!buckets.has(key) && buckets.size >= maxEntries) {
        pruneExpired(cutoff)
        while (buckets.size >= maxEntries) {
          const oldestKey = buckets.keys().next().value
          if (oldestKey === undefined) break
          buckets.delete(oldestKey)
        }
      }

      timestamps.push(now)
      buckets.delete(key)
      buckets.set(key, timestamps)

      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - timestamps.length),
        retryAfterSeconds: 0,
        backend: "memory",
      }
    },
  }
}

export interface UpstashRateLimiterOptions {
  url: string
  token: string
  config?: Partial<RateLimitConfig>
  timeoutMs?: number
  fetchImpl?: typeof fetch
}

function validateUpstashUrl(rawUrl: string): string {
  let parsed: URL
  try {
    parsed = new URL(rawUrl)
  } catch {
    throw new RateLimitConfigurationError("UPSTASH_REDIS_REST_URL is not a valid URL.")
  }
  if (parsed.protocol !== "https:") {
    throw new RateLimitConfigurationError("UPSTASH_REDIS_REST_URL must use https://.")
  }
  return parsed.toString().replace(/\/$/, "")
}

export function createUpstashRateLimiter(options: UpstashRateLimiterOptions): RateLimiter {
  const baseUrl = validateUpstashUrl(options.url)
  const token = options.token.trim()
  if (!token) {
    throw new RateLimitConfigurationError("UPSTASH_REDIS_REST_TOKEN must not be empty.")
  }

  const maxRequests = options.config?.maxRequests ?? DEFAULT_CONFIG.maxRequests
  const windowMs = options.config?.windowMs ?? DEFAULT_CONFIG.windowMs
  const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000))
  const timeoutMs = options.timeoutMs ?? DEFAULT_UPSTASH_TIMEOUT_MS
  const fetchImpl = options.fetchImpl ?? fetch

  return {
    async check(key: string): Promise<RateLimitResult> {
      const redisKey = `rl:contact:${key}`
      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), timeoutMs)

      let res: Response
      try {
        res = await fetchImpl(`${baseUrl}/pipeline`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify([
            ["INCR", redisKey],
            ["EXPIRE", redisKey, windowSeconds, "NX"],
            ["TTL", redisKey],
          ]),
          signal: controller.signal,
        })
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          throw new RateLimitBackendError("Distributed rate limit check timed out.")
        }
        throw new RateLimitBackendError("Distributed rate limit backend is unreachable.")
      } finally {
        clearTimeout(timer)
      }

      if (!res.ok) {
        throw new RateLimitBackendError(
          `Distributed rate limit check failed with HTTP status ${res.status}.`
        )
      }

      let data: unknown
      try {
        data = await res.json()
      } catch {
        throw new RateLimitBackendError("Distributed rate limit backend returned invalid JSON.")
      }

      if (!Array.isArray(data) || data.length < 3) {
        throw new RateLimitBackendError("Unexpected Redis pipeline response shape.")
      }

      for (let i = 0; i < 3; i += 1) {
        const entry = data[i] as { error?: unknown; result?: unknown } | null | undefined
        if (!entry || typeof entry !== "object") {
          throw new RateLimitBackendError("Malformed Redis pipeline command entry.")
        }
        if (entry.error) {
          throw new RateLimitBackendError("Redis pipeline command returned an error.")
        }
      }

      const rawCount = (data[0] as { result?: unknown }).result
      const rawTtl = (data[2] as { result?: unknown }).result

      const count = typeof rawCount === "number" ? rawCount : Number(rawCount)
      const ttl = typeof rawTtl === "number" ? rawTtl : Number(rawTtl)

      if (!Number.isInteger(count) || count < 1) {
        throw new RateLimitBackendError("Redis INCR returned an invalid counter value.")
      }

      const safeTtl = Number.isFinite(ttl) && ttl > 0 ? ttl : windowSeconds

      if (count > maxRequests) {
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds: Math.max(1, Math.ceil(safeTtl)),
          backend: "upstash",
        }
      }

      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - count),
        retryAfterSeconds: 0,
        backend: "upstash",
      }
    },
  }
}

function createFailingConfigLimiter(error: RateLimitConfigurationError): RateLimiter {
  return {
    async check(): Promise<RateLimitResult> {
      throw error
    },
  }
}

const defaultMemoryLimiter = createMemoryRateLimiter()

export function getContactRateLimiter(
  env: Record<string, string | undefined> = process.env
): RateLimiter {
  const rawUrl = env.UPSTASH_REDIS_REST_URL?.trim() || ""
  const rawToken = env.UPSTASH_REDIS_REST_TOKEN?.trim() || ""

  if (!rawUrl && !rawToken) {
    return defaultMemoryLimiter
  }

  if (!rawUrl || !rawToken) {
    return createFailingConfigLimiter(
      new RateLimitConfigurationError(
        "Incomplete distributed rate limiter configuration: both UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN must be set."
      )
    )
  }

  try {
    return createUpstashRateLimiter({ url: rawUrl, token: rawToken })
  } catch (error) {
    if (error instanceof RateLimitConfigurationError) {
      return createFailingConfigLimiter(error)
    }
    throw error
  }
}

const VALID_IP_PATTERN = /^[0-9a-fA-F:.]{2,64}$/

function normalizeIpCandidate(candidate: string | undefined): string | null {
  if (!candidate) return null
  let cleaned = candidate.trim()
  // Strip IPv6 brackets and optional port (e.g., [2001:db8::1]:443 or 203.0.113.1:443)
  if (cleaned.startsWith("[")) {
    const endBracket = cleaned.indexOf("]")
    if (endBracket > 1) {
      cleaned = cleaned.slice(1, endBracket)
    }
  } else if (/^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(cleaned)) {
    cleaned = cleaned.split(":")[0] ?? cleaned
  }

  if (!VALID_IP_PATTERN.test(cleaned)) {
    return null
  }
  return cleaned
}

function lastValidFromHeader(headerValue: string | null): string | null {
  if (!headerValue) return null
  const parts = headerValue.split(",")
  for (let i = parts.length - 1; i >= 0; i -= 1) {
    const normalized = normalizeIpCandidate(parts[i])
    if (normalized) return normalized
  }
  return null
}

/**
 * Extracts a trusted client IP address for rate limiting.
 * Precedence:
 * 1. `x-vercel-forwarded-for` (platform-populated edge header on Vercel)
 * 2. `cf-connecting-ip` (Cloudflare edge header)
 * 3. `x-real-ip` (reverse-proxy single-client header)
 * 4. Rightmost entry in `x-forwarded-for` (proxy-appended peer IP, avoiding leftmost client spoofing)
 */
export function extractClientIp(request: Request): string {
  const vercelIp = lastValidFromHeader(request.headers.get("x-vercel-forwarded-for"))
  if (vercelIp) return vercelIp

  const cfIp = normalizeIpCandidate(request.headers.get("cf-connecting-ip") ?? undefined)
  if (cfIp) return cfIp

  const realIp = normalizeIpCandidate(request.headers.get("x-real-ip") ?? undefined)
  if (realIp) return realIp

  const forwardedIp = lastValidFromHeader(request.headers.get("x-forwarded-for"))
  if (forwardedIp) return forwardedIp

  return "unknown"
}

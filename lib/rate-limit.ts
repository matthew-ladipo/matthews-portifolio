export interface RateLimitResult {
  allowed: boolean
  remaining: number
  retryAfterSeconds: number
  backend: "upstash" | "memory"
}

export interface RateLimiter {
  check(key: string): Promise<RateLimitResult>
}

export interface RateLimitConfig {
  maxRequests: number
  windowMs: number
}

const DEFAULT_CONFIG: RateLimitConfig = {
  maxRequests: 5,
  windowMs: 15 * 60 * 1000, // 15 minutes
}

/**
 * In-memory sliding-window limiter for local development and single-instance fallback.
 * NOTE: Not globally effective across stateless serverless instances.
 * For production serverless deployments, configure UPSTASH_REDIS_REST_URL and
 * UPSTASH_REDIS_REST_TOKEN or enforce rate limiting at the hosting firewall/edge layer.
 */
export function createMemoryRateLimiter(config: RateLimitConfig = DEFAULT_CONFIG): RateLimiter {
  const buckets = new Map<string, number[]>()

  return {
    async check(key: string): Promise<RateLimitResult> {
      const now = Date.now()
      const cutoff = now - config.windowMs
      const timestamps = (buckets.get(key) ?? []).filter((ts) => ts > cutoff)

      if (timestamps.length >= config.maxRequests) {
        const oldest = timestamps[0] ?? now
        const retryAfterSeconds = Math.max(1, Math.ceil((oldest + config.windowMs - now) / 1000))
        buckets.set(key, timestamps)
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds,
          backend: "memory",
        }
      }

      timestamps.push(now)
      buckets.set(key, timestamps)
      return {
        allowed: true,
        remaining: Math.max(0, config.maxRequests - timestamps.length),
        retryAfterSeconds: 0,
        backend: "memory",
      }
    },
  }
}

function createUpstashRateLimiter(
  url: string,
  token: string,
  config: RateLimitConfig = DEFAULT_CONFIG
): RateLimiter {
  const windowSeconds = Math.ceil(config.windowMs / 1000)

  return {
    async check(key: string): Promise<RateLimitResult> {
      const redisKey = `rl:contact:${key}`
      const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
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
      })

      if (!res.ok) {
        throw new Error(`Upstash rate limit check failed with status ${res.status}`)
      }

      const data = (await res.json()) as Array<{ result?: number }>
      const count = Number(data?.[0]?.result ?? 1)
      const ttl = Number(data?.[2]?.result ?? windowSeconds)

      if (count > config.maxRequests) {
        return {
          allowed: false,
          remaining: 0,
          retryAfterSeconds: Math.max(1, ttl > 0 ? ttl : windowSeconds),
          backend: "upstash",
        }
      }

      return {
        allowed: true,
        remaining: Math.max(0, config.maxRequests - count),
        retryAfterSeconds: 0,
        backend: "upstash",
      }
    },
  }
}

const defaultMemoryLimiter = createMemoryRateLimiter()

export function getContactRateLimiter(
  env: Record<string, string | undefined> = process.env
): RateLimiter {
  if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
    return createUpstashRateLimiter(env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN)
  }
  return defaultMemoryLimiter
}

export function extractClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }
  const realIp = request.headers.get("x-real-ip")?.trim()
  if (realIp) return realIp
  return "unknown"
}

import { describe, expect, it, vi } from "vitest"
import {
  createMemoryRateLimiter,
  createUpstashRateLimiter,
  extractClientIp,
  getContactRateLimiter,
  RateLimitBackendError,
  RateLimitConfigurationError,
} from "@/lib/rate-limit"

describe("bounded in-memory rate limiter", () => {
  it("enforces maxEntries bound with eviction under high-cardinality keys", async () => {
    const limiter = createMemoryRateLimiter({
      maxRequests: 3,
      windowMs: 60_000,
      maxEntries: 3,
    })

    await limiter.check("ip-1")
    await limiter.check("ip-2")
    await limiter.check("ip-3")
    expect(limiter.getTrackedKeyCount()).toBe(3)

    // Inserting new distinct IPs must never grow beyond maxEntries
    await limiter.check("ip-4")
    await limiter.check("ip-5")
    expect(limiter.getTrackedKeyCount()).toBe(3)
  })

  it("prunes expired keys before evicting active keys", async () => {
    vi.useFakeTimers()
    try {
      vi.setSystemTime(new Date("2026-12-19T10:00:00Z"))
      const limiter = createMemoryRateLimiter({
        maxRequests: 2,
        windowMs: 10_000,
        maxEntries: 2,
      })

      await limiter.check("old-ip")
      vi.advanceTimersByTime(11_000)

      await limiter.check("fresh-ip-1")
      await limiter.check("fresh-ip-2")
      expect(limiter.getTrackedKeyCount()).toBe(2)

      // Both fresh keys should still be tracked accurately
      const r1 = await limiter.check("fresh-ip-1")
      const r2 = await limiter.check("fresh-ip-1")
      expect(r1.allowed).toBe(true)
      expect(r2.allowed).toBe(false)
    } finally {
      vi.useRealTimers()
    }
  })
})

describe("Upstash distributed rate limiter", () => {
  const URL_VALID = "https://example-redis.upstash.io"
  const TOKEN = "test-upstash-token"

  it("allows requests up to maxRequests and blocks when exceeded", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(JSON.stringify([{ result: 1 }, { result: 1 }, { result: 900 }]), {
          status: 200,
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify([{ result: 3 }, { result: 0 }, { result: 840 }]), {
          status: 200,
        })
      )

    const limiter = createUpstashRateLimiter({
      url: URL_VALID,
      token: TOKEN,
      config: { maxRequests: 2, windowMs: 900_000 },
      fetchImpl: fetchMock,
    })

    const first = await limiter.check("203.0.113.5")
    expect(first).toEqual({
      allowed: true,
      remaining: 1,
      retryAfterSeconds: 0,
      backend: "upstash",
    })

    const exceeded = await limiter.check("203.0.113.5")
    expect(exceeded).toEqual({
      allowed: false,
      remaining: 0,
      retryAfterSeconds: 840,
      backend: "upstash",
    })
  })

  it("throws RateLimitBackendError on Redis command-level errors inside HTTP 200", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify([
          { error: "WRONGTYPE Operation against a key holding the wrong kind of value" },
          { result: 1 },
          { result: 60 },
        ]),
        { status: 200 }
      )
    )

    const limiter = createUpstashRateLimiter({
      url: URL_VALID,
      token: TOKEN,
      fetchImpl: fetchMock,
    })

    await expect(limiter.check("203.0.113.9")).rejects.toThrow(RateLimitBackendError)
  })

  it("throws RateLimitBackendError on malformed non-numeric pipeline results", async () => {
    const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify([{ result: "not-a-number" }, { result: 1 }, { result: 60 }]),
        { status: 200 }
      )
    )

    const limiter = createUpstashRateLimiter({
      url: URL_VALID,
      token: TOKEN,
      fetchImpl: fetchMock,
    })

    await expect(limiter.check("203.0.113.9")).rejects.toThrow(RateLimitBackendError)
  })

  it("handles HTTP failures and timeouts and recovers on subsequent healthy response", async () => {
    const fetchMock = vi
      .fn<typeof fetch>()
      // 1. Upstream HTTP 503 outage
      .mockResolvedValueOnce(new Response("Service Unavailable", { status: 503 }))
      // 2. Slow call aborted by timeout
      .mockImplementationOnce(
        (_input, init) =>
          new Promise<Response>((_resolve, reject) => {
            init?.signal?.addEventListener("abort", () => {
              const abortErr = new Error("Aborted")
              abortErr.name = "AbortError"
              reject(abortErr)
            })
          })
      )
      // 3. Recovery response
      .mockResolvedValueOnce(
        new Response(JSON.stringify([{ result: 1 }, { result: 1 }, { result: 900 }]), {
          status: 200,
        })
      )

    const limiter = createUpstashRateLimiter({
      url: URL_VALID,
      token: TOKEN,
      timeoutMs: 25,
      fetchImpl: fetchMock,
    })

    await expect(limiter.check("203.0.113.11")).rejects.toThrow(RateLimitBackendError)
    await expect(limiter.check("203.0.113.11")).rejects.toThrow(/timed out/i)

    const recovered = await limiter.check("203.0.113.11")
    expect(recovered.allowed).toBe(true)
    expect(recovered.backend).toBe("upstash")
  })

  it("fails closed on incomplete or invalid Upstash configuration", async () => {
    const missingToken = getContactRateLimiter({
      UPSTASH_REDIS_REST_URL: URL_VALID,
    })
    await expect(missingToken.check("1.2.3.4")).rejects.toThrow(RateLimitConfigurationError)

    const missingUrl = getContactRateLimiter({
      UPSTASH_REDIS_REST_TOKEN: TOKEN,
    })
    await expect(missingUrl.check("1.2.3.4")).rejects.toThrow(RateLimitConfigurationError)

    const insecureUrl = getContactRateLimiter({
      UPSTASH_REDIS_REST_URL: "http://insecure.upstash.io",
      UPSTASH_REDIS_REST_TOKEN: TOKEN,
    })
    await expect(insecureUrl.check("1.2.3.4")).rejects.toThrow(RateLimitConfigurationError)
  })
})

describe("trusted client IP extraction", () => {
  it("prioritizes trusted platform headers over spoofable x-forwarded-for", () => {
    const req = new Request("https://www.matthewtech.site/api/contact", {
      headers: {
        "x-forwarded-for": "1.1.1.1, 2.2.2.2",
        "x-vercel-forwarded-for": "198.51.100.42",
      },
    })
    expect(extractClientIp(req)).toBe("198.51.100.42")
  })

  it("uses rightmost x-forwarded-for IP to avoid client-spoofed leftmost entries", () => {
    const req = new Request("https://www.matthewtech.site/api/contact", {
      headers: {
        "x-forwarded-for": "192.0.2.99, 203.0.113.77",
      },
    })
    expect(extractClientIp(req)).toBe("203.0.113.77")
  })

  it("supports cf-connecting-ip, x-real-ip, IPv6 brackets, and rejects invalid strings", () => {
    const cfReq = new Request("https://www.matthewtech.site/api/contact", {
      headers: { "cf-connecting-ip": "198.51.100.10" },
    })
    expect(extractClientIp(cfReq)).toBe("198.51.100.10")

    const ipv6Req = new Request("https://www.matthewtech.site/api/contact", {
      headers: { "x-real-ip": "[2001:db8::1]:443" },
    })
    expect(extractClientIp(ipv6Req)).toBe("2001:db8::1")

    const garbageReq = new Request("https://www.matthewtech.site/api/contact", {
      headers: { "x-forwarded-for": "not-an-ip-injection;drop table" },
    })
    expect(extractClientIp(garbageReq)).toBe("unknown")
  })
})

import { describe, expect, it, vi } from "vitest"
import { createContactHandler, type EmailSender } from "@/lib/contact-handler"
import { buildContactEmailPayload, CONTACT_LIMITS, escapeHtml } from "@/lib/contact-schema"
import {
  createMemoryRateLimiter,
  createUpstashRateLimiter,
  getContactRateLimiter,
} from "@/lib/rate-limit"

const BASE_ENV: Record<string, string> = {
  NODE_ENV: "production",
  RESEND_API_KEY: "re_test_key_123",
  EMAIL_RECEIVER: "owner@matthewtech.site",
  RESEND_FROM_EMAIL: "Portfolio <contact@matthewtech.site>",
}

function jsonRequest(
  body: unknown,
  headers: Record<string, string> = {}
): Request {
  return new Request("https://www.matthewtech.site/api/contact", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-forwarded-for": "203.0.113.10",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  })
}

const VALID_PAYLOAD = {
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Engineering inquiry",
  message: "Hello Matthew, I would like to discuss a full-stack architecture project.",
}

describe("contact schema & escaping", () => {
  it("escapes HTML special characters safely", () => {
    expect(escapeHtml(`<script>alert("xss" & '1')</script>`)).toBe(
      "&lt;script&gt;alert(&quot;xss&quot; &amp; &#39;1&#39;)&lt;/script&gt;"
    )
  })

  it("builds both plain-text and HTML-escaped payloads", () => {
    const payload = buildContactEmailPayload({
      name: "<b>Test</b>",
      email: "user@example.com",
      subject: "Hello <img src=x>",
      message: "Line 1\n<script>bad()</script>",
    })

    expect(payload.html).toContain("&lt;b&gt;Test&lt;/b&gt;")
    expect(payload.html).toContain("&lt;script&gt;bad()&lt;/script&gt;")
    expect(payload.html).not.toContain("<script>")
    expect(payload.text).toContain("Line 1\n<script>bad()</script>")
  })
})

describe("POST /api/contact handler", () => {
  it("rejects non-JSON Content-Type with 415", async () => {
    const sendEmail = vi.fn<EmailSender>()
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    const req = new Request("https://www.matthewtech.site/api/contact", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "hello",
    })

    const res = await handler(req)
    expect(res.status).toBe(415)
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("rejects oversized payloads (> 16 KiB) with 413", async () => {
    const sendEmail = vi.fn<EmailSender>()
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    const oversized = JSON.stringify({
      ...VALID_PAYLOAD,
      message: "a".repeat(CONTACT_LIMITS.maxBodyBytes + 100),
    })

    const res = await handler(jsonRequest(oversized))
    expect(res.status).toBe(413)
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("rejects malformed JSON with 400", async () => {
    const sendEmail = vi.fn<EmailSender>()
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    const res = await handler(jsonRequest("{bad json"))
    expect(res.status).toBe(400)
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("rejects invalid email and header-injection control characters with 400", async () => {
    const sendEmail = vi.fn<EmailSender>()
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    const invalidEmailRes = await handler(
      jsonRequest({ ...VALID_PAYLOAD, email: "not-an-email" })
    )
    expect(invalidEmailRes.status).toBe(400)

    const crlfSubjectRes = await handler(
      jsonRequest({ ...VALID_PAYLOAD, subject: "Hello\r\nBcc: attacker@evil.com" })
    )
    expect(crlfSubjectRes.status).toBe(400)
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("rejects honeypot triggers without calling provider", async () => {
    const sendEmail = vi.fn<EmailSender>()
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    const res = await handler(
      jsonRequest({ ...VALID_PAYLOAD, website: "https://spam.example.com" })
    )
    expect(res.status).toBe(400)
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("ignores caller-supplied to/from fields and uses server-configured addresses only", async () => {
    const sendEmail = vi.fn<EmailSender>().mockResolvedValue({
      data: { id: "msg_12345" },
      error: null,
    })
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    const res = await handler(
      jsonRequest({
        ...VALID_PAYLOAD,
        to: "hijacked@evil.com",
        from: "spoof@evil.com",
      })
    )

    expect(res.status).toBe(200)
    expect(sendEmail).toHaveBeenCalledTimes(1)
    expect(sendEmail.mock.calls[0]?.[0]).toMatchObject({
      to: BASE_ENV.EMAIL_RECEIVER,
      from: BASE_ENV.RESEND_FROM_EMAIL,
      replyTo: VALID_PAYLOAD.email,
    })
  })

  it("enforces rate limiting with 429 and Retry-After header", async () => {
    const sendEmail = vi.fn<EmailSender>().mockResolvedValue({
      data: { id: "msg_ok" },
      error: null,
    })
    const limiter = createMemoryRateLimiter({ maxRequests: 2, windowMs: 60_000 })
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: limiter,
      sendEmail,
    })

    expect((await handler(jsonRequest(VALID_PAYLOAD))).status).toBe(200)
    expect((await handler(jsonRequest(VALID_PAYLOAD))).status).toBe(200)

    const limitedRes = await handler(jsonRequest(VALID_PAYLOAD))
    expect(limitedRes.status).toBe(429)
    expect(Number(limitedRes.headers.get("retry-after"))).toBeGreaterThan(0)
    expect(sendEmail).toHaveBeenCalledTimes(2)
  })

  it("returns 503 without leaking env details when config is missing or unverified in production", async () => {
    const sendEmail = vi.fn<EmailSender>()

    const missingConfigHandler = createContactHandler({
      env: { NODE_ENV: "production" },
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })
    const res1 = await missingConfigHandler(jsonRequest(VALID_PAYLOAD))
    const body1 = await res1.json()
    expect(res1.status).toBe(503)
    expect(JSON.stringify(body1)).not.toContain("RESEND_API_KEY")
    expect(JSON.stringify(body1)).not.toContain("EMAIL_RECEIVER")

    const onboardingSenderHandler = createContactHandler({
      env: {
        ...BASE_ENV,
        RESEND_FROM_EMAIL: "Portfolio <onboarding@resend.dev>",
      },
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })
    const res2 = await onboardingSenderHandler(jsonRequest(VALID_PAYLOAD))
    expect(res2.status).toBe(503)
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("returns 502 when Resend returns an error object (A04)", async () => {
    const sendEmail = vi.fn<EmailSender>().mockResolvedValue({
      data: null,
      error: { name: "validation_error", message: "Domain not verified" },
    })
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    const res = await handler(jsonRequest(VALID_PAYLOAD))
    const body = await res.json()
    expect(res.status).toBe(502)
    expect(body.requestId).toBeTruthy()
    expect(body.message).not.toContain("Domain not verified")
  })

  it("returns 502 when provider omits acceptance message ID", async () => {
    const sendEmail = vi.fn<EmailSender>().mockResolvedValue({
      data: {},
      error: null,
    })
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    const res = await handler(jsonRequest(VALID_PAYLOAD))
    expect(res.status).toBe(502)
  })

  it("returns 502 when provider throws and 504 on timeout", async () => {
    const throwingHandler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail: vi.fn<EmailSender>().mockRejectedValue(new Error("ECONNRESET")),
    })
    expect((await throwingHandler(jsonRequest(VALID_PAYLOAD))).status).toBe(502)

    const slowHandler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      timeoutMs: 25,
      sendEmail: () => new Promise(() => {}),
    })
    expect((await slowHandler(jsonRequest(VALID_PAYLOAD))).status).toBe(504)
  })

  it("rejects oversized streaming payloads without buffering remaining chunks", async () => {
    const sendEmail = vi.fn<EmailSender>()
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    let chunksEmitted = 0
    const totalChunks = 20 // 20 * 4 KiB = 80 KiB (well above 16 KiB cap)
    const stream = new ReadableStream<Uint8Array>({
      pull(controller) {
        if (chunksEmitted >= totalChunks) {
          controller.close()
          return
        }
        chunksEmitted += 1
        controller.enqueue(new Uint8Array(4096).fill(97))
      },
    })

    const req = new Request("https://www.matthewtech.site/api/contact", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-real-ip": "203.0.113.20",
      },
      body: stream,
      // @ts-expect-error Node fetch RequestInit supports duplex for streaming bodies
      duplex: "half",
    })

    const res = await handler(req)
    expect(res.status).toBe(413)
    expect(chunksEmitted).toBeLessThan(totalChunks)
    expect(sendEmail).not.toHaveBeenCalled()
  })

  it("fails closed on incomplete distributed rate limiter config and recovers after transient Redis outage", async () => {
    const sendEmail = vi.fn<EmailSender>().mockResolvedValue({
      data: { id: "re_msg_recovered" },
      error: null,
    })

    // Incomplete Upstash env -> 503 fail closed
    const misconfiguredHandler = createContactHandler({
      env: {
        ...BASE_ENV,
        UPSTASH_REDIS_REST_URL: "https://example.upstash.io",
      },
      rateLimiter: getContactRateLimiter({
        UPSTASH_REDIS_REST_URL: "https://example.upstash.io",
      }),
      sendEmail,
    })
    const misconfigRes = await misconfiguredHandler(jsonRequest(VALID_PAYLOAD))
    expect(misconfigRes.status).toBe(503)
    expect(sendEmail).not.toHaveBeenCalled()

    // Transient Redis command error -> 503, then healthy Redis -> 200 recovery
    const fetchMock = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(JSON.stringify([{ error: "ERR loading dataset" }, { result: 1 }, { result: 60 }]), {
          status: 200,
        })
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify([{ result: 1 }, { result: 1 }, { result: 900 }]), {
          status: 200,
        })
      )

    const resilientHandler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createUpstashRateLimiter({
        url: "https://example.upstash.io",
        token: "secret-token",
        fetchImpl: fetchMock,
      }),
      sendEmail,
    })

    const outageRes = await resilientHandler(jsonRequest(VALID_PAYLOAD))
    expect(outageRes.status).toBe(503)
    expect(sendEmail).not.toHaveBeenCalled()

    const recoveredRes = await resilientHandler(jsonRequest(VALID_PAYLOAD))
    expect(recoveredRes.status).toBe(200)
    expect(sendEmail).toHaveBeenCalledTimes(1)
  })

  it("returns 200 with acceptance message and escapes HTML on valid submission", async () => {
    const sendEmail = vi.fn<EmailSender>().mockResolvedValue({
      data: { id: "re_msg_999" },
      error: null,
    })
    const handler = createContactHandler({
      env: BASE_ENV,
      rateLimiter: createMemoryRateLimiter(),
      sendEmail,
    })

    const res = await handler(
      jsonRequest({
        ...VALID_PAYLOAD,
        message: "Testing <script>alert(1)</script> safely.",
      })
    )
    const body = await res.json()
    expect(res.status).toBe(200)
    expect(body.requestId).toBeTruthy()
    expect(body.message).toContain("accepted")
    expect(sendEmail.mock.calls[0]?.[0].html).toContain("&lt;script&gt;")
    expect(sendEmail.mock.calls[0]?.[0].html).not.toContain("<script>")
  })
})

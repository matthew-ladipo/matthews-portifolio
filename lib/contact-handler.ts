import crypto from "node:crypto"
import { NextResponse } from "next/server"
import { Resend } from "resend"
import {
  buildContactEmailPayload,
  CONTACT_LIMITS,
  contactSchema,
} from "@/lib/contact-schema"
import {
  extractClientIp,
  getContactRateLimiter,
  type RateLimiter,
} from "@/lib/rate-limit"

export interface EmailSendParams {
  from: string
  to: string
  replyTo: string
  subject: string
  text: string
  html: string
}

export interface EmailSendResult {
  data: { id?: string } | null
  error: { name?: string; message?: string; statusCode?: number | null } | null
}

export type EmailSender = (params: EmailSendParams) => Promise<EmailSendResult>

export interface ContactHandlerDeps {
  env?: Record<string, string | undefined>
  rateLimiter?: RateLimiter
  sendEmail?: EmailSender
  timeoutMs?: number
}

const DEFAULT_TIMEOUT_MS = 10_000

class EmailTimeoutError extends Error {
  constructor() {
    super("Email provider request timed out")
    this.name = "EmailTimeoutError"
  }
}

function isOnboardingSender(sender: string): boolean {
  return sender.toLowerCase().includes("onboarding@resend.dev")
}

class PayloadTooLargeError extends Error {
  constructor() {
    super("Request payload exceeds maximum byte limit")
    this.name = "PayloadTooLargeError"
  }
}

class InvalidEncodingError extends Error {
  constructor() {
    super("Request body contains invalid UTF-8")
    this.name = "InvalidEncodingError"
  }
}

/**
 * Streams request body chunk-by-chunk and cancels immediately if the byte limit
 * is exceeded, avoiding buffering oversized payloads in memory.
 */
async function readTextWithByteLimit(req: Request, maxBytes: number): Promise<string> {
  if (!req.body) {
    return ""
  }

  const reader = req.body.getReader()
  const chunks: Uint8Array[] = []
  let totalBytes = 0

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      if (!value || value.byteLength === 0) continue

      totalBytes += value.byteLength
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => undefined)
        throw new PayloadTooLargeError()
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }

  const combined = new Uint8Array(totalBytes)
  let offset = 0
  for (const chunk of chunks) {
    combined.set(chunk, offset)
    offset += chunk.byteLength
  }

  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(combined)
  } catch {
    throw new InvalidEncodingError()
  }
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new EmailTimeoutError()), timeoutMs)
      }),
    ])
  } finally {
    if (timer) clearTimeout(timer)
  }
}

function createDefaultResendSender(apiKey: string): EmailSender {
  const resend = new Resend(apiKey)
  return async (params) => {
    const result = await resend.emails.send({
      from: params.from,
      to: params.to,
      replyTo: params.replyTo,
      subject: params.subject,
      text: params.text,
      html: params.html,
    })
    return {
      data: result.data ? { id: result.data.id } : null,
      error: result.error
        ? {
            name: result.error.name,
            message: result.error.message,
          }
        : null,
    }
  }
}

export function createContactHandler(deps: ContactHandlerDeps = {}) {
  return async function handleContactPost(req: Request): Promise<NextResponse> {
    const correlationId = crypto.randomUUID()
    const env = deps.env ?? process.env
    const timeoutMs = deps.timeoutMs ?? DEFAULT_TIMEOUT_MS

    const contentType = req.headers.get("content-type") || ""
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        { message: "Content-Type must be application/json." },
        { status: 415 }
      )
    }

    const declaredLength = req.headers.get("content-length")
    if (declaredLength !== null) {
      const parsedLength = Number(declaredLength)
      if (!Number.isFinite(parsedLength) || parsedLength < 0) {
        return NextResponse.json(
          { message: "Invalid Content-Length header." },
          { status: 400 }
        )
      }
      if (parsedLength > CONTACT_LIMITS.maxBodyBytes) {
        return NextResponse.json(
          { message: "Request payload exceeds the maximum allowed size." },
          { status: 413 }
        )
      }
    }

    let rawBody: string
    try {
      rawBody = await readTextWithByteLimit(req, CONTACT_LIMITS.maxBodyBytes)
    } catch (error) {
      if (error instanceof PayloadTooLargeError) {
        return NextResponse.json(
          { message: "Request payload exceeds the maximum allowed size." },
          { status: 413 }
        )
      }
      if (error instanceof InvalidEncodingError) {
        return NextResponse.json(
          { message: "Request body must be valid UTF-8 encoded JSON." },
          { status: 400 }
        )
      }
      return NextResponse.json(
        { message: "Unable to read request body." },
        { status: 400 }
      )
    }

    let parsedJson: unknown
    try {
      parsedJson = JSON.parse(rawBody)
    } catch {
      return NextResponse.json(
        { message: "Request body must be valid JSON." },
        { status: 400 }
      )
    }

    if (!parsedJson || typeof parsedJson !== "object" || Array.isArray(parsedJson)) {
      return NextResponse.json(
        { message: "Invalid request payload." },
        { status: 400 }
      )
    }

    const bodyRecord = parsedJson as Record<string, unknown>

    const website = typeof bodyRecord.website === "string" ? bodyRecord.website.trim() : ""
    const company = typeof bodyRecord.company === "string" ? bodyRecord.company.trim() : ""
    if (website || company) {
      return NextResponse.json(
        { message: "Submission could not be processed." },
        { status: 400 }
      )
    }

    const validation = contactSchema.safeParse({
      name: bodyRecord.name,
      email: bodyRecord.email,
      subject: bodyRecord.subject,
      message: bodyRecord.message,
      website: "",
      company: "",
    })

    if (!validation.success) {
      const fieldErrors = validation.error.flatten().fieldErrors
      return NextResponse.json(
        {
          message: "Please check the highlighted fields and try again.",
          errors: fieldErrors,
        },
        { status: 400 }
      )
    }

    const rateLimiter = deps.rateLimiter ?? getContactRateLimiter(env)
    try {
      const clientIp = extractClientIp(req)
      const rateLimit = await rateLimiter.check(clientIp)
      if (!rateLimit.allowed) {
        return NextResponse.json(
          {
            message: "Too many messages sent recently. Please wait a bit before trying again.",
          },
          {
            status: 429,
            headers: {
              "Retry-After": String(rateLimit.retryAfterSeconds),
            },
          }
        )
      }
    } catch {
      console.error(`[contact:${correlationId}] Rate limiter check failed`)
      return NextResponse.json(
        { message: "Contact form is temporarily unavailable. Please try again shortly." },
        { status: 503 }
      )
    }

    const resendApiKey = env.RESEND_API_KEY?.trim()
    const emailReceiver = env.EMAIL_RECEIVER?.trim()
    const fromAddress = env.RESEND_FROM_EMAIL?.trim()
    const isProduction = env.NODE_ENV === "production"

    const missingConfig =
      !resendApiKey ||
      !emailReceiver ||
      !fromAddress ||
      (isProduction && isOnboardingSender(fromAddress))

    if (missingConfig) {
      console.error(
        `[contact:${correlationId}] Contact email configuration is incomplete or unverified for current environment`
      )
      return NextResponse.json(
        {
          message:
            "The contact form is temporarily unavailable. Please reach out directly by email.",
        },
        { status: 503 }
      )
    }

    const payload = buildContactEmailPayload(validation.data)
    const sendEmail = deps.sendEmail ?? createDefaultResendSender(resendApiKey)

    try {
      const result = await withTimeout(
        sendEmail({
          from: fromAddress,
          to: emailReceiver,
          replyTo: validation.data.email,
          subject: payload.subject,
          text: payload.text,
          html: payload.html,
        }),
        timeoutMs
      )

      if (result.error || !result.data?.id) {
        console.error(
          `[contact:${correlationId}] Email provider rejected request`,
          {
            providerErrorName: result.error?.name ?? "missing_message_id",
          }
        )
        return NextResponse.json(
          {
            message:
              "We could not send your message right now. Please try again later or email directly.",
            requestId: correlationId,
          },
          { status: 502 }
        )
      }

      return NextResponse.json(
        {
          message: "Your message has been received and accepted for delivery.",
          requestId: correlationId,
        },
        { status: 200 }
      )
    } catch (error) {
      if (error instanceof EmailTimeoutError) {
        console.error(`[contact:${correlationId}] Email provider request timed out`)
        return NextResponse.json(
          {
            message: "Sending your message timed out. Please try again shortly.",
            requestId: correlationId,
          },
          { status: 504 }
        )
      }

      console.error(`[contact:${correlationId}] Unexpected email provider error`, {
        errorName: error instanceof Error ? error.name : "UnknownError",
      })
      return NextResponse.json(
        {
          message:
            "We could not send your message right now. Please try again later or email directly.",
          requestId: correlationId,
        },
        { status: 502 }
      )
    }
  }
}

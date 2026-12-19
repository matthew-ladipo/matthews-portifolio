import { z } from "zod"

export const CONTACT_LIMITS = {
  maxBodyBytes: 16 * 1024, // 16 KiB
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 2,
  subjectMax: 200,
  messageMin: 10,
  messageMax: 4000,
} as const

function hasControlChars(value: string, allowNewlines = false): boolean {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i)
    if (allowNewlines && (code === 10 || code === 13 || code === 9)) {
      continue
    }
    if (code < 32 || code === 127) {
      return true
    }
  }
  return false
}

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.nameMin, `Name must be at least ${CONTACT_LIMITS.nameMin} characters.`)
    .max(CONTACT_LIMITS.nameMax, `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`)
    .refine((val) => !hasControlChars(val), {
      message: "Name contains unsupported control characters.",
    }),
  email: z
    .string()
    .trim()
    .max(CONTACT_LIMITS.emailMax, `Email must be ${CONTACT_LIMITS.emailMax} characters or fewer.`)
    .email("Please enter a valid email address.")
    .refine((val) => !hasControlChars(val), {
      message: "Email contains unsupported control characters.",
    }),
  subject: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.subjectMin, `Subject must be at least ${CONTACT_LIMITS.subjectMin} characters.`)
    .max(CONTACT_LIMITS.subjectMax, `Subject must be ${CONTACT_LIMITS.subjectMax} characters or fewer.`)
    .refine((val) => !hasControlChars(val), {
      message: "Subject contains unsupported control characters.",
    }),
  message: z
    .string()
    .trim()
    .min(CONTACT_LIMITS.messageMin, `Message must be at least ${CONTACT_LIMITS.messageMin} characters.`)
    .max(CONTACT_LIMITS.messageMax, `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`)
    .refine((val) => !hasControlChars(val, true), {
      message: "Message contains unsupported control characters.",
    }),
  website: z.string().optional().default(""),
  company: z.string().optional().default(""),
})

export type ContactFormInput = z.infer<typeof contactSchema>

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

export function buildContactEmailPayload(input: Pick<ContactFormInput, "name" | "email" | "subject" | "message">) {
  const safeName = escapeHtml(input.name)
  const safeEmail = escapeHtml(input.email)
  const safeSubject = escapeHtml(input.subject)
  const safeMessageHtml = escapeHtml(input.message).replace(/\r?\n/g, "<br />")

  const text = [
    "New portfolio contact submission",
    "",
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Subject: ${input.subject}`,
    "",
    "Message:",
    input.message,
  ].join("\n")

  const html = `<!doctype html>
<html lang="en">
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; line-height: 1.6;">
    <h1 style="font-size: 18px; margin-bottom: 16px;">New Portfolio Contact Submission</h1>
    <p><strong>Name:</strong> ${safeName}</p>
    <p><strong>Email:</strong> ${safeEmail}</p>
    <p><strong>Subject:</strong> ${safeSubject}</p>
    <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
    <p><strong>Message:</strong></p>
    <p>${safeMessageHtml}</p>
  </body>
</html>`

  return {
    subject: `[Portfolio] ${input.subject}`,
    text,
    html,
  }
}

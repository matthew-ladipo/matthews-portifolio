"use client"

import type React from "react"
import { useState } from "react"
import { Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { CONTACT_LIMITS, contactSchema } from "@/lib/contact-schema"
import { siteConfig } from "@/content/site"

interface FormState {
  name: string
  email: string
  subject: string
  message: string
  website: string
}

type FieldErrors = Partial<Record<keyof Omit<FormState, "website">, string>>

export default function Contact() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error"
    text: string
  } | null>(null)

  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  })

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (name in fieldErrors) {
      setFieldErrors((prev) => {
        const next = { ...prev }
        delete next[name as keyof FieldErrors]
        return next
      })
    }
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmitting) return

    setStatusMessage(null)

    if (formData.website.trim()) {
      setStatusMessage({
        type: "error",
        text: "Your message could not be processed.",
      })
      return
    }

    const parsed = contactSchema.safeParse({
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      website: "",
      company: "",
    })

    if (!parsed.success) {
      const flattened = parsed.error.flatten().fieldErrors
      const nextErrors: FieldErrors = {
        name: flattened.name?.[0],
        email: flattened.email?.[0],
        subject: flattened.subject?.[0],
        message: flattened.message?.[0],
      }
      setFieldErrors(nextErrors)
      setStatusMessage({
        type: "error",
        text: "Please correct the highlighted fields before sending.",
      })
      return
    }

    setFieldErrors({})
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          subject: parsed.data.subject,
          message: parsed.data.message,
          website: formData.website,
        }),
      })

      const data = (await response.json().catch(() => ({}))) as {
        message?: string
        errors?: Record<string, string[] | undefined>
      }

      if (!response.ok) {
        if (data.errors) {
          setFieldErrors({
            name: data.errors.name?.[0],
            email: data.errors.email?.[0],
            subject: data.errors.subject?.[0],
            message: data.errors.message?.[0],
          })
        }
        const errorText =
          data.message ||
          "We could not send your message right now. Please try again or email directly."
        setStatusMessage({ type: "error", text: errorText })
        toast({
          title: "Message not sent",
          description: errorText,
          variant: "destructive",
        })
        return
      }

      const successText =
        data.message || "Your message has been received and accepted for delivery."
      setStatusMessage({ type: "success", text: successText })
      toast({
        title: "Message received",
        description: successText,
      })

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      })
    } catch {
      const networkError =
        "A network error occurred while sending your message. Please try again or email directly."
      setStatusMessage({ type: "error", text: networkError })
      toast({
        title: "Network error",
        description: networkError,
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-muted/30"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-foreground"
          >
            Get in Touch
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            For engineering inquiries, collaborations, or technical discussions, send a message
            below or reach out directly by email.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-base font-semibold text-foreground">Direct Contact</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <p className="mt-0.5">
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="break-all text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <p className="mt-0.5">
                      <a
                        href={siteConfig.contact.phoneHref}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {siteConfig.contact.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-foreground">Location</p>
                    <p className="mt-0.5 text-muted-foreground">
                      {siteConfig.contact.location}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 flex gap-3 border-t border-border/70 pt-5">
                <Button variant="outline" size="sm" asChild className="flex-1 gap-2">
                  <a
                    href={siteConfig.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild className="flex-1 gap-2">
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
              <h3 className="text-base font-semibold text-foreground">Send a Message</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Messages are sent only to Matthew Ladipo to respond to your inquiry.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name">Name</Label>
                    <Input
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      maxLength={CONTACT_LIMITS.nameMax}
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
                    />
                    {fieldErrors.name && (
                      <p id="contact-name-error" className="text-xs text-destructive">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      maxLength={CONTACT_LIMITS.emailMax}
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      required
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
                    />
                    {fieldErrors.email && (
                      <p id="contact-email-error" className="text-xs text-destructive">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="contact-subject">Subject</Label>
                  <Input
                    id="contact-subject"
                    name="subject"
                    placeholder="What would you like to discuss?"
                    maxLength={CONTACT_LIMITS.subjectMax}
                    value={formData.subject}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    aria-invalid={Boolean(fieldErrors.subject)}
                    aria-describedby={fieldErrors.subject ? "contact-subject-error" : undefined}
                  />
                  {fieldErrors.subject && (
                    <p id="contact-subject-error" className="text-xs text-destructive">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="contact-message">Message</Label>
                    <span className="font-mono text-xs text-muted-foreground">
                      {formData.message.length}/{CONTACT_LIMITS.messageMax}
                    </span>
                  </div>
                  <Textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Share a brief overview of your project, role, or question."
                    maxLength={CONTACT_LIMITS.messageMax}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    required
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
                  />
                  {fieldErrors.message && (
                    <p id="contact-message-error" className="text-xs text-destructive">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {/* Honeypot field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {statusMessage && (
                  <div
                    role={statusMessage.type === "error" ? "alert" : "status"}
                    aria-live="polite"
                    className={`rounded-md border px-4 py-3 text-sm ${
                      statusMessage.type === "error"
                        ? "border-destructive/40 bg-destructive/10 text-destructive"
                        : "border-primary/30 bg-accent text-accent-foreground"
                    }`}
                  >
                    {statusMessage.text}
                  </div>
                )}

                <Button type="submit" className="w-full sm:w-auto" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending message...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

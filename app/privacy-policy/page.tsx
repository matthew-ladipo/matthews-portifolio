import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { absoluteUrl, siteConfig } from "@/content/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How personal information, browser storage, and optional analytics are handled on Matthew Ladipo's portfolio website.",
  alternates: {
    canonical: absoluteUrl("/privacy-policy"),
  },
}

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Button asChild variant="ghost" size="sm" className="-ml-3 gap-2 text-muted-foreground">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </Button>
      </div>

      <article className="prose prose-slate max-w-none dark:prose-invert">
        <h1>Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: December 19, 2026</p>

        <p>
          This portfolio website ({absoluteUrl("/")}) is operated by Matthew Ladipo. This notice
          explains what information is collected when you browse the site or use the contact form,
          how it is processed, and how you can manage your preferences.
        </p>

        <h2>Information You Provide</h2>
        <p>
          When you submit the contact form, the site processes the name, email address, subject,
          and message you enter. That information is used solely to receive and respond to your
          inquiry. Your contact form submission is not sold or shared with advertisers.
        </p>

        <h2>Third-Party Processors</h2>
        <ul>
          <li>
            <strong>Email delivery (Resend):</strong> Contact form submissions are transmitted
            server-side through Resend so they can be delivered to Matthew Ladipo&apos;s inbox.
          </li>
          <li>
            <strong>Hosting infrastructure:</strong> Standard web server logs (such as IP address,
            request timestamp, and user agent) may be processed temporarily by the hosting provider
            for availability, security, and abuse prevention (including contact form rate limiting).
          </li>
          <li>
            <strong>Optional analytics (Google Analytics):</strong> When configured, Google
            Analytics stays disabled by default and loads only if you explicitly accept optional
            analytics via the privacy banner or Cookie Settings. You can withdraw consent at any
            time through Cookie Settings in the footer.
          </li>
        </ul>

        <h2>Local Browser Storage</h2>
        <p>
          This site uses browser <code>localStorage</code> to remember your light/dark theme
          preference and your analytics consent decision. These essential preferences do not track
          you across other websites.
        </p>

        <h2>Data Requests &amp; Contact</h2>
        <p>
          To ask a question about this policy or request deletion of prior correspondence sent
          through the contact form, email{" "}
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
        </p>
      </article>
    </main>
  )
}

import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { absoluteUrl, siteConfig } from "@/content/site"

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of use for browsing and contacting Matthew Ladipo through this portfolio website.",
  alternates: {
    canonical: absoluteUrl("/terms"),
  },
}

export default function TermsPage() {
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
        <h1>Terms of Use</h1>
        <p className="text-sm text-muted-foreground">Last updated: December 19, 2026</p>

        <p>
          By accessing {absoluteUrl("/")}, you agree to these terms of use. If you do not agree,
          please do not use the website.
        </p>

        <h2>Permitted Use</h2>
        <p>
          This website is provided for informational and professional portfolio purposes. You may
          review case studies, technical information, and public links for personal or business
          evaluation, and use the contact form for legitimate inquiries. Automated spam, abuse, or
          attempts to disrupt the site or its API endpoints are prohibited.
        </p>

        <h2>Intellectual Property</h2>
        <p>
          Unless otherwise noted, text, layout, and original materials on this site belong to
          Matthew Ladipo. Referenced third-party product names, logos, and client organizations
          belong to their respective owners.
        </p>

        <h2>External Links &amp; Accuracy</h2>
        <p>
          Links to external repositories, demos, or third-party platforms are provided for
          convenience; Matthew Ladipo is not responsible for the availability or content of external
          websites. Portfolio content may be updated over time without prior notice.
        </p>

        <h2>Disclaimer</h2>
        <p>
          This website is provided on an &ldquo;as-is&rdquo; basis without warranties of
          uninterrupted availability.
        </p>

        <h2>Contact</h2>
        <p>
          For questions regarding these terms, contact{" "}
          <a href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a>.
        </p>
      </article>
    </main>
  )
}

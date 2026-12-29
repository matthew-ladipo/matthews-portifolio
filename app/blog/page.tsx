import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { calculateReadingTime, getPublishedPosts } from "@/content/posts"
import { absoluteUrl } from "@/content/site"
import { formatDate } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Engineering articles and technical notes by Matthew Ladipo on full-stack development, mobile commerce, and platform reliability.",
  alternates: {
    canonical: absoluteUrl("/blog"),
  },
  openGraph: {
    title: "Writing | Matthew Ladipo",
    description:
      "Engineering articles and technical notes by Matthew Ladipo on full-stack development, mobile commerce, and platform reliability.",
    url: absoluteUrl("/blog"),
    type: "website",
  },
}

export default function BlogIndexPage() {
  const posts = getPublishedPosts()

  return (
    <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
      <header className="border-b border-border pb-8">
        <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
          Writing
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Engineering Notes
        </h1>
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">
          Practical write-ups on building web and mobile applications, commerce integrations, and
          production reliability.
        </p>
      </header>

      {posts.length === 0 ? (
        <section
          aria-labelledby="writing-empty-heading"
          className="mt-10 rounded-xl border border-dashed border-border bg-card p-8 sm:p-10"
        >
          <h2 id="writing-empty-heading" className="text-xl font-semibold text-foreground">
            Articles currently in progress
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            New engineering write-ups covering WooCommerce production performance diagnostics, React
            Native and REST commerce integrations, and checkout reliability are currently being
            drafted and reviewed before publication.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/projects">Explore case studies</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/#contact">Get in touch</Link>
            </Button>
          </div>
        </section>
      ) : (
        <div className="mt-10 space-y-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/25"
            >
              <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{calculateReadingTime(post.content)} min read</span>
                </span>
              </div>

              <h2 className="mt-3 text-xl font-semibold text-foreground">
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition-colors hover:text-primary"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {post.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs font-normal">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                >
                  <span>Read article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

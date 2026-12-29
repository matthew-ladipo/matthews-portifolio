import Link from "next/link"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { calculateReadingTime, type BlogPost } from "@/content/posts"
import { formatDate } from "@/lib/utils"

interface BlogSectionProps {
  posts: BlogPost[]
}

export default function BlogSection({ posts }: BlogSectionProps) {
  if (posts.length === 0) {
    return null
  }

  return (
    <section
      id="blog"
      aria-labelledby="writing-heading"
      className="border-b border-border/70 bg-muted/30"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
              Writing
            </p>
            <h2
              id="writing-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-foreground"
            >
              Engineering Notes
            </h2>
            <p className="mt-3 max-w-2xl text-base text-muted-foreground">
              Practical articles on full-stack architecture, commerce integrations, and production
              reliability.
            </p>
          </div>

          <Button asChild variant="outline" className="self-start bg-card sm:self-auto">
            <Link href="/blog" className="inline-flex items-center gap-2">
              <span>All articles</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <article
              key={post.slug}
              className="flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/25"
            >
              <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{calculateReadingTime(post.content)} min read</span>
                </span>
              </div>

              <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground">
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition-colors hover:text-primary"
                >
                  {post.title}
                </Link>
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                {post.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs font-normal">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="mt-5 border-t border-border/70 pt-4">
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
      </div>
    </section>
  )
}

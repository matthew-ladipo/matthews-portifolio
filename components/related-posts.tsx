import Link from "next/link"
import { Calendar } from "lucide-react"
import type { BlogPost } from "@/content/posts"
import { formatDate } from "@/lib/utils"

interface RelatedPostsProps {
  posts: BlogPost[]
}

export function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) {
    return null
  }

  return (
    <section aria-labelledby="related-posts-heading" className="space-y-4">
      <h2 id="related-posts-heading" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Related Articles
      </h2>
      <div className="space-y-3">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="rounded-lg border border-border bg-card p-4 transition-colors hover:border-foreground/25"
          >
            <h3 className="text-sm font-semibold leading-snug text-foreground">
              <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-primary">
                {post.title}
              </Link>
            </h3>
            <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{post.summary}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

import React from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import { ArrowLeft, Calendar, Clock, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { TableOfContents } from "@/components/table-of-contents"
import { RelatedPosts } from "@/components/related-posts"
import { ShareButtons } from "@/components/share-buttons"
import {
  calculateReadingTime,
  createHeadingIdGenerator,
  extractHeadings,
  getPublishedPostBySlug,
  getPublishedPosts,
  getRelatedPosts,
} from "@/content/posts"
import { absoluteUrl } from "@/content/site"
import { formatDate } from "@/lib/utils"

interface BlogPostPageProps {
  params: Promise<{ slug: string }>
}

function getNodeText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(getNodeText).join("")
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return getNodeText(node.props.children)
  }
  return ""
}

export async function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getPublishedPostBySlug(slug)

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    }
  }

  const canonical = absoluteUrl(`/blog/${post.slug}`)

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${post.title} | Matthew Ladipo`,
      description: post.summary,
      url: canonical,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      ...(post.heroImage ? { images: [post.heroImage.src] } : {}),
    },
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params
  const post = getPublishedPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const headings = extractHeadings(post.content)
  const readTimeMinutes = calculateReadingTime(post.content)
  const relatedPosts = getRelatedPosts(post.slug)
  const nextHeadingId = createHeadingIdGenerator()

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Button asChild variant="ghost" size="sm" className="-ml-3 gap-2 text-muted-foreground">
          <Link href="/blog">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Writing</span>
          </Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {headings.length > 0 && (
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24">
              <TableOfContents headings={headings} />
            </div>
          </aside>
        )}

        <article className={headings.length > 0 ? "lg:col-span-6" : "lg:col-span-8"}>
          <header className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4" aria-hidden="true" />
                <span>{post.author}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" aria-hidden="true" />
                <span>{readTimeMinutes} min read</span>
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs font-normal">
                  {tag}
                </Badge>
              ))}
            </div>

            <div className="mt-6">
              <ShareButtons title={post.title} path={`/blog/${post.slug}`} />
            </div>
          </header>

          {post.heroImage && (
            <div className="mb-8 overflow-hidden rounded-xl border border-border bg-card">
              <Image
                src={post.heroImage.src}
                alt={post.heroImage.alt}
                width={post.heroImage.width}
                height={post.heroImage.height}
                sizes="(max-width: 1024px) 100vw, 600px"
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          )}

          <div className="prose prose-slate max-w-none dark:prose-invert">
            <ReactMarkdown
              components={{
                h2: ({ children, ...props }) => {
                  const id = nextHeadingId(getNodeText(children))
                  return (
                    <h2 id={id} {...props}>
                      {children}
                    </h2>
                  )
                },
                h3: ({ children, ...props }) => {
                  const id = nextHeadingId(getNodeText(children))
                  return (
                    <h3 id={id} {...props}>
                      {children}
                    </h3>
                  )
                },
                h4: ({ children, ...props }) => {
                  const id = nextHeadingId(getNodeText(children))
                  return (
                    <h4 id={id} {...props}>
                      {children}
                    </h4>
                  )
                },
              }}
            >
              {post.content}
            </ReactMarkdown>
          </div>

          <Separator className="my-10" />

          <div className="space-y-4">
            <h2 className="text-base font-semibold text-foreground">Share this article</h2>
            <ShareButtons title={post.title} path={`/blog/${post.slug}`} />
          </div>
        </article>

        <aside className="lg:col-span-3">
          <div className="sticky top-24">
            <RelatedPosts posts={relatedPosts} />
          </div>
        </aside>
      </div>
    </main>
  )
}

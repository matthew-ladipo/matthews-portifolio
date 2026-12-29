export interface BlogPost {
  slug: string
  title: string
  date: string
  author: string
  summary: string
  content: string
  tags: string[]
  status: "published" | "draft"
  heroImage?: {
    src: string
    alt: string
    width: number
    height: number
  }
}

export interface HeadingItem {
  id: string
  text: string
  level: number
}

/**
 * Generates deterministic, duplicate-safe heading IDs for both Markdown rendering
 * and Table of Contents navigation.
 */
export function createHeadingIdGenerator() {
  const counts = new Map<string, number>()

  return function nextId(rawText: string): string {
    const base =
      rawText
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "") || "section"

    const seen = counts.get(base) ?? 0
    counts.set(base, seen + 1)
    return seen === 0 ? base : `${base}-${seen + 1}`
  }
}

export function extractHeadings(markdown: string): HeadingItem[] {
  const nextId = createHeadingIdGenerator()
  const lines = markdown.split("\n")
  const headings: HeadingItem[] = []
  let inCodeBlock = false

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock
      continue
    }
    if (inCodeBlock) continue

    const match = line.match(/^(#{2,4})\s+(.+)$/)
    if (!match) continue

    const level = match[1].length - 2
    const text = match[2].replace(/[`*_~]/g, "").trim()
    headings.push({
      id: nextId(text),
      text,
      level,
    })
  }

  return headings
}

export function calculateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

/**
 * Published articles must be authored or explicitly approved by Matthew Ladipo.
 * Previously bundled mock articles with fictional authors ("Jane Developer", etc.)
 * and fake view counts have been removed.
 *
 * Planned engineering articles remain in "draft" until authored and approved.
 */
export const blogPosts: BlogPost[] = [
  {
    slug: "diagnosing-woocommerce-production-performance",
    title: "Diagnosing Performance Bottlenecks in Production WooCommerce Stores",
    date: "2026-12-01",
    author: "Matthew Ladipo",
    summary:
      "A practical checklist for tracing slow storefront pages, heavy plugin hooks, and database queries without disrupting live orders.",
    content: "## Coming soon\n\nDraft article awaiting final review and publication approval.",
    tags: ["WooCommerce", "Performance", "Backend"],
    status: "draft",
  },
  {
    slug: "rest-integration-patterns-for-mobile-commerce",
    title: "REST Integration Patterns for React Native & WooCommerce Apps",
    date: "2026-12-01",
    author: "Matthew Ladipo",
    summary:
      "Lessons from wiring authentication, saved addresses, and checkout flows between an Expo mobile client and WordPress REST APIs.",
    content: "## Coming soon\n\nDraft article awaiting final review and publication approval.",
    tags: ["React Native", "Expo", "REST APIs"],
    status: "draft",
  },
  {
    slug: "checkout-reliability-without-breaking-legacy-platforms",
    title: "Improving Checkout Reliability on Legacy E-Commerce Platforms",
    date: "2026-12-01",
    author: "Matthew Ladipo",
    summary:
      "How to isolate custom promotion rules, harden error handling, and ship safer releases on established commerce stacks.",
    content: "## Coming soon\n\nDraft article awaiting final review and publication approval.",
    tags: ["E-Commerce", "Reliability", "Engineering"],
    status: "draft",
  },
]

export function getPublishedPosts(posts: BlogPost[] = blogPosts): BlogPost[] {
  return posts
    .filter((post) => post.status === "published")
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPublishedPostBySlug(
  slug: string,
  posts: BlogPost[] = blogPosts
): BlogPost | undefined {
  return getPublishedPosts(posts).find((post) => post.slug === slug)
}

export function getRelatedPosts(
  currentSlug: string,
  limit = 3,
  posts: BlogPost[] = blogPosts
): BlogPost[] {
  const published = getPublishedPosts(posts)
  const current = published.find((post) => post.slug === currentSlug)
  const candidates = published.filter((post) => post.slug !== currentSlug)

  if (!current) {
    return candidates.slice(0, limit)
  }

  const currentTags = new Set(current.tags.map((tag) => tag.toLowerCase()))

  return candidates
    .sort((a, b) => {
      const aOverlap = a.tags.filter((tag) => currentTags.has(tag.toLowerCase())).length
      const bOverlap = b.tags.filter((tag) => currentTags.has(tag.toLowerCase())).length
      if (bOverlap !== aOverlap) return bOverlap - aOverlap
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
    .slice(0, limit)
}

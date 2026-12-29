import { describe, expect, it } from "vitest"
import { absoluteUrl, DEFAULT_SITE_URL, getSiteUrl, siteConfig } from "@/content/site"
import { profile } from "@/content/profile"
import { experiences } from "@/content/experience"
import {
  filterProjectsByCategory,
  getPublishedProjectBySlug,
  getPublishedProjects,
  projects,
} from "@/content/projects"
import {
  type BlogPost,
  calculateReadingTime,
  extractHeadings,
  getPublishedPostBySlug,
  getPublishedPosts,
  getRelatedPosts,
} from "@/content/posts"
import { parseConsentState } from "@/lib/consent"

describe("site URL & canonical config", () => {
  it("resolves canonical domain and never falls back to localhost or legacy domain", () => {
    expect(DEFAULT_SITE_URL).toBe("https://www.matthewtech.site")
    expect(getSiteUrl(undefined)).toBe("https://www.matthewtech.site")
    expect(getSiteUrl("http://localhost:3000")).toBe("https://www.matthewtech.site")
    expect(getSiteUrl("http://127.0.0.1:3000")).toBe("https://www.matthewtech.site")
    expect(getSiteUrl("not-a-url")).toBe("https://www.matthewtech.site")
    expect(getSiteUrl("https://matthewtech.site")).toBe("https://www.matthewtech.site")
    expect(getSiteUrl("https://www.matthewtech.site/")).toBe("https://www.matthewtech.site")
    expect(absoluteUrl("/projects/test")).toBe("https://www.matthewtech.site/projects/test")
  })

  it("does not expose a residential street address", () => {
    expect(siteConfig.contact.location).toBe("Lagos, Nigeria")
    expect(JSON.stringify(siteConfig)).not.toContain("Millennium Estate")
    expect(JSON.stringify(siteConfig)).not.toContain("Shasha")
  })
})

describe("profile & experience accuracy", () => {
  it("matches approved public CV roles, dates, skills, and resume path", () => {
    expect(profile.resumeUrl).toBe("/Matthew-Ladipo-CV.pdf")
    expect(experiences[0]?.company).toBe("VAVA Group")
    expect(experiences[0]?.role).toBe("Ecommerce IT Software Developer")
    expect(experiences[0]?.current).toBe(true)
    expect(experiences[1]?.company).toBe("Larry Computer Academy")
    expect(experiences[1]?.current).toBe(true)
    expect(experiences.filter((exp) => exp.current)).toHaveLength(2)
    expect(JSON.stringify(profile.skills)).not.toContain("Superbase")
    expect(JSON.stringify(profile.skills)).toContain("Supabase")
    expect(JSON.stringify(profile.skills)).toContain("React Native")
    expect(JSON.stringify(profile.skills)).toContain("Expo")
  })
})

describe("projects dataset", () => {
  it("keeps unapproved employer-related projects in draft and filters every category accurately", () => {
    const published = getPublishedProjects()
    expect(published.length).toBe(3)
    expect(published.every((p) => p.status === "published")).toBe(true)

    // Employer-related projects awaiting formal permission must remain in draft
    const employerSlugs = [
      "mobile-commerce-loyalty-platform",
      "woocommerce-promotion-engine",
      "ecommerce-platform-reliability",
      "vava-prime-mobile-app",
    ]
    for (const slug of employerSlugs) {
      expect(getPublishedProjectBySlug(slug)).toBeUndefined()
    }

    const web = filterProjectsByCategory(published, "web")
    const mobile = filterProjectsByCategory(published, "mobile")
    const backend = filterProjectsByCategory(published, "backend")

    expect(web.every((p) => p.categories.includes("web"))).toBe(true)
    expect(mobile).toHaveLength(0)
    expect(backend.every((p) => p.categories.includes("backend"))).toBe(true)
    expect(filterProjectsByCategory(published, "all")).toHaveLength(published.length)
  })

  it("contains no generic Hardware.png images or dead/mismatched project URLs", () => {
    const serialized = JSON.stringify(projects)
    expect(serialized).not.toContain("Hardware.png")
    expect(serialized).not.toContain("task-api")
    expect(serialized).not.toContain("movie-app-livid-rho")
    expect(serialized).not.toContain("github.com/matthew-ladipo/react-store")
    expect(serialized).not.toContain("departmental-lecture-repository-sys.vercel.app")
  })
})

describe("writing dataset & markdown helpers", () => {
  it("publishes no mock articles by default and hides drafts", () => {
    expect(getPublishedPosts()).toHaveLength(0)
    expect(getPublishedPostBySlug("optimize-react-app")).toBeUndefined()
    expect(getPublishedPostBySlug("diagnosing-woocommerce-production-performance")).toBeUndefined()
  })

  it("generates duplicate-safe heading IDs and ignores code fences", () => {
    const md = [
      "## Overview",
      "Some text.",
      "```md",
      "## Not A Heading",
      "```",
      "### Details",
      "## Overview",
    ].join("\n")

    const headings = extractHeadings(md)
    expect(headings).toEqual([
      { id: "overview", text: "Overview", level: 0 },
      { id: "details", text: "Details", level: 1 },
      { id: "overview-2", text: "Overview", level: 0 },
    ])
  })

  it("derives reading time and excludes current post and drafts from related posts", () => {
    const samplePosts: BlogPost[] = [
      {
        slug: "post-a",
        title: "Post A",
        date: "2026-10-01",
        author: "Matthew Ladipo",
        summary: "A",
        content: "word ".repeat(450),
        tags: ["React", "Performance"],
        status: "published",
      },
      {
        slug: "post-b",
        title: "Post B",
        date: "2026-10-02",
        author: "Matthew Ladipo",
        summary: "B",
        content: "word ".repeat(200),
        tags: ["Performance"],
        status: "published",
      },
      {
        slug: "post-draft",
        title: "Draft Post",
        date: "2026-10-03",
        author: "Matthew Ladipo",
        summary: "Draft",
        content: "draft",
        tags: ["React"],
        status: "draft",
      },
    ]

    expect(calculateReadingTime(samplePosts[0].content)).toBe(3)
    const related = getRelatedPosts("post-a", 3, samplePosts)
    expect(related.map((p) => p.slug)).toEqual(["post-b"])
  })
})

describe("consent helpers", () => {
  it("parses consent states safely", () => {
    expect(parseConsentState(null)).toBe("unset")
    expect(parseConsentState("invalid")).toBe("unset")
    expect(parseConsentState("accepted")).toBe("accepted")
    expect(parseConsentState("declined")).toBe("declined")
  })
})

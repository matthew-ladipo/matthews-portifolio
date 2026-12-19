import type { MetadataRoute } from "next"
import { absoluteUrl } from "@/content/site"
import { getPublishedProjects } from "@/content/projects"
import { getPublishedPosts } from "@/content/posts"

export default function sitemap(): MetadataRoute.Sitemap {
  const publishedProjects = getPublishedProjects()
  const publishedPosts = getPublishedPosts()

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl("/"),
      lastModified: new Date("2026-12-19"),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: absoluteUrl("/projects"),
      lastModified: new Date("2026-12-19"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...(publishedPosts.length > 0
      ? [
          {
            url: absoluteUrl("/blog"),
            lastModified: new Date("2026-12-19"),
            changeFrequency: "weekly" as const,
            priority: 0.8,
          },
        ]
      : []),
    {
      url: absoluteUrl("/privacy-policy"),
      lastModified: new Date("2026-12-19"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified: new Date("2026-12-19"),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ]

  const projectRoutes: MetadataRoute.Sitemap = publishedProjects.map((project) => ({
    url: absoluteUrl(`/projects/${project.slug}`),
    lastModified: new Date("2026-12-19"),
    changeFrequency: "monthly",
    priority: 0.8,
  }))

  const postRoutes: MetadataRoute.Sitemap = publishedPosts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(`${post.date}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }))

  return [...staticRoutes, ...projectRoutes, ...postRoutes]
}

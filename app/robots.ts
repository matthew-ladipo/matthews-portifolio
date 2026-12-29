import type { MetadataRoute } from "next"
import { getSiteUrl } from "@/content/site"

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl()
  const isPreview =
    process.env.VERCEL_ENV === "preview" || process.env.ALLOW_INDEXING === "false"

  if (isPreview) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    }
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}

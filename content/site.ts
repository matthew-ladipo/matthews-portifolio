export const DEFAULT_SITE_URL = "https://www.matthewtech.site"

/**
 * Resolves the canonical public production origin.
 * Never falls back to localhost or deprecated domains for canonical SEO/share URLs.
 */
export function getSiteUrl(configuredUrl = process.env.NEXT_PUBLIC_SITE_URL): string {
  if (!configuredUrl) return DEFAULT_SITE_URL

  try {
    const parsed = new URL(configuredUrl.trim())
    const isLocal = ["localhost", "127.0.0.1", "0.0.0.0", "[::1]"].includes(parsed.hostname)
    if (parsed.protocol !== "https:" || isLocal || parsed.hostname === "matthewtech.site") {
      return DEFAULT_SITE_URL
    }
    return parsed.origin
  } catch {
    return DEFAULT_SITE_URL
  }
}

export function absoluteUrl(pathname = "/"): string {
  const base = getSiteUrl()
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`
  return `${base}${normalizedPath}`
}

export const siteConfig = {
  name: "Matthew Ladipo",
  title: "Matthew Ladipo | Full-Stack Software Engineer & E-commerce IT Developer",
  description:
    "Portfolio of Matthew Ladipo, a Full-Stack Software Engineer & E-commerce IT Developer building web and mobile applications, business system integrations, and reliable production platforms.",
  locale: "en_US",
  contact: {
    email: "matthewladipo@gmail.com",
    phoneDisplay: "+234 913 494 1429",
    phoneHref: "tel:+2349134941429",
    location: "Lagos, Nigeria",
  },
  social: {
    github: "https://github.com/matthew-ladipo",
    linkedin: "https://linkedin.com/in/ladipo-matthew-764482261",
  },
} as const

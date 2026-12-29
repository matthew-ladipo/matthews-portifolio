import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { ConsentProvider } from "@/components/consent-provider"
import { Analytics } from "@/components/analytics"
import { CookieBanner } from "@/components/cookie-banner"
import { SiteHeader } from "@/components/site-header"
import Footer from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"
import { absoluteUrl, getSiteUrl, siteConfig } from "@/content/site"
import { getPublishedPosts } from "@/content/posts"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Matthew Ladipo",
    "Full-Stack Software Engineer",
    "IT Lead",
    "React",
    "Next.js",
    "React Native",
    "Expo",
    "TypeScript",
    "Node.js",
    "Laravel",
    "WooCommerce",
  ],
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: absoluteUrl("/"),
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  alternates: {
    canonical: absoluteUrl("/"),
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const hasPublishedPosts = getPublishedPosts().length > 0

  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <ConsentProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-md"
            >
              Skip to main content
            </a>

            <SiteHeader hasPublishedPosts={hasPublishedPosts} />
            <div id="main-content" className="flex-1">
              {children}
            </div>
            <Footer hasPublishedPosts={hasPublishedPosts} />

            <Analytics />
            <CookieBanner />
            <Toaster />
          </ConsentProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

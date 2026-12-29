import Hero from "@/components/hero"
import Projects from "@/components/projects"
import Experience from "@/components/experience"
import About from "@/components/about"
import Education from "@/components/education"
import BlogSection from "@/components/blog"
import Contact from "@/components/contact"
import { getPublishedProjects } from "@/content/projects"
import { getPublishedPosts } from "@/content/posts"
import { profile } from "@/content/profile"
import { absoluteUrl, siteConfig } from "@/content/site"

export default function HomePage() {
  const publishedProjects = getPublishedProjects()
  const publishedPosts = getPublishedPosts()

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    url: absoluteUrl("/"),
    email: `mailto:${siteConfig.contact.email}`,
    worksFor: {
      "@type": "Organization",
      name: "VAVA Group",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Lagos State University",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lagos",
      addressCountry: "NG",
    },
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero />
      <Projects projects={publishedProjects} showViewAllLink />
      <Experience />
      <About />
      <Education />
      <BlogSection posts={publishedPosts} />
      <Contact />
    </main>
  )
}

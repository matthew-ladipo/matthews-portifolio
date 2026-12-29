import type { Metadata } from "next"
import Projects from "@/components/projects"
import { getPublishedProjects } from "@/content/projects"
import { absoluteUrl } from "@/content/site"

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Published software engineering case studies and web/mobile projects by Matthew Ladipo.",
  alternates: {
    canonical: absoluteUrl("/projects"),
  },
  openGraph: {
    title: "Work & Case Studies | Matthew Ladipo",
    description:
      "Published software engineering case studies and web/mobile projects by Matthew Ladipo.",
    url: absoluteUrl("/projects"),
    type: "website",
  },
}

export default function ProjectsIndexPage() {
  const publishedProjects = getPublishedProjects()

  return (
    <main>
      <Projects
        projects={publishedProjects}
        headingLevel="h1"
        title="Work & Case Studies"
        description="A complete index of published web, mobile commerce, and backend integration case studies."
      />
    </main>
  )
}

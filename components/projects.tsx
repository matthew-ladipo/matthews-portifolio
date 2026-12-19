"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProjectCard } from "@/components/project-card"
import {
  filterProjectsByCategory,
  PROJECT_FILTERS,
  type ProjectFilter,
  type ProjectRecord,
} from "@/content/projects"

interface ProjectsProps {
  projects: ProjectRecord[]
  showViewAllLink?: boolean
  headingLevel?: "h1" | "h2"
  title?: string
  description?: string
}

export default function Projects({
  projects,
  showViewAllLink = false,
  headingLevel = "h2",
  title = "Selected Work",
  description = "Production case studies and public engineering projects across web, mobile commerce, and backend integrations.",
}: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("all")
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const filteredProjects = filterProjectsByCategory(projects, activeFilter)

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let nextIndex = currentIndex
    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % PROJECT_FILTERS.length
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + PROJECT_FILTERS.length) % PROJECT_FILTERS.length
    } else if (event.key === "Home") {
      nextIndex = 0
    } else if (event.key === "End") {
      nextIndex = PROJECT_FILTERS.length - 1
    } else {
      return
    }

    event.preventDefault()
    const nextFilter = PROJECT_FILTERS[nextIndex]
    setActiveFilter(nextFilter.value)
    tabRefs.current[nextIndex]?.focus()
  }

  const HeadingTag = headingLevel

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-border/70 bg-muted/30"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
              Case Studies
            </p>
            <HeadingTag
              id="projects-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-foreground"
            >
              {title}
            </HeadingTag>
            <p className="mt-3 max-w-2xl text-base text-muted-foreground">{description}</p>
          </div>

          {showViewAllLink && (
            <Button asChild variant="outline" className="self-start bg-card sm:self-auto">
              <Link href="/projects" className="inline-flex items-center gap-2">
                <span>All case studies</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PROJECT_FILTERS.map((filter, idx) => {
            const count = filterProjectsByCategory(projects, filter.value).length
            const isSelected = activeFilter === filter.value
            return (
              <button
                key={filter.value}
                ref={(el) => {
                  tabRefs.current[idx] = el
                }}
                type="button"
                role="tab"
                id={`project-tab-${filter.value}`}
                aria-selected={isSelected}
                aria-controls="projects-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveFilter(filter.value)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`font-mono text-xs ${
                    isSelected ? "text-primary-foreground/85" : "text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div
          id="projects-panel"
          role="tabpanel"
          aria-labelledby={`project-tab-${activeFilter}`}
          className="mt-8"
        >
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center">
              <p className="text-base font-medium text-foreground">
                No published projects match this category yet.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Switch back to All Work to browse every available case study.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => setActiveFilter("all")}
              >
                Show all work
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

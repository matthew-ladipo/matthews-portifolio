import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ExternalLink, Github, Lock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  getCategoryLabel,
  getPublishedProjectBySlug,
  getPublishedProjects,
} from "@/content/projects"
import { absoluteUrl } from "@/content/site"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getPublishedProjectBySlug(slug)

  if (!project) {
    return {
      title: "Project Not Found",
      robots: { index: false, follow: false },
    }
  }

  const canonical = absoluteUrl(`/projects/${project.slug}`)

  return {
    title: project.title,
    description: project.shortSummary,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${project.title} | Matthew Ladipo`,
      description: project.shortSummary,
      url: canonical,
      type: "article",
    },
  }
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getPublishedProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-8">
        <Button asChild variant="ghost" size="sm" className="-ml-3 gap-2 text-muted-foreground">
          <Link href="/projects">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Work</span>
          </Link>
        </Button>
      </div>

      <article>
        <header className="border-b border-border pb-8">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
            {project.scope}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            {project.shortSummary}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-border bg-card p-5 text-sm sm:grid-cols-3">
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Role
              </dt>
              <dd className="mt-1 font-medium text-foreground">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Categories
              </dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {project.categories.map((cat) => (
                  <Badge key={cat} variant="outline" className="text-xs font-normal">
                    {getCategoryLabel(cat)}
                  </Badge>
                ))}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Access
              </dt>
              <dd className="mt-1 text-foreground">{project.visibilityLabel}</dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <Button asChild size="sm" className="gap-2">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              </Button>
            )}
            {project.repoUrl && (
              <Button asChild variant="outline" size="sm" className="gap-2 bg-card">
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{project.repoLabel ?? "Source Code"}</span>
                </a>
              </Button>
            )}
            {project.secondaryRepoUrl && (
              <Button asChild variant="outline" size="sm" className="gap-2 bg-card">
                <a href={project.secondaryRepoUrl} target="_blank" rel="noopener noreferrer">
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{project.secondaryRepoLabel ?? "Backend Repository"}</span>
                </a>
              </Button>
            )}
            {!project.liveUrl && !project.repoUrl && !project.secondaryRepoUrl && (
              <span className="inline-flex items-center gap-2 rounded-md border border-border bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Source not public</span>
              </span>
            )}
          </div>
        </header>

        {project.image && (
          <div className="my-8 overflow-hidden rounded-xl border border-border bg-card">
            <Image
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              sizes="(max-width: 896px) 100vw, 896px"
              className="h-auto w-full object-cover"
            />
          </div>
        )}

        <div className="mt-10 space-y-10">
          <section aria-labelledby="problem-heading">
            <h2 id="problem-heading" className="text-xl font-semibold text-foreground">
              Problem &amp; Context
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {project.problem}
            </p>
          </section>

          <section aria-labelledby="architecture-heading">
            <h2 id="architecture-heading" className="text-xl font-semibold text-foreground">
              Architecture Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {project.architectureSummary}
            </p>
          </section>

          <section aria-labelledby="contribution-heading">
            <h2 id="contribution-heading" className="text-xl font-semibold text-foreground">
              Key Contributions
            </h2>
            <ul className="mt-4 space-y-3 text-base leading-relaxed text-foreground/90">
              {project.contribution.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="outcome-heading">
            <h2 id="outcome-heading" className="text-xl font-semibold text-foreground">
              Outcome
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {project.outcome}
            </p>
          </section>

          <section aria-labelledby="stack-heading" className="border-t border-border pt-8">
            <h2 id="stack-heading" className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Technologies Used
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="secondary" className="text-xs font-normal">
                  {tech}
                </Badge>
              ))}
            </div>
          </section>
        </div>
      </article>
    </main>
  )
}

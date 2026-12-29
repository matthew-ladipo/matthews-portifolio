import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, ExternalLink, Github, Lock } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { getCategoryLabel, type ProjectRecord } from "@/content/projects"

interface ProjectCardProps {
  project: ProjectRecord
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const indexLabel = String(index + 1).padStart(2, "0")

  return (
    <article className="group flex h-full flex-col rounded-xl border border-border bg-card transition-colors hover:border-foreground/25">
      {project.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-xl border-b border-border bg-muted">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="h-full w-full object-cover"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-medium text-muted-foreground">
            {indexLabel} · {project.scope}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors hover:text-primary focus-visible:rounded-sm"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-1 text-xs font-medium text-primary">{project.role}</p>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {project.shortSummary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className="border-primary/25 bg-accent/60 text-[11px] font-medium text-accent-foreground"
            >
              {getCategoryLabel(category)}
            </Badge>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="text-[11px] font-normal text-secondary-foreground"
            >
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5 text-sm">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-primary"
          >
            <span>Read case study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Demo</span>
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.repoLabel ?? "Code"}</span>
              </a>
            )}
            {project.secondaryRepoUrl && (
              <a
                href={project.secondaryRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{project.secondaryRepoLabel ?? "API"}</span>
              </a>
            )}
            {!project.liveUrl && !project.repoUrl && !project.secondaryRepoUrl && (
              <span className="inline-flex items-center gap-1">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>Private</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

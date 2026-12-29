import { Badge } from "@/components/ui/badge"
import { experiences } from "@/content/experience"

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-b border-border/70 bg-background"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
            Career History
          </p>
          <h2
            id="experience-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-foreground"
          >
            Experience
          </h2>
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            Progression from frontend and full-stack product engineering into leading software
            development and IT operations.
          </p>
        </div>

        <ol className="mt-10 space-y-6 border-l border-border pl-6 sm:pl-8">
          {experiences.map((exp) => (
            <li key={exp.id} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 sm:-left-[39px] ${
                  exp.current
                    ? "border-primary bg-primary"
                    : "border-border bg-background"
                }`}
              />

              <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-semibold text-foreground">{exp.role}</h3>
                      {exp.current && (
                        <Badge className="text-[11px] font-medium">Current</Badge>
                      )}
                    </div>
                    <p className="mt-1 text-sm font-medium text-muted-foreground">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <p className="font-mono text-xs font-medium text-muted-foreground sm:text-right">
                    {exp.period}
                  </p>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground/90">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs font-normal">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

import { Badge } from "@/components/ui/badge"
import { profile } from "@/content/profile"

export default function About() {
  const coreSkills = profile.skills.filter((group) => group.tier === "core")
  const additionalSkills = profile.skills.filter((group) => group.tier === "additional")

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border/70 bg-muted/30"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
              Background
            </p>
            <h2
              id="about-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-foreground"
            >
              About &amp; Technical Capabilities
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              {profile.aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {coreSkills.map((group) => (
                <div
                  key={group.id}
                  className="rounded-xl border border-border bg-card p-5"
                >
                  <h3 className="text-base font-semibold text-foreground">
                    {group.category}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {group.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs font-normal">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {additionalSkills.map((group) => (
              <div
                key={group.id}
                className="mt-4 rounded-xl border border-border/80 bg-card/70 p-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-sm font-semibold text-foreground">{group.category}</h3>
                  <p className="text-xs text-muted-foreground">{group.description}</p>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.technologies.map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs font-normal">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

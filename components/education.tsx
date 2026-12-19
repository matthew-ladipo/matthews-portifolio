import { Award, GraduationCap } from "lucide-react"
import { certificationRecords, educationRecords } from "@/content/education"

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-b border-border/70 bg-background"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
            Credentials
          </p>
          <h2
            id="education-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-foreground"
          >
            Education &amp; Certifications
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {educationRecords.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-accent text-accent-foreground">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    {item.credential}
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.institution}</p>
                </div>
              </div>
              <p className="mt-3 font-mono text-xs text-muted-foreground">
                {item.period} · {item.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {item.details}
              </p>
            </div>
          ))}

          {certificationRecords.map((cert) => (
            <div
              key={cert.id}
              className="rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-accent text-accent-foreground">
                  <Award className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{cert.title}</h3>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
              <p className="mt-3 font-mono text-xs text-muted-foreground">{cert.period}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {cert.details}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { profile } from "@/content/profile"
import { siteConfig } from "@/content/site"

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-border/70 bg-background"
    >
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-primary"
              />
              <span>{profile.currentRoleBadge}</span>
            </div>

            <h1
              id="hero-heading"
              className="mt-5 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              {profile.name}
            </h1>

            <p className="mt-3 text-xl font-medium text-primary sm:text-2xl">
              {profile.headline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="gap-2">
                <Link href="/#projects">
                  <span>Explore my work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="gap-2 bg-card">
                <Link href="/#contact">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Get in touch</span>
                </Link>
              </Button>

              {profile.resumeUrl && (
                <Button asChild variant="ghost" size="lg" className="gap-2">
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>View résumé</span>
                  </a>
                </Button>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-border/70 pt-6 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{siteConfig.contact.location}</span>
              </span>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="mx-auto max-w-[260px] lg:max-w-none">
              <div className="overflow-hidden rounded-xl border border-border bg-card p-2 shadow-sm">
                <div className="relative aspect-[571/493] w-full overflow-hidden rounded-lg bg-muted">
                  <Image
                    src={profile.portrait.src}
                    alt={profile.portrait.alt}
                    width={profile.portrait.width}
                    height={profile.portrait.height}
                    sizes="(max-width: 1024px) 260px, 320px"
                    priority
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

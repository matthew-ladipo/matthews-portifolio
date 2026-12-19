"use client"

import { ArrowUp, Settings2 } from "lucide-react"
import { useConsent } from "@/components/consent-provider"

export function FooterActions() {
  const { openPreferences } = useConsent()

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
  }

  return (
    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
      <button
        type="button"
        onClick={openPreferences}
        className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
      >
        <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Cookie Settings</span>
      </button>

      <button
        type="button"
        onClick={scrollToTop}
        className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
      >
        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Top</span>
      </button>
    </div>
  )
}

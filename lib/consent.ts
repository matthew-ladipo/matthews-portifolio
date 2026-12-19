export type ConsentState = "unset" | "accepted" | "declined"

export const CONSENT_STORAGE_KEY = "portfolio-cookie-consent"

export function parseConsentState(raw: string | null): ConsentState {
  if (raw === "accepted" || raw === "declined") {
    return raw
  }
  return "unset"
}

export function readStoredConsent(): ConsentState {
  if (typeof window === "undefined") return "unset"
  try {
    return parseConsentState(window.localStorage.getItem(CONSENT_STORAGE_KEY))
  } catch {
    return "unset"
  }
}

export function writeStoredConsent(state: Exclude<ConsentState, "unset">): void {
  if (typeof window === "undefined") return
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, state)
  } catch {
    // Ignore storage quota or private-browsing exceptions
  }
}

export function setGoogleAnalyticsDisabled(gaId: string, disabled: boolean): void {
  if (typeof window === "undefined" || !gaId) return
  const win = window as unknown as Record<string, unknown>
  win[`ga-disable-${gaId}`] = disabled

  if (disabled && typeof win.gtag === "function") {
    try {
      ;(win.gtag as (...args: unknown[]) => void)("consent", "update", {
        analytics_storage: "denied",
      })
    } catch {
      // Ignore gtag errors
    }
  }
}

export function removeAnalyticsScripts(): void {
  if (typeof document === "undefined") return
  for (const id of ["google-analytics-src", "google-analytics-init"]) {
    document.getElementById(id)?.remove()
  }
}

export function clearAnalyticsCookies(): void {
  if (typeof document === "undefined") return
  const cookies = document.cookie.split(";")
  const hostname = window.location.hostname
  const domainParts = hostname.split(".")
  const candidateDomains = [undefined, hostname]
  if (domainParts.length >= 2) {
    candidateDomains.push(`.${domainParts.slice(-2).join(".")}`)
  }

  for (const rawCookie of cookies) {
    const name = rawCookie.split("=")[0]?.trim()
    if (!name) continue
    if (name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name === "_gat") {
      for (const domain of candidateDomains) {
        const domainAttr = domain ? `; domain=${domain}` : ""
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domainAttr}; SameSite=Lax`
      }
    }
  }
}

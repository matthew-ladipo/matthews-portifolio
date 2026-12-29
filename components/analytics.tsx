"use client"

import { useEffect } from "react"
import { useConsent } from "@/components/consent-provider"
import {
  clearAnalyticsCookies,
  enableGoogleAnalytics,
  removeAnalyticsScripts,
  setGoogleAnalyticsDisabled,
} from "@/lib/consent"

/**
 * Consent-gated Google Analytics loader.
 * - Analytics stay disabled by default (unset or declined).
 * - Loads only after explicit acceptance and supports clean withdrawal + reacceptance.
 */
export function Analytics() {
  const { consent, hydrated, analyticsConfigured, gaId } = useConsent()

  useEffect(() => {
    if (!hydrated || !analyticsConfigured || !gaId) {
      return
    }

    if (consent === "accepted") {
      enableGoogleAnalytics(gaId)
      return
    }

    setGoogleAnalyticsDisabled(gaId, true)
    removeAnalyticsScripts()
    if (consent === "declined") {
      clearAnalyticsCookies()
    }
  }, [consent, hydrated, analyticsConfigured, gaId])

  return null
}

"use client"

import React, { createContext, useCallback, useContext, useEffect, useState } from "react"
import {
  clearAnalyticsCookies,
  type ConsentState,
  readStoredConsent,
  removeAnalyticsScripts,
  setGoogleAnalyticsDisabled,
  writeStoredConsent,
} from "@/lib/consent"

interface ConsentContextValue {
  consent: ConsentState
  hydrated: boolean
  analyticsConfigured: boolean
  gaId: string | null
  preferencesOpen: boolean
  acceptAnalytics: () => void
  declineAnalytics: () => void
  openPreferences: () => void
  closePreferences: () => void
}

const ConsentContext = createContext<ConsentContextValue | null>(null)

export function ConsentProvider({
  children,
  gaId = process.env.NEXT_PUBLIC_GA_ID?.trim() || null,
}: {
  children: React.ReactNode
  gaId?: string | null
}) {
  const [consent, setConsent] = useState<ConsentState>("unset")
  const [hydrated, setHydrated] = useState(false)
  const [preferencesOpen, setPreferencesOpen] = useState(false)

  const analyticsConfigured = Boolean(gaId)

  useEffect(() => {
    const stored = readStoredConsent()
    setConsent(stored)
    setHydrated(true)

    if (gaId) {
      setGoogleAnalyticsDisabled(gaId, stored !== "accepted")
    }
  }, [gaId])

  const acceptAnalytics = useCallback(() => {
    writeStoredConsent("accepted")
    setConsent("accepted")
    setPreferencesOpen(false)
    if (gaId) {
      setGoogleAnalyticsDisabled(gaId, false)
    }
  }, [gaId])

  const declineAnalytics = useCallback(() => {
    writeStoredConsent("declined")
    setConsent("declined")
    setPreferencesOpen(false)
    if (gaId) {
      setGoogleAnalyticsDisabled(gaId, true)
    }
    removeAnalyticsScripts()
    clearAnalyticsCookies()
  }, [gaId])

  const openPreferences = useCallback(() => {
    setPreferencesOpen(true)
  }, [])

  const closePreferences = useCallback(() => {
    setPreferencesOpen(false)
  }, [])

  return (
    <ConsentContext.Provider
      value={{
        consent,
        hydrated,
        analyticsConfigured,
        gaId,
        preferencesOpen,
        acceptAnalytics,
        declineAnalytics,
        openPreferences,
        closePreferences,
      }}
    >
      {children}
    </ConsentContext.Provider>
  )
}

export function useConsent() {
  const ctx = useContext(ConsentContext)
  if (!ctx) {
    throw new Error("useConsent must be used within a ConsentProvider")
  }
  return ctx
}

"use client"

import Script from "next/script"
import { useConsent } from "@/components/consent-provider"

/**
 * Consent-gated Google Analytics loader.
 * Never loads any external script unless:
 * 1) NEXT_PUBLIC_GA_ID is configured, AND
 * 2) The visitor has explicitly accepted optional analytics cookies.
 */
export function Analytics() {
  const { consent, hydrated, analyticsConfigured, gaId } = useConsent()

  if (!hydrated || !analyticsConfigured || !gaId || consent !== "accepted") {
    return null
  }

  return (
    <>
      <Script
        id="google-analytics-src"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window['ga-disable-${gaId}'] = false;
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${gaId}', { anonymize_ip: true });
        `}
      </Script>
    </>
  )
}

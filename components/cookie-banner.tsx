"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useConsent } from "@/components/consent-provider"

export function CookieBanner() {
  const {
    consent,
    hydrated,
    analyticsConfigured,
    preferencesOpen,
    acceptAnalytics,
    declineAnalytics,
    closePreferences,
  } = useConsent()

  const showBanner = hydrated && analyticsConfigured && consent === "unset" && !preferencesOpen

  return (
    <>
      {showBanner && (
        <aside
          aria-label="Privacy and cookie preferences"
          className="fixed inset-x-4 bottom-4 z-50 rounded-lg border border-border bg-card/95 p-4 shadow-lg backdrop-blur sm:left-auto sm:right-6 sm:max-w-md"
        >
          <div className="space-y-3">
            <p className="text-sm font-semibold text-foreground">Privacy preferences</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Essential storage is used for theme and privacy preferences. Optional analytics stay
              off unless you accept. Read the{" "}
              <Link
                href="/privacy-policy"
                className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button size="sm" onClick={acceptAnalytics}>
                Accept analytics
              </Button>
              <Button variant="outline" size="sm" onClick={declineAnalytics}>
                Decline
              </Button>
            </div>
          </div>
        </aside>
      )}

      <Dialog open={preferencesOpen} onOpenChange={(open) => !open && closePreferences()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Privacy &amp; Cookie Settings</DialogTitle>
            <DialogDescription>
              Manage how this website stores preferences and optional analytics.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2 text-sm">
            <div className="rounded-md border border-border bg-muted/40 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-foreground">Essential preferences</span>
                <span className="text-xs font-medium text-muted-foreground">Always active</span>
              </div>
              <p className="mt-1 text-muted-foreground">
                Remembers your light/dark theme selection and your privacy decision locally in your
                browser.
              </p>
            </div>

            <div className="rounded-md border border-border bg-muted/40 p-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-foreground">Optional analytics</span>
                <span className="text-xs font-medium text-muted-foreground">
                  {!analyticsConfigured
                    ? "Not enabled on this site"
                    : consent === "accepted"
                      ? "Accepted"
                      : "Declined"}
                </span>
              </div>
              <p className="mt-1 text-muted-foreground">
                {analyticsConfigured
                  ? "Helps measure aggregate page visits via Google Analytics. Disabled by default until accepted, and you can withdraw consent at any time."
                  : "Optional third-party analytics are not currently configured on this site."}
              </p>
            </div>
          </div>

          <DialogFooter className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            {analyticsConfigured ? (
              <>
                <Button variant="outline" onClick={declineAnalytics}>
                  Decline / Withdraw analytics
                </Button>
                <Button onClick={acceptAnalytics}>Accept analytics</Button>
              </>
            ) : (
              <Button onClick={closePreferences}>Done</Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

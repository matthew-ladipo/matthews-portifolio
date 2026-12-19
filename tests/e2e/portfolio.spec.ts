import { test, expect } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

test.describe("Portfolio core functionality, SEO, privacy & accessibility", () => {
  test("homepage renders verified identity, experience, and zero stale placeholders", async ({ page }) => {
    const gaRequests: string[] = []
    page.on("request", (req) => {
      const url = req.url()
      if (url.includes("googletagmanager.com") || url.includes("google-analytics.com")) {
        gaRequests.push(url)
      }
    })

    await page.goto("/")

    await expect(page.getByRole("heading", { level: 1, name: "Matthew Ladipo" })).toBeVisible()
    await expect(page.getByText("Full-Stack Software Engineer & IT Lead").first()).toBeVisible()
    await expect(page.getByText("VAVA Group").first()).toBeVisible()

    const bodyText = await page.locator("body").innerText()
    expect(bodyText).not.toContain("Superbase")
    expect(bodyText).not.toContain("Millennium Estate")
    expect(bodyText).not.toContain("Jane Developer")
    expect(bodyText).not.toContain("Content will be shown through the filtered projects")

    // Zero optional GA requests without explicit consent
    expect(gaRequests).toHaveLength(0)

    // Canonical URL uses production domain
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href")
    expect(canonical).toBe("https://www.matthewtech.site")
  })

  test("project category filters work via click and keyboard navigation", async ({ page }) => {
    await page.goto("/")

    const allTab = page.getByRole("tab", { name: /All Work/i })
    const webTab = page.getByRole("tab", { name: /^Web/i })
    const mobileTab = page.getByRole("tab", { name: /^Mobile/i })
    const backendTab = page.getByRole("tab", { name: /Backend & Integrations/i })

    await expect(allTab).toHaveAttribute("aria-selected", "true")
    const allCount = await page.locator("#projects-panel article").count()
    expect(allCount).toBe(6)

    await mobileTab.click()
    await expect(mobileTab).toHaveAttribute("aria-selected", "true")
    await expect(page.locator("#projects-panel article")).toHaveCount(1)
    await expect(
      page.locator("#projects-panel").getByText("Mobile Commerce & Loyalty Application")
    ).toBeVisible()

    // Keyboard navigation from Mobile -> Backend & Integrations -> All Work
    await mobileTab.focus()
    await page.keyboard.press("ArrowRight")
    await expect(backendTab).toHaveAttribute("aria-selected", "true")
    expect(await page.locator("#projects-panel article").count()).toBe(4)

    await page.keyboard.press("Home")
    await expect(allTab).toHaveAttribute("aria-selected", "true")
    await expect(page.locator("#projects-panel article")).toHaveCount(6)

    await webTab.click()
    await expect(page.locator("#projects-panel article")).toHaveCount(5)
  })

  test("published project pages resolve, drafts & unknown slugs return 404, obsolete CV is not served", async ({
    page,
    request,
  }) => {
    const publishedRes = await page.goto("/projects/mobile-commerce-loyalty-platform")
    expect(publishedRes?.status()).toBe(200)
    await expect(
      page.getByRole("heading", { level: 1, name: "Mobile Commerce & Loyalty Application" })
    ).toBeVisible()
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href")
    expect(canonical).toBe(
      "https://www.matthewtech.site/projects/mobile-commerce-loyalty-platform"
    )

    // Draft project must 404
    const draftRes = await request.get("/projects/vava-prime-mobile-app")
    expect(draftRes.status()).toBe(404)

    // Unknown project must 404
    const unknownProjectRes = await request.get("/projects/does-not-exist")
    expect(unknownProjectRes.status()).toBe(404)

    // Obsolete CV PDF must not be served unintentionally
    const staleCvRes = await request.get("/Ladipo-Matthew-cv.pdf")
    expect(staleCvRes.status()).toBe(404)
  })

  test("blog index is honest and retired mock blog slugs return 404", async ({ page, request }) => {
    const blogRes = await page.goto("/blog")
    expect(blogRes?.status()).toBe(200)
    await expect(page.getByRole("heading", { level: 1, name: "Engineering Notes" })).toBeVisible()
    await expect(page.getByText("Articles currently in progress")).toBeVisible()

    for (const slug of ["optimize-react-app", "nodejs-express-api", "modern-css-techniques", "unknown"]) {
      const res = await request.get(`/blog/${slug}`)
      expect(res.status()).toBe(404)
    }
  })

  test("sitemap and robots reference canonical production domain and exclude drafts", async ({
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt")
    expect(robotsRes.status()).toBe(200)
    const robotsText = await robotsRes.text()
    expect(robotsText).toContain("https://www.matthewtech.site/sitemap.xml")
    expect(robotsText).not.toContain("matthewladipo.dev")

    const sitemapRes = await request.get("/sitemap.xml")
    expect(sitemapRes.status()).toBe(200)
    const sitemapXml = await sitemapRes.text()
    expect(sitemapXml).toContain("https://www.matthewtech.site/")
    expect(sitemapXml).toContain("https://www.matthewtech.site/projects/mobile-commerce-loyalty-platform")
    expect(sitemapXml).not.toContain("matthewladipo.dev")
    expect(sitemapXml).not.toContain("vava-prime-mobile-app")
  })

  test("contact form validates client-side, preserves input on failure, and handles mocked success", async ({
    page,
  }) => {
    await page.goto("/")

    // Invalid submission shows inline error
    await page.getByRole("button", { name: "Send Message" }).click()
    await expect(page.locator('form [role="alert"]')).toContainText(
      "Please correct the highlighted fields"
    )

    // Fill valid form
    await page.getByLabel("Name", { exact: true }).fill("Grace Hopper")
    await page.getByLabel("Email", { exact: true }).fill("grace@example.com")
    await page.getByLabel("Subject", { exact: true }).fill("Architecture review")
    await page
      .getByLabel("Message", { exact: true })
      .fill("Testing form submission flow and verifying input preservation on error.")

    // Mock server error -> inputs preserved
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 502,
        contentType: "application/json",
        body: JSON.stringify({ message: "Simulated provider failure." }),
      })
    })

    await page.getByRole("button", { name: "Send Message" }).click()
    await expect(page.locator('form [role="alert"]')).toContainText("Simulated provider failure.")
    await expect(page.getByLabel("Name")).toHaveValue("Grace Hopper")

    // Mock server success -> status announced and inputs cleared
    await page.unroute("**/api/contact")
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          message: "Your message has been received and accepted for delivery.",
          requestId: "test-req-1",
        }),
      })
    })

    await page.getByRole("button", { name: "Send Message" }).click()
    await expect(page.locator('form [role="status"]')).toContainText("accepted for delivery")
    await expect(page.getByLabel("Name")).toHaveValue("")
  })

  test("cookie consent gates Google Analytics across unset, declined, accepted, and withdrawal states", async ({
    page,
  }) => {
    const gaRequests: string[] = []
    await page.route("**/*googletagmanager.com/**", async (route) => {
      gaRequests.push(route.request().url())
      await route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
    })
    await page.route("**/*google-analytics.com/**", async (route) => {
      gaRequests.push(route.request().url())
      await route.fulfill({ status: 200, contentType: "application/javascript", body: "" })
    })

    // 1. Unset: zero GA requests
    await page.goto("/")
    await page.waitForTimeout(300)
    expect(gaRequests).toHaveLength(0)

    const banner = page.getByRole("complementary", { name: "Privacy and cookie preferences" })
    const bannerVisible = await banner.isVisible()

    if (bannerVisible) {
      // 2. Declined: banner closes, zero GA requests
      await banner.getByRole("button", { name: "Decline" }).click()
      await expect(banner).toBeHidden()
      await page.reload()
      await page.waitForTimeout(300)
      expect(gaRequests).toHaveLength(0)

      // 3. Accepted via Cookie Settings: GA script loads
      await page.getByRole("button", { name: "Cookie Settings" }).click()
      await page.getByRole("dialog").getByRole("button", { name: "Accept analytics" }).click()
      await expect.poll(() => gaRequests.length).toBeGreaterThan(0)

      // 4. Withdrawal via Cookie Settings: ga-disable flag set & localStorage declined
      await page.getByRole("button", { name: "Cookie Settings" }).click()
      await page
        .getByRole("dialog")
        .getByRole("button", { name: "Decline / Withdraw analytics" })
        .click()

      const consentState = await page.evaluate(() => ({
        stored: localStorage.getItem("portfolio-cookie-consent"),
        gaScriptExists: Boolean(document.getElementById("google-analytics-src")),
        gaDisabledFlags: Object.entries(window as unknown as Record<string, unknown>)
          .filter(([k]) => k.startsWith("ga-disable-"))
          .map(([, v]) => v),
      }))

      expect(consentState.stored).toBe("declined")
      expect(consentState.gaScriptExists).toBe(false)
      expect(consentState.gaDisabledFlags).toContain(true)
    } else {
      // GA unconfigured path: settings dialog confirms analytics not enabled
      await page.getByRole("button", { name: "Cookie Settings" }).click()
      await expect(page.getByText("Not enabled on this site")).toBeVisible()
      await page.keyboard.press("Escape")
    }
  })

  test("cookie settings modal opens from footer and mobile menu toggles via keyboard", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto("/")

    const menuButton = page.getByRole("button", { name: "Open navigation menu" })
    await menuButton.click()
    await expect(page.locator("#mobile-navigation")).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(page.locator("#mobile-navigation")).toBeHidden()

    await page.getByRole("button", { name: "Cookie Settings" }).click()
    await expect(page.getByRole("dialog")).toBeVisible()
    await expect(page.getByText("Privacy & Cookie Settings")).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(page.getByRole("dialog")).toBeHidden()
  })

  test("zero horizontal overflow across 320, 375, 768, 1024, and 1440px in light and dark themes", async ({
    page,
  }) => {
    const widths = [320, 375, 768, 1024, 1440]

    for (const theme of ["light", "dark"] as const) {
      for (const width of widths) {
        await page.setViewportSize({ width, height: 812 })
        await page.goto("/")
        await page.evaluate((t) => {
          localStorage.setItem("theme", t)
          document.documentElement.classList.toggle("dark", t === "dark")
        }, theme)
        await page.waitForTimeout(100)

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }))

        expect(
          overflow.scrollWidth,
          `Horizontal overflow at ${width}px (${theme}): scrollWidth=${overflow.scrollWidth}, clientWidth=${overflow.clientWidth}`
        ).toBeLessThanOrEqual(overflow.clientWidth)
      }
    }
  })

  test("passes automated axe-core WCAG 2.2 AA scan across key routes in light and dark themes", async ({
    page,
  }) => {
    const routes = [
      "/",
      "/projects",
      "/projects/mobile-commerce-loyalty-platform",
      "/blog",
      "/privacy-policy",
      "/terms",
    ]

    for (const theme of ["light", "dark"] as const) {
      for (const route of routes) {
        await page.goto(route)
        await page.evaluate((t) => {
          localStorage.setItem("theme", t)
          document.documentElement.classList.toggle("dark", t === "dark")
        }, theme)
        await page.waitForTimeout(150)

        const results = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze()

        const blocking = results.violations.filter(
          (v) => v.impact === "critical" || v.impact === "serious"
        )

        expect(
          blocking,
          `Accessibility violations on ${route} (${theme}): ${JSON.stringify(
            blocking.map((v) => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length })),
            null,
            2
          )}`
        ).toHaveLength(0)
      }
    }
  })
})

# Matthew Ladipo — Portfolio Codebase Audit & Coding Agent Brief

**Review date:** 19 December 2026  
**Target:** https://www.matthewtech.site/  
**Source:** `matthews-portifolio-main.zip`, archive commit marker `735b702a4b7faa9a9ea7eed982949809dd747cb5`.

## 1. Objective and scope

Act as a senior full-stack engineer, product designer and QA engineer. Revamp the existing portfolio into a credible, fast, professional engineering portfolio for Matthew Ladipo's current full-stack and IT leadership experience. Implement the changes in the repository, not just a mockup or another proposal. Preserve functional behavior, existing domain, useful URLs and the existing deployment integration. Use the current Next.js App Router, TypeScript, Tailwind CSS and shadcn/Radix primitives where appropriate. No new framework, CMS, authentication system, paid service or database is required for this portfolio without explicit approval.

**Current assessment:** Live portfolio: 5.5/10 (subjective recruiter/design review); source quality: 4.5/10 (static review, not a measured build score). The component boundaries and existing contact route are worth retaining, but incomplete features, wrong data, disabled build checks, and a generic presentation justify a substantial refactor.

**Authority:** The user requested a full modification brief for their coding agent. Do not deploy, change hosting/domain settings, purchase services, or publish company-confidential materials without approval. Do not fabricate projects, outcomes, job dates, years of experience, testimonials, views, or users. This brief is a plan for the agent to execute and verify, not evidence that the modifications were already performed.

## 2. Verified source findings and priorities

| ID | Priority | Source evidence | Required resolution |
|---|---|---|---|
| A01 | P0 | `components/projects.tsx`: filtering logic exists, but card grid renders only in `TabsContent value="all"`; every other panel is placeholder text. Reproduced on live site. | Render a reusable grid per active category (or accessible filter controls); include meaningful empty states and test every category. |
| A02 | P0 | Same file: six images all use `/Hardware.png`; countries API and lecture repository both have unrelated task management copy; lecture repository points to `task-api`; freelance site points to movie-app. | Verify each title, actual stack, links and role. Replace generic images with approved product evidence or a text-only card. Hide unverified links, not fabricated replacements. |
| A03 | P0 | `components/experience.tsx`, `hero.tsx`, `about.tsx`: Xpertech labeled current, no VAVA role, generic hero, Superbase typo, no mobile engineering grouping. | Reconcile employment chronology with Matthew's approved current CV; lead with current IT/software development lead position. |
| A04 | P0 | `app/api/contact/route.ts`: awaits Resend but ignores its returned `error` and `data`; returns success regardless of returned provider error. | Check provider result and message ID; return success only when accepted; distinguish bad input, configuration, throttling and provider failure; don't equate accepted with delivered. |
| A05 | P0 | Same handler interpolates user-controlled name/email/subject/message into HTML without escaping; no maximum sizes, rate limiting or content-size cap. Honeypot only. | Prefer plain-text payload or HTML-escape all untrusted values. Shared schema validation, enforce byte and field limits, reject malformed JSON, persistent/platform-appropriate abuse controls, safe logging. |
| A06 | P0 | `components/analytics.tsx` loads GA if its env ID exists, independent of local consent stored by `cookie-banner.tsx`. | Default analytics off; mount only on affirmative consent; decline must cause no analytics request; allow preference changes and implement withdrawal. If analytics is unnecessary disable it. |
| A07 | P0 | `next.config.mjs`: `eslint.ignoreDuringBuilds: true`, `typescript.ignoreBuildErrors: true`; no ESLint config/dependency obvious, no tests or CI in archive. | Remove bypasses; establish compatible ESLint and strict typecheck, tests, build gating. Fix errors rather than suppressing them. |
| A08 | P0 | `package.json` and pnpm lock specify Next 15.5.18 while npm lock specifies/resolves Next 15.2.4. Two lockfiles are committed; pnpm declared 10.15.0. | Confirm actual deployment package manager; choose a single supported package manager (prefer declared pnpm if consistent with deploy), align engine and lockfile, audit installed dependencies, test fresh reproducible install. |
| A09 | P1 | `app/layout.tsx`, `app/robots.ts`, `app/sitemap.ts` reference matthewladipo.dev instead of matthewtech.site. Root canonical is inherited by subpages unless overridden. Sitemap omits blog routes. | Centralize canonical production origin and generate route-specific canonicals, OG and sitemap from published data. |
| A10 | P1 | `components/blog.tsx`, `app/blog/[slug]/page.tsx`, `components/related-posts.tsx`: three conflicting datasets, inconsistent titles/dates/slugs, placeholder authors, hardcoded views and read time, EduRepo metadata, View All Articles href="#". Related posts point to unmatched modern-css-techniques and ignore currentPostId. | Create a single typed published-content source; real /blog index, correct metadata, only verified articles; derive read time, related posts, dates/slug. Remove artificial metrics. |
| A11 | P1 | `components/comments-section.tsx` only uses React local state; posts vanish on reload; postId unused. | Remove commenting for initial release unless real persistence/moderation is approved. Don't present temporary state as a published comment. |
| A12 | P1 | `components/share-buttons.tsx` falls back to localhost in published shares when env missing. `app/blog/[slug]/page.tsx` types params synchronously; verify compatibility with installed Next and use awaited params where required by generated route types. | Share canonical public URLs, safe external links, correct route signatures. |
| A13 | P1 | `app/page.tsx` globally declares "use client", putting imported homepage tree in client graph. `components/hero.tsx` uses h-screen and staged reveal; duplicate back-to-top buttons and smooth motion without a reduced-motion alternative. | Keep pages and static content server-rendered; isolate controls as small client components. Header/nav, skip link, responsive hero, no clipping and reduced motion support. |
| A14 | P1 | `next.config.mjs` images unoptimized globally; project images lack responsive sizes; blog uses third-party hotlinks; two font families including five Poppins weights. | Optimize approved local assets and responsive sizes; whitelist any required remote source instead of blanket disable; reduce font weights/families and motion cost. |
| A15 | P1 | `public/Ladipo-Matthew-cv.pdf` exists but isn't linked and is stale. PDF and portfolio disagree on employment dates, certification date, titles and links. | Obtain approved current public résumé, replace old PDF, verify download and remove unnecessary personal address/PII. Do not infer corrected dates. |
| A16 | P2 | `package.json` has 60 direct runtime dependencies, an unused-looking MongoDB module (no imports found outside its own file), Prisma client and a seed script targeting absent `prisma/seed.ts`; duplicate UI hooks/styles and many unused UI modules; README minimally populated and UTF-16. | Remove dead code/deps only after reference/build checks. Consolidate hooks/themes/styles. UTF-8 setup README, .env.example with placeholders and ignore exception, actual scripts. |
| A17 | P2 | `middleware.ts` redirects HTTPS based solely on forwarded-proto and excludes API. Actual reverse proxy behavior unknown. | Confirm host/platform HTTPS enforcement and canonical redirects, avoid loops in preview/local, secure transport and headers consistently. |
| A18 | P2 | Article/policy pages use prose classes but Tailwind config lacks typography plugin; nested Link/Button in blog navigation; some controls lack durable labels; mobile viewport and contrast not yet validated. | Use valid semantic markup, accessible forms/nav, correct prose styling and test WCAG 2.2 AA practices. |

Resend SDK reference for A04: https://resend.com/nodejs/ (official example checks returned error). Verify framework and dependency-specific behavior from installed versions and official docs before changing them.

## 3. Implementation order

### Phase 0 — Baseline and safety
- Read repository instructions, inspect current branch, status, recent commits, CI and hosting config. Preserve unrelated working-tree changes. Create a feature branch/checkpoint.
- Confirm package manager currently used by deployment, runtime and environment variable names. Archive shows pnpm 10.15.0 and conflicting npm lock; do not blindly upgrade all packages or install latest major.
- Run fresh frozen install and baseline typecheck, lint and build. Write down exact failures; never label a skipped check successful.
- Keep secrets server-side: RESEND_API_KEY, EMAIL_RECEIVER, RESEND_FROM_EMAIL. NEXT_PUBLIC_GA_ID optional, NEXT_PUBLIC_SITE_URL public if needed. .env.example contains names and placeholders only. Do not introduce a database for content.
- Use package audit / current official advisories and resolve compatible security fixes. No production API calls in automated tests.

### Phase 1 — Content model and identity
- Single typed profile configuration (e.g., content/profile.ts), experience records, skills groups, projects and blog records. Avoid repeating contact info or career data across components and metadata. Use local data/Markdown with validation; no CMS required. Keep existing useful routes with redirects for any renamed published slug.
- Confirmed current role: IT/software development lead at VAVA Group, started 24 June 2026. Suggested public display: June 2026–Present. Confirm exact formal job title with Matthew before publish; do not infer end dates for Xpertech/Bincom or freelancing. Existing PDF is not authoritative for current details. Verify Touch and Pay date conflict (site 2022 vs bundled CV Sep 2023–Feb 2024), LASU certification discrepancy, and all employment dates.
- Suggested hero headline: "Full-Stack Software Engineer & IT Lead". Supporting copy: "I build web and mobile applications, integrate business systems, and lead technology initiatives that solve real operational challenges." Use Matthew Ladipo consistently. Add "Explore my work" and "View résumé" only when the approved PDF exists, and a contact action. Do not claim availability, remote preference, seniority, or years of experience without confirmation.
- Prioritize proven frontend (React, Next.js, TypeScript), backend (PHP/Laravel, Node.js/Express, Django), mobile (React Native/Expo), integrations (REST, WooCommerce, payments), data and deployment (MySQL/MongoDB, Git, Cloudways, Docker) according to verified experience. Keep C#/ASP.NET, PostgreSQL etc. only if supported by CV or projects; separate learning from proven skills. Prisma is an ORM, Supabase is correctly spelled. Do not add proficiency scores.

### Phase 2 — Design system and information architecture
Design a visually distinct, premium, restrained engineering portfolio. Suggested artistic direction (not previously mandated): editorial monochrome with one blue accent, warm white/charcoal surfaces, generous but purposeful whitespace, clear headings, subtle borders and real project photography/screenshots. Preserve both themes and the system setting. Avoid gratuitous badges, gradients, repeated text, generic circuit boards, excessive animations, floating gimmicks, artificial counters and meaningless charts.

Suggested home reading order:
1. Sticky compact header (name/logo, Work, Experience, About, Writing if published, Contact, theme toggle); keyboard/mobile navigation and skip-to-main.
2. Hero with clear role, value proposition, genuine approved portrait if available, résumé/work links. Do not fill an entire viewport with empty space.
3. Featured work — 3–5 strong case studies, differentiated visuals, role and problem solved, tech stack and result only where verified.
4. Experience — current role first, readable dates, responsibilities demonstrating ownership and team collaboration.
5. About and technical capabilities — fewer, better-organized categories supported by project evidence.
6. Education and credentials — accurate and compact.
7. Writing — real article previews (omit section if no approved posts).
8. Contact and footer — obvious contact, privacy preferences, policy links; no residential address; public contact details only.

Use reusable layout primitives, design tokens in app/globals.css, consistent responsive max-width and spacing. Ensure content is readable and functional without JavaScript where practical. Use CSS layout and minor transitions first; respect prefers-reduced-motion globally and in any retained motion effects. Avoid motion that hides critical content.

### Phase 3 — Work / project detail routes
Suggested architecture:
- `content/projects.ts` typed records with stable slug, title, short summary, categories, technologies, role, scope, status, public visibility, approved images/alt text, problem, architecture summary, contribution, outcome, optional links.
- `components/projects.tsx`, `components/project-card.tsx`, `app/projects/page.tsx`, `app/projects/[slug]/page.tsx`. Render only published records; unknown slug -> notFound; retain #projects on homepage.
- One shared project data set drives UI, filters, detail pages, metadata and sitemap. No placeholder text or fake source URLs.
- Suggested filters: All, Web, Mobile, Backend/Integrations; categories can overlap. Existing Frontend/Backend/Full-Stack labels may be retained if supported by records. Implement keyboard and screen-reader behavior. If category empty, show a clear empty state and return to All.
- Case studies show actual role, problem, architecture at a safe high level, implementation challenges, outcome, stack and screenshots. Public demos and repos optional; private projects can say source not public. Never include secrets, production internals, customer data or company-confidential details. Use approved product screenshots; if unavailable, publish a discreet text-first case study or keep it draft. No fabricated mock screenshot presented as product evidence.

Candidate projects (verify status, role, public rights, URLs, and details before publishing):
| Candidate | Safe positioning | Verify before public release |
|---|---|---|
| VAVA Furniture Loyalty App | Commerce and loyalty app revamp; React Native/Expo; WordPress/WooCommerce REST integration. | Actual released build, approved imagery, loyalty features completed vs pending. |
| VAVA Prime Mobile App | Shopping experience and mobile sign-in integration; Expo, WooCommerce and REST. | Approved public store/demo links and screenshots. |
| Mobile commerce integration | Authentication/session management, profile and addresses, checkout and payment integration on custom mobile APIs. | Permission; keep internal security configurations out; describe work accurately. |
| WooCommerce Discount Manager | Custom WordPress plugin for automated promotion pricing at checkout. | Confirm final release/deployment status and approved scope without private rules. |
| E-commerce infrastructure | Production monitoring, performance diagnostics and reliability work. | Permission; use only verifiable outcomes, no private logs, server identifiers or invented metrics. |
| Departmental Lecture Repository System | Role-based educational content platform; Next.js, Express, MongoDB. | Actual repo/demo URL, complete feature list and screenshots. |
| Earlier work/projects | Xpertech, Touch and Pay, client work, REST Countries, React store. | Correct title, dates, stack, description, repository links, ownership. |

Do not represent delivery system/CRM proposals, unresolved loyalty profile enrollment, or unfinished integrations as completed production launches. No invented performance improvement or transaction counts.

### Phase 4 — Writing and content
- `content/posts.ts` or trusted local Markdown source; define published/draft status, slug, actual authorship/date, summary, approved hero asset, body/tags. Only publish content actually approved by Matthew. Do not rename mock authors to Matthew and claim he wrote them. Remove fake views.
- /blog index and /blog/[slug] derived from same records; stable existing published pathways where valid. Related articles exclude current and link only to existing published posts.
- Correct metadata, canonical share URL, title/date consistency, accessible Markdown styling, heading/TOC IDs generated consistently including duplicates, accurate read time from content, back to actual /blog index.
- Remove temporary comments UI rather than introducing unnecessary backend, unless user explicitly requests a real moderated system.
- Suggested future topics (draft only): production e-commerce performance diagnosis, REST integration for mobile commerce, checkout reliability, working with legacy platforms. Verify content and employer approval.

### Phase 5 — Contact and privacy
- Keep /api/contact and existing Resend service. Reuse Zod already present, validate server and client consistently, reject invalid types/body/media, control characters in header fields, honeypot and oversized requests; enforce documented conservative caps as engineering defaults (adjustable; e.g., name 100, email 254, subject 200, message 4000 characters and 16 KiB request body).
- Server-configured recipient/sender only; require verified sender in production instead of silently falling back to onboarding address. Plain-text message or escaped HTML. Set reply-to only to validated user email. Reject invalid/over-limit inputs before calling provider.
- Return appropriate HTTP 400/413/415/429/503/502 etc. as applicable; do not leak config, provider internals or secrets. On provider response, require no error and valid returned acceptance identifier; handle exceptions and timeouts. Don't log full personal message/email, use sanitized correlation info.
- Serverless-safe rate limit using existing hosting capability if supported; choose no paid service without approval. Never claim in-memory limiter is globally effective; if adequate abuse control cannot be enabled, flag rollout blocker or disable form in favor of mailto until approved. Avoid repeated submissions, preserve entered values on failure, communicate clear accessible status. Test with mock sender; real delivery test only to approved recipient/environment.
- Consent: shared preference state read before GA is enabled; no optional script/request on unset or declined, immediate acceptance updates, settings link to revisit/withdraw and properly disable tracking. Keep no analytics if not configured; no additional trackers. Ensure policy describes actual data handling and third parties, not fictitious compliance guarantees. Get privacy text reviewed by owner before launch.

### Phase 6 — SEO, accessibility, performance & maintainability
- Single site origin: https://www.matthewtech.site (confirm redirect winner against host config). Use absolute production canonical URLs, unique metadata for pages, OG assets with actual dimensions, Person structured data based on verified public details, sitemap includes published work/blog and existing policies; correct robots host/sitemap. Share URLs never localhost in production.
- Remove unnecessary global client boundary; keep server components for home/content; only stateful UI uses client. Keep metadata server-side. Verify static generation appropriate for local records and contact route remains server-rendered.
- Responsive images with explicit sizes, accurate alt, optimize local WebP/AVIF if beneficial. Only above-fold LCP asset prioritized. Avoid external hotlink permissions and use scoped image config where needed. Use proper font fallbacks and minimize font/JS loads.
- Semantic main/header/footer, h1 hierarchy, keyboard accessible filters/dropdown/dialog/forms, focus rings, contrast in both themes, label/aria/status feedback, nav anchors and scroll offset, 320px+ no horizontal overflow, reduced motion. Avoid nested interactive elements. Correct footer server/client event boundary once root is server component.
- Remove unused database modules/dependencies/scripts/styles/shadcn components only after reference search and production build. Keep one hook source; do not indiscriminately remove needed UI. Set project/package branding, single lockfile, consistent runtime config, test/lint/typecheck scripts. Document preview deployment, required environment variables, content updates, rollback and security limitations.

## 4. Test matrix / definition of done
All checks must run against the branch being delivered. Provide outputs and actual results, not checkmarks for unrun tests.

| Area | Acceptance criterion |
|---|---|
| Install | Fresh install via selected frozen lock succeeds on deployment runtime; no manifest mismatch. |
| Quality | Strict TypeScript check, ESLint, automated tests and production build all succeed with bypasses removed. No ignored real typing/lint errors. |
| Homepage | Verified current title/job, clear CTA, working mobile navigation, unique genuine featured work; no stale placeholders. |
| Filters | Every category lists only matching records; All shows all published records; empty state and keyboard navigation work. |
| Project pages | Every published slug resolves; unknown slug returns 404; no dead demo/source links; no draft leaks. |
| Blog | All published cards, index, related links and routes agree; unknown slug 404; no mock names, counters or pretend comments. |
| Contact | Invalid body/type/size, invalid email, honeypot, rate-limit, missing config, provider-returned error, thrown errors and success all tested; unauthorized recipient cannot be supplied; input markup safely handled. No duplicate requests, no real customer data. |
| Privacy | GA unconfigured, unanswered, declined, accepted and withdrawal cases tested. Decline/unset => no optional GA requests. |
| SEO | Production-domain canonical on each index/detail/legal route; sitemap includes real published URLs; OG and robots correct; preview does not pollute index. |
| Accessibility | Keyboard-only walkthrough, focus, headings, accessible labels/status, reduced motion and contrast check; automated axe scan (no serious/critical issues as target). |
| Responsive | Screenshot and inspect at 320, 375, 768, 1024 and 1440 CSS px in light/dark; no clipping, overlap, unreadable text or page overflow. |
| Performance | Run Lighthouse on production-mode preview and report measured mobile/desktop values. Suggested goals: performance >=90, SEO/accessibility >=95 (targets, not guaranteed); explain exceptions. |
| Résumé | Approved revised public PDF opens/downloads; profile/experience matches résumé, obsolete private CV not served unintentionally. |
| Security & release | Dependency audit and review of headers, validation, logs and env exposure; record unresolved issues. Preview smoke test, owner reviews evidence, production rollout only with approval and rollback plan. |

Suggested scripts (create them if absent, ensure underlying dependencies/config present):
```sh
pnpm install --frozen-lockfile
pnpm run typecheck
pnpm run lint
pnpm run test
pnpm run build
pnpm run test:e2e
```
Adapt to verified package manager; setup unit/integration and smoke/E2E tests (e.g. Vitest or Node test runner and Playwright) with minimum useful dependencies. Check exact dependency versions before adding tests. Document commands for starting a local preview. No production changes or test emails without authorization.

## 5. Required handover from coding agent
1. Source changes committed to feature branch, concise summary and changed-file list.
2. Before/after screenshots for desktop and mobile and both themes.
3. Actual check outputs including build, lint, typecheck, tests, audits and Lighthouse.
4. Explicit list of remaining blockers, assets and verified content needed from Matthew.
5. Preview URL if already supported and authorized; otherwise local review instructions. Rollback plan.
6. Ask for approval only when a consequential decision is needed. Batch remaining questions instead of interrupting for every minor styling decision. Do not publish until owner reviews final content.

## 6. Inputs to obtain before launch
- Current approved résumé (update/replace the bundled stale PDF) and exact employment dates/titles.
- Permission to publish VAVA work, approved screenshots/branding, and any public app links.
- Verified DLRS, freelance and older project repository/demo links; actual project descriptions.
- Authored or approved blog posts (or permission to hide unavailable blog content).
- Confirm existing deployment's package manager/runtime, verified Resend sender/recipient, abuse protection and optional analytics policy. No need to share secrets in chat.

## 7. Audit limitations
The uploaded snapshot was inspected statically, compared with observed desktop live portfolio, and its lockfiles and embedded PDF examined. The pnpm frozen offline install attempt could not complete because dependency metadata was missing from the local cache (ERR_PNPM_NO_OFFLINE_META); no dependency audit, clean build, mobile E2E test or live email send was completed. Existing production environment, service credentials, hosting and deployed commit have not been verified. Security findings identify code risks, not evidence of a successful attack. The recommendations are prioritized proposals, and success requires the acceptance tests above.

**Agent instruction:** Start with the existing repository immediately; execute Phase 0–6, run the test matrix, fix failures and return the handover. Where content or images require owner approval, keep them draft or use honest text-only presentation. Do not wait for every asset before beginning code, architecture and functional repairs.

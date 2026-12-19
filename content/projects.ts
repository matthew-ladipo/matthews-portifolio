export type ProjectCategory = "web" | "mobile" | "backend"
export type ProjectFilter = "all" | ProjectCategory

export interface ProjectImage {
  src: string
  alt: string
  width: number
  height: number
}

export interface ProjectRecord {
  slug: string
  title: string
  shortSummary: string
  categories: ProjectCategory[]
  technologies: string[]
  role: string
  scope: string
  status: "published" | "draft"
  featured: boolean
  order: number
  visibilityLabel: string
  image?: ProjectImage
  problem: string
  architectureSummary: string
  contribution: string[]
  outcome: string
  liveUrl?: string
  repoUrl?: string
}

export const PROJECT_FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: "all", label: "All Work" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "backend", label: "Backend & Integrations" },
]

export const projects: ProjectRecord[] = [
  {
    slug: "mobile-commerce-loyalty-platform",
    title: "Mobile Commerce & Loyalty Application",
    shortSummary:
      "Cross-platform mobile shopping and loyalty experience built with React Native and Expo, integrated with WordPress and WooCommerce REST APIs.",
    categories: ["mobile", "backend"],
    technologies: ["React Native", "Expo", "TypeScript", "WordPress", "WooCommerce REST API"],
    role: "IT & Software Development Lead",
    scope: "Mobile Architecture & Commerce API Integration",
    status: "published",
    featured: true,
    order: 1,
    visibilityLabel: "Private repository · High-level summary",
    problem:
      "Retail customers needed a faster mobile shopping flow with account continuity, address management, and loyalty participation connected directly to an existing WooCommerce catalog without duplicating store operations.",
    architectureSummary:
      "A React Native (Expo) mobile client communicates with custom and standard WordPress/WooCommerce REST endpoints for product discovery, customer authentication, session handling, saved addresses, and checkout workflows.",
    contribution: [
      "Led mobile application revamp using React Native and Expo with structured navigation and reusable UI primitives.",
      "Integrated customer authentication, profile/address management, cart state, and checkout flows against WooCommerce REST APIs.",
      "Coordinated phased rollout priorities so catalog and checkout flows remain aligned with live storefront operations.",
    ],
    outcome:
      "Established a maintainable mobile commerce architecture integrated directly with existing WooCommerce product and order workflows, with loyalty capabilities scoped for phased delivery.",
  },
  {
    slug: "woocommerce-promotion-engine",
    title: "WooCommerce Automated Promotion Plugin",
    shortSummary:
      "Custom WordPress and WooCommerce plugin designed to automate structured promotional pricing rules cleanly during cart and checkout.",
    categories: ["backend", "web"],
    technologies: ["PHP", "WordPress", "WooCommerce Hooks", "MySQL"],
    role: "Lead Developer",
    scope: "Custom E-Commerce Plugin Engineering",
    status: "published",
    featured: true,
    order: 2,
    visibilityLabel: "Private repository · High-level summary",
    problem:
      "Manual coupon management and ad-hoc discount configurations created operational friction during seasonal campaigns and increased the risk of inconsistent cart pricing.",
    architectureSummary:
      "Built as a self-contained WordPress plugin hooking into WooCommerce cart calculation and pricing lifecycle events, keeping promotional rule definitions isolated from theme code and core platform files.",
    contribution: [
      "Designed modular PHP plugin structure following WordPress hook conventions for predictable cart and checkout evaluation.",
      "Implemented rule validation and safe fallback handling to avoid conflicting discounts or unexpected checkout errors.",
      "Documented operational controls so commercial teams can manage promotions without editing theme templates.",
    ],
    outcome:
      "Replaced error-prone manual pricing workarounds with an isolated, maintainable promotion layer integrated cleanly into the WooCommerce checkout lifecycle.",
  },
  {
    slug: "ecommerce-platform-reliability",
    title: "E-Commerce Platform Performance & Reliability",
    shortSummary:
      "Production diagnostics, monitoring setup, and reliability engineering across a live WordPress/WooCommerce storefront and API layer.",
    categories: ["backend", "web"],
    technologies: ["WordPress", "WooCommerce", "PHP", "MySQL", "Cloudways", "REST APIs"],
    role: "IT & Software Development Lead",
    scope: "Diagnostics, Performance & Operational Reliability",
    status: "published",
    featured: true,
    order: 3,
    visibilityLabel: "Internal operations · High-level summary",
    problem:
      "Live e-commerce storefronts accumulate plugin overhead, slow database queries, and brittle integration paths that degrade browsing speed and checkout reliability under real traffic.",
    architectureSummary:
      "Combined structured production diagnostics, query and hook profiling, asset hygiene, and deployment discipline on managed cloud hosting to isolate root causes before applying targeted fixes.",
    contribution: [
      "Investigated live storefront bottlenecks across theme rendering, plugin hooks, and database queries.",
      "Standardized change verification and rollback habits before releasing plugin or API updates.",
      "Hardened integration error handling between storefront services and connected mobile clients.",
    ],
    outcome:
      "Improved operational visibility and release stability across storefront and API workflows while preserving live business continuity.",
  },
  {
    slug: "departmental-lecture-repository",
    title: "Departmental Lecture Repository System",
    shortSummary:
      "Role-based academic content platform built with Next.js, Express, and MongoDB for organizing, publishing, and accessing departmental course materials.",
    categories: ["web", "backend"],
    technologies: ["Next.js", "React", "Node.js", "Express", "MongoDB"],
    role: "Full-Stack Developer",
    scope: "Full-Stack Web Application & Role-Based Access",
    status: "published",
    featured: true,
    order: 4,
    visibilityLabel: "Repository link pending verification",
    problem:
      "Departmental lecture notes and study resources are often scattered across messaging groups and personal drives, making it difficult for students to locate current course materials reliably.",
    architectureSummary:
      "A Next.js frontend paired with an Express REST API and MongoDB document store modeling courses, levels, uploaded resources, and role-based permissions separating administrative publishing from student access.",
    contribution: [
      "Designed document schemas for courses, academic levels, and lecture materials in MongoDB.",
      "Implemented REST API endpoints in Express with authentication and role-based access controls.",
      "Built a structured Next.js interface for browsing and filtering materials by course and level.",
    ],
    outcome:
      "Delivered a centralized, role-structured repository workflow replacing informal file sharing for departmental lecture resources.",
  },
  {
    slug: "rest-countries-explorer",
    title: "REST Countries Explorer",
    shortSummary:
      "Responsive country directory web application integrating the REST Countries API with live search, region filtering, and detailed country views.",
    categories: ["web"],
    technologies: ["React", "JavaScript", "REST API", "CSS"],
    role: "Frontend Developer",
    scope: "API Consumption & Interactive Filtering UI",
    status: "published",
    featured: true,
    order: 5,
    visibilityLabel: "Public repository & live demo",
    problem:
      "Presenting structured international data clearly requires fast search, region filtering, and clean detail views that remain usable on small screens.",
    architectureSummary:
      "Client-side React application consuming the REST Countries API with reactive search and region filters, resilient loading states, and drill-down country detail pages.",
    contribution: [
      "Implemented real-time search and regional filtering over REST Countries API responses.",
      "Built responsive card grids and detail views displaying population, region, languages, and border navigation.",
      "Deployed publicly on Vercel with clean client-side routing.",
    ],
    outcome:
      "Published a fast, accessible public web application demonstrating clean REST API integration and responsive state management.",
    liveUrl: "https://rest-countries-api-lime-theta.vercel.app/",
    repoUrl: "https://github.com/matthew-ladipo/REST-Countries-API",
  },
  {
    slug: "react-storefront",
    title: "React E-Commerce Storefront",
    shortSummary:
      "Interactive e-commerce web storefront featuring product catalog browsing, category navigation, and client-side shopping cart management.",
    categories: ["web"],
    technologies: ["React", "JavaScript", "CSS", "State Management"],
    role: "Frontend Developer",
    scope: "Storefront UI & Cart State Architecture",
    status: "published",
    featured: false,
    order: 6,
    visibilityLabel: "Public repository & live demo",
    problem:
      "Online shoppers need intuitive catalog browsing and immediate cart feedback—quantity adjustments, item removal, and subtotal updates—without jarring page reloads.",
    architectureSummary:
      "Component-driven React storefront structured around reusable product cards, catalog filters, and centralized cart state synchronization.",
    contribution: [
      "Built responsive catalog listing and product detail views in React.",
      "Implemented shopping cart state management supporting add, remove, and quantity updates.",
      "Deployed a live public preview on Vercel.",
    ],
    outcome:
      "Delivered a clean, deployed React storefront prototype showcasing interactive commerce UI fundamentals.",
    liveUrl: "https://react-store-three-beta.vercel.app/",
    repoUrl: "https://github.com/matthew-ladipo/react-store",
  },
  {
    slug: "vava-prime-mobile-app",
    title: "VAVA Prime Mobile App",
    shortSummary:
      "Mobile shopping and sign-in experience built with Expo and WooCommerce REST APIs.",
    categories: ["mobile", "backend"],
    technologies: ["React Native", "Expo", "WooCommerce REST API"],
    role: "IT & Software Development Lead",
    scope: "Mobile Commerce Experience",
    status: "draft",
    featured: false,
    order: 99,
    visibilityLabel: "Draft — awaiting public release approval & screenshots",
    problem: "Draft case study held pending owner sign-off, public store links, and approved screenshots.",
    architectureSummary: "Draft architectural notes withheld until publication approval.",
    contribution: ["Mobile authentication and WooCommerce REST integration."],
    outcome: "Pending final owner approval before public publication.",
  },
]

export function getPublishedProjects(): ProjectRecord[] {
  return projects
    .filter((project) => project.status === "published")
    .sort((a, b) => a.order - b.order)
}

export function getFeaturedProjects(): ProjectRecord[] {
  return getPublishedProjects().filter((project) => project.featured)
}

export function getPublishedProjectBySlug(slug: string): ProjectRecord | undefined {
  return getPublishedProjects().find((project) => project.slug === slug)
}

export function filterProjectsByCategory(
  list: ProjectRecord[],
  category: ProjectFilter
): ProjectRecord[] {
  if (category === "all") return list
  return list.filter((project) => project.categories.includes(category))
}

export function getCategoryLabel(category: ProjectCategory): string {
  switch (category) {
    case "web":
      return "Web"
    case "mobile":
      return "Mobile"
    case "backend":
      return "Backend & Integrations"
  }
}

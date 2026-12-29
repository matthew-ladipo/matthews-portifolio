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
  repoLabel?: string
  secondaryRepoUrl?: string
  secondaryRepoLabel?: string
}

export const PROJECT_FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: "all", label: "All Work" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "backend", label: "Backend & Integrations" },
]

export const projects: ProjectRecord[] = [
  {
    slug: "departmental-lecture-repository",
    title: "Departmental Lecture Repository System",
    shortSummary:
      "Full-stack academic content repository pairing a Next.js TypeScript frontend with an Express and MongoDB REST API for organizing and serving departmental lecture materials.",
    categories: ["web", "backend"],
    technologies: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "JWT", "Swagger"],
    role: "Full-Stack Developer",
    scope: "Full-Stack Web Application & REST API",
    status: "published",
    featured: true,
    order: 1,
    visibilityLabel: "Public frontend & backend repositories",
    problem:
      "Departmental lecture notes and study resources are often scattered across messaging groups and personal drives, making it difficult for students to locate current course materials reliably.",
    architectureSummary:
      "Split into a Next.js TypeScript client and a Node.js/Express REST API backed by MongoDB (Mongoose). The backend incorporates JWT and bcrypt authentication, Joi input validation, Multer file upload handling, and Swagger/OpenAPI endpoint documentation.",
    contribution: [
      "Built the Next.js TypeScript web interface with reusable accessible UI components for browsing departmental materials.",
      "Implemented the Express REST API (DLRS-BE) with Mongoose schemas, JWT authentication, bcrypt password hashing, and Joi request validation.",
      "Added Multer file upload handling and interactive Swagger API documentation to keep frontend and backend contracts aligned.",
    ],
    outcome:
      "Delivered a structured, separated full-stack repository platform with verified public frontend and backend codebases.",
    repoUrl: "https://github.com/matthew-ladipo/Departmental-Lecture-Repository-System",
    repoLabel: "Frontend Repo",
    secondaryRepoUrl: "https://github.com/matthew-ladipo/DLRS-BE",
    secondaryRepoLabel: "Backend API",
  },
  {
    slug: "rest-countries-explorer",
    title: "REST Countries Explorer",
    shortSummary:
      "Responsive country directory web application consuming the REST Countries API with search, regional filtering, and country data views.",
    categories: ["web"],
    technologies: ["React", "JavaScript", "REST API", "CSS"],
    role: "Frontend Developer",
    scope: "API Consumption & Interactive Filtering UI",
    status: "published",
    featured: true,
    order: 2,
    visibilityLabel: "Public repository & live demo",
    problem:
      "Presenting structured international data clearly requires fast search, region filtering, and readable detail views across desktop and mobile viewports.",
    architectureSummary:
      "Client-side React application fetching country listings and metadata from the REST Countries API with interactive filtering and dark/light presentation.",
    contribution: [
      "Integrated the REST Countries API to fetch and display country listings and structured country attributes.",
      "Built responsive layout views with search and region filtering.",
      "Published both the public GitHub repository and live Vercel deployment.",
    ],
    outcome:
      "Deployed a verified, publicly accessible React web application demonstrating clean REST API integration and responsive UI structure.",
    liveUrl: "https://rest-countries-api-lime-theta.vercel.app/",
    repoUrl: "https://github.com/matthew-ladipo/REST-Countries-API",
    repoLabel: "Source Code",
  },
  {
    slug: "react-storefront",
    title: "React E-Commerce Storefront",
    shortSummary:
      "Interactive React e-commerce storefront featuring product catalog browsing and client-side shopping cart state management.",
    categories: ["web"],
    technologies: ["React", "JavaScript", "CSS"],
    role: "Frontend Developer",
    scope: "Storefront UI & Cart State",
    status: "published",
    featured: true,
    order: 3,
    visibilityLabel: "Public live demo",
    problem:
      "Online shoppers expect immediate cart feedback—adding items, adjusting quantities, and reviewing totals—without disruptive full-page reloads.",
    architectureSummary:
      "Component-based React single-page storefront deployed on Vercel with interactive product views and client-side cart state synchronization.",
    contribution: [
      "Built responsive product catalog and storefront UI components in React.",
      "Implemented client-side shopping cart state supporting add, remove, and quantity updates.",
      "Deployed a verified live demo on Vercel.",
    ],
    outcome:
      "Delivered a live React e-commerce storefront prototype illustrating core commerce UI flows.",
    liveUrl: "https://react-store-three-beta.vercel.app/",
  },
  {
    slug: "mobile-commerce-loyalty-platform",
    title: "Mobile Commerce & Loyalty Application",
    shortSummary:
      "Cross-platform mobile shopping and loyalty experience built with React Native and Expo, integrated with WordPress and WooCommerce REST APIs.",
    categories: ["mobile", "backend"],
    technologies: ["React Native", "Expo", "TypeScript", "WordPress", "WooCommerce REST API"],
    role: "IT & Software Development Lead",
    scope: "Mobile Architecture & Commerce API Integration",
    status: "draft",
    featured: false,
    order: 10,
    visibilityLabel: "Draft — awaiting employer publication approval",
    problem:
      "Draft case study held pending employer sign-off, release scope confirmation, and approved imagery.",
    architectureSummary:
      "React Native (Expo) client integrated with WordPress/WooCommerce REST APIs for catalog, authentication, addresses, and checkout.",
    contribution: [
      "Led mobile commerce architecture and WooCommerce REST API integration.",
    ],
    outcome: "Held in draft pending formal employer permission to publish.",
  },
  {
    slug: "woocommerce-promotion-engine",
    title: "WooCommerce Automated Promotion Plugin",
    shortSummary:
      "Custom WordPress and WooCommerce plugin designed to automate structured promotional pricing rules at checkout.",
    categories: ["backend", "web"],
    technologies: ["PHP", "WordPress", "WooCommerce Hooks", "MySQL"],
    role: "Lead Developer",
    scope: "Custom E-Commerce Plugin Engineering",
    status: "draft",
    featured: false,
    order: 11,
    visibilityLabel: "Draft — awaiting employer publication approval",
    problem: "Draft case study held pending release status verification and employer approval.",
    architectureSummary: "Isolated WordPress plugin hooking into WooCommerce cart calculation.",
    contribution: ["Engineered modular WooCommerce promotional rule plugin."],
    outcome: "Held in draft pending formal employer permission to publish.",
  },
  {
    slug: "ecommerce-platform-reliability",
    title: "E-Commerce Platform Performance & Reliability",
    shortSummary:
      "Production diagnostics, monitoring, and reliability engineering for a live WordPress/WooCommerce storefront.",
    categories: ["backend", "web"],
    technologies: ["WordPress", "WooCommerce", "PHP", "MySQL", "Cloudways", "REST APIs"],
    role: "IT & Software Development Lead",
    scope: "Diagnostics, Performance & Operational Reliability",
    status: "draft",
    featured: false,
    order: 12,
    visibilityLabel: "Draft — awaiting employer publication approval",
    problem: "Draft case study held pending employer sign-off and approved non-confidential scope.",
    architectureSummary: "Storefront profiling, plugin hygiene, and API reliability improvements.",
    contribution: ["Diagnosed production bottlenecks and improved storefront reliability."],
    outcome: "Held in draft pending formal employer permission to publish.",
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
    order: 13,
    visibilityLabel: "Draft — awaiting employer publication approval & screenshots",
    problem: "Draft case study held pending employer sign-off, public store links, and approved screenshots.",
    architectureSummary: "Draft architectural notes withheld until publication approval.",
    contribution: ["Mobile authentication and WooCommerce REST integration."],
    outcome: "Held in draft pending formal employer permission to publish.",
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

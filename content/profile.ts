export interface SkillGroup {
  id: string
  category: string
  description: string
  tier: "core" | "additional"
  technologies: string[]
}

export interface Profile {
  name: string
  monogram: string
  headline: string
  currentRoleBadge: string
  heroSummary: string
  aboutParagraphs: string[]
  portrait: {
    src: string
    alt: string
    width: number
    height: number
  }
  /**
   * Set to the public PDF path (e.g., "/Matthew-Ladipo-Resume.pdf") only after
   * an approved, up-to-date public résumé PDF without private street address PII is added to /public.
   */
  resumeUrl: string | null
  skills: SkillGroup[]
}

export const profile: Profile = {
  name: "Matthew Ladipo",
  monogram: "ML",
  headline: "Full-Stack Software Engineer & IT Lead",
  currentRoleBadge: "IT & Software Development Lead · VAVA Group",
  heroSummary:
    "I build web and mobile applications, integrate business systems, and lead technology initiatives that solve real operational challenges.",
  aboutParagraphs: [
    "I am a full-stack software engineer and IT lead based in Lagos, Nigeria, focused on building dependable web and mobile products and connecting them cleanly with the business systems behind them.",
    "Across agency, product, and in-house leadership roles, my work spans React and Next.js web applications, React Native and Expo mobile experiences, backend APIs with Node.js, PHP/Laravel, and Django, as well as WordPress and WooCommerce commerce integrations.",
    "I prioritize maintainable architecture, clear communication with stakeholders, and pragmatic engineering decisions that hold up in production.",
  ],
  portrait: {
    src: "/IMG_E8662.JPG",
    alt: "Portrait of Matthew Ladipo",
    width: 571,
    height: 493,
  },
  resumeUrl: null,
  skills: [
    {
      id: "frontend-mobile",
      category: "Frontend & Mobile",
      description: "Responsive web interfaces and cross-platform mobile applications.",
      tier: "core",
      technologies: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "React Native",
        "Expo",
        "Tailwind CSS",
        "HTML5",
        "CSS3",
      ],
    },
    {
      id: "backend-apis",
      category: "Backend & APIs",
      description: "Server-side applications, RESTful services, and authentication flows.",
      tier: "core",
      technologies: ["Node.js", "Express", "PHP", "Laravel", "Django", "RESTful APIs"],
    },
    {
      id: "commerce-integrations",
      category: "Commerce & Integrations",
      description: "Connecting storefronts, mobile apps, and business operations.",
      tier: "core",
      technologies: [
        "WordPress",
        "WooCommerce REST API",
        "Payment Integrations",
        "Session & Auth Flows",
        "Custom Plugins",
      ],
    },
    {
      id: "data-deployment",
      category: "Data & Delivery",
      description: "Relational and document storage, version control, and production deployment.",
      tier: "core",
      technologies: ["MySQL", "MongoDB", "Prisma (ORM)", "Git", "GitHub", "GitLab", "Docker", "Cloudways", "CI/CD"],
    },
    {
      id: "additional-experience",
      category: "Additional Experience",
      description: "Technologies applied in earlier roles, backend services, and UI collaboration.",
      tier: "additional",
      technologies: ["C#", "ASP.NET Core", "PostgreSQL", "SQL Server", "Supabase", "Figma"],
    },
  ],
}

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
  resumeUrl: string | null
  skills: SkillGroup[]
}

export const profile: Profile = {
  name: "Matthew Ladipo",
  monogram: "ML",
  headline: "Full-Stack Software Engineer & E-commerce IT Developer",
  currentRoleBadge: "Ecommerce IT Software Developer · VAVA Group",
  heroSummary:
    "Full-stack software engineer building web and mobile applications, integrating business systems, and supporting production e-commerce platforms.",
  aboutParagraphs: [
    "I am a full-stack software engineer based in Lagos, Nigeria, combining React and Next.js frontend development, backend API engineering, application reliability, technical instruction, and IT operations.",
    "Across e-commerce, agency, backend, and instructional roles, my work spans React, Next.js, and React Native/Expo applications, Node.js, PHP/Laravel, Python/Django, and C#/ASP.NET Core APIs, as well as WordPress and WooCommerce integrations.",
    "I focus on maintainable software, secure integrations, automated testing, and practical engineering solutions that hold up in production.",
  ],
  portrait: {
    src: "/IMG_E8662.JPG",
    alt: "Portrait of Matthew Ladipo",
    width: 571,
    height: 493,
  },
  resumeUrl: "/Matthew-Ladipo-CV.pdf",
  skills: [
    {
      id: "frontend-mobile",
      category: "Frontend & Mobile",
      description: "Responsive web interfaces and cross-platform mobile workflows.",
      tier: "core",
      technologies: [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "React Native",
        "Expo",
        "Tailwind CSS",
        "Bootstrap",
        "HTML/CSS",
      ],
    },
    {
      id: "backend-databases",
      category: "Backend & Databases",
      description: "REST APIs, authentication, payment integrations, and data persistence.",
      tier: "core",
      technologies: [
        "Node.js",
        "Express",
        "PHP",
        "Laravel",
        "Python",
        "Django",
        "REST APIs",
        "JWT",
        "OAuth",
        "Payment APIs",
        "MySQL",
        "MongoDB",
      ],
    },
    {
      id: "platforms-delivery",
      category: "Platforms & Operations",
      description: "E-commerce systems, deployment pipelines, and cloud operations.",
      tier: "core",
      technologies: ["WordPress", "WooCommerce", "Git", "GitHub", "Cloudways", "Vercel", "Docker", "CI/CD"],
    },
    {
      id: "quality-testing",
      category: "Quality & Diagnostics",
      description: "Automated verification, API testing, and production troubleshooting.",
      tier: "core",
      technologies: ["Vitest", "Playwright", "Postman", "Software Testing", "Production Diagnostics"],
    },
    {
      id: "additional-experience",
      category: "Additional Experience",
      description: "Technologies applied in backend internships and collaborative projects.",
      tier: "additional",
      technologies: ["C#", "ASP.NET Core", "SQL Server", "PostgreSQL", "Supabase"],
    },
  ],
}

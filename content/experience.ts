export interface ExperienceRecord {
  id: string
  company: string
  role: string
  period: string
  location: string
  current: boolean
  summary: string
  responsibilities: string[]
  technologies: string[]
}

export const experiences: ExperienceRecord[] = [
  {
    id: "vava-group",
    company: "VAVA Group",
    role: "IT & Software Development Lead",
    period: "June 2026 – Present",
    location: "Lagos, Nigeria",
    current: true,
    summary:
      "Leading software engineering and IT initiatives spanning mobile commerce, WordPress/WooCommerce integrations, and operational platform reliability.",
    responsibilities: [
      "Lead technical direction and delivery for web, mobile commerce, and internal business technology initiatives.",
      "Architect and integrate React Native / Expo mobile shopping and loyalty workflows with WordPress and WooCommerce REST APIs.",
      "Build custom e-commerce extensions and diagnose production performance and checkout reliability issues.",
      "Coordinate across operations and business stakeholders to translate commercial requirements into maintainable software.",
    ],
    technologies: ["React Native", "Expo", "WordPress", "WooCommerce", "REST APIs", "PHP", "Node.js", "MySQL"],
  },
  {
    id: "xpertech-solution-group",
    company: "Xpertech Solution Group",
    role: "Software Developer",
    period: "2025",
    location: "Lagos, Nigeria",
    current: false,
    summary:
      "Full-stack web application development and API integration across multi-user platforms.",
    responsibilities: [
      "Built full-stack web features and RESTful APIs for multi-user platforms using React, PHP/Laravel, and Django.",
      "Integrated third-party services and tuned database interactions for dependable application behavior.",
      "Collaborated with cross-functional team members on responsive interfaces and CI/CD deployment workflows.",
    ],
    technologies: ["React", "PHP", "Laravel", "Django", "MySQL", "CI/CD"],
  },
  {
    id: "bincom-dev-center",
    company: "Bincom Dev Center",
    role: "C# Backend Developer",
    period: "2025",
    location: "Lagos, Nigeria",
    current: false,
    summary:
      "Backend service development and modular API architecture with C# and ASP.NET Core.",
    responsibilities: [
      "Engineered backend endpoints and modular service layers using C# and ASP.NET Core.",
      "Refined database queries and data access patterns to improve maintainability and responsiveness.",
    ],
    technologies: ["C#", "ASP.NET Core", "SQL Server", "REST APIs"],
  },
  {
    id: "touch-and-pay",
    company: "Touch And Pay Technologies",
    role: "Frontend Developer (Internship)",
    period: "Sep 2023 – Feb 2024",
    location: "Lagos, Nigeria",
    current: false,
    summary:
      "Frontend development on payment platform interfaces integrated with REST APIs.",
    responsibilities: [
      "Built responsive user interfaces for a payment platform using React and Tailwind CSS.",
      "Integrated frontend components with REST APIs and resolved cross-browser UI defects.",
      "Participated in code reviews and agile sprint delivery alongside senior engineers.",
    ],
    technologies: ["React", "JavaScript", "Tailwind CSS", "REST APIs"],
  },
  {
    id: "freelance",
    company: "Independent / Freelance",
    role: "Web Developer",
    period: "Selected Engagements",
    location: "Lagos, Nigeria",
    current: false,
    summary:
      "End-to-end delivery of custom websites and web applications for small businesses and individuals.",
    responsibilities: [
      "Scoped, built, and deployed responsive websites and frontend applications tailored to client needs.",
      "Provided ongoing maintenance, performance cleanups, and content updates after launch.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "JavaScript", "HTML5", "CSS3"],
  },
]

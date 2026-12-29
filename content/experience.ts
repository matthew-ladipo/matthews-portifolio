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
    role: "Ecommerce IT Software Developer",
    period: "Jun 2026 – Present",
    location: "Lagos, Nigeria",
    current: true,
    summary:
      "Driving technical improvements, mobile commerce integrations, and application support for two e-commerce brands across web and mobile platforms.",
    responsibilities: [
      "Drive technical improvements and application support for two e-commerce brands across web and mobile platforms.",
      "Revamped mobile commerce workflows using React Native, Expo, and REST APIs; implemented and tested authentication and shopping integrations.",
      "Investigate production application and server issues using logs, diagnostics, and tests; translate operational requirements into technical plans and documentation.",
    ],
    technologies: ["React Native", "Expo", "WordPress", "WooCommerce", "REST APIs", "PHP", "Node.js", "MySQL"],
  },
  {
    id: "larry-computer-academy",
    company: "Larry Computer Academy",
    role: "Frontend Development Instructor",
    period: "Feb 2025 – Present",
    location: "Lagos, Nigeria",
    current: true,
    summary:
      "Delivering practical frontend instruction, code reviews, and hands-on engineering mentorship.",
    responsibilities: [
      "Teach React, Bootstrap, and Git through structured, project-based curriculum.",
      "Review learner implementations, troubleshoot code defects, and explain frontend concepts clearly through practical exercises.",
    ],
    technologies: ["React", "Bootstrap", "Git", "JavaScript", "HTML/CSS"],
  },
  {
    id: "xpertech-solutions",
    company: "Xpertech Solutions Limited",
    role: "Software Developer",
    period: "Feb 2025 – Nov 2026",
    location: "Lagos, Nigeria",
    current: false,
    summary:
      "Full-stack web application development, API engineering, and delivery automation across multi-user platforms.",
    responsibilities: [
      "Developed full-stack features and REST APIs for multi-user web applications.",
      "Improved UI responsiveness and collaborated on CI/CD and testing workflows.",
    ],
    technologies: ["React", "PHP", "Laravel", "Django", "MySQL", "CI/CD"],
  },
  {
    id: "bincom-dev-center",
    company: "Bincom Dev Center",
    role: "C# Backend Developer Intern",
    period: "Sep 2025 – Oct 2026",
    location: "Lagos, Nigeria",
    current: false,
    summary:
      "Backend service development and modular API architecture using C# and ASP.NET Core.",
    responsibilities: [
      "Developed C# and ASP.NET Core backend services and modular application architecture.",
      "Improved SQL queries and backend data access patterns for reliability and clarity.",
    ],
    technologies: ["C#", "ASP.NET Core", "SQL Server", "REST APIs"],
  },
  {
    id: "touch-and-pay",
    company: "Touch and Pay Technologies",
    role: "Frontend Developer Intern",
    period: "Sep 2023 – Feb 2024",
    location: "Lagos, Nigeria",
    current: false,
    summary:
      "Frontend engineering on responsive payment interfaces integrated with backend REST APIs.",
    responsibilities: [
      "Built responsive React and Tailwind CSS interfaces for payment platform workflows.",
      "Integrated REST APIs and collaborated with backend developers and UI/UX designers.",
    ],
    technologies: ["React", "Tailwind CSS", "JavaScript", "REST APIs"],
  },
  {
    id: "freelance",
    company: "Independent / Freelance",
    role: "Software Developer",
    period: "Project-based",
    location: "Lagos, Nigeria",
    current: false,
    summary:
      "Building and maintaining custom web applications, dashboards, and third-party integrations.",
    responsibilities: [
      "Develop web applications, dashboards, authentication flows, and third-party integrations.",
      "Maintain and troubleshoot database-backed systems across client engagements.",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "MySQL", "MongoDB"],
  },
]

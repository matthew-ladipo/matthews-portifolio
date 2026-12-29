export interface EducationRecord {
  id: string
  institution: string
  credential: string
  period: string
  location: string
  details: string
}

export interface CertificationRecord {
  id: string
  title: string
  issuer: string
  period: string
  details: string
}

export const educationRecords: EducationRecord[] = [
  {
    id: "lasu-bsc-cs",
    institution: "Lagos State University (LASU)",
    credential: "B.Sc. Computer Science",
    period: "2021 – 2024",
    location: "Lagos, Nigeria",
    details:
      "Core coursework in algorithms, data structures, software engineering principles, database systems, and web development.",
  },
]

export const certificationRecords: CertificationRecord[] = [
  {
    id: "halogen-cybersecurity",
    title: "Introduction to Cyber Security and Ethical Hacking Basics",
    issuer: "Halogen Academy",
    period: "2022",
    details:
      "Foundational security training covering threat awareness, secure systems practices, and ethical hacking principles.",
  },
  {
    id: "jobberman-soft-skills",
    title: "Jobberman Soft Skills Training",
    issuer: "Jobberman",
    period: "Completed",
    details:
      "Professional communication, collaboration, problem-solving, and workplace effectiveness training.",
  },
]

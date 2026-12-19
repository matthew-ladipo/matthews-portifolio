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
    institution: "Lagos State University",
    credential: "B.Sc. Computer Science",
    period: "Graduated 2024",
    location: "Ojo, Lagos",
    details:
      "Core coursework in algorithms, data structures, software engineering principles, database systems, and web development.",
  },
]

export const certificationRecords: CertificationRecord[] = [
  {
    id: "lasu-mos",
    title: "Microsoft Office Specialist Certification",
    issuer: "Lagos State University ICT",
    period: "Completed 2021",
    details:
      "Certified proficiency across Microsoft Office productivity tools and business documentation workflows.",
  },
]

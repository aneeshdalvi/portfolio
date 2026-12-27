// TODO(aneesh): replace every placeholder value below with your real content.

export const profile = {
  name: "Aneesh Dalvi",
  role: "Software Engineer",
  tagline: "I build things for the web.", // TODO(aneesh): write a real one-line tagline
  location: "[Placeholder City, State]",
  email: "you@example.com", // TODO(aneesh): real contact email
  resumeUrl: "#", // TODO(aneesh): link to a hosted resume PDF
  social: {
    github: "https://github.com/aneeshdalvi",
    linkedin: "#", // TODO(aneesh): your LinkedIn URL
    twitter: "#", // TODO(aneesh): optional, remove if unused
  },
};

export type Project = {
  name: string;
  description: string;
  tech: string[];
  date: string;
  href: string;
  repoHref?: string;
};

// TODO(aneesh): replace with your real projects (3-6 is plenty).
export const projects: Project[] = [
  {
    name: "[Placeholder Project One]",
    description: "One or two sentences on the problem this solved and your role in it.",
    tech: ["TypeScript", "Next.js", "Postgres"],
    date: "2026",
    href: "#",
    repoHref: "#",
  },
  {
    name: "[Placeholder Project Two]",
    description: "One or two sentences on the problem this solved and your role in it.",
    tech: ["Python", "FastAPI"],
    date: "2025",
    href: "#",
    repoHref: "#",
  },
  {
    name: "[Placeholder Project Three]",
    description: "One or two sentences on the problem this solved and your role in it.",
    tech: ["React", "Tailwind"],
    date: "2025",
    href: "#",
    repoHref: "#",
  },
];

export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  summary: string;
};

// TODO(aneesh): replace with your real work experience, most recent first.
export const experience: ExperienceEntry[] = [
  {
    role: "[Placeholder Role]",
    org: "[Placeholder Company]",
    period: "2024 — Present",
    summary: "What you owned and the impact you had, in a sentence.",
  },
  {
    role: "[Placeholder Role]",
    org: "[Placeholder Company]",
    period: "2022 — 2024",
    summary: "What you owned and the impact you had, in a sentence.",
  },
];

// TODO(aneesh): trim/expand to your actual skill set.
export const skills: string[] = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "AWS",
];

export const about =
  "[Placeholder bio] A couple of sentences about who you are, what you work on, and what you care about. Keep it short — this section should read fast.";

// TODO(aneesh): replace every placeholder value below with your real content.

export const profile = {
  name: "Aneesh Dalvi",
  // Dual positioning: engineering depth + business training. Shown side by
  // side in the hero, so keep each one short.
  roles: ["Software Engineer", "MBA"],
  tagline:
    "[Placeholder tagline] One line that connects the engineering and the business side — what you build, and the judgment you bring to it.",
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

// TODO(aneesh): replace with your real corporate experience, most recent
// first. Lead each summary with scope and impact, not responsibilities.
export const experience: ExperienceEntry[] = [
  {
    role: "[Placeholder Role]",
    org: "[Placeholder Company]",
    period: "2024 — Present",
    summary: "What you owned, the scale you operated at, and the measurable impact.",
  },
  {
    role: "[Placeholder Role]",
    org: "[Placeholder Company]",
    period: "2022 — 2024",
    summary: "What you owned, the scale you operated at, and the measurable impact.",
  },
];

export type EducationEntry = {
  degree: string;
  field: string;
  institution: string;
  period: string;
  detail?: string;
};

// TODO(aneesh): replace with your real degrees, most recent first.
export const education: EducationEntry[] = [
  {
    degree: "MBA",
    field: "[Placeholder concentration]",
    institution: "[Placeholder University]",
    period: "[20XX — 20XX]",
    detail: "Optional: honors, relevant coursework, or a leadership role.",
  },
  {
    degree: "[Placeholder B.S./B.E.]",
    field: "[Placeholder major]",
    institution: "[Placeholder University]",
    period: "[20XX — 20XX]",
  },
];

// Split deliberately: the two columns are the point — they make the
// engineer/MBA combination legible at a glance.
// TODO(aneesh): trim/expand both lists to your actual skill set.
export const skills = {
  engineering: [
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Python",
    "PostgreSQL",
    "AWS",
  ],
  business: [
    "Product Strategy",
    "Stakeholder Management",
    "Financial Modeling",
    "Go-to-Market",
  ],
};

export const about =
  "[Placeholder bio] Two or three sentences on who you are and the throughline between the engineering and the business work — the kind of problems you're drawn to and why the combination matters.";

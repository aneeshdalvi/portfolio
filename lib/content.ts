// Content sourced from Aneesh's master resume (Dec 2026).
// Anything still needing input is marked TODO(aneesh).

export const profile = {
  name: "Aneesh Dalvi",
  role: "Staff Software Engineer",
  company: { name: "Walmart Global Tech", logo: "/logos/walmart.svg" },
  degrees: [
    { name: "MS Computer Software Engineering", logo: "/logos/asu.svg" },
    {
      name: "MBA Strategic & Marketing Management",
      logo: "/logos/cumberlands.svg",
    },
  ],
  tagline:
    "I build data and AI platforms that help finance and supply-chain teams make faster, more reliable decisions at enterprise scale.",
  location: "Rogers, Arkansas",
  // Shown in the hero and above the contact email. Set to "" to hide it.
  availability: "Open to roles globally",
  email: "aneeshdalvi143@gmail.com",
  // TODO(aneesh): host your resume PDF somewhere public (Google Drive share
  // link, or commit it to /public) and put the URL here. The "View resume"
  // button stays hidden until this is set — it won't render a dead link.
  resumeUrl: "",
  social: {
    github: "https://github.com/aneeshdalvi",
    linkedin: "https://www.linkedin.com/in/aneeshdalvi",
  },
};

// Which small drawing sits beside the project; see project-scene.tsx.
export type Scene = "config" | "versions" | "parallel" | "forecast";

export type Project = {
  name: string;
  description: string;
  // Headline result, set large beside the project.
  metric?: { value: string; label: string };
  scene?: Scene;
  tech: string[];
  date: string;
  // Optional: the Walmart platforms below are internal systems with no
  // public demo or repo, so the entry renders the name as plain text rather
  // than a link that goes nowhere.
  href?: string;
  repoHref?: string;
};

// The FIRST entry renders as the full-width featured band.
export const projects: Project[] = [
  {
    name: "Allocation Platform",
    description:
      "A multi-agent AI chatbot for changes to Walmart's allocation engines. Finance teams ask what a change would do, see the simulated P&L, and get a pull request in the dbt ETL project.",
    tech: ["Python", "LangGraph", "LLMs", "dbt", "Spanner", "GCP"],
    date: "2026",
  },
  {
    name: "Helix",
    description:
      "Configuration-driven platform that accelerated market onboarding for Walmart and Sam's Club allocation workflows.",
    metric: { value: "50%", label: "less engineering development time" },
    scene: "config",
    tech: ["Python", "Spark", "Airflow"],
    date: "2024–2026",
  },
  {
    name: "DataGate",
    description:
      "End-to-end audit versioning system that improved traceability of financial source data.",
    metric: {
      value: "100%",
      label: "reduction in business-reported discrepancies",
    },
    scene: "versions",
    tech: ["Spring Boot", "React", "Kafka", "BigQuery", "GCP"],
    date: "2024–2026",
  },
  {
    name: "Serverless Spark ETL Redesign",
    description:
      "Re-architected finance and supply-chain ETL with serverless Spark and GPU acceleration. Execution is 50% faster, with about 20 hours of daily pipeline runtime eliminated.",
    metric: { value: "$750K", label: "saved every year" },
    scene: "parallel",
    tech: ["Spark", "GCP", "DataProc", "BigQuery"],
    date: "2023–2024",
  },
  {
    name: "SLA Prediction & Data Quality",
    description:
      "Two ML systems for pipeline reliability: a predictive model forecasting daily SLA misses, and an ARIMA-based detector surfacing outliers in daily sales data.",
    metric: { value: "90%", label: "accuracy forecasting SLA misses" },
    scene: "forecast",
    tech: ["Python", "ARIMA", "Spark"],
    date: "2020–2022",
  },
];

// `from`/`to` are years and place the entry on the career timeline; `to` is
// exclusive, so an ongoing role ends at the year after the current one.
export type ExperienceEntry = {
  role: string;
  from: number;
  to: number;
  org: string;
  // Shown in brackets after the name, e.g. when a company has renamed.
  orgNote?: string;
  logo: string;
  // Used on the coloured timeline blocks when the normal logo would clash.
  logoOnColor?: string;
  period: string;
  summary: string;
};

export const experience: ExperienceEntry[] = [
  {
    role: "Staff Software Engineer",
    org: "Walmart Global Tech",
    logo: "/logos/walmart.svg",
    period: "2026–Present",
    from: 2026,
    to: 2027,
    summary:
      "Architecting a multi-agent AI allocation platform for finance teams, and scaling DataGate's file processing from 5 MB to 250 MB per file with streaming support.",
  },
  {
    role: "Senior Software Engineer",
    org: "Walmart Global Tech",
    logo: "/logos/walmart.svg",
    period: "2024–2026",
    from: 2024,
    to: 2026,
    summary:
      "Built Helix and DataGate, led the Allocation Engine migration onto Helix, and shipped reusable orchestration components and data APIs adopted by 50+ downstream teams.",
  },
  {
    role: "Data Engineer 3",
    org: "Walmart Global Tech",
    logo: "/logos/walmart.svg",
    period: "2020–2024",
    from: 2020,
    to: 2024,
    summary:
      "Delivered $750K in annual savings through a serverless Spark and GPU ETL redesign, migrated Global Finance workflows to GCP, and led two ML projects including SLA failure prediction at 90% accuracy.",
  },
  {
    role: "Software Engineer",
    org: "LTIMindtree",
    orgNote: "now LTM",
    logo: "/logos/ltm.svg",
    logoOnColor: "/logos/ltm-white.svg",
    period: "2016–2018",
    from: 2016,
    to: 2018,
    summary:
      "Built educational CRM web applications for a government client and delivered three proofs of concept for the CX Cloud team, including a text and voice chatbot integrated with Oracle Sales Cloud.",
  },
];

export type EducationEntry = {
  degree: string;
  field: string;
  from: number;
  to: number;
  institution: string;
  logo: string;
  logoOnColor: string;
  period: string;
  detail?: string;
};

export const education: EducationEntry[] = [
  {
    degree: "MBA",
    field: "Strategic Management & Marketing Management",
    institution: "University of the Cumberlands",
    logo: "/logos/cumberlands.svg",
    logoOnColor: "/logos/cumberlands-light.svg",
    period: "2023–2026",
    from: 2023,
    to: 2026,
    // TODO(aneesh): the master resume said 4.0/4.0 but you flagged that as
    // wrong — add the correct GPA here, or leave it off entirely.
  },
  {
    degree: "M.S.",
    field: "Computer Software Engineering",
    institution: "Arizona State University",
    logo: "/logos/asu.svg",
    logoOnColor: "/logos/asu-light.svg",
    period: "2018–2020",
    from: 2018,
    to: 2020,
    detail: "Ira A. Fulton Schools of Engineering · CGPA 3.91 / 4.0",
  },
  {
    degree: "B.E.",
    field: "Computer Engineering",
    institution: "University of Mumbai (VESIT)",
    logo: "/logos/mumbai.png",
    logoOnColor: "/logos/mumbai-light.png",
    period: "2012–2016",
    from: 2012,
    to: 2016,
  },
];

// Split deliberately: the two columns are the point — they make the
// engineer/MBA combination legible at a glance.
export const skills = {
  engineering: [
    "Python, Java, Scala, SQL",
    "Apache Spark, Kafka, Airflow",
    "LangChain, LangGraph, RAG",
    "Spring Boot, React, Node.js",
    "BigQuery, Postgres, Cassandra",
    "GCP, Azure, AWS",
    "Kubernetes, Docker, Terraform",
  ],
  business: [
    "Strategic Management",
    "Technical Strategy & Cost Modeling",
    "Stakeholder Partnership",
    "Cross-functional Leadership",
    "Mentorship & Team Development",
  ],
};

export const about = [
  "I'm a Staff Software Engineer at Walmart Global Tech, where I design data and AI platforms that process billions of records a day for global finance, supply chain, and business operations. Over eight years I've worked across ETL at scale, cloud migrations, and most recently agentic AI systems and self-healing data pipelines.",
  "The MBA is the other half of how I work: I frame architecture decisions through cost, risk, and speed, so engineering execution and business priorities stay part of the same conversation.",
];

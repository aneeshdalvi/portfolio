// Content sourced from Aneesh's master resume (Dec 2026).
// Anything still needing input is marked TODO(aneesh).

export const profile = {
  name: "Aneesh Dalvi",
  // Role + both graduate degrees, shown as a divider-separated row in the
  // hero. Wraps on narrow screens.
  roles: [
    "Staff Software Engineer",
    "MS Software Engineering",
    "MBA Strategic & Marketing Management",
  ],
  tagline:
    "I build data and AI platforms that help finance and supply-chain teams make faster, more reliable decisions at enterprise scale.",
  location: "Rogers, Arkansas",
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

export type Project = {
  name: string;
  description: string;
  tech: string[];
  date: string;
  // Optional: the Walmart platforms below are internal systems with no
  // public demo or repo, so the card renders the name as plain text rather
  // than a link that goes nowhere.
  href?: string;
  repoHref?: string;
};

// The FIRST entry renders as the large featured tile.
export const projects: Project[] = [
  {
    name: "Allocation Platform",
    description:
      "Multi-agent AI platform on LangGraph that lets finance teams query, answer, and visualize the impact of simulations run against Walmart's allocation engines across financial reporting workflows.",
    tech: ["Python", "LangGraph", "LLMs", "GCP"],
    date: "2026",
  },
  {
    name: "Helix",
    description:
      "Configuration-driven platform that cut engineering development time by 50% and accelerated market onboarding for Walmart and Sam's Club allocation workflows.",
    tech: ["Java", "Spring Boot", "Spark", "Airflow"],
    date: "2024—2026",
  },
  {
    name: "DataGate",
    description:
      "End-to-end audit versioning system that improved traceability of financial source data and drove a 100% reduction in business-reported discrepancies.",
    tech: ["Spring Boot", "React", "BigQuery"],
    date: "2024—2026",
  },
  {
    name: "Serverless Spark ETL Redesign",
    description:
      "Re-architected finance and supply-chain ETL with serverless Spark and GPU acceleration — $750K annual savings, 50% faster execution, and ~20 hours of daily pipeline runtime eliminated.",
    tech: ["Spark", "GCP", "DataProc", "BigQuery"],
    date: "2020—2024",
  },
  {
    name: "SLA Prediction & Data Quality",
    description:
      "Two ML systems for pipeline reliability: a predictive model forecasting daily SLA misses at 90% accuracy, and an ARIMA-based detector surfacing outliers in daily sales data.",
    tech: ["Python", "ARIMA", "Spark"],
    date: "2020—2024",
  },
];

export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  summary: string;
};

export const experience: ExperienceEntry[] = [
  {
    role: "Staff Software Engineer",
    org: "Walmart Global Tech",
    period: "2026 — Present",
    summary:
      "Architecting a multi-agent AI allocation platform for finance teams, and scaling DataGate's file processing from 5 MB to 250 MB per file with streaming support.",
  },
  {
    role: "Senior Software Engineer",
    org: "Walmart Global Tech",
    period: "2024 — 2026",
    summary:
      "Built Helix and DataGate, led the Allocation Engine migration onto Helix, and shipped reusable orchestration components and data APIs adopted by 50+ downstream teams.",
  },
  {
    role: "Data Engineer 3",
    org: "Walmart Global Tech",
    period: "2020 — 2024",
    summary:
      "Delivered $750K in annual savings through a serverless Spark and GPU ETL redesign, migrated Global Finance workflows to GCP, and led two ML projects including SLA failure prediction at 90% accuracy.",
  },
  {
    role: "Software Engineer",
    org: "LTIMindtree",
    period: "2016 — 2018",
    summary:
      "Built educational CRM web applications for a government client and delivered three proofs of concept for the CX Cloud team, including a text and voice chatbot integrated with Oracle Sales Cloud.",
  },
];

export type EducationEntry = {
  degree: string;
  field: string;
  institution: string;
  period: string;
  detail?: string;
};

export const education: EducationEntry[] = [
  {
    degree: "MBA",
    field: "Strategic Management & Marketing Management",
    institution: "University of the Cumberlands",
    period: "2023 — 2026",
    // TODO(aneesh): the master resume said 4.0/4.0 but you flagged that as
    // wrong — add the correct GPA here, or leave it off entirely.
  },
  {
    degree: "M.S.",
    field: "Computer Software Engineering",
    institution: "Arizona State University",
    period: "2018 — 2020",
    detail: "Ira A. Fulton Schools of Engineering · CGPA 3.91 / 4.0",
  },
  {
    degree: "B.E.",
    field: "Computer Engineering",
    institution: "University of Mumbai (VESIT)",
    period: "2012 — 2016",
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

export const about =
  "I'm a Staff Software Engineer at Walmart Global Tech, where I design data and AI platforms that process billions of records a day for global finance, supply chain, and business operations. Over eight years I've worked across ETL at scale, cloud migrations, and — most recently — agentic AI systems and self-healing data pipelines. The MBA is the other half of how I work: I frame architecture decisions through cost, risk, and speed, so engineering execution and business priorities stay part of the same conversation.";

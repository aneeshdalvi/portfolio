// Content sourced from Aneesh's master resume (Dec 2026).

export const profile = {
  name: "Aneesh Dalvi",
  role: "Staff Software Engineer",
  company: { name: "Walmart Global Tech", logo: "/logos/walmart.svg" },
  tagline:
    "I build data and AI platforms that process billions of records a day for finance and supply chain teams.",
  location: "Rogers, Arkansas",
  // Shown in the hero and above the contact email. Set to "" to hide it.
  availability: "Open to roles globally",
  email: "aneeshdalvi143@gmail.com",
  resumeUrl: "",
  social: {
    github: "https://github.com/aneeshdalvi",
    linkedin: "https://www.linkedin.com/in/aneeshdalvi",
    honors: "https://www.linkedin.com/in/aneeshdalvi/details/honors/",
    recommendations: "https://www.linkedin.com/in/aneeshdalvi/details/recommendations/",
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
      "I built Helix so teams at Walmart and Sam’s Club could add a new market by changing a configuration file. Previously, each market needed a new pipeline.",
    metric: { value: "50%", label: "less development time" },
    scene: "config",
    tech: ["Python", "Spark", "Airflow"],
    date: "2024–2026",
  },
  {
    name: "DataGate",
    description:
      "I built a version history so finance teams could trace each change back to its source. I added streaming support as DataGate grew from handling 5 MB files to 250 MB files.",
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
      "I redesigned finance and supply chain pipelines with serverless Spark and GPU acceleration. They run 50% faster, saving about 20 hours of pipeline runtime each day.",
    metric: { value: "$750K", label: "saved every year" },
    scene: "parallel",
    tech: ["Spark", "GCP", "Dataproc", "BigQuery"],
    date: "2023–2024",
  },
  {
    name: "SLA Prediction & Data Quality",
    description:
      "I led two machine learning projects to catch problems in daily reporting. One predicts which pipelines will miss their deadlines. The other flags unusual sales data using ARIMA.",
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
  detail?: string;
};

export const experience: ExperienceEntry[] = [
  {
    role: "Staff Software Engineer",
    org: "Walmart Global Tech",
    logo: "/logos/walmart.svg",
    period: "2026–Present",
    from: 2026,
    to: 2028,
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
      "Built Helix and DataGate, led the Allocation Engine migration onto Helix, and shipped reusable orchestration components and data APIs for downstream teams.",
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
    detail:
      "Managed pipelines that processed billions of sales records into a single source of truth for financial reports used by Walmart leadership.",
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
    detail: "CGPA 3.88 / 4.0",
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
    detail: "CGPA 3.91 / 4.0",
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
    detail: "CGPA 7.75 / 10",
  },
];

export const about = {
  headline:
    "I build tools that help finance teams see what a decision will cost before they make it.",
  background:
    "I built pipelines for Walmart’s financial reports. Now I design AI agents that show how a new rule would shift costs across departments.",
  approach:
    "My MBA shapes how I evaluate a design. What will it cost to run? What happens if it fails? How soon can people use it?",
  goal: "I aspire to lead engineering teams by connecting technical decisions to business goals and mentoring engineers to make those decisions with confidence.",
};

export const recognition = [
  {
    title: "Making a Difference Award (Walmart)",
    date: "Dec 2025",
  },
  {
    title: "Bravo Award, Engineering Excellence (Walmart)",
    date: "Apr 2022",
  },
];

export const writing = {
  label: "Image classification with transfer learning in PyTorch",
  title:
    "Tackling Multi-class Image Classification Problem with Transfer Learning using PyTorch",
  outlet: "Walmart Global Tech",
  date: "Feb 2021",
  href: "https://medium.com/walmartglobaltech/tackling-multi-class-image-classification-problem-with-transfer-learning-using-pytorch-50150b215fb6",
};

export const skills = [
  { label: "Languages", items: "Python, Java, Scala, SQL" },
  {
    label: "Data platforms",
    items: "Apache Spark, Kafka, Airflow, BigQuery, Postgres, Cassandra",
  },
  { label: "AI", items: "LangGraph, LangChain, RAG" },
  { label: "Applications", items: "Spring Boot, React, Node.js" },
  {
    label: "Infrastructure",
    items: "GCP, Azure, AWS, Kubernetes, Docker, Terraform",
  },
  {
    label: "Strategy",
    items: "Strategic management, cost modeling, technical strategy",
  },
  {
    label: "Leadership",
    items:
      "Cross-functional leadership, stakeholder partnerships, mentorship and team development",
  },
  {
    label: "Marketing",
    items: "Customer segmentation, product positioning, product adoption",
  },
  {
    label: "Project management",
    items: "Scope planning, risk management, cross-team coordination",
  },
];

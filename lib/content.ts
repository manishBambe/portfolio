// All site copy lives here. Edit this file to update the portfolio.

export const site = {
  name: "Manish Bambeshwar",
  role: "Software Developer",
  headline: "I build software that government teams and citizens can actually use.",
  summary:
    "Final-year B.Tech CSE (Data Science) student at BIT Durg. I've worked on police data problems, marathon event tech and a tree-planting platform for Raipur. Looking for SDE intern and software developer roles.",
  location: "Chhattisgarh, India",
  email: "bambeshwarmanish@gmail.com",
  github: "https://github.com/manishBambe",
  linkedin: "https://linkedin.com/in/manish-bambeshwar",
  resume: "/Manish_Bambeshwar_Resume.pdf",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];

export const roles = [
  "Software Developer",
  "Full-Stack Builder",
  "GovTech Problem Solver",
  "AI / ML Enthusiast",
];

type Stat = { value: string; label: string; count?: number; prefix?: string; suffix?: string };

export const stats: Stat[] = [
  { value: "3", count: 3, label: "police problem statements, Mahasamund" },
  { value: "2", count: 2, label: "state-level marathons supported" },
  { value: "₹4L", count: 4, prefix: "₹", suffix: "L", label: "TEDx sponsorships, 4-member team" },
  { value: "2027", label: "B.Tech graduation" },
];

export type Category = "Full-stack" | "AI / ML" | "Systems";

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  categories: Category[];
  description: string;
  features: string[];
  flow: string[];
  problem: string;
  decisions: string[];
  stack: string[];
  repo?: string;
  live?: string;
  image?: { src: string; alt: string };
};

export const projects: Project[] = [
  {
    slug: "hariyar-raipur",
    problem: "Residents need a simple way to ask for trees near home, and Forest Department officers need to see that demand, plan planting and follow up on every sapling.",
    decisions: ["Citizen app and officer console share types, data access and domain logic","Supabase Postgres used directly from the client, with an edge function for officer account management","New applications are saved offline so patchy connectivity doesn't lose them","Row-level security migrations ready for login-only access"],
    title: "Hariyar Raipur",
    kicker: "Civic platform · co-built · 2026",
    categories: ["Full-stack"],
    description:
      "Residents request trees near their homes. Forest Department officers map demand, plan planting windows and track every sapling. One database serves both sides.",
    features: [
      "Built with a collaborator. My work: mobile-first redesign, Hindi and English UI, and a real MapLibre district map",
      "Added department accounts with a Super Admin and a separate officer portal",
      "Added offline saving for new applications and private photo storage",
      "Fixed silent save failures, wrong planting dates and half-saved records",
    ],
    flow: ["Citizen applies", "Officer approves", "Pits & planting", "Growth tracking"],
    stack: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL", "MapLibre"],
    repo: "https://github.com/manishBambe/harihar-raipur",
    live: "https://harihar-mu.vercel.app/",
    image: {
      src: "/projects/harihar.png",
      alt: "Hariyar Raipur citizen app showing the next planting window and tree species",
    },
  },
  {
    slug: "scada-network-monitor",
    problem: "Finding out that a router is down by checking devices one by one is slow. The dashboard should notice and say so on its own.",
    decisions: ["asyncio polls all routers concurrently instead of one after another","Polling runs in a background thread so the web app stays responsive","Alerts fire only when a device changes state, not on every poll","Poll history and alerts are stored in PostgreSQL"],
    title: "SCADA Network Monitor",
    kicker: "Network monitoring",
    categories: ["Systems", "Full-stack"],
    description:
      "A live dashboard that polls routers every 30 seconds, stores their state and raises an alert the moment a device goes down or recovers.",
    features: [
      "Concurrent SNMPv3 polling with asyncio in a background thread",
      "Down and recovery alerts pushed to the browser over Socket.IO",
      "Parses EIGRP, ARP, interface and MAC tables collected over Telnet",
      "Login-protected dashboard and network topology graph",
    ],
    flow: ["Routers", "SNMPv3 poller", "PostgreSQL", "Live dashboard"],
    stack: ["Python", "Flask", "Socket.IO", "pysnmp", "PostgreSQL", "NetworkX"],
    repo: "https://github.com/manishBambe/SCADA-Network-Monitor",
  },
  {
    slug: "finsight",
    problem: "General chatbots hallucinate on long financial filings, and embedding-only retrieval tends to blur exact figures and fiscal dates.",
    decisions: ["600-token chunks with 100-token overlap, built from layout-aware Markdown","BM25 tokenizer keeps currency symbols, percentages and quarter notations","Reciprocal Rank Fusion combines dense and lexical results","A citation check compares answers with the retrieved chunks"],
    title: "FinSight",
    kicker: "Hybrid RAG · capstone, team of 3 · 2026",
    categories: ["AI / ML", "Full-stack"],
    description:
      "Question answering over financial filings, with answers grounded in the source passages. Built to keep tables and exact figures from getting lost in retrieval.",
    features: [
      "Layout-aware PDF parsing that preserves headings and tables",
      "Dense (FAISS) and lexical (BM25) search merged with Reciprocal Rank Fusion",
      "Citation verification that audits answers against source chunks",
      "Evaluation pipeline using RAGAS metrics",
    ],
    flow: ["PDF parsing", "FAISS + BM25", "Rank fusion", "Cited answer"],
    stack: ["Python", "FastAPI", "Gemini", "FAISS", "React", "TypeScript"],
  },
  {
    slug: "credit-risk",
    problem: "Only 6.7% of borrowers in the data defaulted, so a model can look accurate while missing the people who matter.",
    decisions: ["Class weighting to handle imbalance instead of judging by accuracy alone","Decision threshold swept from 0.10 to 0.90 to minimise business cost","Compared XGBoost, LightGBM, Random Forest and a stacking ensemble","SHAP values show why each prediction was made"],
    title: "Credit Risk Prediction",
    kicker: "Machine learning",
    categories: ["AI / ML"],
    description:
      "Predicts whether a borrower will default within two years, and explains each prediction. Trained on the Kaggle Give Me Some Credit dataset.",
    features: [
      "XGBoost reached 0.854 ROC-AUC on an imbalanced dataset (6.7% defaulters)",
      "Cost-based threshold tuning raised default recall from 35% to 57%",
      "Per-prediction SHAP explanations",
      "Streamlit app for real-time scoring",
    ],
    flow: ["117K records", "Feature engineering", "Model + threshold", "SHAP report"],
    stack: ["Python", "XGBoost", "LightGBM", "scikit-learn", "SHAP", "Streamlit"],
  },
];

export const experience = [
  {
    role: "Fellow, District Collector Internship Programme (DC-FIP)",
    org: "Narayanpur, Chhattisgarh",
    period: "2026",
    tag: "government",
    points: [
      "Selected for a competitive 6-month fellowship that places engineering students on district-level problems.",
    ],
  },
  {
    role: "Tech Intern, Police Tech Collaboration",
    org: "Mahasamund Police",
    period: "2026",
    tag: "government",
    points: [
      "Developed an e-Challan digitization system.",
      "Built a big-data pattern analysis pipeline for toll data.",
      "Developed a WhatsApp chatbot for citizen complaint registration.",
    ],
  },
  {
    role: "Tech Intern, Event Technology",
    org: "Abujhmad Marathon · Bastar Heritage Marathon",
    period: "2025 – 2026",
    tag: "civic",
    points: [
      "Supported participant registration, result processing and on-ground coordination for Abujhmad Marathon 2025 and 2026, Chhattisgarh's largest marathon.",
      "Joined the tech team for Bastar Heritage Marathon 2026, covering registration and results for thousands of participants.",
    ],
  },
  {
    role: "Marketing & Sponsorship Lead",
    org: "TEDx BITD · Entrepreneurship Cell, BIT Durg",
    period: "2024 – 2025",
    tag: "leadership",
    points: [
      "Secured and managed ₹4 Lakhs in sponsorships for TEDx BITD 2025 as part of a 4-member core team.",
      "Supported marketing and outreach for Shark Tank BITD.",
    ],
  },
];

export const education = [
  {
    school: "Bhilai Institute of Technology, Durg",
    detail: "B.Tech, Computer Science & Engineering (Data Science) · CGPA 7.5/10",
    period: "2023 – 2027",
  },
  { school: "Govt. Higher Secondary School", detail: "Class 12, CGBSE · 72.8%", period: "2023" },
  { school: "Guru Nanak School, Dalli Rajhara", detail: "Class 10, CGBSE · 95.6%", period: "2021" },
];

export const skills = [
  { group: "Languages", items: ["Python", "Java", "C", "TypeScript", "SQL"] },
  { group: "Web & Backend", items: ["React", "Vite", "FastAPI", "Flask", "Socket.IO"] },
  { group: "Data & ML", items: ["scikit-learn", "XGBoost", "SHAP", "FAISS", "Data analysis", "Big-data pattern analysis"] },
  { group: "Databases & Platforms", items: ["PostgreSQL", "Supabase", "Vercel", "Git", "GitHub"] },
  { group: "AI Engineering", items: ["RAG", "LLM integration", "Prompt engineering", "AI-assisted development"] },
  { group: "Integrations & Networking", items: ["WhatsApp Business API", "SNMPv3", "MapLibre"] },
];

export const achievements = [
  {
    title: "DC-FIP 2026 Fellow",
    text: "Selected for a government-backed fellowship that puts students on live district-level problems.",
  },
  {
    title: "Marathon tech at scale",
    text: "Tech support for two state-level marathons, Abujhmad and Bastar Heritage, with thousands of participants.",
  },
  {
    title: "₹4 Lakhs raised",
    text: "Sponsorships secured for TEDx BITD 2025 as part of the core sponsorship team.",
  },
];

export const quickFacts: [string, string][] = [
  ["LOOKING FOR", "SDE internship and software developer roles"],
  ["EDUCATION", "B.Tech CSE (Data Science), BIT Durg · CGPA 7.5/10 · graduating 2027"],
  ["GOVTECH", "DC-FIP 2026 fellow. e-Challan, toll-data analysis and a WhatsApp complaint bot with Mahasamund Police"],
  ["BEST PROJECT", "Hariyar Raipur, a co-built civic tree-planting platform with a live demo"],
  ["STACK", "Python, Java, TypeScript, React, PostgreSQL, Supabase, ML and RAG"],
  ["LEADERSHIP", "₹4 Lakhs in sponsorships for TEDx BITD 2025, 4-member team"],
];

export const archive: { year: string; name: string; context: string; built: string; href?: string }[] = [
  { year: "2026", name: "Hariyar Raipur", context: "Civic platform, co-built", built: "React · Supabase", href: "https://harihar-mu.vercel.app/" },
  { year: "2026", name: "FinSight", context: "Capstone, team of 3", built: "FastAPI · FAISS · React" },
  { year: "2026", name: "e-Challan digitization", context: "Mahasamund Police", built: "GovTech" },
  { year: "2026", name: "Toll data pattern analysis", context: "Mahasamund Police", built: "Big-data analysis" },
  { year: "2026", name: "Complaint registration chatbot", context: "Mahasamund Police", built: "WhatsApp Business API" },
  { year: "2025", name: "Mental health support chatbot", context: "Personal project", built: "Python · NLP" },
  { year: "2024", name: "Inventory management system", context: "Personal project", built: "Java · Python" },
  { year: "—", name: "SCADA Network Monitor", context: "Network monitoring", built: "Flask · SNMPv3", href: "https://github.com/manishBambe/SCADA-Network-Monitor" },
  { year: "—", name: "Credit Risk Prediction", context: "Machine learning", built: "XGBoost · SHAP" },
];

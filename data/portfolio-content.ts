export type SiteMeta = {
  name: string;
  brandLabel: string;
  roleTitle: string;
  availability: string;
  location: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  resumeUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  leetcodeUrl: string;
  headline: string;
  subheadline: string;
  aboutLead: string;
  aboutDetail: string;
};

export type ClientBrand = {
  name: string;
  shortName: string;
  initials: string;
  build: string;
  href: string;
  marqueeClass?: string;
};

export type CareerRung = {
  id: string;
  title: string;
  organization: string;
  timeframe: string;
  kind: "Education" | "R&D" | "AI Engineering" | "Enterprise SWE" | "Freelance";
  impactHeadline: string;
  summary: string;
};

export type ProjectCategory =
  | "All"
  | "Client Work"
  | "Applied AI"
  | "Full Stack"
  | "Scientific & Data";

export type ProjectShot = {
  src: string;
  focus: string;
  zoom?: number;
};

export type CaseStudyProject = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  clientOrContext: string;
  year: string;
  featured: boolean;
  liveUrl: string | null;
  githubUrl: string | null;
  metricsLabel: string;
  summary: string;
  problem: string;
  architecture: string;
  outcome: string;
  tech: string[];
  previewImage?: string;
  shots?: ProjectShot[];
  previewVariant:
    | "biothrust"
    | "nanoparallel"
    | "bandgap"
    | "interviewer"
    | "finwise"
    | "legal"
    | "terminal";
};

export type ServiceOffering = {
  id: string;
  index: string;
  title: string;
  summary: string;
  stack: string[];
  engagement: string;
};

export type AchievementItem = {
  title: string;
  detail: string;
  metric: string;
};

export const siteMeta: SiteMeta = {
  name: "Anirudh Sharma",
  brandLabel: "Anirudh Sharma",
  roleTitle: "Software Engineer, AI Systems Builder & Independent Freelancer",
  availability: "Available for freelance builds & engineering roles",
  location: "Bengaluru, India",
  email: "anirudh7371@gmail.com",
  phone: "+91 82952 50473",
  whatsappNumber: "918295250473",
  resumeUrl:
    "https://drive.google.com/file/d/1T4KQkkQTMPycl9Mj286_JbF44ar6qhZN/view?usp=share_link",
  linkedinUrl: "https://www.linkedin.com/in/anirudh2511/",
  githubUrl: "https://github.com/anirudh7371",
  leetcodeUrl: "https://leetcode.com/u/Anirudh7371/",
  headline: "Production software and applied AI systems built to ship.",
  subheadline:
    "Software Engineer and independent freelance developer with 7+ clients served across full-stack web platforms, LLM/RAG workflows, scientific data interfaces, and cloud migrations.",
  aboutLead:
    "I work across the full delivery loop, from interface architecture and Python/TypeScript backends to containerized cloud rollouts and automated testing.",
  aboutDetail:
    "Final-year B.Tech Computer Science student at VIT Vellore (8.81 CGPA) and Software Engineer 1 at Kulicke & Soffa Industries, pairing enterprise release discipline with rapid independent client shipping.",
};

export const clientBrands: ClientBrand[] = [
  {
    name: "NanoParallel Daily",
    shortName: "NanoParallelDaily",
    initials: "NP",
    build: "Editorial publishing platform",
    href: "https://www.nanoparalleldaily.com",
    marqueeClass: "s-brand-mark--condensed",
  },
  {
    name: "Nanosapience",
    shortName: "Nanosapience",
    initials: "NS",
    build: "Applied AI client build",
    href: "/projects",
  },
  {
    name: "ABNX Labs",
    shortName: "ABNX Labs",
    initials: "AB",
    build: "Research platform engineering",
    href: "https://www.abnxlab.com",
    marqueeClass: "s-brand-mark--wide",
  },
  {
    name: "BioThrust",
    shortName: "BioThrust",
    initials: "BT",
    build: "Biotech web platform",
    href: "https://www.biothrust.com",
  },
  {
    name: "RAJ Agro Farming & Consultancy",
    shortName: "RAJ Agro",
    initials: "RA",
    build: "Business web platform",
    href: "/projects",
    marqueeClass: "s-brand-mark--mono",
  },
  {
    name: "NexoraDyne",
    shortName: "NexoraDyne",
    initials: "NX",
    build: "Full-stack product system",
    href: "/projects",
  },
  {
    name: "BandGap-IN",
    shortName: "BandGap-IN",
    initials: "BG",
    build: "Scientific materials interface",
    href: "https://github.com/anirudh7371",
    marqueeClass: "s-brand-mark--serif",
  },
];

export const careerLadderRungs: CareerRung[] = [
  {
    id: "vit-cs",
    title: "B.Tech in Computer Science & Engineering",
    organization: "Vellore Institute of Technology (VIT Vellore)",
    timeframe: "Sept 2022 – May 2026",
    kind: "Education",
    impactHeadline: "8.81 CGPA · Led ML workshops for 150+ students",
    summary:
      "Built core foundations in algorithms, distributed systems, DBMS, and applied machine learning while mentoring peers and competing in national hackathons.",
  },
  {
    id: "myperro-rd",
    title: "Research & Development Intern",
    organization: "MyPerro",
    timeframe: "Aug 2023 – Jan 2024",
    kind: "R&D",
    impactHeadline: "Real-time wearable sensor telemetry & activity pipelines",
    summary:
      "Contributed to hardware R&D and embedded telemetry analysis for a smart pet health monitoring collar.",
  },
  {
    id: "kuppismart-ml",
    title: "Machine Learning & AI Developer Intern",
    organization: "KuppiSmart Solutions Pvt Ltd",
    timeframe: "May 2024 – Jun 2024",
    kind: "AI Engineering",
    impactHeadline: "+25% model accuracy · -35% training time · 200+ users",
    summary:
      "Built computer vision and analytical pipelines translating agricultural data into real-time operational decisions.",
  },
  {
    id: "codebiceps-ai",
    title: "AI Engineer Intern",
    organization: "CodeBiceps",
    timeframe: "May 2025 – Jul 2025",
    kind: "AI Engineering",
    impactHeadline: "+25% frontend load efficiency · 30+ issues resolved",
    summary:
      "Architected RAG and NLP diagnostic pipelines turning Lighthouse performance audits into prioritized engineering actions.",
  },
  {
    id: "kulicke-swe",
    title: "Software Engineer 1",
    organization: "Kulicke & Soffa Industries (via ASM Technologies)",
    timeframe: "Jun 2025 – Present",
    kind: "Enterprise SWE",
    impactHeadline: "~72% Jest coverage (+55 pp) · Multi-region UAT/Prod",
    summary:
      "Delivering production enhancements for a global semiconductor equipment web platform alongside US-based engineering leadership.",
  },
  {
    id: "freelance-studio",
    title: "Independent Freelance Developer & AI Builder",
    organization: "7+ Clients Served",
    timeframe: "2024 – Present",
    kind: "Freelance",
    impactHeadline: "7+ client shipments across web, AI & scientific tools",
    summary:
      "Partnering directly with startups, research teams, and founders to redesign web platforms, deploy applied AI workflows, and migrate cloud workloads without downtime.",
  },
];

export const caseStudyProjects: CaseStudyProject[] = [
  {
    id: "biothrust",
    slug: "biothrust",
    title: "BioThrust",
    subtitle: "Client Web Platform Redesign & Full-Stack Build",
    category: "Client Work",
    clientOrContext: "Client Deployment · Biotech",
    year: "2025",
    featured: true,
    liveUrl: "https://www.biothrust.com",
    githubUrl: null,
    metricsLabel: "Live production platform",
    summary:
      "Redesigned and engineered BioThrust's web platform for clear technical positioning, fast page loads, and maintainable content delivery.",
    problem:
      "BioThrust needed a cohesive web presence that communicated specialized biotechnology offerings clearly to enterprise buyers without sluggish legacy templates.",
    architecture:
      "Built a responsive, component-driven full-stack web architecture with structured content modules, clean semantic markup, and asset optimization.",
    outcome:
      "Shipped to production at biothrust.com with faster initial load performance, consistent visual hierarchy across devices, and frictionless inquiry flows.",
    tech: ["Next.js", "React", "TypeScript", "Full-Stack Web", "Responsive UI"],
    previewImage: "/images/projects/biothrust.png",
    shots: [
      { src: "/images/projects/biothrust.png", focus: "50% 46%", zoom: 2.1 },
      { src: "/images/projects/biothrust.png", focus: "92% 100%", zoom: 1.8 },
      { src: "/images/projects/biothrust_chrome.png", focus: "50% 0%" },
    ],
    previewVariant: "biothrust",
  },
  {
    id: "nanoparalleldaily",
    slug: "nanoparalleldaily",
    title: "NanoParallelDaily",
    subtitle: "Client Web Platform & Digital Publishing System",
    category: "Client Work",
    clientOrContext: "Client Deployment · Media & Tech",
    year: "2025",
    featured: true,
    liveUrl: "https://www.nanoparalleldaily.com",
    githubUrl: null,
    metricsLabel: "Live production platform",
    summary:
      "Architected and shipped a fast, reader-first web platform for daily technical dispatches and parallel computing coverage.",
    problem:
      "The client required a clean editorial publishing platform capable of serving daily dispatches with sharp typography, reliable indexing, and zero visual bloat.",
    architecture:
      "Engineered a modular Next.js publishing frontend paired with structured data routing, clean metadata, and mobile-first reading ergonomics.",
    outcome:
      "Launched live at nanoparalleldaily.com, giving the editorial team an uncluttered, high-speed reading experience across desktop and mobile.",
    tech: ["Next.js", "TypeScript", "Editorial Layout", "SEO", "Cloud Hosting"],
    previewImage: "/images/projects/NanoparallelDaily.png",
    shots: [
      { src: "/images/projects/NanoparallelDaily.png", focus: "20% 40%", zoom: 2 },
      { src: "/images/projects/NanoparallelDaily.png", focus: "78% 44%", zoom: 2 },
      { src: "/images/projects/nanoparalleldaily_chrome.png", focus: "50% 0%" },
    ],
    previewVariant: "nanoparallel",
  },
  {
    id: "abnx-labs",
    slug: "abnx-labs",
    title: "ABNX Labs",
    subtitle: "Client Website for a Nanotechnology Research Lab",
    category: "Client Work",
    clientOrContext: "Client Deployment · Research",
    year: "2026",
    featured: true,
    liveUrl: "https://www.abnxlab.com",
    githubUrl: null,
    metricsLabel: "Client website",
    summary:
      "Designed and built the web presence for Advanced Bio NanoXplore, covering research areas, facilities, software, and collaboration enquiries.",
    problem:
      "The lab needed a single site that presents its research, facilities, and ways to work together to academic and industry visitors.",
    architecture:
      "Built a responsive, component-driven site with structured sections for R&D, facilities, news, and contact.",
    outcome:
      "Delivered a consistent, responsive site the team can keep extending as research and facilities grow.",
    tech: ["Web Platform", "Responsive UI"],
    previewImage: "/images/projects/abnxlabs.png",
    shots: [
      { src: "/images/projects/abnxlabs.png", focus: "22% 80%", zoom: 2 },
      { src: "/images/projects/abnxlabs.png", focus: "78% 52%", zoom: 2.2 },
      { src: "/images/projects/abnxlabs_chrome.png", focus: "50% 0%" },
    ],
    previewVariant: "biothrust",
  },
  {
    id: "nanosapience",
    slug: "nanosapience",
    title: "Nanosapience",
    subtitle: "Client Website for a Green Nanotechnology Company",
    category: "Client Work",
    clientOrContext: "Client Deployment · Nanotech",
    year: "2026",
    featured: true,
    liveUrl: "https://nanosapience.com",
    githubUrl: null,
    metricsLabel: "Client website",
    summary:
      "Designed and built the web presence for Nanosapience Private Limited, presenting its green nanotechnology work in agriculture, water purification and industrial sustainability.",
    problem:
      "The company needed a credible site that explains specialized nanoscience work to industry visitors without reading like a research paper.",
    architecture:
      "Built a responsive, component-driven site with structured sections for products, services, team and contact.",
    outcome:
      "Delivered a consistent, responsive site the team can keep extending as products and partnerships grow.",
    tech: ["Web Platform", "Responsive UI"],
    previewImage: "/images/projects/nanosapience.png",
    shots: [
      { src: "/images/projects/nanosapience.png", focus: "16% 45%", zoom: 2 },
      { src: "/images/projects/nanosapience.png", focus: "72% 32%", zoom: 2 },
      { src: "/images/projects/nanosapience.png", focus: "50% 0%" },
    ],
    previewVariant: "biothrust",
  },
  {
    id: "raj-agro",
    slug: "raj-agro",
    title: "RAJ Agro",
    subtitle: "Client Website for a Farming Consultancy",
    category: "Client Work",
    clientOrContext: "Client Deployment · Agriculture",
    year: "2026",
    featured: true,
    liveUrl: "https://agricultureconsultancy.com",
    githubUrl: null,
    metricsLabel: "Client website",
    summary:
      "Designed and built the bilingual web presence for RAJ Agro Farming & Consultancy, a mushroom farming training center in Patna, with training, subsidy guidance and direct enquiry flows.",
    problem:
      "The consultancy needed a site that explains training programs and government scheme guidance in simple language and converts visitors into enquiries.",
    architecture:
      "Built a responsive site with structured sections for training, loan and subsidy guidance, mushroom types and careers, in English and Hindi.",
    outcome:
      "Delivered a responsive, bilingual site with clear enquiry paths through phone and WhatsApp.",
    tech: ["Web Platform", "Responsive UI", "i18n"],
    previewImage: "/images/projects/RajAgro.png",
    shots: [
      { src: "/images/projects/RajAgro.png", focus: "26% 42%", zoom: 2 },
      { src: "/images/projects/RajAgro.png", focus: "88% 55%", zoom: 2 },
      { src: "/images/projects/RajAgro.png", focus: "50% 0%" },
    ],
    previewVariant: "biothrust",
  },
  {
    id: "bandgap-in",
    slug: "bandgap-in",
    title: "BandGap-IN",
    subtitle: "Scientific Materials & Electronic Bandgap Data Interface",
    category: "Scientific & Data",
    clientOrContext: "Scientific & Data Platform",
    year: "2025",
    featured: true,
    liveUrl: null,
    githubUrl: "https://github.com/anirudh7371",
    metricsLabel: "High-density scientific UI",
    summary:
      "High-density scientific exploration interface for querying semiconductor bandgap properties, material compositions, and comparative plots.",
    problem:
      "Researchers working with material property datasets often fight slow spreadsheets and fragmented scripts when comparing electronic bandgap candidates.",
    architecture:
      "Built a structured scientific dashboard pairing filterable material tables, tabular property readouts, and interactive visualization layers over clean API endpoints.",
    outcome:
      "Unified bandgap lookup and material screening into a calm, legible interface tailored for rapid technical inspection.",
    tech: ["React", "Python", "Scientific UI", "Data Visualization", "REST APIs"],
    previewImage: "/images/projects/bandgap.jpg",
    shots: [
      { src: "/images/projects/bandgap.jpg", focus: "27% 50%", zoom: 2.3 },
      { src: "/images/projects/bandgap.jpg", focus: "72% 70%", zoom: 2.3 },
      { src: "/images/projects/bandgap.jpg", focus: "50% 47%", zoom: 1.28 },
    ],
    previewVariant: "bandgap",
  },
  {
    id: "ai-interviewer",
    slug: "ai-interviewer",
    title: "AI Interviewer",
    subtitle: "Automated Technical & Behavioral Interview System",
    category: "Applied AI",
    clientOrContext: "Flagship AI System",
    year: "2025",
    featured: true,
    liveUrl: null,
    githubUrl: "https://github.com/anirudh7371",
    metricsLabel: "-60% manual screening · 100+ sessions",
    summary:
      "Generates and evaluates technical and behavioral interviews from Excel rubrics using LangChain, LLMs, and RAG on Google Cloud Run.",
    problem:
      "Engineering hiring teams spend hours manually tailoring first-round technical screens and scoring candidate transcripts inconsistently.",
    architecture:
      "Ingests structured Excel competency sheets into a LangChain + RAG pipeline, evaluates responses against role rubrics, and runs inside Docker on Cloud Run with CloudSQL.",
    outcome:
      "Reduced manual screening effort by 60% while supporting 100+ concurrent interview sessions with reproducible evaluation logs.",
    tech: ["LangChain", "RAG", "LLMs", "Docker", "Cloud Run", "CloudSQL"],
    previewImage: "/images/projects/ai-interviewer.jpg",
    shots: [
      { src: "/images/projects/ai-interviewer.jpg", focus: "28% 36%", zoom: 2.3 },
      { src: "/images/projects/ai-interviewer.jpg", focus: "70% 56%", zoom: 2.3 },
      { src: "/images/projects/ai-interviewer.jpg", focus: "50% 50%", zoom: 1.3 },
    ],
    previewVariant: "interviewer",
  },
  {
    id: "finwise",
    slug: "finwise",
    title: "FinWise",
    subtitle: "AI Personal Finance & OCR Budgeting Platform",
    category: "Full Stack",
    clientOrContext: "Full-Stack AI Product",
    year: "2025",
    featured: true,
    liveUrl: null,
    githubUrl:
      "https://github.com/anirudh7371/FinWise-AI-Powered-Personal-Finance-Assistant-Tip-Generator",
    metricsLabel: "500+ users · +85% engagement",
    summary:
      "Full-stack personal finance copilot combining Next.js, Python, PostgreSQL, OCR receipt capture, and Gemini-powered budgeting guidance.",
    problem:
      "Manual expense categorization and generic budgeting charts cause most users to abandon personal finance trackers within two weeks.",
    architecture:
      "Combined a Next.js frontend and PostgreSQL ledger with an OCR receipt extraction service and LangChain + Gemini recommendation engine.",
    outcome:
      "Supported 500+ users, lifting engagement by 85% and reducing manual budgeting overhead by 70%.",
    tech: ["Next.js", "Python", "PostgreSQL", "OCR", "LangChain", "Gemini API"],
    previewImage: "/images/projects/finwise.jpg",
    shots: [
      { src: "/images/projects/finwise.jpg", focus: "36% 42%", zoom: 2.3 },
      { src: "/images/projects/finwise.jpg", focus: "79% 48%", zoom: 2.3 },
      { src: "/images/projects/finwise.jpg", focus: "50% 50%", zoom: 1.3 },
    ],
    previewVariant: "finwise",
  },
  {
    id: "legal-document-demystifier",
    slug: "legal-document-demystifier",
    title: "Legal Document Demystifier",
    subtitle: "Structured Contract Analysis & Real-Time Q&A",
    category: "Applied AI",
    clientOrContext: "AI Document Intelligence",
    year: "2025",
    featured: false,
    liveUrl: null,
    githubUrl: "https://github.com/anirudh7371",
    metricsLabel: "92% summary accuracy · -65% review time",
    summary:
      "FastAPI + RAG platform extracting clauses, entities, and risk flags from legal documents with grounded Q&A.",
    problem:
      "Non-legal stakeholders struggle to identify hidden liability clauses and obligations inside dense multi-page agreements.",
    architecture:
      "Dockerized FastAPI backend running retrieval-augmented Google Gemini extraction, paired with Firebase Auth and Firestore for persistent Q&A threads.",
    outcome:
      "Achieved 92% structural extraction accuracy across 500+ test samples and cut initial review time by 65%.",
    tech: ["FastAPI", "RAG", "Google Gemini", "Docker", "Firebase Auth", "Firestore"],
    previewVariant: "legal",
  },
  {
    id: "legalmind-ai",
    slug: "legalmind-ai",
    title: "LegalMind AI",
    subtitle: "Multi-Agent Legal Analytics & Risk Workspace",
    category: "Applied AI",
    clientOrContext: "Multi-Agent Architecture",
    year: "2025",
    featured: false,
    liveUrl: null,
    githubUrl: "https://github.com/anirudh7371/LegalMind-AI",
    metricsLabel: "Multi-agent RAG pipeline",
    summary:
      "Multi-agent LLM workflow for cross-referencing legal precedents, assessing contract risks, and drafting structured briefs.",
    problem:
      "Single-prompt summarizers miss nuanced cross-document contradictions and fail to separate risk analysis from plain explanation.",
    architecture:
      "Orchestrated specialized extraction, risk-scoring, and citation-grounding agents over a shared vector index.",
    outcome:
      "Delivered traceable, clause-backed risk breakdowns with clearer separation between extracted facts and analytical commentary.",
    tech: ["Python", "Multi-Agent LLMs", "RAG", "Legal Analytics"],
    previewVariant: "legal",
  },
  {
    id: "paper-reviewer",
    slug: "paper-reviewer",
    title: "Paper-Reviewer",
    subtitle: "Reproducible AI Technical Paper Evaluation",
    category: "Applied AI",
    clientOrContext: "Open Source · Automation",
    year: "2024",
    featured: false,
    liveUrl: null,
    githubUrl: "https://github.com/anirudh7371/Paper-Reviewer",
    metricsLabel: "Automated review pipeline",
    summary:
      "Structured evaluation pipeline assisting researchers and reviewers with methodology checks and reproducible technical critiques.",
    problem:
      "Reviewing dense academic manuscripts requires repetitive structural checks before deep methodological critique can begin.",
    architecture:
      "Built deterministic parsing stages coupled with NLP rubric evaluation in Python for repeatable section-by-section scoring.",
    outcome:
      "Standardized initial paper triage and surfaced methodological gaps early in the review cycle.",
    tech: ["Python", "NLP", "AI Evaluation", "Automation"],
    previewVariant: "terminal",
  },
  {
    id: "customer-data-management",
    slug: "customer-data-management",
    title: "Customer Data Management",
    subtitle: "Containerized Full-Stack CRM & Query Engine",
    category: "Full Stack",
    clientOrContext: "Backend & Cloud Ops",
    year: "2024",
    featured: false,
    liveUrl: null,
    githubUrl: "https://github.com/anirudh7371/Customer-DataManagement",
    metricsLabel: "Docker + Nginx deployment",
    summary:
      "Containerized React, Node.js, and Express platform engineered for reliable customer record administration and fast querying.",
    problem:
      "Fragmented customer spreadsheets and ad-hoc API scripts led to inconsistent record state and fragile deployments.",
    architecture:
      "Implemented RESTful Node.js/Express services behind Nginx reverse proxy, paired with a React admin frontend and Docker Compose orchestration.",
    outcome:
      "Unified CRUD workflows and repeatable containerized deployments across local and staging environments.",
    tech: ["React", "Node.js", "Express", "Docker", "Nginx", "REST APIs"],
    previewVariant: "terminal",
  },
  {
    id: "automatic-parking-rl",
    slug: "automatic-parking-rl",
    title: "Autonomous Parking Policy (RL)",
    subtitle: "Unity ML-Agents & PyTorch Control Simulation",
    category: "Scientific & Data",
    clientOrContext: "Simulation & Reinforcement Learning",
    year: "2024",
    featured: false,
    liveUrl: "https://drive.google.com/file/d/1KNuZn0s__RQFRLmdPLM1ncwvkyvCmBa8/view?pli=1",
    githubUrl:
      "https://github.com/anirudh7371/Automatic_Parking_System_using_ReinforcementLearning_with_Simulation_in_Unity",
    metricsLabel: "Unity ML-Agents + PyTorch",
    summary:
      "Reinforcement learning agent trained in Unity 3D environments to execute collision-free parallel and bay parking maneuvers.",
    problem:
      "Rule-based steering heuristics fail in tight, varied obstacle layouts without continuous sensory feedback.",
    architecture:
      "Built a C# Unity physics environment feeding raycast distance observations into a PyTorch PPO policy via ML-Agents.",
    outcome:
      "Trained policies capable of converging smoothly into target bays across randomized obstacle configurations.",
    tech: ["PyTorch", "Reinforcement Learning", "Unity", "ML-Agents", "C#"],
    previewVariant: "terminal",
  },
];

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "fullstack-platforms",
    index: "01",
    title: "Full-Stack Web Platforms & Redesigns",
    summary:
      "End-to-end engineering of fast, accessible web products and complete platform overhauls built for conversion, maintainability, and clean UX.",
    stack: ["Next.js", "React", "TypeScript", "FastAPI / Node", "PostgreSQL"],
    engagement: "Fixed-scope build or sprint retainer",
  },
  {
    id: "applied-ai",
    index: "02",
    title: "Applied AI & Agentic Systems",
    summary:
      "Production LLM features that actually hold up under real inputs: grounded retrieval, structured extraction, tool use, and evaluation.",
    stack: ["LangChain", "RAG", "MCP", "Python", "Gemini / OpenAI"],
    engagement: "Prototype-to-production sprint",
  },
  {
    id: "scientific-dashboards",
    index: "03",
    title: "Data & Scientific Dashboards",
    summary:
      "High-density enterprise and research interfaces engineered to make complex datasets legible, filterable, and fast to inspect.",
    stack: ["React", "TypeScript", "D3 / Canvas", "Python", "SQL"],
    engagement: "Project milestone or advisory",
  },
  {
    id: "cloud-migrations",
    index: "04",
    title: "Cloud Deployments & Migrations",
    summary:
      "Containerization, CI/CD hardening, and zero-downtime infrastructure migrations so shipping to production stays predictable.",
    stack: ["Docker", "AWS / GCP / Azure", "Cloud Run", "PostgreSQL", "CI/CD"],
    engagement: "Audit + migration execution",
  },
];

export const engineeringAchievements: AchievementItem[] = [
  {
    metric: "Top 1%",
    title: "Naukri Young Turks Competition",
    detail: "Ranked in the top 1% among 500,000+ nationwide participants.",
  },
  {
    metric: "Top 50",
    title: "Google AI Hackathon 2025",
    detail: "Global semifinalist selected out of 4,770+ competing teams.",
  },
  {
    metric: "Top 70",
    title: "Amazon ML Challenge 2025",
    detail: "Placed in the top 70 teams out of 10,000+ entries.",
  },
  {
    metric: "1st Place",
    title: "AI-ML Marvels Hackathon",
    detail: "Winner among 500+ participants at graVITas'23, VIT Vellore.",
  },
  {
    metric: "Runner-up",
    title: "DevJams Hackathon",
    detail: "Selected second overall from 200+ teams at Google Developer Student Club.",
  },
  {
    metric: "500+ Solved",
    title: "Competitive Programming",
    detail: "1500+ LeetCode contest rating and consistent algorithmic problem solving.",
  },
];

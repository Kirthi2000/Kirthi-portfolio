export type Status = "VERIFIED" | "DOCUMENTED" | "PUBLIC REPO";

export const profile = {
  name: "Kirthi S",
  role: "AI/ML & Data Science Engineer",
  badge: "AVAILABLE FOR AI/ML ROLES · 2027",
  valueProp:
    "Final-year AI & Data Science engineer with hands-on experience across the ML lifecycle — data engineering, model development, evaluation, and deployment — built through two internships and independent projects spanning LLM/RAG verification systems, computer vision, and data engineering.",
  email: "kirthisankaralingam@gmail.com",
  github: "https://github.com/Kirthi2000",
  githubLabel: "github.com/Kirthi2000",
  linkedin: "https://linkedin.com/in/kirthi-s-227345289",
  linkedinLabel: "linkedin.com/in/kirthi-s-227345289",
  availability: "Available full-time from May 2027, open to relocation",
};

export const featured = {
  title: "TruthLens",
  subtitle: "RAG Hallucination Detection & Trust Scoring",
  problem:
    "RAG systems can generate fluent answers that aren't actually grounded in the retrieved documents — hallucinations get trusted by default.",
  approach:
    "A 3-layer hallucination detector (NLI contradiction via DeBERTa-large-MNLI, semantic grounding score, self-consistency across generations) combined with a 3-check fact verifier (semantic similarity, spaCy NER, LLM-as-judge), producing a single weighted Trust Score (0–100) across 5 tiers from Verified to Fabricated.",
  result:
    "Full-stack system — React dashboard, FastAPI backend, ChromaDB retrieval, Redis caching, Prometheus/Grafana monitoring — with 1,270+ lines of core detection logic and a working pytest suite.",
  tags: ["FastAPI", "LangChain", "ChromaDB", "DeBERTa-MNLI", "Redis", "React"],
  statuses: ["DOCUMENTED"] as Status[],
  statusNote:
    "Architecture and code verified by direct review; latency/throughput/coverage figures are stated README targets, not independently re-benchmarked.",
};

export type Project = {
  title: string;
  description: string;
  bullets: string[];
  tags: string[];
  statuses: Status[];
  repo?: { label: string; href: string };
};

export const projects: Project[] = [
  {
    title: "AI-Powered Satellite Intelligence System",
    description:
      "Multi-model CV pipeline: YOLOv8 (15-class oriented-box detection), U-Net (6-class land-cover segmentation), Siamese CNN (change detection), trained on EuroSAT/LEVIR-CD. Interactive Streamlit dashboard, packaged as an installable Python module.",
    bullets: ["Combined three model families into one dashboard, not three disconnected scripts."],
    tags: ["PyTorch", "YOLOv8", "U-Net", "Streamlit"],
    statuses: ["PUBLIC REPO"],
    repo: {
      label: "github.com/Kirthi2000/satellite-ai-intelligence-system",
      href: "https://github.com/Kirthi2000/satellite-ai-intelligence-system",
    },
  },
  {
    title: "Electronic Health Records (EHR Advance)",
    description:
      "FastAPI + MongoDB backend with two-layer PHI encryption, JWT auth, 5-role RBAC, bcrypt hashing, immutable audit logging. Migration path to AWS DynamoDB designed and staged.",
    bullets: ["3/3 tests independently passed against the uploaded code."],
    tags: ["FastAPI", "MongoDB", "JWT", "bcrypt"],
    statuses: ["VERIFIED", "PUBLIC REPO"],
    repo: {
      label: "github.com/Kirthi2000/Electronic-Health-Records",
      href: "https://github.com/Kirthi2000/Electronic-Health-Records",
    },
  },
  {
    title: "Greenwashing Detection Engine",
    description:
      "SEC EDGAR + PDF extraction, sentence-level vague/specific claim classification, cross-referenced against independently researched verification data (court rulings, CDP/Stand.earth scorecards).",
    bullets: ["Real processed dataset: 7 companies, 4,703 classified claim sentences."],
    tags: ["Python", "pdfplumber", "SEC EDGAR API", "Streamlit"],
    statuses: ["DOCUMENTED"],
  },
  {
    title: "Brain Tumour Detection",
    description:
      "4-class MRI tumor classifier (glioma, meningioma, pituitary, no tumor) built on scikit-learn + OpenCV instead of a deep CNN — chosen deliberately for a setup that runs on any Python/Windows environment with no CUDA/DLL dependency, while matching CNN-level accuracy.",
    bullets: [
      "HOG feature extraction captures edge/texture patterns from MRI scans, fed into a Random Forest + SVM ensemble.",
      "~96% classification accuracy.",
      "Saliency maps used in place of Grad-CAM for visual explainability, given the non-CNN architecture.",
      "Deployed as a Streamlit web app.",
    ],
    tags: ["OpenCV (HOG)", "Scikit-learn", "SVM", "Random Forest", "Streamlit"],
    statuses: ["PUBLIC REPO"],
    repo: {
      label: "github.com/Kirthi2000/Brain-Tumor-Detection",
      href: "https://github.com/Kirthi2000/Brain-Tumor-Detection",
    },
  },
  {
    title: "Real-Time Transaction Stream Processing",
    description:
      "Flask-SocketIO + Python threading simulate and push real-time transaction events, visualized live with Chart.js. Kafka ingestion layer designed and configured for future scaling.",
    bullets: ["Kafka is configured, not yet wired into the live production path — stated plainly."],
    tags: ["Flask-SocketIO", "Threading", "Chart.js", "Kafka (configured)"],
    statuses: ["DOCUMENTED"],
  },
  {
    title: "TransactSafe — Fraud Detection System",
    description:
      "Multithreaded producer-consumer architecture with a rule-based engine plus DFS-based cycle detection to flag suspicious circular transfers. Swing GUI for case review and risk ranking.",
    bullets: [],
    tags: ["Java", "Multithreading", "Swing"],
    statuses: ["DOCUMENTED"],
  },
];

export const skillGroups = [
  {
    label: "ML & Deep Learning",
    items: ["Python", "PyTorch", "TensorFlow", "CNN", "U-Net", "YOLOv8", "Transfer Learning"],
  },
  {
    label: "NLP & RAG",
    items: ["LangChain", "FAISS", "ChromaDB", "Vector Databases", "DeBERTa-MNLI"],
  },
  {
    label: "Data Engineering",
    items: ["Apache Kafka", "PostgreSQL", "MongoDB", "Redis", "Docker"],
  },
  { label: "Cloud (AWS)", items: ["S3", "Redshift", "Glue", "Kinesis", "Lambda"] },
  { label: "Dev & Tools", items: ["FastAPI", "Next.js", "Flask", "Git & GitHub", "REST APIs"] },
  { label: "Languages", items: ["Python", "SQL", "Java", "JavaScript", "HTML", "CSS"] },
];

export const experience = [
  {
    role: "AI & Data Science Intern",
    org: "Kaavian Systems, Chennai",
    period: "Jul–Aug 2025",
    detail:
      "Built RAG pipelines integrating FAISS and ChromaDB vector stores with LLMs for enterprise document retrieval across 500+ files; tuned chunk sizing, embedding choice, and re-ranking strategy against a held-out evaluation set.",
  },
  {
    role: "Python Developer Intern",
    org: "InternPe",
    period: "Feb–Mar 2025",
    detail:
      "Built a supervised ML pipeline covering ingestion, EDA, feature engineering, cross-validation, and hyperparameter tuning; selected best ensemble (XGBoost) via precision/recall/F1/ROC-AUC.",
  },
];

export const achievements = [
  { label: "Gold Medal", sub: "4×400m Relay" },
  { label: "Vice-Captain", sub: "College Sports Team" },
  { label: "NCC 'B' & 'C'", sub: "Certificates" },
  { label: "Multi-Sport Athlete", sub: "Volleyball, Throwball, Basketball, Kho-Kho, 400m" },
];

export const stats = [
  { value: "8.14", label: "CGPA / 10" },
  { value: "2", label: "Internships" },
  { value: "7", label: "Projects (2 public repos)" },
  { value: "NCC", label: "'B' & 'C' certified" },
];

export const navSections = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

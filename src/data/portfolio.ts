export type SimulatorKind =
  | "sentinel"
  | "gridpulse"
  | "edge-iiot"
  | "uniselection"
  | "taskflow"
  | "crm";

export type ProjectTier = "flagship" | "archive" | "lab";

export interface ProjectScreenshot {
  label: string;
  caption: string;
  url: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface PipelineStep {
  step: string;
  title: string;
  tech: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  tier: ProjectTier;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  featured: boolean;
  simulator?: SimulatorKind;
  liveUrl?: string;
  liveHostname?: string;
  repoUrl: string;
  paperUrl?: string;
  summary: string;
  problemStatement: string;
  architectureSummary: string;
  engineeringHighlights: string[];
  visualPipeline?: PipelineStep[];
  stack: string[];
  metrics: ProjectMetric[];
  screenshots: ProjectScreenshot[];
  accentTag: string;
}

export interface BenchmarkModelRow {
  model: string;
  isSelected?: boolean;
  accuracy: number;
  precisionWt: number;
  recallWt: number;
  f1Wt: number;
  macroF1: number;
  rocAuc: number;
  prAucMacro: number;
  overfitGap: string;
  trainTimeSec: number;
  inferenceMsPer1k: number;
}

export interface CapabilityToolItem {
  name: string;
  detail: string;
}

export interface CapabilityItem {
  name: string;
  domain: "frontend" | "backend" | "ai" | "mobile-data";
  domainLabel: string;
  roleSummary: string;
  tools: CapabilityToolItem[];
  provenByProjectIds: string[];
}

export interface JourneyItem {
  period: string;
  tag: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
  linkUrl?: string;
  linkLabel?: string;
  internalRoute?: string;
  internalRouteLabel?: string;
}

export const PROFILE = {
  name: "Hamdan Ali",
  urduName: "ہمدان علی",
  monogram: "HA",
  role: "Full-Stack & AI Product Engineer",
  location: "Islamabad, Pakistan",
  shortBio:
    "Full-stack engineer building reliable web platforms, guardrailed AI copilots, and cross-platform software.",
  extendedBio:
    "BS Software Engineering student at Air University, Islamabad and software engineering alumnus at HindukushSoft Technologies. Creator of Sentinel Chitral (8-valley hazard early-warning platform) and GridPulse (177+ MW renewable fleet control room).",
  email: "Hamdanaly651@gmail.com",
  github: "https://github.com/Hamdanali3",
  githubHandle: "@Hamdanali3",
  avatarUrl: "/images/hamdan.jpg",
  timezone: "Asia/Karachi",
  availability: "Available for Full-Stack & AI Product Roles",
};

export const HERO_METRICS = [
  {
    value: "2 Live",
    label: "Cloud Platforms",
    detail: "Sentinel Chitral & GridPulse in production",
  },
  {
    value: "177+ MW",
    label: "Fleet Telemetry",
    detail: "Real-time hydro, solar & wind monitoring",
  },
  {
    value: "96",
    label: "Automated Tests",
    detail: "40 Flutter · 30 GridPulse · 16 TaskFlow · 10 Pytest",
  },
  {
    value: "284",
    label: "Indexed Universities",
    detail: "SHA-256 deterministic mobile sync parity",
  },
];

/**
 * 1. TWO PRIMARY LIVE FLAGSHIPS (Spotlighted upfront)
 */
export const FLAGSHIP_PROJECTS: PortfolioProject[] = [
  {
    id: "sentinel-chitral",
    index: "01",
    tier: "flagship",
    title: "Sentinel Chitral",
    subtitle: "Regional GLOF, Landslide & Weather Early-Warning Platform",
    category: "Full-Stack Web · Geospatial & AI Safety",
    year: "2026",
    featured: true,
    simulator: "sentinel",
    liveUrl: "https://sentinelchitral-app.vercel.app",
    liveHostname: "sentinelchitral-app.vercel.app",
    repoUrl: "https://github.com/Hamdanali3/Sentinel_Chitral",
    accentTag: "Live Platform · 8 Mountain Valleys",
    summary:
      "Real-time glacial lake outburst flood (GLOF) and landslide early-warning web platform monitoring eight Chitral valleys with MapLibre GL geospatial layers, batched 500-token Web Push alerts, an operator console, and Groq AI safety guidance.",
    problemStatement:
      "Communities across eight Hindu Kush valleys face rapid-onset glacial floods and seasonal landslides where delayed alerts carry real human cost, yet conventional channels lack valley-specific push delivery and strict telemetry integrity.",
    architectureSummary:
      "Next.js App Router + TypeScript client and route handlers paired with a Python FastAPI risk-scoring boundary, HTTP-only session authentication, Firestore RBAC (`admins/{uid}`), and 500-token batched Firebase Cloud Messaging multicast delivery.",
    visualPipeline: [
      {
        step: "01",
        title: "Risk Scoring",
        tech: "Python FastAPI · 8 Valleys",
      },
      {
        step: "02",
        title: "Fail-Safe Gate",
        tech: "Firestore · HTTP 503 Contract",
      },
      {
        step: "03",
        title: "Multicast Push",
        tech: "FCM · 500 Tokens / Batch",
      },
      {
        step: "04",
        title: "Map & Safety AI",
        tech: "Next.js · MapLibre · Groq",
      },
    ],
    engineeringHighlights: [
      "Enforces a strict HTTP 503 fail-safe contract when valley telemetry (`Bumburet`, `Rumbur`, `Birir`, `Reshun`, `Mastuj`, `Yarkhun`, `Torkhow`, `Golain`) is missing — refusing to render fabricated risk numbers in a public safety UI.",
      "Dual-layer PDMA operator security: client Firebase Auth paired with server-verified HTTP-only `sentinel_session` cookies and Firestore `admins/{uid}` RBAC checks before any broadcast executes.",
      "High-throughput FCM multicast dispatcher batching 500 push tokens per payload while pruning expired tokens and logging delivery diagnostics.",
      "Context-grounded Groq AI safety assistant conditioned on live valley risk states for evacuation and preparedness guidance.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Python (FastAPI)",
      "Firebase & Firestore",
      "FCM Web Push",
      "MapLibre GL",
      "Groq AI",
    ],
    metrics: [
      { value: "8 Valleys", label: "Live Geospatial Zones" },
      { value: "500 / Batch", label: "FCM Push Multicast" },
      { value: "HTTP 503", label: "Zero-Fake-Data Gate" },
      { value: "Live PWA", label: "Deployed on Vercel" },
    ],
    screenshots: [],
  },
  {
    id: "gridpulse",
    index: "02",
    tier: "flagship",
    title: "GridPulse",
    subtitle: "Chitral Renewable Fleet Control-Room & Work-Order Platform",
    category: "Full-Stack SPA · Laravel 12 API & AI Copilot",
    year: "2026",
    featured: true,
    simulator: "gridpulse",
    liveUrl: "https://grid-pulse-ruby.vercel.app",
    liveHostname: "grid-pulse-ruby.vercel.app",
    repoUrl: "https://github.com/Hamdanali3/GridPulse",
    accentTag: "177+ MW Fleet · Role-Scoped AI",
    summary:
      "Browser-based control room monitoring 177+ MW of hydro, solar, and wind generation across Chitral with 5-second telemetry, automated threshold alerts, Kanban field-crew work orders, and a dual-boundary Groq AI operations copilot.",
    problemStatement:
      "Hydro and solar stations across mountain valleys — including Golen Gol (108 MW) and Lawi (69 MW) — relied on fragmented logs and phone reporting, leaving operators without a unified live view of generation output, faults, or active field repairs.",
    architectureSummary:
      "Decoupled Laravel 12 REST API (PHP 8.3) with 3-tier RBAC (`Admin`, `Engineer`, `Viewer`), PostgreSQL/Supabase persistence, a 5-second telemetry & alert-rule engine, and a React 18 + TypeScript Recharts control room backed by Docker CI.",
    visualPipeline: [
      {
        step: "01",
        title: "5s Telemetry",
        tech: "108 MW + 69 MW Hydro & Solar",
      },
      {
        step: "02",
        title: "RBAC REST API",
        tech: "Laravel 12 · PostgreSQL",
      },
      {
        step: "03",
        title: "Alert → Kanban",
        tech: "Closed-Loop Work Orders",
      },
      {
        step: "04",
        title: "Control & AI",
        tech: "React · Recharts · PulseBot",
      },
    ],
    engineeringHighlights: [
      "Physics-modeled 5-second telemetry across Golen Gol (108 MW), Lawi (69 MW), solar arrays, and Shandur wind turbines, designed for drop-in IoT gateway replacement.",
      "Closed-loop Alert-to-Work-Order lifecycle: threshold faults raise deduplicated alerts that convert into Kanban work orders and auto-resolve upon field completion.",
      "Dual-boundary PulseBot AI: SQL-grounded Session Copilot for authenticated operators alongside a zero-DB Public Guide.",
      "Verified with 30 automated API & RBAC feature tests, mutation audit trails, normalized ERD, and Dockerized GitHub Actions CI.",
    ],
    stack: [
      "Laravel 12",
      "React",
      "TypeScript",
      "PostgreSQL / Supabase",
      "Recharts",
      "Groq AI (PulseBot)",
      "Docker CI",
    ],
    metrics: [
      { value: "177+ MW", label: "Hydro, Solar & Wind Fleet" },
      { value: "5s Cadence", label: "Live Telemetry & Rules" },
      { value: "30 Tests", label: "Automated API & RBAC" },
      { value: "3 Roles", label: "Audited Access Tiers" },
    ],
    screenshots: [
      {
        label: "Live Fleet Control Room",
        caption:
          "Real-time MW output, capacity factor rings, 60-minute generation curve, and Hindu Kush plant pins.",
        url: "https://raw.githubusercontent.com/Hamdanali3/GridPulse/main/docs/screenshots/02-overview.png",
      },
      {
        label: "Plant Telemetry & Health",
        caption:
          "Per-site 24h / 3d / 7d generation & efficiency charts with unit-level health scores.",
        url: "https://raw.githubusercontent.com/Hamdanali3/GridPulse/main/docs/screenshots/04-site-detail.png",
      },
      {
        label: "Automated Threshold Alerts",
        caption:
          "Deduplicated rule alerts across low efficiency, high temperature, and offline states.",
        url: "https://raw.githubusercontent.com/Hamdanali3/GridPulse/main/docs/screenshots/06-alerts.png",
      },
      {
        label: "Field-Crew Kanban Work Orders",
        caption:
          "Planned → In Progress → Blocked → Done board linked directly to originating plant alerts.",
        url: "https://raw.githubusercontent.com/Hamdanali3/GridPulse/main/docs/screenshots/07-work-orders.png",
      },
    ],
  },
];

/**
 * 2. CURATED ENGINEERING ARCHIVE (Featured secondary section: Mobile + ML Research)
 */
export const CURATED_ARCHIVE_PROJECTS: PortfolioProject[] = [
  {
    id: "uniselection",
    index: "03",
    tier: "archive",
    title: "UniSelection v2.0",
    subtitle: "Accredited Higher-Education Admissions, Eligibility & Scholarship App",
    category: "Flutter Mobile · Python Deterministic Sync",
    year: "2026",
    featured: true,
    simulator: "uniselection",
    repoUrl: "https://github.com/Hamdanali3/Uni_Selection",
    accentTag: "284 Universities · SHA-256 Sync Parity",
    summary:
      "Cross-platform Flutter mobile application and Python deterministic data-synchronization CLI helping students evaluate university eligibility, compare verified fee schedules, and track scholarships across 284 accredited institutions.",
    problemStatement:
      "Students navigating Pakistani and international admissions face fragmented deadlines, unverified scholarship claims, and multi-weight merit formulas across hundreds of institutions where stale numbers mislead critical decisions.",
    architectureSummary:
      "Clean-layered Flutter/Dart mobile client paired with an idempotent Python sync & validation CLI (`data.sync.cli`), PostgreSQL schema, statutory provenance validators, and SHA-256 dataset hash parity between backend and mobile bundles.",
    engineeringHighlights: [
      "Indexes 284 verified institutions (266 HEC-accredited Pakistani universities + 18 global destinations), 12 scholarship schemes, and 13 official government visa portals.",
      "Zero-drift sync pipeline: `python -m data.sync.cli test-idempotency` guarantees zero mutations on re-sync with exact SHA-256 parity across backend and mobile.",
      "Cleared all 8/8 Phase 2 release gates: 0 `flutter analyze` warnings, 40/40 Flutter unit & widget tests, and 10/10 Python `pytest` sync suites.",
      "Multi-criterion eligibility engine matching academic background, test scores, and regional quotas in real time.",
    ],
    stack: [
      "Flutter",
      "Dart",
      "Python Sync CLI",
      "PostgreSQL",
      "Pytest",
      "Widget Testing",
      "SHA-256 Parity",
    ],
    metrics: [
      { value: "284", label: "HEC & Global Universities" },
      { value: "40 / 40", label: "Flutter Tests Passing" },
      { value: "10 / 10", label: "Pytest Sync Suite" },
      { value: "8 / 8", label: "Release Gates Cleared" },
    ],
    screenshots: [],
  },
  {
    id: "edge-iiotset-pp-psfe",
    index: "04",
    tier: "archive",
    title: "Edge-IIoTset & PP-PSFE",
    subtitle: "Leakage-Sanitized 15-Class IoT Intrusion-Detection App & Research Study",
    category: "Applied ML Security · Flask API & Angular 22",
    year: "2026",
    featured: true,
    simulator: "edge-iiot",
    repoUrl:
      "https://github.com/Hamdanali3/Edge-IIoTset_From-a-Trained-ML-Model-to-a-Full-Stack-Research-Application",
    paperUrl:
      "https://github.com/Hamdanali3/Edge-IIoTset_From-a-Trained-ML-Model-to-a-Full-Stack-Research-Application/blob/main/Hamdan_Ali_PP-PSFE_IEEE_Paper.pdf",
    accentTag: "96.49% Sanitized Acc · 3.54 ms / 1k Flows",
    summary:
      "End-to-end ML security study and full-stack inference application auditing data leakage across 157,800 IoT network flows, introducing 24 privacy-preserving structural features (PP-PSFE), and serving 15-class predictions via Flask and Angular 22.",
    problemStatement:
      "Published models on Edge-IIoTset routinely report >99% accuracy by inadvertently memorizing dataset build artifacts and lab IP addresses, yet stripping those 15 leaky columns naively collapses HTTP web-attack detection.",
    architectureSummary:
      "Leakage-sanitized preprocessing + 24 scalar PP-PSFE descriptors (62 total features) benchmarked across 152,386 deduplicated flows and 4 model families with TreeSHAP explainability, served via Flask REST API to an Angular 22 dashboard.",
    engineeringHighlights: [
      "Audited 157,800 raw IoT flows, documenting 4 dataset flaws (mixed zero tokens, TShark CSV shift, 8 constant columns, 5,414 duplicates) and removing 15 lab-identifying columns.",
      "Engineered 24 privacy-preserving protocol-header descriptors (port semantics, TCP options, Shannon entropy, URI structure), lifting hard HTTP web-attack F1 from 0.44–0.66 to 0.86–0.93.",
      "Selected XGBoost model achieved 96.49% sanitized accuracy, 0.9618 macro-F1, 0.9991 ROC-AUC, and 3.54 ms latency per 1,000 flows.",
      "Packaged with a Flask REST API, Angular 22 inference dashboard, GitHub Actions CI, and an IEEE-format manuscript.",
    ],
    stack: [
      "Python",
      "XGBoost",
      "Scikit-Learn",
      "LightGBM",
      "TreeSHAP",
      "Flask API",
      "Angular 22",
    ],
    metrics: [
      { value: "96.49%", label: "Leakage-Sanitized Accuracy" },
      { value: "0.9618", label: "15-Class Macro F1" },
      { value: "3.54 ms", label: "Per 1,000 Flows" },
      { value: "152,386", label: "Clean Stratified Flows" },
    ],
    screenshots: [
      {
        label: "Full-Stack Inference Dashboard",
        caption:
          "Angular 22 + Flask operational UI classifying 62-feature IoT network flows across 15 attack classes.",
        url: "https://raw.githubusercontent.com/Hamdanali3/Edge-IIoTset_From-a-Trained-ML-Model-to-a-Full-Stack-Research-Application/main/output/dashboard_highres_screenshot.png",
      },
      {
        label: "End-to-End PP-PSFE Architecture",
        caption:
          "Pipeline from raw Edge-IIoTset sanitization and 24 structural descriptors to REST inference.",
        url: "https://raw.githubusercontent.com/Hamdanali3/Edge-IIoTset_From-a-Trained-ML-Model-to-a-Full-Stack-Research-Application/main/output/architecture_diagram.png",
      },
      {
        label: "TreeSHAP Global Attribution",
        caption:
          "Explainable AI verification confirming protocol-header structural features drive separability.",
        url: "https://raw.githubusercontent.com/Hamdanali3/Edge-IIoTset_From-a-Trained-ML-Model-to-a-Full-Stack-Research-Application/main/output/shap_feature_importance.png",
      },
      {
        label: "4-Model Benchmark & Confusion Matrices",
        caption:
          "Comparative evaluation across Logistic Regression, Random Forest, LightGBM, and XGBoost.",
        url: "https://raw.githubusercontent.com/Hamdanali3/Edge-IIoTset_From-a-Trained-ML-Model-to-a-Full-Stack-Research-Application/main/output/model_comparison.png",
      },
    ],
  },
];

/**
 * 3. ADDITIONAL ENGINEERING REPOSITORIES (Accessible in full archive & dedicated /work/[slug] routes)
 */
export const ADDITIONAL_ARCHIVE_PROJECTS: PortfolioProject[] = [
  {
    id: "taskflow",
    index: "05",
    tier: "lab",
    title: "TaskFlow",
    subtitle: "Dual-Surface Laravel 12 Kanban & Sanctum REST API Platform",
    category: "Backend & REST API Engineering",
    year: "2026",
    featured: false,
    simulator: "taskflow",
    repoUrl:
      "https://github.com/Hamdanali3/HindukushSoft-Technologies-Internship/tree/main/taskflow",
    accentTag: "Laravel 12 · 16/16 PHPUnit",
    summary:
      "Multi-user project and task management platform built during an 8-week software engineering internship, uniting session-authenticated Blade Kanban boards with a stateless Laravel Sanctum JSON REST API.",
    problemStatement:
      "Multi-user workspaces require consistent authorization gates across both server-rendered browser views and external bearer-token API clients without duplicating business logic.",
    architectureSummary:
      "Laravel 12 on PHP 8.3 using dedicated FormRequest validators, `ProjectPolicy` / `TaskPolicy` / `CommentPolicy` RBAC gates, Eloquent API Resources, normalized migrations, and a 16-test PHPUnit suite.",
    engineeringHighlights: [
      "Shared policy and validation boundary serving both Blade Kanban views and Sanctum Bearer-token REST endpoints.",
      "Documented normalized ERD, request-by-request code flow trace, and Postman API contract.",
      "16/16 passing PHPUnit feature tests covering authentication, tenant scoping, and RBAC invariants.",
    ],
    stack: [
      "Laravel 12",
      "PHP 8.3",
      "Laravel Sanctum",
      "Blade",
      "MySQL / SQLite",
      "PHPUnit",
    ],
    metrics: [
      { value: "16 / 16", label: "PHPUnit Tests Passing" },
      { value: "3 Policies", label: "Granular RBAC Gates" },
      { value: "< 45 ms", label: "Local API Latency" },
      { value: "Dual Surface", label: "Blade UI + JSON API" },
    ],
    screenshots: [],
  },
  {
    id: "fullstack-crm-lab",
    index: "06",
    tier: "lab",
    title: "Full-Stack Web & CRM Suite",
    subtitle: "Custom CRM Capstone & Modular React State Architecture",
    category: "Frontend Architecture & State",
    year: "2026",
    featured: false,
    simulator: "crm",
    repoUrl: "https://github.com/Hamdanali3/Full-stack-programmingg-lab",
    accentTag: "React 19 · TypeScript · Custom CRM",
    summary:
      "Progressive web engineering repository culminating in a custom Customer Relationship Management (CRM) web application alongside modular React state lifecycles and declarative routing.",
    problemStatement:
      "Structuring multi-stage customer pipelines and interactive dashboards requires predictable client state transitions, clean routing, and strict TypeScript data contracts.",
    architectureSummary:
      "Multi-module repository progressing from semantic HTML5/CSS3 and ES6 modules to a component-driven React + TypeScript SPA with multi-view CRM pipeline workflows.",
    engineeringHighlights: [
      "Custom CRM capstone structuring deal stages, weighted pipeline metrics, and multi-view customer workflows.",
      "Typed React state lifecycle components with declarative client-side routing and responsive layouts.",
    ],
    stack: ["React 19", "TypeScript", "React Router", "JavaScript (ES6+)", "CSS3"],
    metrics: [
      { value: "CRM App", label: "Capstone Build" },
      { value: "7+ Modules", label: "Progressive Web Labs" },
      { value: "React 19", label: "Component Architecture" },
      { value: "TypeScript", label: "Typed State Contracts" },
    ],
    screenshots: [],
  },
];

export const PROJECTS: PortfolioProject[] = [
  ...FLAGSHIP_PROJECTS,
  ...CURATED_ARCHIVE_PROJECTS,
  ...ADDITIONAL_ARCHIVE_PROJECTS,
];

export const IEEE_RESEARCH = {
  manuscriptTag: "Applied ML Security Study · October 2026",
  title:
    "Auditing Edge-IIoTset and Recovering Web-Attack Separability with Privacy-Preserving Protocol-Header Structural Features",
  author: "Hamdan Ali",
  affiliation:
    "Department of Creative Technologies (Software Engineering), Faculty of Computing and Artificial Intelligence, Air University, Islamabad, Pakistan",
  repoUrl:
    "https://github.com/Hamdanali3/Edge-IIoTset_From-a-Trained-ML-Model-to-a-Full-Stack-Research-Application",
  pdfUrl:
    "https://github.com/Hamdanali3/Edge-IIoTset_From-a-Trained-ML-Model-to-a-Full-Stack-Research-Application/blob/main/Hamdan_Ali_PP-PSFE_IEEE_Paper.pdf",
  abstractSummary:
    "After auditing all 157,800 rows of Edge-IIoTset and removing 15 leaky lab-identifying columns, naive sanitization collapses HTTP attack detection. PP-PSFE converts protocol headers and payloads into 24 privacy-preserving scalar descriptors prior to deletion, recovering 0.86–0.93 F1 on hard web-attack classes at 3.54 ms per 1,000 flows.",
  auditFindings: [
    {
      code: "Audit 01",
      title: "Mixed Zero Token Serialization",
      detail:
        'Placeholder zeros serialized inconsistently as string "0" vs "0.0" across capture files, letting tree splits fingerprint capture batches instead of attack behavior.',
    },
    {
      code: "Audit 02",
      title: "TShark CSV Comma Fault",
      detail:
        "Unescaped commas in TShark exports shifted textual protocol strings into adjacent numeric columns, corrupting downstream feature parsers.",
    },
    {
      code: "Audit 03",
      title: "5,414 Duplicates & 8 Constant Fields",
      detail:
        "Removed 8 zero-variance attributes and 5,414 duplicate flow records across splits to prevent train-to-test memorization.",
    },
    {
      code: "Audit 04",
      title: "24 PP-PSFE Structural Descriptors",
      detail:
        "Replaced 15 deleted lab-identifying columns (IPs, timestamps, raw payloads) with scalar port-role, TCP option, payload entropy, and URI structure features.",
    },
  ],
  benchmarkRows: [
    {
      model: "XGBoost (PP-PSFE Selected)",
      isSelected: true,
      accuracy: 96.49,
      precisionWt: 0.9663,
      recallWt: 0.9649,
      f1Wt: 0.9649,
      macroF1: 0.9618,
      rocAuc: 0.9991,
      prAucMacro: 0.9874,
      overfitGap: "+0.0057",
      trainTimeSec: 13.93,
      inferenceMsPer1k: 3.54,
    },
    {
      model: "LightGBM",
      accuracy: 96.33,
      precisionWt: 0.964,
      recallWt: 0.9633,
      f1Wt: 0.9632,
      macroF1: 0.9596,
      rocAuc: 0.9991,
      prAucMacro: 0.9888,
      overfitGap: "+0.0210",
      trainTimeSec: 7.61,
      inferenceMsPer1k: 18.35,
    },
    {
      model: "Random Forest",
      accuracy: 94.38,
      precisionWt: 0.9455,
      recallWt: 0.9438,
      f1Wt: 0.9438,
      macroF1: 0.9414,
      rocAuc: 0.9978,
      prAucMacro: 0.9768,
      overfitGap: "+0.0020",
      trainTimeSec: 3.46,
      inferenceMsPer1k: 10.35,
    },
    {
      model: "Logistic Regression (Baseline)",
      accuracy: 84.87,
      precisionWt: 0.8736,
      recallWt: 0.8487,
      f1Wt: 0.8479,
      macroF1: 0.8419,
      rocAuc: 0.9829,
      prAucMacro: 0.8656,
      overfitGap: "+0.0016",
      trainTimeSec: 23.18,
      inferenceMsPer1k: 0.43,
    },
  ] satisfies BenchmarkModelRow[],
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    name: "Frontend & Real-Time Interfaces",
    domain: "frontend",
    domainLabel: "Web UI",
    roleSummary:
      "Server-rendered Next.js applications, interactive geospatial risk maps, and live telemetry control rooms.",
    tools: [
      {
        name: "Next.js (App Router) & React 19",
        detail: "SSR, route handlers & live operational dashboards",
      },
      {
        name: "TypeScript",
        detail: "End-to-end typed contracts across client & API",
      },
      {
        name: "MapLibre GL, Recharts & Angular",
        detail: "8-valley GIS layers, 5s telemetry curves & ML UI",
      },
    ],
    provenByProjectIds: ["sentinel-chitral", "gridpulse", "edge-iiotset-pp-psfe"],
  },
  {
    name: "Backend APIs & Security Boundaries",
    domain: "backend",
    domainLabel: "APIs & Auth",
    roleSummary:
      "Role-scoped REST APIs, HTTP-only session auth, audit logging, and explicit fail-safe contracts.",
    tools: [
      {
        name: "Laravel 12 & PHP 8.3",
        detail: "3-tier RBAC policies, Sanctum tokens & 46 PHPUnit tests",
      },
      {
        name: "Python (FastAPI & Flask)",
        detail: "Hazard risk scoring & low-latency ML inference APIs",
      },
      {
        name: "HTTP 503 Fail-Safe & RBAC",
        detail: "Zero-fake-data guarantees & server-verified sessions",
      },
    ],
    provenByProjectIds: ["sentinel-chitral", "gridpulse", "taskflow"],
  },
  {
    name: "AI Copilots & Applied Machine Learning",
    domain: "ai",
    domainLabel: "AI & ML",
    roleSummary:
      "Guardrailed Groq LLM assistants and leakage-audited tabular ML pipelines with TreeSHAP explainability.",
    tools: [
      {
        name: "Groq LLM Copilots",
        detail: "Sub-second streaming safety & operations guidance",
      },
      {
        name: "Role-Scoped SQL Grounding",
        detail: "Authenticated PulseBot analytics vs. zero-DB public guide",
      },
      {
        name: "XGBoost, Scikit-Learn & TreeSHAP",
        detail: "96.49% sanitized 15-class IoT intrusion detection",
      },
    ],
    provenByProjectIds: ["sentinel-chitral", "gridpulse", "edge-iiotset-pp-psfe"],
  },
  {
    name: "Mobile, Data Sync & Cloud Delivery",
    domain: "mobile-data",
    domainLabel: "Mobile & Cloud",
    roleSummary:
      "Cross-platform Flutter apps, deterministic SHA-256 sync pipelines, multicast push, and CI/CD gates.",
    tools: [
      {
        name: "Flutter & Dart",
        detail: "284-university admissions engine with 40/40 widget tests",
      },
      {
        name: "PostgreSQL, Supabase & Firestore",
        detail: "Normalized schemas, audit logs & SHA-256 sync parity",
      },
      {
        name: "FCM Multicast, Docker & GitHub Actions",
        detail: "500-token batched push & automated release pipelines",
      },
    ],
    provenByProjectIds: ["uniselection", "sentinel-chitral", "gridpulse"],
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    number: "01",
    title: "Fail-Safe Over Fabricated Data",
    description:
      "Public-facing safety software should never guess. Missing valley telemetry returns an explicit HTTP 503 state rather than rendering synthetic fallback numbers.",
    source: "Sentinel Chitral",
    projectId: "sentinel-chitral",
  },
  {
    number: "02",
    title: "Role-Scoped AI Guardrails",
    description:
      "AI assistants respect strict privilege boundaries — separating SQL-grounded operator copilots from zero-database public documentation guides.",
    source: "GridPulse",
    projectId: "gridpulse",
  },
  {
    number: "03",
    title: "Verified Sync & Leakage-Free Data",
    description:
      "Whether syncing 284 university records via SHA-256 hashes or auditing 157k ML network flows, data integrity is enforced by automated test suites.",
    source: "UniSelection & PP-PSFE",
    projectId: "uniselection",
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    period: "2026 — Present",
    tag: "Production Platforms",
    title: "Creator & Full-Stack Product Engineer",
    organization: "Sentinel Chitral & GridPulse",
    location: "Islamabad & Chitral, Pakistan",
    description:
      "Designed, built, and deployed two live cloud platforms serving regional mountain hazard early-warning and 177+ MW renewable energy operations.",
    highlights: [
      "Sentinel Chitral: 8-valley MapLibre GL risk map, 500-token FCM multicast push, HTTP 503 fail-safe gate, and Groq safety copilot.",
      "GridPulse: 5-second hydro/solar telemetry, closed-loop Alert-to-Kanban work orders, and role-scoped PulseBot AI.",
    ],
    internalRoute: "/work/sentinel-chitral",
    internalRouteLabel: "Sentinel Case Study",
    linkUrl: "https://sentinelchitral-app.vercel.app",
    linkLabel: "Live Platform",
  },
  {
    period: "Summer – Autumn 2026",
    tag: "Industry Experience",
    title: "Software Engineering Intern (Full-Stack & AI)",
    organization: "HindukushSoft Technologies",
    location: "Pakistan",
    description:
      "Completed an intensive 8-week production software engineering track shipping Laravel 12 REST APIs, React TypeScript SPAs, RBAC policies, and automated test suites.",
    highlights: [
      "Delivered GridPulse as the Week 8 capstone with 30 automated API/RBAC tests, normalized ERD, and Docker CI.",
      "Built TaskFlow with shared Blade + Sanctum REST authorization policies and 16/16 passing PHPUnit feature tests.",
    ],
    internalRoute: "/work/gridpulse",
    internalRouteLabel: "GridPulse Case Study",
    linkUrl: "https://grid-pulse-ruby.vercel.app",
    linkLabel: "GridPulse App",
  },
  {
    period: "Undergraduate",
    tag: "Education & Research",
    title: "BS Software Engineering",
    organization: "Air University, Islamabad",
    location: "Faculty of Computing & Artificial Intelligence",
    description:
      "Focused on full-stack software architecture, cross-platform mobile engineering, relational databases, and leakage-audited machine learning research.",
    highlights: [
      "Authored the Edge-IIoTset PP-PSFE ML cybersecurity study (96.49% sanitized accuracy across 152,386 IoT flows).",
      "Engineered UniSelection v2.0 (Flutter + Python SHA-256 sync CLI indexing 284 accredited universities).",
    ],
    internalRoute: "/work/edge-iiotset-pp-psfe",
    internalRouteLabel: "ML Security Study",
    linkUrl: "https://github.com/Hamdanali3",
    linkLabel: "GitHub (@Hamdanali3)",
  },
];

/**
 * Central Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Edit this single file to update your profile photo (DP), bio, links,
 * projects, skills, or education across the entire portfolio.
 */

export interface ArchitectureNode {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  /** Compact uppercase badge shown inside the card preview header (defaults to `category`) */
  badge?: string;
  /** Preview screenshot path under `public/images/...` */
  image?: string;
  stack: string[];
  /** Curated icon subset shown on the project card footer (defaults to first 6 of `stack`) */
  previewIcons?: string[];
  summary: string;
  highlights: string[];
  architecture: ArchitectureNode[];
  securityAndData: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  period: string;
  metric?: string;
  coursework?: string[];
}

/** Personal profile & DP image path (change `avatarUrl` to swap your photo) */
export const PROFILE = {
  name: "Sushil Kumar Sahoo",
  initials: "SKS",
  avatarUrl: "/images/avatar.jpg",
  age: 21,
  role: "Full-Stack Developer",
  location: "Bhadrak, Odisha",
  timezoneLabel: "IST",
  email: "sushilkmrsho@gmail.com",
  linkedin: "https://linkedin.com/in/sushilkmrsho",
  linkedinDisplay: "linkedin.com/in/sushilkmrsho",
  github: "https://github.com/sushil-kumarsahoo",
  githubUsername: "sushil-kumarsahoo",
  githubDisplay: "github.com/sushil-kumarsahoo",
  x: "https://x.com/sushilbuilds",
  xDisplay: "x.com/sushilbuilds",
  headline:
    "Building full-stack web applications, scalable backend services, and AI-powered workflows.",
  summary:
    "I am a full-stack developer with experience in Backend Engineering and Full-Stack Development, while exploring Applied AI. Skilled in building scalable backend services, end-to-end web applications, and AI-powered workflows using modern frameworks and infrastructure tools. Passionate about system design, concurrency, and building reliable, production-oriented software.",
  secondarySummary:
    "Familiar with Docker, Redis, Pub/Sub, and AWS, paired with a strong foundation in C++, Data Structures and Algorithms, and practical problem-solving.",
};

/** Returns a Gmail compose URL pre-filled with the recipient address. */
export function getGmailComposeUrl(email: string): string {
  return `https://mail.google.com/mail/?to=${encodeURIComponent(email)}&tf=cm`;
}

/** Detects mobile/touch devices so links can invoke native apps like `mailto:`. */
export function isMobileDevice(): boolean {
  if (typeof window === "undefined") return false;
  return (
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    ) || window.matchMedia("(pointer: coarse)").matches
  );
}

/** Featured projects (each slug automatically creates `/projects/[slug]`) */
export const PROJECTS: ProjectItem[] = [
  {
    slug: "shiphost",
    title: "ShipHost",
    subtitle: "Automated Deployment Platform",
    year: "2026",
    category: "Full-Stack · Cloud & DevOps",
    badge: "CLOUD · PLATFORM",
    image: "/images/shiphost-preview.jpg",
    previewIcons: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Socket.IO"],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Socket.IO",
      "Docker",
      "AWS",
    ],
    summary:
      "Automated deployment platform running on-demand AWS containerized builds, live Redis and Socket.IO logs, and subdomain routing.",
    highlights: [
      "Containerized Build Pipeline: Engineered a Docker build image hosted on AWS and provisioned on demand to clone Git repositories, isolate server secrets from the build process, compile applications, and deploy static build artifacts.",
      "Backend API & Authentication: Architected an Express REST API with OAuth 2.0 login via JWT cookies, schema validation, and duplicate-deployment protection, persisting users, projects, and deployments in PostgreSQL via Prisma ORM.",
      "Real-Time Logs & Status Sync: Integrated Redis Pub/Sub and Socket.IO to stream live build logs to the browser while persisting every log line and updating deployment status in PostgreSQL.",
      "Subdomain Proxy & Frontend Dashboard: Developed a Next.js, TypeScript, and Tailwind CSS dashboard for managing projects and inspecting live or archived terminal logs, paired with an Express reverse proxy mapping project subdomains to static build outputs.",
    ],
    architecture: [
      {
        step: "01",
        title: "Containerized Build Pipeline",
        detail:
          "Docker image hosted on AWS is provisioned on demand to clone Git repositories, isolate server secrets, compile apps, and upload static build artifacts.",
      },
      {
        step: "02",
        title: "Backend API & Prisma ORM",
        detail:
          "Express REST API enforces OAuth 2.0 login with JWT cookies, schema validation, and duplicate-deployment protection while persisting records in PostgreSQL via Prisma ORM and triggering builds.",
      },
      {
        step: "03",
        title: "Real-Time Logs & Status Sync",
        detail:
          "Redis Pub/Sub and Socket.IO stream live build logs to the browser while persisting every log line and updating deployment status in PostgreSQL.",
      },
      {
        step: "04",
        title: "Subdomain Proxy & Dashboard",
        detail:
          "Next.js, TypeScript, and Tailwind CSS dashboard manages projects and terminal logs alongside an Express reverse proxy mapping project subdomains to deployed static builds.",
      },
    ],
    securityAndData: [
      "OAuth 2.0 login with JWT cookies",
      "Request and payload schema validation",
      "Server-secret isolation inside AWS container builds",
      "Duplicate-deployment protection guard",
      "PostgreSQL persistence via Prisma ORM",
    ],
    repoUrl: "https://github.com/sushil-kumarsahoo",
  },
  {
    slug: "gapscore",
    title: "GapScore",
    subtitle: "AI Role-Alignment & Career Readiness Platform",
    year: "2026",
    category: "Full-Stack · GenAI",
    badge: "GENAI · WEB APP",
    image: "/images/gapscore-preview.jpg",
    previewIcons: ["React", "JavaScript", "MongoDB"],
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Google Gemini AI",
      "Puppeteer",
      "Docker",
    ],
    summary:
      "AI-powered role alignment and career readiness platform. Upload a resume and target job description for match scoring, skill gaps, a 7-day prep roadmap, and ATS-compliant PDF export.",
    highlights: [
      "AI Match Score & Severity-Ranked Skill Gaps: Calculates a 0–100% role alignment score displayed in an interactive SVG progress ring via Google Gemini AI and structured JSON schemas, isolating missing competencies ranked high, medium, and low.",
      "Interactive Q&A Prep & 7-Day Roadmap: Generates role-calibrated technical and behavioral questions in tabbed study cards featuring Model Answer, Why They Ask interviewer intent notes, and one-click copy, alongside a focused day-by-day 7-day prep roadmap.",
      "ATS-Compliant PDF Resume Export: Tailors and renders a clean, single-page, single-column ATS-compliant PDF resume via headless Puppeteer and Chromium for automated screening compatibility.",
      "Strategy Studio & Searchable Reports: Built a mobile-friendly React and Tailwind CSS workspace with drag-and-drop PDF uploads, searchable report history, light/dark UI, and a 4-tab landing preview.",
      "Secure Authentication & Persistence: Architected a Node.js and Express REST API with password hashing, HTTP-only JWT cookies backed by a MongoDB token blacklist on logout, Google OAuth 2.0, and Mongoose persistence.",
      "Containerized Multi-Stage Deployment: Multi-stage Docker build and Docker Compose package the frontend build, Express server, Chromium binary, and MongoDB into a single-command deployment.",
    ],
    architecture: [
      {
        step: "01",
        title: "Frontend Workspace",
        detail:
          "React and Tailwind CSS deliver fast SPA bundling, protected routing, light/dark theming, a 4-tab landing preview, and searchable /dashboard and /reports views.",
      },
      {
        step: "02",
        title: "Backend & PDF Parsing",
        detail:
          "Node.js and Express modular REST API handles credentialed requests, in-memory multipart PDF uploads, and server-side resume text extraction.",
      },
      {
        step: "03",
        title: "AI & Schema Validation",
        detail:
          "Google Gemini AI paired with strict JSON output schemas enforces structured 0–100% alignment scores, severity-ranked gaps, Q&A prep cards, and 7-day roadmaps.",
      },
      {
        step: "04",
        title: "ATS PDF Engine",
        detail:
          "Headless Puppeteer paired with Chromium converts tailored single-column HTML templates into reliable, downloadable ATS-compliant PDF resumes.",
      },
      {
        step: "05",
        title: "Database & Auth",
        detail:
          "MongoDB and Mongoose persist users, saved blueprints, and invalidated JWTs on logout alongside password hashing, HTTP-only JWT cookies, and server-side Google token verification.",
      },
      {
        step: "06",
        title: "Containerized DevOps",
        detail:
          "Multi-stage Dockerfile and Docker Compose bundle the static assets, Express server, Chromium binary, and MongoDB into a single-command deployment.",
      },
    ],
    securityAndData: [
      "HTTP-only JWT cookies with MongoDB logout token blacklist",
      "Password hashing & Google OAuth 2.0 server verification",
      "Strict structured JSON schema validation on Gemini outputs",
      "In-memory multipart PDF uploads & server text extraction",
      "Single-command multi-stage Docker Compose with MongoDB",
    ],
    repoUrl: "https://github.com/sushil-kumarsahoo",
  },
  {
    slug: "shortly",
    title: "Shortly",
    subtitle: "Minimal URL Shortener & Link Analytics Platform",
    year: "2026",
    category: "Full-Stack · Web App",
    badge: "FULL-STACK · WEB APP",
    image: "/images/shortly-preview.png",
    previewIcons: ["React", "JavaScript", "MongoDB"],
    stack: [
      "React",
      "Tailwind CSS",
      "TanStack Router",
      "TanStack Query",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Docker",
    ],
    summary:
      "Full-stack URL shortener and link management platform with instant short links, custom branded aliases, downloadable QR codes, and real-time click analytics.",
    highlights: [
      "Instant URL Shortening & Custom Aliases: Generates collision-resistant short links anonymously or with custom branded aliases for signed-in users.",
      "QR Code Studio & One-Click Copy: Creates scannable QR codes with in-app modal previews, high-resolution .png downloads, and instant clipboard copy feedback.",
      "Analytics & Link Management Dashboard: Tracks live KPIs for Total Links, Total Clicks, and Avg Clicks/Link with real-time search/filtering, sorting by Newest or Top Clicks, and inline delete confirmation.",
      "Dual Authentication: Supports email/password auth with HTTP-only JWT cookies alongside Google OAuth / One-Tap verified server-side.",
      "Decoupled React + TanStack Architecture: Combines TanStack Router guards, TanStack Query caching/invalidation, Redux Toolkit auth state, and Tailwind CSS.",
      "Multi-Container Docker Setup: Orchestrates frontend, backend, and MongoDB services with persistent volume storage and healthchecks via Docker Compose.",
    ],
    architecture: [
      {
        step: "01",
        title: "Frontend & State Layer",
        detail:
          "React and Tailwind CSS paired with TanStack Router guards, TanStack Query caching, and Redux Toolkit auth state.",
      },
      {
        step: "02",
        title: "Express REST & Redirects",
        detail:
          "Node.js and Express handle anonymous/authenticated shortening, custom slug creation, user link queries, and fast short-link redirects.",
      },
      {
        step: "03",
        title: "MongoDB & Dual Auth",
        detail:
          "MongoDB and Mongoose store users, slugs, and click counters alongside password hashing, HTTP-only JWT cookies, and server-side Google ID token verification.",
      },
      {
        step: "04",
        title: "Containerized DevOps",
        detail:
          "Docker and Docker Compose run frontend, backend, and MongoDB containers with persistent storage and healthchecks.",
      },
    ],
    securityAndData: [
      "HTTP-only JWT cookie authentication",
      "Password hashing & server-side Google One-Tap verification",
      "Collision-resistant short URLs & user-scoped custom aliases",
      "TanStack Router protected routes & cross-origin CORS credentials",
      "Multi-container Docker Compose with persistent MongoDB volume & healthchecks",
    ],
    repoUrl: "https://github.com/sushil-kumarsahoo",
  },
  {
    slug: "pdf-rag",
    title: "PDF RAG",
    subtitle: "Asynchronous Retrieval-Augmented Generation Platform",
    year: "2026",
    category: "Full-Stack · RAG & Queues",
    badge: "RAG · FULL-STACK",
    image: "/images/pdf-rag-preview.png",
    previewIcons: ["Next.js", "TypeScript", "Qdrant"],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Clerk",
      "Bun",
      "Express",
      "BullMQ",
      "Valkey",
      "Google Gemini AI",
      "LangChain",
      "Qdrant",
      "Docker",
    ],
    summary:
      "Full-stack RAG web app for uploading PDFs and asking natural-language questions backed by BullMQ + Valkey async ingestion, Qdrant vector search, and Gemini answers with page citations.",
    highlights: [
      "PDF Upload & Drag-and-Drop: Uploads PDFs via click or drag-and-drop with instant upload state and filename display.",
      "Async Background Ingestion: Decouples uploads from parsing and embedding using a BullMQ + Valkey job queue and a dedicated background worker.",
      "Semantic Vector Search: Extracts PDF text, splits into overlapping chunks, generates Google embeddings, and indexes/queries top matches in Qdrant.",
      "Context-Aware AI Chat & Citations: Streams queries to Google Gemini grounded in retrieved PDF context with source page tags and graceful pre-index fallback.",
      "Authentication & Split-Pane UI: Powered by Clerk inside a monochrome Next.js workspace with flash-free light/dark persistence.",
      "One-Command 5-Service Docker Compose: Orchestrates client, server, worker, Qdrant, and Valkey containers with persistent volumes for uploaded PDFs and vector storage.",
    ],
    architecture: [
      {
        step: "01",
        title: "Frontend & Auth",
        detail:
          "Next.js, TypeScript, Tailwind CSS, and Clerk render the split-pane PDF upload and chat workspace.",
      },
      {
        step: "02",
        title: "Bun + Express API",
        detail:
          "Bun and Express handle PDF uploads, enqueue ingestion jobs, and serve grounded chat queries.",
      },
      {
        step: "03",
        title: "BullMQ + Valkey Worker",
        detail:
          "Dedicated concurrent background worker over BullMQ and Valkey decouples PDF text extraction and chunking from HTTP requests.",
      },
      {
        step: "04",
        title: "Embeddings & Qdrant Search",
        detail:
          "LangChain and Google Gemini embed document chunks into Qdrant and retrieve top semantic matches for grounded answers.",
      },
      {
        step: "05",
        title: "5-Service Docker Compose",
        detail:
          "Containerizes client, server, worker, Qdrant, and Valkey with persistent Docker volumes for uploaded files and vector indexes.",
      },
    ],
    securityAndData: [
      "Clerk authentication & session management",
      "Decoupled BullMQ + Valkey queue preventing blocking PDF uploads",
      "Persistent Qdrant vector index & uploaded-file Docker volumes",
      "Grounded Gemini responses citing exact source pages",
      "Flash-free localStorage theme initialization across reloads",
    ],
    repoUrl: "https://github.com/sushil-kumarsahoo",
  },
];

/** Categorized technical skills */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "C++"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "Websocket"],
  },
  {
    category: "Caching & Messaging",
    items: ["Redis", "Pub/Sub"],
  },
  {
    category: "Cloud & DevOps",
    items: ["Docker", "AWS", "Linux"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "GitHub Actions"],
  },
];

/** Academic timeline */
export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Indira Gandhi Institute of Technology",
    location: "Sarang",
    period: "2025 – Present",
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Dharanidhar University",
    location: "Keonjhar, Odisha",
    period: "Oct 2022 – May 2025",
    metric: "CGPA: 8.37",
  },
];

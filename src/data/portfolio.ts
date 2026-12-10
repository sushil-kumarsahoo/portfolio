/**
 * Central Portfolio Configuration
 * ---------------------------------------------------------------------------
 * Edit this single file to update your profile photo (DP), bio, links,
 * projects, skills, or education across the entire portfolio.
 */

export interface NavLinkItem {
  id: string;
  href: string;
  label: string;
}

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
  role: "Full-Stack Developer & MCA Student",
  availability: "Open to Software Engineering & Full-Stack roles",
  location: "Bhadrak, Odisha",
  timezoneLabel: "IST",
  email: "sushilkmrsho@gmail.com",
  linkedin: "https://linkedin.com/in/sushilkmrsho",
  linkedinDisplay: "linkedin.com/in/sushilkmrsho",
  github: "https://github.com/sushil-kumarsahoo",
  githubUsername: "sushil-kumarsahoo",
  githubDisplay: "github.com/sushil-kumarsahoo",
  headline:
    "Building full-stack web applications, structured AI workflows, and resilient backend systems.",
  summary:
    "Full-stack developer and MCA student with hands-on experience building web applications using JavaScript, TypeScript, React, Node.js, Express.js, PostgreSQL, and MongoDB. Built an automated deployment platform and an AI role-alignment platform, with experience developing REST APIs, implementing JWT authentication, integrating third-party APIs, working with databases, and building responsive user interfaces.",
  secondarySummary:
    "Familiar with Docker, Redis, Pub/Sub, and AWS (EC2, ECS, ECR), paired with a strong foundation in C++, Data Structures and Algorithms, and practical problem-solving.",
};

/** Returns a Gmail web compose URL pre-filled with the recipient address. */
export function getGmailComposeUrl(email: string): string {
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
}

/** 4-frame pixel-art Spider-Man companion sprite paths (edit here to swap frames) */
export const SPIDER_SPRITES = {
  idle: "/images/spidey-idle.png",
  shoot: "/images/spidey-shoot.png",
  swing: "/images/spidey-swing.png",
  leap: "/images/spidey-leap.png",
} as const;

/** Top navigation links on the home page */
export const NAV_LINKS: NavLinkItem[] = [
  { id: "work", href: "#work", label: "Work" },
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "activity", href: "#activity", label: "Activity" },
  { id: "education", href: "#education", label: "Education" },
  { id: "contact", href: "#contact", label: "Contact" },
];

/** Featured projects (each slug automatically creates `/projects/[slug]`) */
export const PROJECTS: ProjectItem[] = [
  {
    slug: "shiphost",
    title: "ShipHost",
    subtitle: "Automated Deployment Platform",
    year: "2026",
    category: "Full-Stack · Cloud & DevOps",
    badge: "CLOUD · PLATFORM",
    image: "/images/shiphost-preview.png",
    previewIcons: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Socket.IO"],
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "Socket.IO",
      "Docker",
      "AWS (ECS Fargate, ECR, S3)",
      "Tailwind CSS",
      "Zustand",
      "Zod",
      "OAuth 2.0",
      "http-proxy",
    ],
    summary:
      "Automated deployment platform running on-demand ECS Fargate builds, live Redis and Socket.IO logs, and S3 subdomain routing.",
    highlights: [
      "Containerized Build Pipeline (Docker, ECR, ECS, S3): Engineered a Docker (Node.js 24) build image hosted in AWS ECR and provisioned on demand via ECS Fargate to clone project Git repositories, isolate server secrets from the build process, compile applications, and deploy static build artifacts to an AWS S3 bucket.",
      "Backend API & Authentication (Express, PostgreSQL, Prisma, OAuth 2.0): Architected an Express REST API with OAuth 2.0 login (JWT cookies), Zod schema validation, and duplicate-deployment protection, persisting users, projects, and deployment records in PostgreSQL via Prisma ORM and triggering ECS build tasks.",
      "Real-Time Logs & Status Sync (Redis, Socket.IO, PostgreSQL): Integrated Redis Pub/Sub and Socket.IO to stream live build logs to the browser while persisting every log line and updating deployment status in PostgreSQL.",
      "Subdomain Proxy & Frontend Dashboard (http-proxy, Next.js, Tailwind CSS, Zustand): Developed a Next.js (TypeScript), Tailwind CSS, and Zustand dashboard for managing projects and inspecting live or archived terminal logs, paired with an Express + http-proxy reverse proxy mapping each project's subdomain directly to its AWS S3 files.",
    ],
    architecture: [
      {
        step: "01",
        title: "Containerized Build Pipeline",
        detail:
          "Docker (Node.js 24) image in AWS ECR is provisioned on demand via ECS Fargate to clone Git repositories, isolate server secrets, compile apps, and upload static builds to an AWS S3 bucket.",
      },
      {
        step: "02",
        title: "Backend API & Prisma ORM",
        detail:
          "Express REST API enforces OAuth 2.0 login (JWT cookies), Zod schema validation, and duplicate-deployment protection while persisting records in PostgreSQL via Prisma ORM and triggering ECS tasks.",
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
          "Next.js (TypeScript), Tailwind CSS, and Zustand dashboard manages projects and terminal logs alongside an Express + http-proxy layer mapping project subdomains directly to AWS S3 files.",
      },
    ],
    securityAndData: [
      "OAuth 2.0 login with JWT cookies",
      "Zod request and payload validation",
      "Server-secret isolation inside ECS Fargate builds",
      "Duplicate-deployment protection guard",
      "PostgreSQL persistence via Prisma ORM",
    ],
    repoUrl: "https://github.com/sushil-kumarsahoo",
  },
  {
    slug: "gapscore",
    title: "GapScore",
    subtitle: "Job Role-Alignment & Preparation Blueprint Platform",
    year: "2026",
    category: "Full-Stack · GenAI",
    badge: "GENAI · WEB APP",
    previewIcons: ["React", "JavaScript", "MongoDB"],
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Google Gemini AI",
      "Zod",
      "Puppeteer",
      "Docker",
      "Vite",
      "Google OAuth 2.0",
      "JWT",
    ],
    summary:
      "AI resume evaluation platform generating schema-validated match scores, skill gaps, 7-day study roadmaps, and ATS-compliant PDF exports.",
    highlights: [
      "AI Gap Analysis & Structured Output: Engineered an evaluation pipeline using @google/genai (Google Gemini) and Zod to enforce strict JSON schemas over parsed PDF resumes (pdf-parse + Multer) and job descriptions, generating match scores, ranked skill gaps, tailored Q&As, and 7-day study roadmaps stored in MongoDB (Mongoose).",
      "Backend Authentication & ATS PDF Export: Architected a Node.js and Express 5 RESTful API with HTTP-only JWT cookies, MongoDB token blacklisting for secure logout, Google OAuth 2.0, and headless Puppeteer rendering to export ATS-compliant PDF resumes.",
      "Responsive Frontend Workspace: Developed a React 19, Vite, and Tailwind CSS v4 interface using React Router, Context API, and Axios, featuring drag-and-drop PDF uploads, an SVG match-score ring, interactive Q&A accordions, and searchable report history.",
      "Containerized Deployment: Containerized the full-stack application in a multi-stage Dockerfile and orchestrated services with MongoDB via Docker Compose.",
    ],
    architecture: [
      {
        step: "01",
        title: "AI Gap Analysis Pipeline",
        detail:
          "Multer and pdf-parse extract resume text while @google/genai (Google Gemini) and Zod enforce strict JSON schemas for match scores, ranked skill gaps, Q&As, and 7-day study roadmaps.",
      },
      {
        step: "02",
        title: "Express 5 API & Auth",
        detail:
          "Node.js and Express 5 RESTful API secures sessions with HTTP-only JWT cookies, Google OAuth 2.0, MongoDB logout token blacklisting, and Mongoose persistence.",
      },
      {
        step: "03",
        title: "ATS PDF Export Engine",
        detail:
          "Headless Puppeteer renders role-aligned resume templates into downloadable, ATS-compliant PDF documents.",
      },
      {
        step: "04",
        title: "React 19 Workspace & Docker",
        detail:
          "React 19, Vite, and Tailwind CSS v4 interface features drag-and-drop PDF uploads, an SVG match-score ring, Q&A accordions, and multi-stage Docker Compose orchestration.",
      },
    ],
    securityAndData: [
      "HTTP-only JWT cookie authentication",
      "MongoDB logout token blacklisting",
      "Google OAuth 2.0 integration",
      "Strict Zod JSON output validation",
      "Multi-stage Dockerfile & Docker Compose setup",
    ],
    repoUrl: "https://github.com/sushil-kumarsahoo",
  },
];

/** Categorized technical skills */
export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "C++", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS" ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Websocket",
      "Authorization",
    ],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MySQL" ,"MongoDB"],
  },
  {
    category: "Caching & Messaging",
    items: ["Redis", "Pub/Sub"],
  },
  {
    category: "Cloud & DevOps",
    items: ["Docker", "AWS (EC2, ECS, ECR, S3)", "Linux"],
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

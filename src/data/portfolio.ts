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
    "Full-stack developer and MCA student with hands-on experience building web applications using JavaScript, TypeScript, React, Node.js, Express.js, PostgreSQL, and MongoDB. Built an AI-powered interview preparation platform and an event booking platform with OTP-based verification, with experience developing REST APIs, implementing JWT authentication, integrating third-party APIs, working with databases, and building responsive user interfaces.",
  secondarySummary:
    "Familiar with Docker, Redis, Pub/Sub, and AWS (EC2, ECS, ECR), paired with a strong foundation in C++, Data Structures and Algorithms, and practical problem-solving.",
};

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
    slug: "ai-interview-prep",
    title: "AI Interview Prep Platform",
    subtitle: "AI-Generated Interview Reports",
    year: "2026",
    category: "Full-Stack · GenAI",
    badge: "GENAI · WEB APP",
    previewIcons: [
      "React 19",
      "Node.js",
      "Express 5",
      "MongoDB",
      "Google Gemini",
      "Zod",
    ],
    stack: [
      "Node.js",
      "Express 5",
      "React 19",
      "Vite",
      "MongoDB",
      "Mongoose",
      "Google Gemini",
      "Zod",
      "Puppeteer",
      "JWT",
    ],
    summary:
      "Full-stack application that ingests a candidate's resume PDF, self-description, and target job description to generate structured, schema-validated interview preparation reports and tailored PDF resumes.",
    highlights: [
      "Built a full-stack application that generates tailored interview reports from a user's resume, self-description, and target job description.",
      "Integrated the Google Gemini API (GenAI SDK) using a Zod schema to produce structured output: match score, technical and behavioral questions, skill gaps, and a day-wise preparation roadmap.",
      "Implemented resume PDF intake with Multer and pdf-parse, storing generated reports in MongoDB using Mongoose models.",
      "Secured the REST API with JWT cookie-based authentication, bcrypt password hashing, and a token blacklist for logout.",
      "Added PDF generation with Puppeteer so users can download a resume tailored to the target role.",
      "Developed a React 19 + Vite frontend organized into auth and interview feature modules with protected routes.",
    ],
    architecture: [
      {
        step: "01",
        title: "PDF & Context Intake",
        detail:
          "Multer handles resume file uploads while pdf-parse extracts clean text alongside the user's self-description and target job description.",
      },
      {
        step: "02",
        title: "Schema-Constrained AI",
        detail:
          "Google Gemini GenAI SDK generates match score, technical and behavioral questions, skill gaps, and a day-wise preparation roadmap validated against a Zod schema.",
      },
      {
        step: "03",
        title: "Persistence & Auth",
        detail:
          "Express 5 REST API persists reports in MongoDB via Mongoose, protected by cookie-based JWT authentication, bcrypt hashing, and a logout token blacklist.",
      },
      {
        step: "04",
        title: "Tailored PDF Export",
        detail:
          "Puppeteer renders role-tailored resumes as downloadable PDFs served to a modular React 19 + Vite frontend with protected routes.",
      },
    ],
    securityAndData: [
      "Cookie-based JWT authentication",
      "bcrypt password hashing",
      "Logout token blacklist",
      "Zod output schema validation",
      "Protected React feature modules",
    ],
    repoUrl: "https://github.com/sushil-kumarsahoo",
  },
  {
    slug: "eventora",
    title: "Eventora",
    subtitle: "Full-Stack Event Booking Platform",
    year: "2026",
    category: "MERN · Role-Based Systems",
    badge: "MERN · WEB APP",
    previewIcons: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
    ],
    stack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind CSS",
      "JWT",
      "bcrypt",
      "Nodemailer",
    ],
    summary:
      "MERN event booking platform featuring mandatory email OTP verification, seat-availability validation, a pending-state admin verification queue, payment tracking, and automated confirmation emails.",
    highlights: [
      "Built a MERN event booking platform where users browse events, submit ticket requests, and track booking status from a personal dashboard.",
      "Implemented JWT authentication with bcrypt hashing, plus mandatory email OTP verification for account activation and for finalizing ticket bookings.",
      "Developed role-based access with an admin dashboard to create, edit, and delete free and paid events, confirm or reject bookings, and mark payments as paid or not paid.",
      "Designed a booking queue where all requests enter a pending state for admin verification, with seat-availability validation to prevent overbooking.",
      "Built an admin analytics view showing pending requests, total revenue, and confirmed paid clients.",
      "Integrated Nodemailer for automated booking-confirmation emails and built a responsive UI with React and Tailwind CSS.",
    ],
    architecture: [
      {
        step: "01",
        title: "Account & Booking OTP",
        detail:
          "JWT + bcrypt authentication paired with mandatory Nodemailer email OTP verification for account activation and ticket booking finalization.",
      },
      {
        step: "02",
        title: "Queue & Seat Validation",
        detail:
          "Ticket requests enter a pending verification queue backed by seat-availability validation to prevent overbooking.",
      },
      {
        step: "03",
        title: "RBAC Admin Console",
        detail:
          "Role-based access control empowers admins to create, edit, and delete free or paid events, confirm or reject bookings, and mark payments.",
      },
      {
        step: "04",
        title: "Analytics & Confirmation",
        detail:
          "Admin analytics summarize pending requests, total revenue, and confirmed paid clients while Nodemailer dispatches automated confirmation emails.",
      },
    ],
    securityAndData: [
      "Mandatory email OTP verification",
      "Role-based access control (User / Admin)",
      "Seat-availability validation guard",
      "JWT + bcrypt credential security",
      "Automated Nodemailer confirmations",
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
    coursework: [
      "C",
      "C++",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Computer Networks",
      "Software Engineering",
    ],
  },
  {
    degree: "Class XII",
    institution: "Vinayak Higher Secondary School",
    location: "Bhadrak, Odisha",
    period: "May 2020 – Jun 2022",
    metric: "percentage: 80% ",
  },
];

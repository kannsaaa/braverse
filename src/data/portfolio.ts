import type {
  AppMeta,
  CertificationItem,
  ExperienceItem,
  ProjectItem,
  SkillCategory,
  TrashEasterEgg,
  WallpaperOption,
} from "@/types/os";

/**
 * Central configuration file for BrajOS.
 * Update placeholder URLs, email, profile photo, and resume path here.
 */
export const OWNER_CONFIG = {
  osName: "BrajOS",
  osEdition: "Developer Edition",
  osVersion: "2.6.0",
  name: "Brajraj Singh Chundawat",
  shortName: "Brajraj",
  handle: "kannsaaa",
  role: "Computer Science Engineering Student & Aspiring Software Developer",
  location: "Jaipur, Rajasthan, India",
  timezone: "Asia/Kolkata",
  intro:
    "Hey, I'm Brajraj Singh Chundawat — a Computer Science Engineering student and aspiring software developer from India. I enjoy building web applications, experimenting with emerging technologies and turning ideas into working products.",
  // Replace with your real profile image placed under public/images/profile.jpg
  profilePhotoPath: "/images/profile.jpg",
  // Place your PDF at public/resume/BrajrajResume.pdf
  resumePdfPath: "/resume/BrajrajResume.pdf",
  resumeFileName: "BrajrajResume.pdf",
  // Replace these placeholders with your actual contact details
  email: "brajraj.chundawat@example.com",
  emailIsPlaceholder: true,
  githubUrl: "https://github.com/kannsaaa",
  linkedinUrl: "https://linkedin.com/in/your-linkedin-profile",
  linkedinIsPlaceholder: true,
  education: [
    {
      degree: "B.Tech Computer Science and Engineering",
      institution: "JECRC University",
      period: "2023 – 2027",
      detail: "CGPA: 7.10",
      location: "Jaipur, Rajasthan",
    },
  ],
  interests: [
    "Full-Stack Web Development",
    "Backend APIs & System Fundamentals",
    "AI & LLM Integrations (MCP, Ollama, Gemini)",
    "Interactive Interfaces & Developer Tools",
    "Learning Cloud & DevOps Workflows",
  ],
};

export const APP_CATALOG: AppMeta[] = [
  {
    id: "about",
    title: "About",
    windowTitle: "About Brajraj",
    shortLabel: "About",
    description: "Profile, education, and interests",
    defaultSize: { width: 760, height: 540 },
    minSize: { width: 420, height: 340 },
    showOnDesktop: true,
    showInDock: true,
    showInMobileDock: true,
    accentFrom: "#8b5cf6",
    accentTo: "#6366f1",
  },
  {
    id: "projects",
    title: "Projects",
    windowTitle: "Projects — BrajOS",
    shortLabel: "Projects",
    description: "Selected web, AI, and systems builds",
    defaultSize: { width: 900, height: 600 },
    minSize: { width: 460, height: 360 },
    showOnDesktop: true,
    showInDock: true,
    showInMobileDock: true,
    accentFrom: "#a855f7",
    accentTo: "#7c3aed",
  },
  {
    id: "experience",
    title: "Experience",
    windowTitle: "Experience",
    shortLabel: "Experience",
    description: "Internship and development workflow",
    defaultSize: { width: 700, height: 480 },
    minSize: { width: 400, height: 320 },
    showOnDesktop: true,
    showInDock: true,
    accentFrom: "#7c3aed",
    accentTo: "#4f46e5",
  },
  {
    id: "skills",
    title: "Skills",
    windowTitle: "Skills & Stack",
    shortLabel: "Skills",
    description: "Languages, frameworks, databases, tools, and AI",
    defaultSize: { width: 820, height: 540 },
    minSize: { width: 420, height: 340 },
    showOnDesktop: true,
    showInDock: true,
    accentFrom: "#9333ea",
    accentTo: "#c084fc",
  },
  {
    id: "certifications",
    title: "Certifications",
    windowTitle: "Certifications",
    shortLabel: "Certs",
    description: "Completed learning certifications",
    defaultSize: { width: 680, height: 440 },
    minSize: { width: 380, height: 300 },
    showOnDesktop: true,
    showInDock: true,
    accentFrom: "#6d28d9",
    accentTo: "#8b5cf6",
  },
  {
    id: "resume",
    title: "Resume",
    windowTitle: "Resume Preview",
    shortLabel: "Resume",
    description: "View or download Brajraj's resume PDF",
    defaultSize: { width: 780, height: 560 },
    minSize: { width: 420, height: 340 },
    showOnDesktop: true,
    showInDock: true,
    accentFrom: "#7e22ce",
    accentTo: "#a855f7",
  },
  {
    id: "terminal",
    title: "Terminal",
    windowTitle: "brajraj@brajos: ~",
    shortLabel: "Terminal",
    description: "Interactive BrajOS command line",
    defaultSize: { width: 720, height: 460 },
    minSize: { width: 380, height: 280 },
    showOnDesktop: true,
    showInDock: true,
    showInMobileDock: true,
    accentFrom: "#18181b",
    accentTo: "#3f3f46",
  },
  {
    id: "contact",
    title: "Contact",
    windowTitle: "Contact Brajraj",
    shortLabel: "Contact",
    description: "Social links and message form",
    defaultSize: { width: 760, height: 520 },
    minSize: { width: 420, height: 340 },
    showOnDesktop: true,
    showInDock: true,
    showInMobileDock: true,
    accentFrom: "#8b5cf6",
    accentTo: "#ec4899",
  },
  {
    id: "trash",
    title: "Trash",
    windowTitle: "Trash",
    shortLabel: "Trash",
    description: "Archived experiments & dev easter eggs",
    defaultSize: { width: 640, height: 430 },
    minSize: { width: 380, height: 280 },
    showOnDesktop: false,
    showInDock: true,
    accentFrom: "#52525b",
    accentTo: "#27272a",
  },
  {
    id: "settings",
    title: "Settings",
    windowTitle: "System Settings — Wallpaper",
    shortLabel: "Settings",
    description: "Customize wallpaper and desktop preferences",
    defaultSize: { width: 660, height: 470 },
    minSize: { width: 380, height: 320 },
    showOnDesktop: false,
    showInDock: false,
    accentFrom: "#5b21b6",
    accentTo: "#7c3aed",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "chatora-v2",
    title: "Chatora V2",
    subtitle: "Real-Time Messaging Platform",
    description:
      "A real-time chat application with authentication, direct messaging, friend management and real-time communication.",
    tech: ["React", "Node.js", "Express", "MongoDB", "WebSockets"],
    status: "Live",
    liveUrl: "https://chatora-u7yz.onrender.com/",
    githubUrl: "https://github.com/kannsaaa/chatora-real-time-chat",
    previewKind: "chatora",
    highlights: [
      "User authentication and session flow",
      "One-to-one direct messaging over WebSockets",
      "Friend requests and contact management",
    ],
  },
  {
    id: "breaking-bias",
    title: "Breaking Bias",
    subtitle: "AI Fake News Analysis Platform",
    description:
      "An AI-powered fake news analysis platform that evaluates the credibility of news content.",
    tech: ["React", "Tailwind CSS", "Spring Boot", "MySQL", "Gemini API"],
    status: "Live",
    liveUrl: "https://breaking-bias-frontend.vercel.app/",
    githubUrl: "https://github.com/kannsaaa/Breaking_Bias",
    previewKind: "breaking-bias",
    highlights: [
      "News credibility analysis powered by Gemini API",
      "Spring Boot backend with MySQL persistence",
      "Responsive React + Tailwind CSS interface",
    ],
  },
  {
    id: "devora",
    title: "Devora",
    subtitle: "Developer Networking & Team Matching",
    description:
      "A developer networking and team-matching platform concept connecting developers through technical interests, skills and compatibility.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "Gemini AI",
    ],
    status: "In Development",
    previewKind: "devora",
    highlights: [
      "Skill and technical interest based matching concept",
      "Planned architecture with Spring Boot, PostgreSQL & Redis",
      "AI-assisted compatibility suggestions using Gemini AI",
    ],
  },
  {
    id: "local-mcp",
    title: "Local MCP Client-Server",
    subtitle: "Local LLM Tool Integration",
    description:
      "A Python-based Model Context Protocol client-server project integrating a local Ollama model.",
    tech: ["Python", "MCP", "Ollama"],
    status: "Local Project",
    previewKind: "mcp",
    highlights: [
      "Custom MCP client-server architecture in Python",
      "Runs locally with an Ollama model",
      "Explores structured tool calling and local AI workflows",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "zippey",
    company: "Zippey",
    role: "Full Stack Developer Intern",
    location: "Ratlam, Remote",
    type: "Internship",
    period: "June 2026 – August 2026",
    points: [
      "Worked with Node.js and Express fundamentals.",
      "Explored backend API development and testing.",
      "Used Postman for API testing.",
      "Worked with Git and GitHub in a development workflow.",
    ],
    technologies: ["Node.js", "Express.js", "REST APIs", "Postman", "Git", "GitHub"],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Interfaces & modern web frameworks",
    items: [
      { name: "HTML", tag: "Markup" },
      { name: "CSS", tag: "Styling" },
      { name: "JavaScript", tag: "Language" },
      { name: "React", tag: "UI Library" },
      { name: "Next.js", tag: "Framework" },
      { name: "Tailwind CSS", tag: "Styling" },
      { name: "TypeScript", tag: "Typed JS" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Server-side development & APIs",
    items: [
      { name: "Node.js", tag: "Runtime" },
      { name: "Express.js", tag: "Framework" },
      { name: "Java", tag: "Language" },
      { name: "Spring Boot", tag: "Framework" },
      { name: "Python", tag: "Language" },
      { name: "REST APIs", tag: "Architecture" },
    ],
  },
  {
    id: "database",
    title: "Database",
    subtitle: "Relational & document storage",
    items: [
      { name: "MongoDB", tag: "NoSQL" },
      { name: "MySQL", tag: "Relational" },
      { name: "PostgreSQL", tag: "Relational" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Workflow, testing & editors",
    items: [
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration" },
      { name: "Postman", tag: "API Testing" },
      { name: "Docker", tag: "Containers" },
      { name: "VS Code", tag: "Editor" },
      { name: "Antigravity", tag: "AI IDE" },
    ],
  },
  {
    id: "ai",
    title: "AI",
    subtitle: "Models, protocols & integrations",
    items: [
      { name: "Gemini API", tag: "Cloud LLM" },
      { name: "MCP", tag: "Protocol" },
      { name: "Ollama", tag: "Local LLM" },
      { name: "LLM integration", tag: "Workflow" },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "google-it-automation",
    title: "Google IT Automation with Python Professional Certificate",
    issuer: "Coursera",
    // Replace null with your actual certificate link when ready
    credentialUrl: null,
    status: "Placeholder URL",
    description:
      "Covers Python fundamentals, automation workflows, Git, troubleshooting, and IT system fundamentals.",
  },
  {
    id: "kotlin-udemy",
    title: "Kotlin Programming Certification",
    issuer: "Udemy",
    // Replace null with your actual certificate link when ready
    credentialUrl: null,
    status: "Placeholder URL",
    description:
      "Foundations of Kotlin syntax, object-oriented programming, and application development concepts.",
  },
];

export const WALLPAPERS: WallpaperOption[] = [
  {
    id: "obsidian-violet",
    name: "Obsidian Violet",
    description: "Deep charcoal canvas with soft violet aurora layers",
    swatch: "linear-gradient(135deg, #09090d 0%, #1e1333 50%, #5b21b6 100%)",
  },
  {
    id: "midnight-aurora",
    name: "Midnight Aurora",
    description: "Subtle indigo and electric purple atmospheric glow",
    swatch: "linear-gradient(135deg, #05050a 0%, #16183b 48%, #7c3aed 100%)",
  },
  {
    id: "carbon-grid",
    name: "Carbon Grid",
    description: "Minimal architectural dark grid with violet vignette",
    swatch: "linear-gradient(135deg, #0d0d10 0%, #18181f 60%, #4c1d95 100%)",
  },
  {
    id: "deep-amethyst",
    name: "Deep Amethyst",
    description: "Layered velvet purple horizons for late-night coding",
    swatch: "linear-gradient(135deg, #0b0812 0%, #2a1447 52%, #9333ea 100%)",
  },
];

export const TRASH_ITEMS: TrashEasterEgg[] = [
  {
    id: "center-div",
    name: "center_div_final_v7.css",
    kind: "Stylesheet",
    size: "420 B",
    deletedAt: "Yesterday",
    note: "/* Just use display: grid; place-items: center; and move on. */",
  },
  {
    id: "node-modules",
    name: "node_modules_backup",
    kind: "Folder",
    size: "1.4 GB",
    deletedAt: "Last week",
    note: "Contains 41,283 files and at least one package older than your laptop.",
  },
  {
    id: "portfolio-v1",
    name: "portfolio_old_boring.html",
    kind: "HTML Document",
    size: "12 KB",
    deletedAt: "2 weeks ago",
    note: "Replaced by BrajOS because regular scrolling felt too ordinary.",
  },
  {
    id: "hackathon-notes",
    name: "3am_idea_that_worked.md",
    kind: "Markdown",
    size: "3.1 KB",
    deletedAt: "Last month",
    note: "Step 1: Open VS Code. Step 2: Drink chai. Step 3: Ship it.",
  },
  {
    id: "todo-list",
    name: "TODO_fix_later.txt",
    kind: "Plain Text",
    size: "89 B",
    deletedAt: "Long ago",
    note: "1. Fix that tiny margin bug.\n2. Actually update README.\n3. Sleep before 2 AM.",
  },
];

export function getAppMeta(id: AppMeta["id"]): AppMeta {
  const found = APP_CATALOG.find((app) => app.id === id);
  if (!found) {
    throw new Error(`Unknown app id: ${id}`);
  }
  return found;
}

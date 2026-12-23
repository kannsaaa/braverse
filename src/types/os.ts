export type AppId =
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "certifications"
  | "resume"
  | "terminal"
  | "contact"
  | "trash"
  | "settings"
  | "about-os"
  | "universe"
  | "desk"
  | "journey";

export type StarId =
  | "star-desktop"
  | "star-universe"
  | "star-desk"
  | "star-terminal"
  | "star-trash";

export type WallpaperId = "lavender-meadow" | "peach-cloudscape" | "starry-wisteria" | "blush-garden";

export interface WindowBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WindowState {
  id: AppId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  bounds: WindowBounds;
}

export interface AppMeta {
  id: AppId;
  title: string;
  windowTitle: string;
  shortLabel: string;
  description: string;
  defaultSize: { width: number; height: number };
  minSize: { width: number; height: number };
  showOnDesktop?: boolean;
  showInDock?: boolean;
  showInMobileDock?: boolean;
  accentFrom: string;
  accentTo: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  status: "Live" | "In Development" | "Local Project";
  liveUrl?: string;
  githubUrl?: string;
  previewKind: "chatora" | "breaking-bias" | "devora" | "mcp" | "swasthyasetu";
  highlights: string[];
  year?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  type: string;
  period: string;
  points: string[];
  technologies: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    tag: string;
  }[];
}

export type CertificationCategory = "Programming" | "Development" | "Automation" | "AI";

export interface CertificationItem {
  id: string;
  title: string;
  issuer?: string;
  platform?: string;
  type?: string;
  category: CertificationCategory;
}

export interface WallpaperOption {
  id: WallpaperId;
  name: string;
  description: string;
  swatch: string;
}

export interface OSNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  type?: "info" | "system" | "tip";
  read?: boolean;
  actionApp?: AppId;
  actionLabel?: string;
}

export interface TrashEasterEgg {
  id: string;
  name: string;
  kind: string;
  size: string;
  deletedAt: string;
  note: string;
}

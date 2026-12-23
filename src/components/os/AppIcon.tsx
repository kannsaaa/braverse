"use client";

import {
  Award,
  Briefcase,
  Cpu,
  FileText,
  FolderGit2,
  Mail,
  Settings,
  Terminal,
  Trash2,
  UserRound,
} from "lucide-react";
import type { AppId } from "@/types/os";
import { getAppMeta } from "@/data/portfolio";

interface AppIconProps {
  appId: AppId;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_CLASSES = {
  sm: { box: "h-7 w-7 rounded-lg", icon: "h-3.5 w-3.5" },
  md: { box: "h-11 w-11 rounded-xl", icon: "h-5 w-5" },
  lg: { box: "h-12 w-12 rounded-[14px]", icon: "h-6 w-6" },
  xl: { box: "h-14 w-14 rounded-2xl", icon: "h-7 w-7" },
};

export function AppIcon({ appId, size = "lg", className = "" }: AppIconProps) {
  const meta = getAppMeta(appId);
  const s = SIZE_CLASSES[size];

  const renderGlyph = () => {
    const cls = `${s.icon} text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]`;
    switch (appId) {
      case "about":
        return <UserRound className={cls} strokeWidth={2} />;
      case "projects":
        return <FolderGit2 className={cls} strokeWidth={2} />;
      case "experience":
        return <Briefcase className={cls} strokeWidth={2} />;
      case "skills":
        return <Cpu className={cls} strokeWidth={2} />;
      case "certifications":
        return <Award className={cls} strokeWidth={2} />;
      case "resume":
        return <FileText className={cls} strokeWidth={2} />;
      case "terminal":
        return <Terminal className={cls} strokeWidth={2} />;
      case "contact":
        return <Mail className={cls} strokeWidth={2} />;
      case "trash":
        return <Trash2 className={cls} strokeWidth={2} />;
      case "settings":
        return <Settings className={cls} strokeWidth={2} />;
    }
  };

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden border border-white/15 shadow-[0_8px_22px_-6px_rgba(0,0,0,0.65)] ${s.box} ${className}`}
      style={{
        background: `linear-gradient(145deg, ${meta.accentFrom}, ${meta.accentTo})`,
      }}
    >
      {/* Subtle top glass sheen */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
      <div className="relative z-10">{renderGlyph()}</div>
    </div>
  );
}

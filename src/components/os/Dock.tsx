"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github } from "lucide-react";
import { APP_CATALOG, OWNER_CONFIG } from "@/data/portfolio";
import type { AppId, WindowState } from "@/types/os";
import { AppIcon } from "./AppIcon";

interface DockProps {
  windows: Record<AppId, WindowState>;
  activeWindowId: AppId | null;
  onDockClick: (id: AppId) => void;
}

const DOCK_ORDER: AppId[] = [
  "about",
  "projects",
  "experience",
  "skills",
  "certifications",
  "resume",
  "terminal",
];

const DOCK_AFTER_GITHUB: AppId[] = ["contact", "trash"];

export function Dock({ windows, activeWindowId, onDockClick }: DockProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const renderAppButton = (id: AppId) => {
    const meta = APP_CATALOG.find((a) => a.id === id)!;
    const win = windows[id];
    const isActive = activeWindowId === id && !win.isMinimized;
    const isHovered = hovered === id;

    return (
      <div
        key={id}
        className="relative flex flex-col items-center"
        onMouseEnter={() => setHovered(id)}
        onMouseLeave={() => setHovered(null)}
      >
        {isHovered && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border border-white/12 bg-[#161520]/95 px-2.5 py-1 text-[11px] font-medium text-white shadow-xl backdrop-blur-md"
          >
            {meta.shortLabel}
          </motion.span>
        )}

        <motion.button
          type="button"
          onClick={() => onDockClick(id)}
          whileHover={{ y: -8, scale: 1.14 }}
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          aria-label={`Open ${meta.title}`}
          className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-2xl"
        >
          <AppIcon appId={id} size="lg" />
        </motion.button>

        {/* Active / open dot indicator */}
        <span
          className={`mt-1 h-1 rounded-full transition-all ${
            isActive
              ? "w-3 bg-violet-400"
              : win.isOpen
                ? "w-1 bg-white/70"
                : "w-1 bg-transparent"
          }`}
        />
      </div>
    );
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[4000] flex justify-center px-3">
      <nav
        aria-label="Application Dock"
        className="pointer-events-auto flex items-end gap-2 rounded-2xl border border-white/14 bg-[#121119]/75 px-3 pt-2.5 pb-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)] backdrop-blur-2xl"
      >
        {DOCK_ORDER.map(renderAppButton)}

        {/* GitHub External Link */}
        <div
          className="relative flex flex-col items-center"
          onMouseEnter={() => setHovered("github")}
          onMouseLeave={() => setHovered(null)}
        >
          {hovered === "github" && (
            <motion.span
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border border-white/12 bg-[#161520]/95 px-2.5 py-1 text-[11px] font-medium text-white shadow-xl backdrop-blur-md"
            >
              GitHub ↗
            </motion.span>
          )}
          <motion.a
            href={OWNER_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -8, scale: 1.14 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            aria-label="Open GitHub profile"
            className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-[14px] border border-white/15 bg-gradient-to-br from-zinc-700 to-zinc-950 shadow-[0_8px_22px_-6px_rgba(0,0,0,0.65)]"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
            <Github className="relative z-10 h-6 w-6 text-white" />
          </motion.a>
          <span className="mt-1 h-1 w-1 rounded-full bg-transparent" />
        </div>

        <div className="mx-0.5 mb-2 h-8 w-px bg-white/12" />

        {DOCK_AFTER_GITHUB.map(renderAppButton)}
      </nav>
    </div>
  );
}

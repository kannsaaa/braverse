"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { APP_CATALOG, OWNER_CONFIG } from "@/data/portfolio";
import type { AppId, WindowState } from "@/types/os";
import { AppIcon } from "./AppIcon";
import { GitHubIcon } from "./BrandIcons";

interface DockProps {
  windows: Record<AppId, WindowState>;
  activeWindowId: AppId | null;
  onDockClick: (id: AppId) => void;
}

const DOCK_ORDER: AppId[] = [
  "universe",
  "desk",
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
            initial={{ opacity: 0, y: 5, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="pointer-events-none absolute -top-10 whitespace-nowrap rounded-full border border-white/95 bg-[#fffafd]/92 px-3 py-1 text-[11px] font-semibold text-[#3f3056] shadow-[0_10px_24px_-8px_rgba(88,60,128,0.28)] backdrop-blur-md"
          >
            {meta.shortLabel}
          </motion.span>
        )}

        <motion.button
          type="button"
          onClick={() => onDockClick(id)}
          whileHover={{ y: -11, scale: 1.18 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
          aria-label={`Open ${meta.title}`}
          className="cursor-pointer rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#b89cf7]"
        >
          <AppIcon appId={id} size="lg" />
        </motion.button>

        {/* Active / open dot indicator */}
        <span
          className={`mt-1 h-1.5 rounded-full transition-all ${
            isActive
              ? "w-4 bg-gradient-to-r from-[#a78bfa] to-[#f4a9c6]"
              : win.isOpen
                ? "w-1.5 bg-[#9e87c4]"
                : "w-1.5 bg-transparent"
          }`}
        />
      </div>
    );
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-[4000] flex justify-center px-3">
      <nav
        aria-label="Application Dock"
        className="pointer-events-auto flex items-end gap-1.5 rounded-[26px] border border-white/90 bg-[#fffafd]/62 px-3 pt-2.5 pb-1.5 shadow-[0_20px_50px_-14px_rgba(87,54,128,0.26),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl"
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
              initial={{ opacity: 0, y: 5, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="pointer-events-none absolute -top-10 whitespace-nowrap rounded-full border border-white/95 bg-[#fffafd]/92 px-3 py-1 text-[11px] font-semibold text-[#3f3056] shadow-[0_10px_24px_-8px_rgba(88,60,128,0.28)] backdrop-blur-md"
            >
              GitHub ↗
            </motion.span>
          )}
          <motion.a
            href={OWNER_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -11, scale: 1.18 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            aria-label="Open GitHub profile"
            className="flex h-[54px] w-[54px] items-center justify-center rounded-[16px] border-2 border-white bg-gradient-to-br from-[#5d4b7a] to-[#3f3157] text-[#fffaf5] shadow-[0_10px_18px_rgba(88,60,128,0.25)]"
          >
            <GitHubIcon className="h-6 w-6" />
          </motion.a>
          <span className="mt-1 h-1.5 w-1.5 rounded-full bg-transparent" />
        </div>

        <div className="mx-1 mb-3 h-9 w-px bg-[#d9c7ed]" />

        {DOCK_AFTER_GITHUB.map(renderAppButton)}
      </nav>
    </div>
  );
}

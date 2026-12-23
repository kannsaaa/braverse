"use client";

import { type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  BatteryCharging,
  ChevronLeft,
  Github,
  Palette,
  Wifi,
} from "lucide-react";
import { APP_CATALOG, OWNER_CONFIG } from "@/data/portfolio";
import type { AppId, WallpaperId } from "@/types/os";
import { useClock } from "@/hooks/useClock";
import { AppIcon } from "./AppIcon";
import { BrajLogo } from "./BrajLogo";
import { Wallpapers } from "./Wallpapers";

interface MobileShellProps {
  wallpaper: WallpaperId;
  reducedMotion: boolean;
  activeApp: AppId | null;
  onOpenApp: (id: AppId) => void;
  onCloseApp: () => void;
  renderAppContent: (id: AppId) => ReactNode;
}

const MOBILE_DOCK_IDS: AppId[] = ["about", "projects", "terminal", "contact"];

export function MobileShell({
  wallpaper,
  reducedMotion,
  activeApp,
  onOpenApp,
  onCloseApp,
  renderAppContent,
}: MobileShellProps) {
  const { mobileTimeLabel, dateLabel } = useClock();
  const activeMeta = activeApp ? APP_CATALOG.find((a) => a.id === activeApp) : null;

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#09090d] text-white">
      <Wallpapers wallpaper={wallpaper} reducedMotion={reducedMotion} />

      {/* Mobile Status Bar */}
      <header className="relative z-30 flex h-10 shrink-0 items-center justify-between px-5 text-xs font-medium text-zinc-100 select-none">
        <span className="tabular-nums">{mobileTimeLabel}</span>
        <div className="flex items-center gap-2 text-zinc-200">
          <Wifi className="h-3.5 w-3.5" />
          <div className="flex items-center gap-1">
            <span className="text-[10px]">94%</span>
            <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
          </div>
        </div>
      </header>

      {/* Home Launcher */}
      <main className="relative z-20 flex flex-1 flex-col gap-5 overflow-y-auto px-5 pt-3 pb-24">
        {/* Hero Greeting Card */}
        <section className="rounded-3xl border border-white/12 bg-white/[0.06] p-4 shadow-xl backdrop-blur-2xl">
          <div className="flex items-center gap-3">
            <BrajLogo size={42} />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-violet-300">{dateLabel}</p>
              <h1 className="truncate text-base font-semibold tracking-tight text-white">
                {OWNER_CONFIG.osName} · {OWNER_CONFIG.shortName}
              </h1>
              <p className="truncate text-xs text-zinc-400">{OWNER_CONFIG.location}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenApp("settings")}
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-zinc-300"
              aria-label="Wallpaper Settings"
            >
              <Palette className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* App Grid */}
        <section aria-label="Applications" className="grid grid-cols-3 gap-x-3 gap-y-5 pt-1">
          {APP_CATALOG.filter((app) => app.id !== "settings").map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpenApp(app.id)}
              className="flex flex-col items-center gap-2 rounded-2xl p-1.5 transition active:scale-95"
            >
              <AppIcon appId={app.id} size="xl" />
              <span className="text-[11px] font-medium text-zinc-200">{app.shortLabel}</span>
            </button>
          ))}

          {/* GitHub External App */}
          <a
            href={OWNER_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 rounded-2xl p-1.5 transition active:scale-95"
          >
            <div className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-zinc-700 to-zinc-950 shadow-lg">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
              <Github className="relative z-10 h-7 w-7 text-white" />
            </div>
            <span className="text-[11px] font-medium text-zinc-200">GitHub ↗</span>
          </a>
        </section>
      </main>

      {/* Bottom Mobile Dock */}
      <nav
        aria-label="Mobile Dock"
        className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-around rounded-3xl border border-white/14 bg-[#12111a]/82 px-3 py-2.5 shadow-2xl backdrop-blur-2xl"
      >
        {MOBILE_DOCK_IDS.map((id) => {
          const meta = APP_CATALOG.find((a) => a.id === id)!;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onOpenApp(id)}
              aria-label={`Open ${meta.title}`}
              className="flex flex-col items-center gap-1 transition active:scale-92"
            >
              <AppIcon appId={id} size="md" />
            </button>
          );
        })}
      </nav>

      {/* Full-screen active app sheet */}
      <AnimatePresence>
        {activeApp && activeMeta && (
          <motion.div
            initial={{ y: "100%", opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-[#0e0d15]/98 backdrop-blur-2xl"
            role="dialog"
            aria-label={activeMeta.windowTitle}
          >
            <div className="flex h-13 shrink-0 items-center justify-between border-b border-white/10 bg-white/[0.03] px-3">
              <button
                type="button"
                onClick={onCloseApp}
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-medium text-violet-300 transition active:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
                Home
              </button>
              <span className="truncate px-2 text-xs font-semibold text-white">
                {activeMeta.windowTitle}
              </span>
              <div className="w-16" />
            </div>

            <div className="min-h-0 flex-1 overflow-hidden">{renderAppContent(activeApp)}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BatteryCharging, ChevronLeft, Palette, Wifi } from "lucide-react";
import { APP_CATALOG, OWNER_CONFIG } from "@/data/portfolio";
import type { AppId, WallpaperId } from "@/types/os";
import { useClock } from "@/hooks/useClock";
import { AppIcon } from "./AppIcon";
import { BrajLogo } from "./BrajLogo";
import { GitHubIcon } from "./BrandIcons";
import { CollectibleStar } from "./CollectibleStar";
import { Wallpapers } from "./Wallpapers";
import type { StarId } from "@/types/os";

interface MobileShellProps {
  wallpaper: WallpaperId;
  reducedMotion: boolean;
  activeApp: AppId | null;
  starCount: number;
  totalStars: number;
  hasStar: (id: StarId) => boolean;
  onCollectStar: (id: StarId) => void;
  onOpenApp: (id: AppId) => void;
  onCloseApp: () => void;
  renderAppContent: (id: AppId) => ReactNode;
}

const MOBILE_DOCK_IDS: AppId[] = ["about", "projects", "terminal", "contact"];

export function MobileShell({
  wallpaper,
  reducedMotion,
  activeApp,
  starCount,
  totalStars,
  hasStar,
  onCollectStar,
  onOpenApp,
  onCloseApp,
  renderAppContent,
}: MobileShellProps) {
  const { mobileTimeLabel, dateLabel } = useClock();
  const activeMeta = activeApp ? APP_CATALOG.find((a) => a.id === activeApp) : null;

  return (
    <div className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#f5ebf7] text-[#2e2240]">
      <Wallpapers wallpaper={wallpaper} reducedMotion={reducedMotion} />

      {/* Mobile Status Bar */}
      <header className="relative z-30 flex h-10 shrink-0 items-center justify-between px-5 text-xs font-semibold text-[#3f3056] select-none">
        <span className="tabular-nums">{mobileTimeLabel}</span>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/75 px-2 py-0.5 text-[10px] font-bold text-[#8a6528]">
            <span className="text-[#eab348]">★</span>
            {starCount}/{totalStars}
          </span>
          <Wifi className="h-3.5 w-3.5" />
          <div className="flex items-center gap-1">
            <span className="text-[10px]">94%</span>
            <BatteryCharging className="h-3.5 w-3.5 text-[#49a382]" />
          </div>
        </div>
      </header>

      {/* Home Launcher */}
      <main className="relative z-20 flex flex-1 flex-col gap-5 overflow-y-auto px-5 pt-2 pb-26">
        {/* Dreamy Hero Widget */}
        <section className="rounded-[26px] border border-white/95 bg-[#fffafd]/78 p-4 shadow-[0_14px_34px_-16px_rgba(88,60,128,0.22)] backdrop-blur-2xl">
          <div className="flex items-center gap-3">
            <BrajLogo size={46} />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-[#8468c8]">{dateLabel}</p>
              <h1 className="truncate font-serif text-lg font-semibold tracking-tight text-[#2e2240]">
                {OWNER_CONFIG.osName} · {OWNER_CONFIG.shortName}
              </h1>
              <p className="truncate text-xs text-[#7c6a96]">{OWNER_CONFIG.location}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenApp("settings")}
              className="rounded-2xl border border-white bg-white/80 p-2.5 text-[#7557be] shadow-sm transition active:scale-95"
              aria-label="Wallpaper Settings"
            >
              <Palette className="h-4 w-4" />
            </button>
            <CollectibleStar
              id="star-desktop"
              collected={hasStar("star-desktop")}
              onCollect={onCollectStar}
              hint="A hidden star on your home screen!"
              size={20}
            />
          </div>
        </section>

        {/* Custom Illustrated App Grid */}
        <section aria-label="Applications" className="grid grid-cols-3 gap-x-3 gap-y-5 pt-1">
          {APP_CATALOG.filter((app) => app.id !== "settings" && app.id !== "about-os").map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onOpenApp(app.id)}
              className="flex flex-col items-center gap-2 rounded-2xl p-1.5 transition active:scale-95"
            >
              <AppIcon appId={app.id} size="xl" />
              <span className="rounded-full bg-[#fffafd]/78 px-2.5 py-0.5 text-[11px] font-semibold text-[#3f3056] shadow-sm backdrop-blur-md">
                {app.shortLabel}
              </span>
            </button>
          ))}

          {/* GitHub External App */}
          <a
            href={OWNER_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-2 rounded-2xl p-1.5 transition active:scale-95"
          >
            <div className="flex h-[60px] w-[60px] items-center justify-center rounded-[18px] border-2 border-white bg-gradient-to-br from-[#5d4b7a] to-[#3f3157] text-[#fffaf5] shadow-[0_10px_18px_rgba(88,60,128,0.22)]">
              <GitHubIcon className="h-7 w-7" />
            </div>
            <span className="rounded-full bg-[#fffafd]/78 px-2.5 py-0.5 text-[11px] font-semibold text-[#3f3056] shadow-sm backdrop-blur-md">
              GitHub ↗
            </span>
          </a>
        </section>
      </main>

      {/* Bottom Mobile Dock */}
      <nav
        aria-label="Mobile Dock"
        className="fixed inset-x-4 bottom-4 z-30 flex items-center justify-around rounded-[26px] border border-white/95 bg-[#fffafd]/72 px-3 py-2.5 shadow-[0_18px_44px_-14px_rgba(88,60,128,0.28)] backdrop-blur-2xl"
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
            initial={{ y: "100%", opacity: 0.65 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0.65 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-[#fffafd]/96 backdrop-blur-2xl"
            role="dialog"
            aria-label={activeMeta.windowTitle}
          >
            <div className="flex h-13 shrink-0 items-center justify-between border-b border-[#efe2f7] bg-gradient-to-r from-[#f7effd] via-[#fdf1f7] to-[#fff6ee] px-3">
              <button
                type="button"
                onClick={onCloseApp}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold text-[#7557be] transition active:bg-white/70"
              >
                <ChevronLeft className="h-4 w-4" />
                Home
              </button>
              <span className="truncate px-2 text-xs font-semibold text-[#2e2240]">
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

"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { APP_CATALOG, OWNER_CONFIG } from "@/data/portfolio";
import type { AppId, OSNotification, WallpaperId } from "@/types/os";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useWindowManager } from "@/hooks/useWindowManager";
import { AboutApp } from "@/components/apps/AboutApp";
import { CertificationsApp } from "@/components/apps/CertificationsApp";
import { ContactApp } from "@/components/apps/ContactApp";
import { ExperienceApp } from "@/components/apps/ExperienceApp";
import { ProjectsApp } from "@/components/apps/ProjectsApp";
import { ResumeApp } from "@/components/apps/ResumeApp";
import { SettingsApp } from "@/components/apps/SettingsApp";
import { SkillsApp } from "@/components/apps/SkillsApp";
import { TerminalApp } from "@/components/apps/TerminalApp";
import { TrashApp } from "@/components/apps/TrashApp";
import { AppIcon } from "./AppIcon";
import { BootScreen } from "./BootScreen";
import { ContextMenu } from "./ContextMenu";
import { Dock } from "./Dock";
import { MenuBar } from "./MenuBar";
import { MobileShell } from "./MobileShell";
import { NotificationCenter } from "./NotificationCenter";
import { SpotlightModal } from "./SpotlightModal";
import { Wallpapers } from "./Wallpapers";
import { WindowFrame } from "./WindowFrame";

const WALLPAPER_KEY = "brajos-wallpaper-v1";
const MOTION_KEY = "brajos-reduced-motion-v1";

export function BrajOS() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [booting, setBooting] = useState(true);
  const [wallpaper, setWallpaper] = useState<WallpaperId>("obsidian-violet");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [selectedDesktopIcon, setSelectedDesktopIcon] = useState<AppId | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);
  const [mobileActiveApp, setMobileActiveApp] = useState<AppId | null>(null);
  const [notifications, setNotifications] = useState<OSNotification[]>([
    {
      id: "welcome",
      title: "Welcome to BrajOS",
      message:
        "Double-click desktop icons, use the dock, or press Ctrl+K to jump straight into any app.",
      timestamp: "Just now",
      type: "system",
      actionApp: "about",
      actionLabel: "Open About",
      read: false,
    },
    {
      id: "tip-terminal",
      title: "Developer Tip",
      message: "Try typing 'help', 'projects', or 'open skills' in the interactive Terminal.",
      timestamp: "Just now",
      type: "tip",
      actionApp: "terminal",
      actionLabel: "Open Terminal",
      read: false,
    },
  ]);

  const wm = useWindowManager();

  // Restore harmless UI preferences
  useEffect(() => {
    try {
      const savedWp = window.localStorage.getItem(WALLPAPER_KEY) as WallpaperId | null;
      if (savedWp) setWallpaper(savedWp);
      const savedMotion = window.localStorage.getItem(MOTION_KEY);
      if (savedMotion === "true") setReducedMotion(true);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleChangeWallpaper = useCallback((id: WallpaperId) => {
    setWallpaper(id);
    try {
      window.localStorage.setItem(WALLPAPER_KEY, id);
    } catch {
      // ignore
    }
  }, []);

  const handleToggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(MOTION_KEY, String(next));
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleBootComplete = useCallback(() => {
    setBooting(false);
    setShowWelcomeToast(true);
    // Automatically open About window on desktop so visitors see content immediately
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      wm.openWindow("about");
    }
  }, [wm]);

  // Auto-hide welcome toast after a few seconds
  useEffect(() => {
    if (!showWelcomeToast) return;
    const t = window.setTimeout(() => setShowWelcomeToast(false), 6500);
    return () => window.clearTimeout(t);
  }, [showWelcomeToast]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setContextMenu(null);
        setSpotlightOpen(false);
        setNotificationsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleDesktopContextMenu = (e: MouseEvent<HTMLDivElement>) => {
    // Allow native context menu inside text inputs / textareas
    const target = e.target as HTMLElement;
    if (target.closest("input, textarea, [role='dialog']")) return;
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  const handleOpenApp = useCallback(
    (id: AppId) => {
      if (isMobile) {
        setMobileActiveApp(id);
      } else {
        wm.openWindow(id);
      }
    },
    [isMobile, wm]
  );

  const renderAppContent = useCallback(
    (id: AppId) => {
      switch (id) {
        case "about":
          return <AboutApp onOpenApp={handleOpenApp} />;
        case "projects":
          return <ProjectsApp />;
        case "experience":
          return <ExperienceApp />;
        case "skills":
          return <SkillsApp />;
        case "certifications":
          return <CertificationsApp />;
        case "resume":
          return <ResumeApp />;
        case "terminal":
          return <TerminalApp onOpenApp={handleOpenApp} />;
        case "contact":
          return <ContactApp />;
        case "trash":
          return <TrashApp />;
        case "settings":
          return (
            <SettingsApp
              wallpaper={wallpaper}
              onChangeWallpaper={handleChangeWallpaper}
              reducedMotion={reducedMotion}
              onToggleReducedMotion={handleToggleReducedMotion}
              onResetLayout={wm.resetWindowLayout}
            />
          );
      }
    },
    [
      handleOpenApp,
      wallpaper,
      handleChangeWallpaper,
      reducedMotion,
      handleToggleReducedMotion,
      wm.resetWindowLayout,
    ]
  );

  const unreadCount = notifications.filter((n) => !n.read).length;
  const activeWindowTitle = wm.activeWindowId ? wm.windows[wm.activeWindowId].title : null;
  const desktopApps = APP_CATALOG.filter((app) => app.showOnDesktop);

  return (
    <>
      <AnimatePresence>{booting && <BootScreen onComplete={handleBootComplete} />}</AnimatePresence>

      {isMobile ? (
        <MobileShell
          wallpaper={wallpaper}
          reducedMotion={reducedMotion}
          activeApp={mobileActiveApp}
          onOpenApp={(id) => setMobileActiveApp(id)}
          onCloseApp={() => setMobileActiveApp(null)}
          renderAppContent={renderAppContent}
        />
      ) : (
        <div
          className="relative h-screen w-screen overflow-hidden bg-[#09090d] text-white select-none"
          onContextMenu={handleDesktopContextMenu}
          onClick={() => {
            setSelectedDesktopIcon(null);
            setContextMenu(null);
          }}
        >
          <Wallpapers wallpaper={wallpaper} reducedMotion={reducedMotion} />

          {/* Subtle desktop watermark */}
          <div className="pointer-events-none fixed inset-0 z-[1] flex flex-col items-center justify-center opacity-[0.14]">
            <p className="text-5xl font-bold tracking-tight text-white/60 lg:text-7xl">
              {OWNER_CONFIG.osName}
            </p>
            <p className="mt-2 text-xs font-medium tracking-[0.28em] text-violet-200/70 uppercase">
              {OWNER_CONFIG.osEdition} · {OWNER_CONFIG.location}
            </p>
          </div>

          {/* Top Menu Bar */}
          <MenuBar
            activeWindowTitle={activeWindowTitle}
            unreadCount={unreadCount}
            onOpenApp={handleOpenApp}
            onCloseAll={wm.closeAllWindows}
            onMinimizeAll={wm.minimizeAllWindows}
            onResetLayout={wm.resetWindowLayout}
            onToggleNotifications={() => {
              setNotificationsOpen((prev) => !prev);
              setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
            }}
            onOpenSpotlight={() => setSpotlightOpen(true)}
            onRestartBoot={() => {
              setShowWelcomeToast(false);
              setBooting(true);
            }}
          />

          {/* Desktop Icons Grid */}
          <div className="fixed top-12 left-4 z-10 grid grid-flow-col grid-rows-5 gap-x-2 gap-y-4">
            {desktopApps.map((app) => {
              const selected = selectedDesktopIcon === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedDesktopIcon(app.id);
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    handleOpenApp(app.id);
                  }}
                  className={`flex w-21 flex-col items-center gap-1.5 rounded-xl p-2 transition focus:outline-none ${
                    selected
                      ? "border border-violet-400/50 bg-violet-500/20"
                      : "border border-transparent hover:bg-white/[0.06]"
                  }`}
                >
                  <AppIcon appId={app.id} size="lg" />
                  <span className="max-w-full truncate rounded px-1 text-[11px] font-medium text-zinc-100 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
                    {app.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Open Windows */}
          <AnimatePresence>
            {APP_CATALOG.map((app) => {
              const win = wm.windows[app.id];
              if (!win.isOpen) return null;
              return (
                <WindowFrame
                  key={app.id}
                  windowState={win}
                  isActive={wm.activeWindowId === app.id}
                  onFocus={wm.focusWindow}
                  onClose={wm.closeWindow}
                  onMinimize={wm.minimizeWindow}
                  onToggleMaximize={wm.toggleMaximizeWindow}
                  onUpdateBounds={wm.updateWindowBounds}
                >
                  {renderAppContent(app.id)}
                </WindowFrame>
              );
            })}
          </AnimatePresence>

          {/* Welcome Notification Toast */}
          <AnimatePresence>
            {showWelcomeToast && !notificationsOpen && (
              <motion.div
                initial={{ opacity: 0, x: 24, y: -8 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.25 }}
                className="fixed top-11 right-4 z-[4500] flex w-80 items-start gap-3 rounded-2xl border border-violet-400/25 bg-[#14131d]/92 p-3.5 shadow-2xl backdrop-blur-2xl"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-white">Welcome to BrajOS</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-zinc-300">
                    Explore {OWNER_CONFIG.shortName}&apos;s desktop, open apps from the dock, or
                    press <span className="rounded bg-white/10 px-1 py-0.5 text-zinc-100">Ctrl+K</span>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowWelcomeToast(false)}
                  className="rounded-md p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                  aria-label="Dismiss welcome notification"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Notification Center */}
          <NotificationCenter
            isOpen={notificationsOpen}
            notifications={notifications}
            onClose={() => setNotificationsOpen(false)}
            onClearAll={() => setNotifications([])}
            onOpenApp={handleOpenApp}
          />

          {/* Right-Click Context Menu */}
          {contextMenu && (
            <ContextMenu
              x={contextMenu.x}
              y={contextMenu.y}
              onClose={() => setContextMenu(null)}
              onOpenApp={handleOpenApp}
              onResetLayout={wm.resetWindowLayout}
              onCloseAll={wm.closeAllWindows}
            />
          )}

          {/* Spotlight Quick Launch */}
          <SpotlightModal
            isOpen={spotlightOpen}
            onClose={() => setSpotlightOpen(false)}
            onLaunch={handleOpenApp}
          />

          {/* Bottom Dock */}
          <Dock
            windows={wm.windows}
            activeWindowId={wm.activeWindowId}
            onDockClick={wm.handleDockClick}
          />
        </div>
      )}
    </>
  );
}

"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { APP_CATALOG, OWNER_CONFIG, WALLPAPERS } from "@/data/portfolio";
import type { AppId, OSNotification, WallpaperId } from "@/types/os";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useWindowManager } from "@/hooks/useWindowManager";
import { AboutApp } from "@/components/apps/AboutApp";
import { AboutOSApp } from "@/components/apps/AboutOSApp";
import { CertificationsApp } from "@/components/apps/CertificationsApp";
import { ContactApp } from "@/components/apps/ContactApp";
import { DeskApp } from "@/components/apps/DeskApp";
import { ExperienceApp } from "@/components/apps/ExperienceApp";
import { JourneyApp } from "@/components/apps/JourneyApp";
import { ProjectsApp } from "@/components/apps/ProjectsApp";
import { ResumeApp } from "@/components/apps/ResumeApp";
import { SettingsApp } from "@/components/apps/SettingsApp";
import { SkillsApp } from "@/components/apps/SkillsApp";
import { TerminalApp } from "@/components/apps/TerminalApp";
import { TrashApp } from "@/components/apps/TrashApp";
import { UniverseApp } from "@/components/apps/UniverseApp";
import { useStarChallenge } from "@/hooks/useStarChallenge";
import { AppIcon } from "./AppIcon";
import { BootScreen } from "./BootScreen";
import { CollectibleStar } from "./CollectibleStar";
import { ContextMenu } from "./ContextMenu";
import { DesktopPet } from "./DesktopPet";
import { Dock } from "./Dock";
import { MenuBar } from "./MenuBar";
import { MobileShell } from "./MobileShell";
import { NotificationCenter } from "./NotificationCenter";
import { SpotlightModal } from "./SpotlightModal";
import { StarCompletionModal } from "./StarCompletionModal";
import { Wallpapers } from "./Wallpapers";
import { WindowFrame } from "./WindowFrame";

const WALLPAPER_KEY = "brajos-dreamscape-wallpaper-v2";
const MOTION_KEY = "brajos-reduced-motion-v1";

export function BrajOS() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [booting, setBooting] = useState(true);
  const [wallpaper, setWallpaper] = useState<WallpaperId>("lavender-meadow");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [petVisible, setPetVisible] = useState(true);
  const [selectedDesktopIcon, setSelectedDesktopIcon] = useState<AppId | null>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);
  const [mobileActiveApp, setMobileActiveApp] = useState<AppId | null>(null);
  const [notifications, setNotifications] = useState<OSNotification[]>([
    {
      id: "welcome",
      title: "Welcome to Braverse ✦",
      message:
        "Double-click desktop icons, explore the dock, or press Ctrl+K to jump straight into any app.",
      timestamp: "Just now",
      type: "system",
      actionApp: "about",
      actionLabel: "Open About",
      read: false,
    },
    {
      id: "tip-terminal",
      title: "Little Easter Egg",
      message: "Try typing 'flowers' or 'help' inside the retro Terminal.",
      timestamp: "Just now",
      type: "tip",
      actionApp: "terminal",
      actionLabel: "Open Terminal",
      read: false,
    },
  ]);

  const wm = useWindowManager();
  const stars = useStarChallenge();

  // Restore harmless UI preferences (validates wallpaper ID against new Dreamscape list)
  useEffect(() => {
    try {
      const savedWp = window.localStorage.getItem(WALLPAPER_KEY) as WallpaperId | null;
      if (savedWp && WALLPAPERS.some((w) => w.id === savedWp)) {
        setWallpaper(savedWp);
      }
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
    if (typeof window !== "undefined" && window.innerWidth >= 768) {
      wm.openWindow("about");
    }
  }, [wm]);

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
        case "about-os":
          return <AboutOSApp />;
        case "universe":
          return (
            <UniverseApp
              onOpenApp={handleOpenApp}
              hasStar={stars.hasStar}
              onCollectStar={stars.collectStar}
              reducedMotion={reducedMotion}
            />
          );
        case "desk":
          return (
            <DeskApp
              onOpenApp={handleOpenApp}
              hasStar={stars.hasStar}
              onCollectStar={stars.collectStar}
            />
          );
        case "journey":
          return <JourneyApp onOpenApp={handleOpenApp} />;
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
          return (
            <TerminalApp
              onOpenApp={handleOpenApp}
              hasStar={stars.hasStar}
              onCollectStar={stars.collectStar}
            />
          );
        case "contact":
          return <ContactApp />;
        case "trash":
          return (
            <TrashApp
              hasStar={stars.hasStar}
              onCollectStar={stars.collectStar}
            />
          );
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
      stars.hasStar,
      stars.collectStar,
    ]
  );

  const unreadCount = notifications.filter((n) => !n.read).length;
  const activeWindowTitle = wm.activeWindowId ? wm.windows[wm.activeWindowId].title : null;
  const desktopApps = APP_CATALOG.filter((app) => app.showOnDesktop);
  const isStarry = wallpaper === "starry-wisteria";

  return (
    <>
      <AnimatePresence>{booting && <BootScreen onComplete={handleBootComplete} />}</AnimatePresence>

      {isMobile ? (
        <MobileShell
          wallpaper={wallpaper}
          reducedMotion={reducedMotion}
          activeApp={mobileActiveApp}
          starCount={stars.foundCount}
          totalStars={stars.totalStars}
          hasStar={stars.hasStar}
          onCollectStar={stars.collectStar}
          onOpenApp={(id) => setMobileActiveApp(id)}
          onCloseApp={() => setMobileActiveApp(null)}
          renderAppContent={renderAppContent}
        />
      ) : (
        <div
          className="relative h-screen w-screen overflow-hidden bg-[#f5ebf7] text-[#2e2240] select-none"
          onContextMenu={handleDesktopContextMenu}
          onClick={() => {
            setSelectedDesktopIcon(null);
            setContextMenu(null);
          }}
        >
          <Wallpapers wallpaper={wallpaper} reducedMotion={reducedMotion} />

          {/* Subtle playful desktop title watermark */}
          <div className="pointer-events-none fixed inset-0 z-[1] flex flex-col items-center justify-center opacity-[0.22]">
            <p
              className={`font-serif text-6xl font-semibold tracking-tight lg:text-8xl ${
                isStarry ? "text-[#fff7f0]" : "text-[#7a5fb5]"
              }`}
            >
              {OWNER_CONFIG.osName}
            </p>
            <p
              className={`mt-1 text-xs font-semibold tracking-[0.26em] uppercase ${
                isStarry ? "text-[#f8d7e8]" : "text-[#9c70a8]"
              }`}
            >
              {OWNER_CONFIG.osEdition} · {OWNER_CONFIG.location}
            </p>
          </div>

          {/* Cute Desktop Sticky Note Widget */}
          <motion.aside
            initial={{ opacity: 0, y: 10, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            whileHover={{ rotate: 0, y: -3 }}
            className="fixed top-16 right-6 z-[5] hidden w-52 rounded-2xl border border-[#f8e1c8] bg-[#fff8ed]/90 p-4 text-[#4e3d62] shadow-[0_14px_30px_-14px_rgba(88,60,128,0.22)] backdrop-blur-md xl:block"
          >
            <span className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-white bg-[#f4a6c4] shadow-sm" />
            <div className="flex items-center justify-between">
              <p className="font-serif text-xs font-semibold text-[#7b5dc4]">Desk Note ✦</p>
              <CollectibleStar
                id="star-desktop"
                collected={stars.hasStar("star-desktop")}
                onCollect={stars.collectStar}
                hint="A star tucked on your desk note!"
                size={18}
              />
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#5c4a75]">
              Currently exploring full-stack apps, MCP, and local AI workflows from Jaipur.
            </p>
            <div className="mt-2.5 flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenApp("universe");
                }}
                className="text-[10px] font-semibold text-[#7b5dc4] underline decoration-[#d6c2f7] underline-offset-2 hover:text-[#55389e]"
              >
                Universe →
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenApp("desk");
                }}
                className="text-[10px] font-semibold text-[#9a5987] underline decoration-[#e5b3d0] underline-offset-2 hover:text-[#6f3f9e]"
              >
                Desk →
              </button>
            </div>
          </motion.aside>

          {/* Fallback desktop star position for narrower screens (< xl) */}
          <div className="fixed top-14 right-4 z-[6] xl:hidden">
            <CollectibleStar
              id="star-desktop"
              collected={stars.hasStar("star-desktop")}
              onCollect={stars.collectStar}
              hint="You found a hidden desktop star!"
              size={20}
            />
          </div>

          {/* Top Menu Bar */}
          <MenuBar
            activeWindowTitle={activeWindowTitle}
            unreadCount={unreadCount}
            starCount={stars.foundCount}
            totalStars={stars.totalStars}
            petVisible={petVisible}
            onTogglePet={() => setPetVisible((v) => !v)}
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
          <div className="fixed top-14 left-5 z-10 grid grid-flow-col grid-rows-5 gap-x-2.5 gap-y-4">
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
                  className={`flex w-22 flex-col items-center gap-1.5 rounded-2xl p-2 transition focus:outline-none ${
                    selected
                      ? "border border-white/95 bg-white/55 shadow-[0_8px_20px_-8px_rgba(88,60,128,0.22)] backdrop-blur-md"
                      : "border border-transparent hover:bg-white/35"
                  }`}
                >
                  <AppIcon appId={app.id} size="lg" />
                  <span className="max-w-full truncate rounded-full bg-[#fffafd]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#3f3056] shadow-sm backdrop-blur-sm">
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
                className="fixed top-12 right-4 z-[4500] flex w-80 items-start gap-3 rounded-3xl border border-white/95 bg-[#fffafd]/92 p-4 shadow-[0_20px_48px_-14px_rgba(88,60,128,0.28)] backdrop-blur-2xl"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-sm font-semibold text-[#2e2240]">
                    Welcome to Braverse ✦
                  </p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#5c4a75]">
                    Explore {OWNER_CONFIG.shortName}&apos;s desktop, open apps from the dock, or
                    press{" "}
                    <span className="rounded bg-[#efe6fc] px-1.5 py-0.5 font-semibold text-[#6b4eb3]">
                      Ctrl+K
                    </span>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowWelcomeToast(false)}
                  className="rounded-full p-1 text-[#8c79a6] transition hover:bg-[#f2e8fb] hover:text-[#2e2240]"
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

          {/* Desktop Companion Pet */}
          <DesktopPet
            visible={petVisible}
            reducedMotion={reducedMotion}
            onHide={() => setPetVisible(false)}
          />

          {/* Bottom Dock */}
          <Dock
            windows={wm.windows}
            activeWindowId={wm.activeWindowId}
            onDockClick={wm.handleDockClick}
          />
        </div>
      )}

      {/* Celebratory Star Challenge Completion Screen */}
      <StarCompletionModal
        isOpen={stars.showCelebration}
        onClose={stars.dismissCelebration}
        onReset={stars.resetStars}
      />
    </>
  );
}

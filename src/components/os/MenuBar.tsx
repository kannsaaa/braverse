"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BatteryCharging, Bell, Search, Sparkles, Wifi } from "lucide-react";
import { BrajLogo } from "./BrajLogo";
import { useClock } from "@/hooks/useClock";
import { OWNER_CONFIG } from "@/data/portfolio";
import type { AppId } from "@/types/os";

interface MenuBarProps {
  activeWindowTitle: string | null;
  unreadCount: number;
  starCount: number;
  totalStars: number;
  petVisible: boolean;
  onTogglePet: () => void;
  onOpenApp: (id: AppId) => void;
  onCloseAll: () => void;
  onMinimizeAll: () => void;
  onResetLayout: () => void;
  onToggleNotifications: () => void;
  onOpenSpotlight: () => void;
  onRestartBoot: () => void;
}

type OpenMenu =
  | null
  | "logo"
  | "file"
  | "edit"
  | "view"
  | "window"
  | "help"
  | "wifi"
  | "battery";

interface MenuAction {
  label: string;
  shortcut?: string;
  onClick: () => void;
  dividerAfter?: boolean;
}

export function MenuBar({
  activeWindowTitle,
  unreadCount,
  starCount,
  totalStars,
  petVisible,
  onTogglePet,
  onOpenApp,
  onCloseAll,
  onMinimizeAll,
  onResetLayout,
  onToggleNotifications,
  onOpenSpotlight,
  onRestartBoot,
}: MenuBarProps) {
  const { dateLabel, timeLabel } = useClock();
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const runAction = (fn: () => void) => {
    setOpenMenu(null);
    fn();
  };

  const menus: Record<"logo" | "file" | "edit" | "view" | "window" | "help", MenuAction[]> = {
    logo: [
      { label: "About This Braverse", onClick: () => onOpenApp("about-os"), dividerAfter: true },
      { label: "Interactive Universe", onClick: () => onOpenApp("universe") },
      { label: "Personal Desk", onClick: () => onOpenApp("desk") },
      { label: "Developer Journey", onClick: () => onOpenApp("journey"), dividerAfter: true },
      { label: petVisible ? "Hide Mochi (Pet)" : "Show Mochi (Pet)", onClick: onTogglePet },
      { label: "Appearance & Wallpapers", onClick: () => onOpenApp("settings") },
      { label: "Open Retro Terminal", onClick: () => onOpenApp("terminal"), dividerAfter: true },
      { label: "Replay Boot Screen", onClick: onRestartBoot },
    ],
    file: [
      { label: "Open Projects", onClick: () => onOpenApp("projects") },
      { label: "Open Resume", onClick: () => onOpenApp("resume") },
      { label: "Open Contact", onClick: () => onOpenApp("contact"), dividerAfter: true },
      { label: "Close All Windows", onClick: onCloseAll },
    ],
    edit: [
      { label: "Quick Launch...", shortcut: "Ctrl+K", onClick: onOpenSpotlight },
      { label: "Switch Wallpaper...", onClick: () => onOpenApp("settings") },
    ],
    view: [
      { label: "About Brajraj", onClick: () => onOpenApp("about") },
      { label: "Skills & Stack", onClick: () => onOpenApp("skills") },
      { label: "Experience", onClick: () => onOpenApp("experience") },
      { label: "Certifications", onClick: () => onOpenApp("certifications") },
    ],
    window: [
      { label: "Minimize All", onClick: onMinimizeAll },
      { label: "Close All", onClick: onCloseAll, dividerAfter: true },
      { label: "Tidy Desktop Layout", onClick: onResetLayout },
    ],
    help: [
      { label: "Terminal Commands", onClick: () => onOpenApp("terminal") },
      { label: "About This OS", onClick: () => onOpenApp("about-os"), dividerAfter: true },
      {
        label: "GitHub Profile",
        onClick: () => window.open(OWNER_CONFIG.githubUrl, "_blank", "noopener,noreferrer"),
      },
    ],
  };

  const toggle = (key: OpenMenu) => setOpenMenu((prev) => (prev === key ? null : key));

  return (
    <header
      ref={barRef}
      className="fixed inset-x-0 top-0 z-[5000] flex h-9 items-center justify-between border-b border-white/75 bg-[#fff9fd]/68 px-3 text-xs text-[#3b2d52] shadow-[0_4px_20px_-10px_rgba(88,60,128,0.18)] backdrop-blur-2xl select-none"
    >
      {/* Left side */}
      <div className="flex items-center gap-0.5">
        <div className="relative">
          <button
            type="button"
            onClick={() => toggle("logo")}
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-semibold text-[#2e2240] transition ${
              openMenu === "logo" ? "bg-[#e7dafc]/90" : "hover:bg-white/70"
            }`}
            aria-label="Braverse Menu"
          >
            <BrajLogo size={17} />
            <span className="font-serif tracking-tight">Braverse</span>
          </button>
          <AnimatePresence>
            {openMenu === "logo" && <DropdownPanel actions={menus.logo} onRun={runAction} />}
          </AnimatePresence>
        </div>

        {(["file", "edit", "view", "window", "help"] as const).map((key) => (
          <div key={key} className="relative">
            <button
              type="button"
              onClick={() => toggle(key)}
              onMouseEnter={() => {
                if (openMenu && ["logo", "file", "edit", "view", "window", "help"].includes(openMenu)) {
                  setOpenMenu(key);
                }
              }}
              className={`rounded-full px-2.5 py-1 font-medium capitalize transition ${
                openMenu === key
                  ? "bg-[#e7dafc]/90 text-[#2e2240]"
                  : "text-[#54456c] hover:bg-white/65 hover:text-[#2e2240]"
              }`}
            >
              {key}
            </button>
            <AnimatePresence>
              {openMenu === key && <DropdownPanel actions={menus[key]} onRun={runAction} />}
            </AnimatePresence>
          </div>
        ))}

        {activeWindowTitle && (
          <span className="ml-2 hidden border-l border-[#d8c8ec] pl-3 text-[11px] font-medium text-[#7e6a99] lg:inline">
            {activeWindowTitle}
          </span>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-1">
        {/* Star Challenge Progress Pill */}
        <button
          type="button"
          onClick={() => onOpenApp("universe")}
          title="Hidden Star Challenge — find all 5 stars across Braverse!"
          aria-label={`${starCount} of ${totalStars} hidden stars collected`}
          className="hidden items-center gap-1 rounded-full border border-[#f5e1b8] bg-[#fff9ec]/90 px-2.5 py-0.5 text-[10px] font-bold text-[#8a6528] shadow-sm transition hover:bg-white sm:inline-flex"
        >
          <span className="text-[#eab348]">★</span>
          <span>
            {starCount}/{totalStars}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            onOpenSpotlight();
          }}
          className="rounded-full p-1.5 text-[#5c4a75] transition hover:bg-white/75 hover:text-[#2e2240]"
          title="Quick Launch (Ctrl+K)"
          aria-label="Quick Launch"
        >
          <Search className="h-3.5 w-3.5" />
        </button>

        {/* Wi-Fi */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggle("wifi")}
            className={`rounded-full p-1.5 transition ${
              openMenu === "wifi" ? "bg-[#e7dafc]" : "text-[#5c4a75] hover:bg-white/75"
            }`}
            aria-label="Wi-Fi status"
          >
            <Wifi className={`h-3.5 w-3.5 ${wifiEnabled ? "text-[#4b3869]" : "text-[#b3a5c7]"}`} />
          </button>

          <AnimatePresence>
            {openMenu === "wifi" && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className="absolute top-9 right-0 w-60 rounded-2xl border border-white/90 bg-[#fffafd]/92 p-3.5 shadow-[0_18px_40px_-14px_rgba(88,60,128,0.28)] backdrop-blur-2xl"
              >
                <div className="flex items-center justify-between border-b border-[#eadff7] pb-2.5">
                  <div>
                    <p className="text-xs font-semibold text-[#2e2240]">Cloud Wi-Fi</p>
                    <p className="text-[10px] text-[#7c6b94]">
                      {wifiEnabled ? "Connected · Braverse-Cloud-5G" : "Airplane daydream mode"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWifiEnabled((v) => !v)}
                    className={`relative h-5 w-9 rounded-full transition ${
                      wifiEnabled ? "bg-[#a78bfa]" : "bg-[#d8cee6]"
                    }`}
                    aria-label="Toggle Wi-Fi"
                  >
                    <span
                      className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                        wifiEnabled ? "left-4.5" : "left-0.5"
                      }`}
                    />
                  </button>
                </div>
                <div className="space-y-1 pt-2.5 text-[11px] text-[#6d5c86]">
                  <div className="flex justify-between">
                    <span>Signal</span>
                    <span className="font-medium text-[#2e2240]">
                      {wifiEnabled ? "Full petals ✦" : "Resting"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Environment</span>
                    <span className="font-medium text-[#2e2240]">Braverse</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Battery */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggle("battery")}
            className={`flex items-center gap-1 rounded-full px-2 py-1 transition ${
              openMenu === "battery" ? "bg-[#e7dafc]" : "text-[#5c4a75] hover:bg-white/75"
            }`}
            aria-label="Battery status"
          >
            <BatteryCharging className="h-3.5 w-3.5 text-[#58b594]" />
            <span className="hidden text-[10px] font-semibold text-[#4b3869] sm:inline">94%</span>
          </button>

          <AnimatePresence>
            {openMenu === "battery" && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className="absolute top-9 right-0 w-56 rounded-2xl border border-white/90 bg-[#fffafd]/92 p-3.5 shadow-[0_18px_40px_-14px_rgba(88,60,128,0.28)] backdrop-blur-2xl"
              >
                <div className="flex items-center justify-between border-b border-[#eadff7] pb-2">
                  <span className="text-xs font-semibold text-[#2e2240]">Energy</span>
                  <span className="text-xs font-semibold text-[#4a9f81]">94%</span>
                </div>
                <div className="my-2.5 h-2 w-full overflow-hidden rounded-full bg-[#eee6f9]">
                  <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#8fd9be] to-[#b89cf7]" />
                </div>
                <div className="space-y-1 text-[11px] text-[#6d5c86]">
                  <div className="flex justify-between">
                    <span>Fuel</span>
                    <span className="font-medium text-[#2e2240]">Chai & curiosity</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Mood</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#7f62c9]">
                      <Sparkles className="h-3 w-3" /> Building
                    </span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notifications */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            onToggleNotifications();
          }}
          className="relative rounded-full p-1.5 text-[#5c4a75] transition hover:bg-white/75 hover:text-[#2e2240]"
          aria-label="Notifications"
        >
          <Bell className="h-3.5 w-3.5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full border border-white bg-[#ee8fb5]" />
          )}
        </button>

        {/* Clock */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            onToggleNotifications();
          }}
          className="ml-0.5 flex items-center gap-2 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#3b2d52] transition hover:bg-white/75"
        >
          <span className="hidden text-[#75628f] sm:inline">{dateLabel}</span>
          <span className="tabular-nums">{timeLabel}</span>
        </button>
      </div>
    </header>
  );
}

function DropdownPanel({
  actions,
  onRun,
}: {
  actions: MenuAction[];
  onRun: (fn: () => void) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.96 }}
      transition={{ duration: 0.14 }}
      className="absolute top-9 left-0 min-w-[208px] rounded-2xl border border-white/90 bg-[#fffafd]/92 p-1.5 shadow-[0_18px_40px_-14px_rgba(88,60,128,0.28)] backdrop-blur-2xl"
    >
      {actions.map((action) => (
        <div key={action.label}>
          <button
            type="button"
            onClick={() => onRun(action.onClick)}
            className="flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-left text-xs font-medium text-[#3f3156] transition hover:bg-gradient-to-r hover:from-[#e6dafc] hover:to-[#fce1ee] hover:text-[#2e2240]"
          >
            <span>{action.label}</span>
            {action.shortcut && (
              <span className="ml-4 rounded bg-[#f1eaf9] px-1.5 py-0.5 text-[10px] text-[#7c6b94]">
                {action.shortcut}
              </span>
            )}
          </button>
          {action.dividerAfter && <div className="my-1 h-px bg-[#eee3f7]" />}
        </div>
      ))}
    </motion.div>
  );
}

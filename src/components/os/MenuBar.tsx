"use client";

import { useEffect, useRef, useState } from "react";
import {
  BatteryCharging,
  Bell,
  Search,
  Wifi,
} from "lucide-react";
import { BrajLogo } from "./BrajLogo";
import { useClock } from "@/hooks/useClock";
import { OWNER_CONFIG } from "@/data/portfolio";
import type { AppId } from "@/types/os";

interface MenuBarProps {
  activeWindowTitle: string | null;
  unreadCount: number;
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
      { label: "About BrajOS", onClick: () => onOpenApp("about"), dividerAfter: true },
      { label: "System Settings...", onClick: () => onOpenApp("settings") },
      { label: "Open Terminal", onClick: () => onOpenApp("terminal"), dividerAfter: true },
      { label: "Restart Boot Screen", onClick: onRestartBoot },
    ],
    file: [
      { label: "Open Projects", shortcut: "⌘P", onClick: () => onOpenApp("projects") },
      { label: "Open Resume", onClick: () => onOpenApp("resume") },
      { label: "Open Contact", onClick: () => onOpenApp("contact"), dividerAfter: true },
      { label: "Close All Windows", onClick: onCloseAll },
    ],
    edit: [
      { label: "Quick Launch...", shortcut: "Ctrl+K", onClick: onOpenSpotlight },
      { label: "Change Wallpaper...", onClick: () => onOpenApp("settings") },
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
      { label: "Reset Window Layout", onClick: onResetLayout },
    ],
    help: [
      { label: "Terminal Commands", onClick: () => onOpenApp("terminal") },
      { label: "Quick Launcher (Ctrl+K)", onClick: onOpenSpotlight, dividerAfter: true },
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
      className="fixed inset-x-0 top-0 z-[5000] flex h-8 items-center justify-between border-b border-white/10 bg-[#0b0a10]/78 px-3 text-xs text-zinc-200 backdrop-blur-xl select-none"
    >
      {/* Left side */}
      <div className="flex items-center gap-1">
        <div className="relative">
          <button
            type="button"
            onClick={() => toggle("logo")}
            className={`flex items-center gap-1.5 rounded-md px-2 py-1 font-semibold text-white transition ${
              openMenu === "logo" ? "bg-violet-500/30" : "hover:bg-white/10"
            }`}
            aria-label="BrajOS Menu"
          >
            <BrajLogo size={15} />
            <span>BrajOS</span>
          </button>
          {openMenu === "logo" && (
            <DropdownPanel actions={menus.logo} onRun={runAction} />
          )}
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
              className={`rounded-md px-2.5 py-1 capitalize transition ${
                openMenu === key ? "bg-violet-500/30 text-white" : "text-zinc-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {key}
            </button>
            {openMenu === key && (
              <DropdownPanel actions={menus[key]} onRun={runAction} />
            )}
          </div>
        ))}

        {activeWindowTitle && (
          <span className="ml-2 hidden border-l border-white/10 pl-3 text-[11px] text-zinc-400 lg:inline">
            {activeWindowTitle}
          </span>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            onOpenSpotlight();
          }}
          className="rounded-md p-1.5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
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
            className={`rounded-md p-1.5 transition ${
              openMenu === "wifi" ? "bg-violet-500/30 text-white" : "text-zinc-300 hover:bg-white/10"
            }`}
            aria-label="Wi-Fi status"
          >
            <Wifi className={`h-3.5 w-3.5 ${wifiEnabled ? "text-zinc-100" : "text-zinc-500"}`} />
          </button>

          {openMenu === "wifi" && (
            <div className="absolute top-8 right-0 w-60 rounded-xl border border-white/12 bg-[#14131c]/95 p-3 shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center justify-between pb-2.5 border-b border-white/8">
                <div>
                  <p className="text-xs font-semibold text-white">Wi-Fi</p>
                  <p className="text-[10px] text-zinc-400">
                    {wifiEnabled ? "Connected · BrajOS-Fiber-5G" : "Disconnected"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setWifiEnabled((v) => !v)}
                  className={`relative h-5 w-9 rounded-full transition ${
                    wifiEnabled ? "bg-violet-600" : "bg-zinc-700"
                  }`}
                  aria-label="Toggle Wi-Fi"
                >
                  <span
                    className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                      wifiEnabled ? "left-4.5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
              <div className="pt-2 text-[11px] text-zinc-400">
                <div className="flex justify-between py-0.5">
                  <span>Signal</span>
                  <span className="text-zinc-200">{wifiEnabled ? "Excellent" : "—"}</span>
                </div>
                <div className="flex justify-between py-0.5">
                  <span>Mode</span>
                  <span className="text-zinc-200">Developer Sandbox</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Battery */}
        <div className="relative">
          <button
            type="button"
            onClick={() => toggle("battery")}
            className={`flex items-center gap-1 rounded-md px-1.5 py-1 transition ${
              openMenu === "battery" ? "bg-violet-500/30 text-white" : "text-zinc-300 hover:bg-white/10"
            }`}
            aria-label="Battery status"
          >
            <BatteryCharging className="h-3.5 w-3.5 text-emerald-400" />
            <span className="hidden text-[10px] font-medium sm:inline">94%</span>
          </button>

          {openMenu === "battery" && (
            <div className="absolute top-8 right-0 w-56 rounded-xl border border-white/12 bg-[#14131c]/95 p-3 shadow-2xl backdrop-blur-2xl">
              <div className="flex items-center justify-between pb-2 border-b border-white/8">
                <span className="text-xs font-semibold text-white">Battery</span>
                <span className="text-xs font-medium text-emerald-400">94%</span>
              </div>
              <div className="pt-2 space-y-1 text-[11px] text-zinc-400">
                <div className="flex justify-between">
                  <span>Power Source</span>
                  <span className="text-zinc-200">Power Adapter</span>
                </div>
                <div className="flex justify-between">
                  <span>Status</span>
                  <span className="text-zinc-200">Charging · Chai-powered</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Notification Center */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            onToggleNotifications();
          }}
          className="relative rounded-md p-1.5 text-zinc-300 transition hover:bg-white/10 hover:text-white"
          aria-label="Notifications"
        >
          <Bell className="h-3.5 w-3.5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-violet-400" />
          )}
        </button>

        {/* Date & Clock */}
        <button
          type="button"
          onClick={() => {
            setOpenMenu(null);
            onToggleNotifications();
          }}
          className="ml-1 flex items-center gap-2 rounded-md px-2 py-1 text-[11px] font-medium text-zinc-100 transition hover:bg-white/10"
        >
          <span className="hidden text-zinc-300 sm:inline">{dateLabel}</span>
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
    <div className="absolute top-8 left-0 min-w-[196px] rounded-xl border border-white/12 bg-[#14131c]/95 p-1.5 shadow-2xl backdrop-blur-2xl">
      {actions.map((action) => (
        <div key={action.label}>
          <button
            type="button"
            onClick={() => onRun(action.onClick)}
            className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs text-zinc-200 transition hover:bg-violet-600/80 hover:text-white"
          >
            <span>{action.label}</span>
            {action.shortcut && (
              <span className="ml-4 text-[10px] text-zinc-400">{action.shortcut}</span>
            )}
          </button>
          {action.dividerAfter && <div className="my-1 h-px bg-white/8" />}
        </div>
      ))}
    </div>
  );
}

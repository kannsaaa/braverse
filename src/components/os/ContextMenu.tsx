"use client";

import { useEffect, useRef } from "react";
import { Palette, RotateCcw, Terminal, UserRound, XCircle } from "lucide-react";
import type { AppId } from "@/types/os";

interface ContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  onOpenApp: (id: AppId) => void;
  onResetLayout: () => void;
  onCloseAll: () => void;
}

export function ContextMenu({
  x,
  y,
  onClose,
  onOpenApp,
  onResetLayout,
  onCloseAll,
}: ContextMenuProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const clampedX = typeof window !== "undefined" ? Math.min(x, window.innerWidth - 216) : x;
  const clampedY = typeof window !== "undefined" ? Math.min(y, window.innerHeight - 210) : y;

  const items = [
    {
      label: "About BrajOS",
      icon: UserRound,
      action: () => onOpenApp("about"),
    },
    {
      label: "Open Terminal",
      icon: Terminal,
      action: () => onOpenApp("terminal"),
    },
    {
      label: "Change Wallpaper",
      icon: Palette,
      action: () => onOpenApp("settings"),
      divider: true,
    },
    {
      label: "Reset Window Layout",
      icon: RotateCcw,
      action: onResetLayout,
    },
    {
      label: "Close All Windows",
      icon: XCircle,
      action: onCloseAll,
    },
  ];

  return (
    <div
      ref={ref}
      role="menu"
      style={{ left: Math.max(8, clampedX), top: Math.max(38, clampedY) }}
      className="fixed z-[6000] w-52 rounded-xl border border-white/14 bg-[#14131c]/95 p-1.5 shadow-2xl backdrop-blur-2xl"
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label}>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                item.action();
                onClose();
              }}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-zinc-200 transition hover:bg-violet-600/80 hover:text-white"
            >
              <Icon className="h-3.5 w-3.5 text-violet-300" />
              <span>{item.label}</span>
            </button>
            {item.divider && <div className="my-1 h-px bg-white/8" />}
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { Palette, RotateCcw, Sparkles, Terminal, UserRound, XCircle } from "lucide-react";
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

  const clampedX = typeof window !== "undefined" ? Math.min(x, window.innerWidth - 224) : x;
  const clampedY = typeof window !== "undefined" ? Math.min(y, window.innerHeight - 236) : y;

  const items = [
    { label: "About Brajraj", icon: UserRound, action: () => onOpenApp("about") },
    { label: "About This OS", icon: Sparkles, action: () => onOpenApp("about-os") },
    { label: "Open Retro Terminal", icon: Terminal, action: () => onOpenApp("terminal") },
    {
      label: "Switch Wallpaper",
      icon: Palette,
      action: () => onOpenApp("settings"),
      divider: true,
    },
    { label: "Tidy Desktop Layout", icon: RotateCcw, action: onResetLayout },
    { label: "Close All Windows", icon: XCircle, action: onCloseAll },
  ];

  return (
    <div
      ref={ref}
      role="menu"
      style={{ left: Math.max(8, clampedX), top: Math.max(42, clampedY) }}
      className="fixed z-[6000] w-56 rounded-2xl border border-white/95 bg-[#fffafd]/92 p-1.5 shadow-[0_20px_48px_-14px_rgba(88,60,128,0.3)] backdrop-blur-2xl"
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
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[#3f3056] transition hover:bg-gradient-to-r hover:from-[#e6dafc] hover:to-[#fce1ee]"
            >
              <Icon className="h-3.5 w-3.5 text-[#8a6dd1]" />
              <span>{item.label}</span>
            </button>
            {item.divider && <div className="my-1 h-px bg-[#eee3f7]" />}
          </div>
        );
      })}
    </div>
  );
}

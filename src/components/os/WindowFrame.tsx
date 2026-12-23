"use client";

import { useRef, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import type { AppId, WindowBounds, WindowState } from "@/types/os";
import { getAppMeta } from "@/data/portfolio";

interface WindowFrameProps {
  windowState: WindowState;
  isActive: boolean;
  onFocus: (id: AppId) => void;
  onClose: (id: AppId) => void;
  onMinimize: (id: AppId) => void;
  onToggleMaximize: (id: AppId) => void;
  onUpdateBounds: (id: AppId, bounds: WindowBounds) => void;
  children: ReactNode;
}

export function WindowFrame({
  windowState,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onUpdateBounds,
  children,
}: WindowFrameProps) {
  const { id, title, isMinimized, isMaximized, zIndex, bounds } = windowState;
  const meta = getAppMeta(id);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const resizeRef = useRef<{
    startX: number;
    startY: number;
    origW: number;
    origH: number;
  } | null>(null);

  const handleTitlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    onFocus(id);
    if (isMaximized) return;

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: bounds.x,
      origY: bounds.y,
    };

    const onMove = (ev: PointerEvent) => {
      if (!dragRef.current) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      onUpdateBounds(id, {
        ...bounds,
        x: dragRef.current.origX + dx,
        y: dragRef.current.origY + dy,
      });
    };

    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const handleResizePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    onFocus(id);
    if (isMaximized) return;

    resizeRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origW: bounds.width,
      origH: bounds.height,
    };

    const onMove = (ev: PointerEvent) => {
      if (!resizeRef.current) return;
      const dx = ev.clientX - resizeRef.current.startX;
      const dy = ev.clientY - resizeRef.current.startY;
      onUpdateBounds(id, {
        ...bounds,
        width: Math.max(meta.minSize.width, resizeRef.current.origW + dx),
        height: Math.max(meta.minSize.height, resizeRef.current.origH + dy),
      });
    };

    const onUp = () => {
      resizeRef.current = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const style = isMaximized
    ? {
        left: 10,
        top: 42,
        right: 10,
        bottom: 92,
        zIndex,
      }
    : {
        left: bounds.x,
        top: bounds.y,
        width: bounds.width,
        height: bounds.height,
        zIndex,
      };

  return (
    <motion.div
      role="dialog"
      aria-label={title}
      style={style}
      onPointerDown={() => onFocus(id)}
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={
        isMinimized
          ? { opacity: 0, scale: 0.78, y: 200, pointerEvents: "none" as const }
          : { opacity: 1, scale: 1, y: 0, pointerEvents: "auto" as const }
      }
      exit={{ opacity: 0, scale: 0.92, y: 14 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed flex flex-col overflow-hidden rounded-[22px] border backdrop-blur-2xl transition-shadow ${
        isActive
          ? "border-white/95 bg-[#fffafd]/86 shadow-[0_28px_68px_-20px_rgba(87,54,128,0.28),0_10px_24px_-8px_rgba(139,111,217,0.16)]"
          : "border-white/70 bg-[#fffafd]/72 shadow-[0_18px_42px_-18px_rgba(87,54,128,0.18)]"
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={() => onToggleMaximize(id)}
        className={`flex h-11 shrink-0 cursor-grab items-center justify-between border-b px-4 select-none active:cursor-grabbing ${
          isActive
            ? "border-[#ecdef7] bg-gradient-to-r from-[#f7effd]/90 via-[#fdf1f7]/90 to-[#fff6ee]/90"
            : "border-[#f1e7fa]/70 bg-white/45"
        }`}
      >
        {/* Candy-pastel macOS window controls */}
        <div className="group flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose(id);
            }}
            aria-label={`Close ${title}`}
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#e386a3]/50 bg-[#f79eb9] transition hover:scale-110"
          >
            <X className="h-2 w-2 text-[#5c2539] opacity-0 transition group-hover:opacity-100" strokeWidth={3} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(id);
            }}
            aria-label={`Minimize ${title}`}
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#e2b47c]/50 bg-[#f9d09c] transition hover:scale-110"
          >
            <Minus className="h-2 w-2 text-[#63401c] opacity-0 transition group-hover:opacity-100" strokeWidth={3} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMaximize(id);
            }}
            aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
            className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#7ec2a6]/50 bg-[#a5dfc5] transition hover:scale-110"
          >
            <Plus className="h-2 w-2 text-[#1f5741] opacity-0 transition group-hover:opacity-100" strokeWidth={3} />
          </button>
        </div>

        {/* Title */}
        <div className="pointer-events-none truncate px-3 text-xs font-semibold tracking-tight text-[#43335c]">
          {title}
        </div>

        <div className="w-14 shrink-0 text-right text-[10px] text-[#b49fcf]">✦</div>
      </div>

      {/* Content */}
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>

      {/* Resize corner */}
      {!isMaximized && (
        <div
          onPointerDown={handleResizePointerDown}
          aria-hidden="true"
          className="absolute right-0 bottom-0 h-5 w-5 cursor-nwse-resize"
          title="Drag to resize"
        >
          <svg className="h-full w-full p-1 text-[#b59fd4]" viewBox="0 0 12 12" fill="none">
            <path d="M10 3L3 10M10 7L7 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </motion.div>
  );
}

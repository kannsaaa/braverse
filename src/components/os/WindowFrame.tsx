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
        left: 8,
        top: 36,
        right: 8,
        bottom: 84,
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
      initial={{ opacity: 0, scale: 0.94, y: 14 }}
      animate={
        isMinimized
          ? { opacity: 0, scale: 0.82, y: 180, pointerEvents: "none" as const }
          : { opacity: 1, scale: 1, y: 0, pointerEvents: "auto" as const }
      }
      exit={{ opacity: 0, scale: 0.94, y: 12 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed flex flex-col overflow-hidden rounded-2xl border backdrop-blur-2xl transition-shadow ${
        isActive
          ? "border-violet-400/35 bg-[#111018]/90 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85),0_0_0_1px_rgba(167,139,250,0.12)]"
          : "border-white/12 bg-[#101016]/82 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.75)]"
      }`}
    >
      {/* Title Bar */}
      <div
        onPointerDown={handleTitlePointerDown}
        onDoubleClick={() => onToggleMaximize(id)}
        className={`flex h-10 shrink-0 cursor-grab items-center justify-between border-b px-3.5 select-none active:cursor-grabbing ${
          isActive
            ? "border-white/10 bg-white/[0.055]"
            : "border-white/6 bg-white/[0.025]"
        }`}
      >
        {/* macOS-style traffic lights */}
        <div className="group flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose(id);
            }}
            aria-label={`Close ${title}`}
            className="flex h-3 w-3 items-center justify-center rounded-full bg-[#ff5f57] transition hover:brightness-110"
          >
            <X className="h-2 w-2 text-black/75 opacity-0 transition group-hover:opacity-100" strokeWidth={3} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onMinimize(id);
            }}
            aria-label={`Minimize ${title}`}
            className="flex h-3 w-3 items-center justify-center rounded-full bg-[#febc2e] transition hover:brightness-110"
          >
            <Minus className="h-2 w-2 text-black/75 opacity-0 transition group-hover:opacity-100" strokeWidth={3} />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleMaximize(id);
            }}
            aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
            className="flex h-3 w-3 items-center justify-center rounded-full bg-[#28c840] transition hover:brightness-110"
          >
            <Plus className="h-2 w-2 text-black/75 opacity-0 transition group-hover:opacity-100" strokeWidth={3} />
          </button>
        </div>

        {/* Window title */}
        <div className="pointer-events-none truncate px-3 text-xs font-medium text-zinc-200">
          {title}
        </div>

        <div className="w-12 shrink-0" />
      </div>

      {/* Content */}
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>

      {/* Resize handle */}
      {!isMaximized && (
        <div
          onPointerDown={handleResizePointerDown}
          aria-hidden="true"
          className="absolute right-0 bottom-0 h-4 w-4 cursor-nwse-resize"
          title="Drag to resize"
        >
          <svg
            className="h-full w-full p-1 text-white/25"
            viewBox="0 0 12 12"
            fill="none"
          >
            <path d="M10 2L2 10M10 6L6 10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      )}
    </motion.div>
  );
}

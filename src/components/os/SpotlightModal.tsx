"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { APP_CATALOG } from "@/data/portfolio";
import type { AppId } from "@/types/os";
import { AppIcon } from "./AppIcon";

interface SpotlightModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunch: (id: AppId) => void;
}

export function SpotlightModal({ isOpen, onClose, onLaunch }: SpotlightModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isOpen) setQuery("");
  }, [isOpen]);

  const filtered = APP_CATALOG.filter((app) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      app.title.toLowerCase().includes(q) ||
      app.description.toLowerCase().includes(q) ||
      app.id.toLowerCase().includes(q)
    );
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[7000] flex items-start justify-center bg-black/55 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#14131c]/95 shadow-2xl backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4.5 w-4.5 text-violet-300" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") onClose();
                  if (e.key === "Enter" && filtered[0]) {
                    onLaunch(filtered[0].id);
                    onClose();
                  }
                }}
                placeholder="Search BrajOS apps..."
                className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
              />
              <span className="rounded bg-white/8 px-1.5 py-0.5 text-[10px] text-zinc-400">
                ESC
              </span>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-6 text-center text-xs text-zinc-500">No matching apps found.</p>
              ) : (
                filtered.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      onLaunch(app.id);
                      onClose();
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-violet-600/35"
                  >
                    <AppIcon appId={app.id} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-white">{app.title}</p>
                      <p className="truncate text-[11px] text-zinc-400">{app.description}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

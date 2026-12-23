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
          className="fixed inset-0 z-[7000] flex items-start justify-center bg-[#36264d]/25 px-4 pt-24 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-white/95 bg-[#fffafd]/92 shadow-[0_28px_68px_-16px_rgba(88,60,128,0.34)] backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#efe3f8] px-4 py-3.5">
              <Search className="h-4.5 w-4.5 text-[#8a6dd1]" />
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
                placeholder="Search Braverse apps..."
                className="flex-1 bg-transparent text-sm text-[#2e2240] placeholder-[#9c8ab5] focus:outline-none"
              />
              <span className="rounded-full bg-[#efe7f9] px-2 py-0.5 text-[10px] font-semibold text-[#7d689d]">
                ESC
              </span>
            </div>

            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#8f7ca8]">No matching apps found.</p>
              ) : (
                filtered.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      onLaunch(app.id);
                      onClose();
                    }}
                    className="flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition hover:bg-gradient-to-r hover:from-[#efe6fd] hover:to-[#fde7f1]"
                  >
                    <AppIcon appId={app.id} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#2e2240]">{app.title}</p>
                      <p className="truncate text-[11px] text-[#7c6a96]">{app.description}</p>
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

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Bell, X } from "lucide-react";
import type { AppId, OSNotification } from "@/types/os";

interface NotificationCenterProps {
  isOpen: boolean;
  notifications: OSNotification[];
  onClose: () => void;
  onClearAll: () => void;
  onOpenApp: (id: AppId) => void;
}

export function NotificationCenter({
  isOpen,
  notifications,
  onClose,
  onClearAll,
  onOpenApp,
}: NotificationCenterProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-10 right-3 z-[5500] flex max-h-[calc(100vh-110px)] w-80 max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-2xl border border-white/14 bg-[#13121c]/92 shadow-2xl backdrop-blur-2xl"
          aria-label="Notification Center"
        >
          <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-violet-300" />
              <span className="text-xs font-semibold text-white">Notifications</span>
            </div>
            <div className="flex items-center gap-2">
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-[11px] text-violet-300 transition hover:text-violet-200"
                >
                  Clear all
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close notifications"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
            {notifications.length === 0 ? (
              <div className="py-10 text-center text-xs text-zinc-500">
                You&apos;re all caught up.
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-semibold text-white">{n.title}</h4>
                    <span className="shrink-0 text-[10px] text-zinc-500">{n.timestamp}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-zinc-300">{n.message}</p>
                  {n.actionApp && n.actionLabel && (
                    <button
                      type="button"
                      onClick={() => {
                        onOpenApp(n.actionApp!);
                        onClose();
                      }}
                      className="mt-2 rounded-md bg-violet-600/80 px-2.5 py-1 text-[10px] font-medium text-white transition hover:bg-violet-500"
                    >
                      {n.actionLabel}
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

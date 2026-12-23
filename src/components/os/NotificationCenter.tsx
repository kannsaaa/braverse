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
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-11 right-3 z-[5500] flex max-h-[calc(100vh-120px)] w-80 max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-3xl border border-white/95 bg-[#fffafd]/88 shadow-[0_24px_60px_-16px_rgba(88,60,128,0.28)] backdrop-blur-2xl"
          aria-label="Notification Center"
        >
          <div className="flex items-center justify-between border-b border-[#efe4f8] px-4 py-3.5">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#8b6fd9]" />
              <span className="text-xs font-semibold text-[#2e2240]">Notifications</span>
            </div>
            <div className="flex items-center gap-2">
              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-[11px] font-medium text-[#8b6fd9] transition hover:text-[#6847bf]"
                >
                  Clear all
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-1 text-[#7e6a99] transition hover:bg-[#efe5f9] hover:text-[#2e2240]"
                aria-label="Close notifications"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
            {notifications.length === 0 ? (
              <div className="py-10 text-center text-xs text-[#8e7aa8]">
                Quiet like a cloudy afternoon ☁
              </div>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className="rounded-2xl border border-white/90 bg-white/75 p-3.5 shadow-[0_6px_16px_-10px_rgba(88,60,128,0.2)]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-semibold text-[#2e2240]">{n.title}</h4>
                    <span className="shrink-0 text-[10px] text-[#9b88b5]">{n.timestamp}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#5c4a75]">{n.message}</p>
                  {n.actionApp && n.actionLabel && (
                    <button
                      type="button"
                      onClick={() => {
                        onOpenApp(n.actionApp!);
                        onClose();
                      }}
                      className="mt-2.5 rounded-full bg-gradient-to-r from-[#b89cf7] to-[#f4aec9] px-3 py-1 text-[10px] font-semibold text-white shadow-sm transition hover:brightness-105"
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

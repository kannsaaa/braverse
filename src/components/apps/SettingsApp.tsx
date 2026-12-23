"use client";

import { Check, Palette, RotateCcw, Sparkles } from "lucide-react";
import { WALLPAPERS } from "@/data/portfolio";
import type { WallpaperId } from "@/types/os";

interface SettingsAppProps {
  wallpaper: WallpaperId;
  onChangeWallpaper: (id: WallpaperId) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  onResetLayout: () => void;
}

export function SettingsApp({
  wallpaper,
  onChangeWallpaper,
  reducedMotion,
  onToggleReducedMotion,
  onResetLayout,
}: SettingsAppProps) {
  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-5 text-zinc-100 md:p-6">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15">
          <Palette className="h-4.5 w-4.5 text-violet-300" />
        </div>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white">Appearance & Settings</h2>
          <p className="text-xs text-zinc-400">Customize wallpaper and desktop behavior</p>
        </div>
      </div>

      <section className="space-y-3">
        <h3 className="text-xs font-semibold tracking-[0.14em] text-violet-300 uppercase">
          Desktop Wallpaper
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {WALLPAPERS.map((wp) => {
            const active = wallpaper === wp.id;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => onChangeWallpaper(wp.id)}
                className={`flex flex-col gap-2.5 rounded-2xl border p-3 text-left transition ${
                  active
                    ? "border-violet-400 bg-violet-500/10"
                    : "border-white/10 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.05]"
                }`}
              >
                <div
                  className="relative h-20 w-full overflow-hidden rounded-xl border border-white/10"
                  style={{ background: wp.swatch }}
                >
                  {active && (
                    <span className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-white shadow">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">{wp.name}</p>
                  <p className="text-[11px] text-zinc-400">{wp.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-3 border-t border-white/8 pt-4">
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center gap-3">
            <Sparkles className="h-4 w-4 text-violet-300" />
            <div>
              <p className="text-xs font-semibold text-white">Subtle wallpaper motion</p>
              <p className="text-[11px] text-zinc-400">
                Toggle gentle ambient background animations
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={!reducedMotion}
            onClick={onToggleReducedMotion}
            className={`relative h-6 w-11 rounded-full transition ${
              !reducedMotion ? "bg-violet-600" : "bg-zinc-700"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                !reducedMotion ? "left-5.5" : "left-0.5"
              }`}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={onResetLayout}
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-200 transition hover:border-violet-400/35 hover:bg-white/10"
        >
          <RotateCcw className="h-3.5 w-3.5 text-violet-300" />
          Reset Window Positions
        </button>
      </section>
    </div>
  );
}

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
    <div className="flex h-full flex-col gap-5 overflow-y-auto bg-gradient-to-b from-[#fffaf6]/55 to-[#f5edfc]/55 p-5 text-[#2e2240] md:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-[#e7dafc] to-[#fde0ec] shadow-sm">
          <Palette className="h-4.5 w-4.5 text-[#7557be]" />
        </div>
        <div>
          <h2 className="font-serif text-xl font-semibold tracking-tight text-[#2e2240]">
            Appearance & Wallpapers
          </h2>
          <p className="text-xs text-[#7c6a96]">Choose your illustrated Braverse backdrop</p>
        </div>
      </div>

      <section className="space-y-3">
        <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[#8b6fd9] uppercase">
          Illustrated Wallpapers
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {WALLPAPERS.map((wp) => {
            const active = wallpaper === wp.id;
            return (
              <button
                key={wp.id}
                type="button"
                onClick={() => onChangeWallpaper(wp.id)}
                className={`flex flex-col gap-2.5 rounded-3xl border p-3 text-left transition ${
                  active
                    ? "border-[#b89cf7] bg-white shadow-[0_10px_26px_-14px_rgba(127,98,201,0.35)]"
                    : "border-white/95 bg-white/70 hover:bg-white"
                }`}
              >
                <div
                  className="relative h-22 w-full overflow-hidden rounded-2xl border border-white shadow-inner"
                  style={{ background: wp.swatch }}
                >
                  {active && (
                    <span className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-[#a68aef] to-[#ee9ec1] text-white shadow">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </div>
                <div className="px-1">
                  <p className="text-xs font-semibold text-[#2e2240]">{wp.name}</p>
                  <p className="text-[11px] text-[#7c6a96]">{wp.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-3 border-t border-[#efe2f7] pt-4">
        <div className="flex items-center justify-between rounded-2xl border border-white/95 bg-white/80 p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <Sparkles className="h-4 w-4 text-[#d886a9]" />
            <div>
              <p className="text-xs font-semibold text-[#2e2240]">Gentle ambient motion</p>
              <p className="text-[11px] text-[#7c6a96]">
                Toggle drifting clouds, petals & cursor parallax
              </p>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={!reducedMotion}
            onClick={onToggleReducedMotion}
            className={`relative h-6 w-11 rounded-full transition ${
              !reducedMotion ? "bg-[#b092f2]" : "bg-[#d9cfe8]"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                !reducedMotion ? "left-5.5" : "left-0.5"
              }`}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={onResetLayout}
          className="inline-flex items-center gap-2 rounded-full border border-white/95 bg-white/85 px-4 py-2 text-xs font-semibold text-[#544073] shadow-sm transition hover:bg-white"
        >
          <RotateCcw className="h-3.5 w-3.5 text-[#8b6fd9]" />
          Tidy Window Positions
        </button>
      </section>
    </div>
  );
}

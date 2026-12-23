"use client";

import type { WallpaperId } from "@/types/os";

interface WallpapersProps {
  wallpaper: WallpaperId;
  reducedMotion?: boolean;
}

export function Wallpapers({ wallpaper, reducedMotion = false }: WallpapersProps) {
  const animSlow = reducedMotion ? "" : "animate-[braj-float_22s_ease-in-out_infinite]";
  const animAlt = reducedMotion ? "" : "animate-[braj-float-alt_28s_ease-in-out_infinite]";

  if (wallpaper === "midnight-aurora") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#06060b]">
        <div
          className={`absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full opacity-35 blur-[110px] ${animSlow}`}
          style={{ background: "radial-gradient(circle, #6366f1 0%, transparent 70%)" }}
        />
        <div
          className={`absolute top-1/4 -right-28 h-[560px] w-[560px] rounded-full opacity-30 blur-[120px] ${animAlt}`}
          style={{ background: "radial-gradient(circle, #a855f7 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-[-160px] left-1/3 h-[440px] w-[640px] rounded-full opacity-20 blur-[110px]"
          style={{ background: "radial-gradient(circle, #4c1d95 0%, transparent 70%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>
    );
  }

  if (wallpaper === "carbon-grid") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0b0b0f]">
        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(167,139,250,0.28) 1px, transparent 1px), linear-gradient(90deg, rgba(167,139,250,0.28) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage: "radial-gradient(ellipse 75% 70% at 50% 45%, black 30%, transparent 100%)",
          }}
        />
        <div
          className={`absolute top-1/3 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px] ${animSlow}`}
          style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/55" />
      </div>
    );
  }

  if (wallpaper === "deep-amethyst") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0a0712]">
        <div
          className={`absolute -top-40 right-1/4 h-[600px] w-[600px] rounded-full opacity-35 blur-[125px] ${animAlt}`}
          style={{ background: "radial-gradient(circle, #9333ea 0%, transparent 72%)" }}
        />
        <div
          className={`absolute bottom-[-120px] -left-20 h-[500px] w-[500px] rounded-full opacity-28 blur-[110px] ${animSlow}`}
          style={{ background: "radial-gradient(circle, #5b21b6 0%, transparent 72%)" }}
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.12]"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M-80 680C220 510 470 760 760 610C1050 460 1240 600 1520 420"
            stroke="#c4b5fd"
            strokeWidth="1.2"
          />
          <path
            d="M-80 730C240 560 490 810 780 660C1070 510 1260 650 1520 470"
            stroke="#a78bfa"
            strokeWidth="1"
          />
          <path
            d="M-80 780C260 610 510 860 800 710C1090 560 1280 700 1520 520"
            stroke="#7c3aed"
            strokeWidth="0.9"
          />
        </svg>
      </div>
    );
  }

  // Default: obsidian-violet
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#09090d]">
      {/* Core atmospheric violet glow */}
      <div
        className={`absolute top-[-140px] left-1/2 h-[620px] w-[820px] -translate-x-1/2 rounded-full opacity-30 blur-[130px] ${animSlow}`}
        style={{
          background:
            "radial-gradient(circle at 45% 45%, #7c3aed 0%, #4c1d95 42%, transparent 72%)",
        }}
      />
      {/* Secondary subtle bottom-right purple accent */}
      <div
        className={`absolute right-[-120px] bottom-[-140px] h-[480px] w-[480px] rounded-full opacity-22 blur-[120px] ${animAlt}`}
        style={{ background: "radial-gradient(circle, #a855f7 0%, transparent 72%)" }}
      />
      {/* Subtle geometric horizon rings */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <circle cx="720" cy="440" r="240" stroke="#c4b5fd" strokeWidth="1" />
        <circle cx="720" cy="440" r="360" stroke="#8b5cf6" strokeWidth="0.8" strokeDasharray="4 8" />
        <circle cx="720" cy="440" r="500" stroke="#6d28d9" strokeWidth="0.7" />
      </svg>
      {/* Subtle dot texture */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.65) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
      {/* Center vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.52)_100%)]" />
    </div>
  );
}

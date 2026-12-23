"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { AppId, StarId } from "@/types/os";
import { BrajLogo } from "@/components/os/BrajLogo";
import { CollectibleStar } from "@/components/os/CollectibleStar";

interface UniverseAppProps {
  onOpenApp: (id: AppId) => void;
  hasStar: (id: StarId) => boolean;
  onCollectStar: (id: StarId) => void;
  reducedMotion?: boolean;
}

interface PlanetConfig {
  id: AppId;
  label: string;
  tagline: string;
  x: string;
  y: string;
  size: number;
  fill: string;
  ring?: boolean;
  moonColor?: string;
}

const PLANETS: PlanetConfig[] = [
  {
    id: "about",
    label: "About",
    tagline: "Meet Brajraj",
    x: "20%",
    y: "30%",
    size: 74,
    fill: "radial-gradient(circle at 32% 30%, #fff7f2 0%, #f7b6cf 62%, #d88aac 100%)",
    moonColor: "#fff4d9",
  },
  {
    id: "projects",
    label: "Projects",
    tagline: "5 Selected Builds",
    x: "76%",
    y: "27%",
    size: 86,
    fill: "radial-gradient(circle at 30% 28%, #f8f3ff 0%, #c3a8f7 58%, #8e6dd4 100%)",
    ring: true,
  },
  {
    id: "experience",
    label: "Experience",
    tagline: "Zippey Internship",
    x: "18%",
    y: "72%",
    size: 68,
    fill: "radial-gradient(circle at 35% 30%, #fffaf2 0%, #fcd5b5 60%, #e4a474 100%)",
  },
  {
    id: "skills",
    label: "Skills",
    tagline: "Frontend, Backend, AI",
    x: "78%",
    y: "70%",
    size: 78,
    fill: "radial-gradient(circle at 32% 28%, #f2fcf8 0%, #a8e2cc 58%, #63bc9a 100%)",
    moonColor: "#e6dafc",
  },
  {
    id: "certifications",
    label: "Certifications",
    tagline: "5 Certificates",
    x: "50%",
    y: "82%",
    size: 64,
    fill: "radial-gradient(circle at 30% 28%, #f4f9ff 0%, #b9d7f9 62%, #7eaee6 100%)",
    ring: true,
  },
];

export function UniverseApp({
  onOpenApp,
  hasStar,
  onCollectStar,
  reducedMotion = false,
}: UniverseAppProps) {
  const [hovered, setHovered] = useState<PlanetConfig | null>(null);

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-b from-[#46366d] via-[#6e589b] to-[#c7a8d9] text-white select-none">
      {/* Subtle twinkling starfield */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
        viewBox="0 0 800 520"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {[
          [70, 80, 2],
          [190, 52, 1.4],
          [320, 110, 2.2],
          [480, 68, 1.6],
          [640, 92, 2.1],
          [730, 190, 1.5],
          [90, 290, 1.8],
          [260, 420, 1.4],
          [560, 410, 2],
          [710, 450, 1.6],
          [420, 190, 1.3],
          [140, 440, 1.5],
        ].map(([cx, cy, r], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={r}
            fill="#fff8ec"
            opacity={0.75}
            className={reducedMotion ? "" : "animate-[dream-twinkle_4s_ease-in-out_infinite]"}
            style={{ animationDelay: `${idx * 0.3}s` }}
          />
        ))}
        {/* Soft orbit ellipses */}
        <ellipse
          cx="400"
          cy="260"
          rx="165"
          ry="92"
          stroke="white"
          strokeOpacity="0.16"
          strokeDasharray="4 8"
        />
        <ellipse
          cx="400"
          cy="260"
          rx="285"
          ry="165"
          stroke="white"
          strokeOpacity="0.14"
          strokeDasharray="5 10"
        />
      </svg>

      {/* Header bar */}
      <div className="relative z-20 flex items-center justify-between px-5 pt-4">
        <div>
          <h2 className="font-serif text-lg font-semibold tracking-tight text-[#fffaf5]">
            Explore Braverse
          </h2>
          <p className="text-[11px] text-[#e7daf9]">
            Click any floating planet to open its window
          </p>
        </div>

        <span className="rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[11px] font-medium text-[#fff5fb] backdrop-blur-md">
          {hovered ? `${hovered.label} · ${hovered.tagline}` : "5 worlds orbiting"}
        </span>
      </div>

      {/* Interactive Solar System Canvas */}
      <div className="relative flex-1">
        {/* Central Braverse Sun/Core */}
        <div className="pointer-events-none absolute top-[48%] left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
          <div className="relative">
            <div className="absolute -inset-6 rounded-full bg-[#fce3ef]/30 blur-2xl" />
            <BrajLogo size={68} className="relative drop-shadow-[0_0_28px_rgba(255,235,245,0.65)]" />
          </div>
          <span className="mt-2 font-serif text-xs font-medium tracking-wider text-[#fff4eb]">
            Braverse
          </span>
        </div>

        {/* Clickable Planets */}
        {PLANETS.map((planet, idx) => (
          <motion.button
            key={planet.id}
            type="button"
            onClick={() => onOpenApp(planet.id)}
            onMouseEnter={() => setHovered(planet)}
            onMouseLeave={() => setHovered(null)}
            onFocus={() => setHovered(planet)}
            onBlur={() => setHovered(null)}
            style={{ left: planet.x, top: planet.y }}
            animate={
              reducedMotion
                ? undefined
                : { y: [0, idx % 2 === 0 ? -9 : 8, 0] }
            }
            transition={{
              duration: 5.5 + idx * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.14 }}
            whileTap={{ scale: 0.94 }}
            aria-label={`Open ${planet.label} planet`}
            className="group absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center focus:outline-none"
          >
            <div className="relative flex items-center justify-center">
              {/* Planet sphere */}
              <div
                className="relative rounded-full border-2 border-white/55 shadow-[0_14px_32px_rgba(35,20,64,0.45)]"
                style={{
                  width: planet.size,
                  height: planet.size,
                  background: planet.fill,
                }}
              >
                {/* Specular highlight */}
                <div className="absolute top-[14%] left-[18%] h-[28%] w-[36%] rounded-full bg-white/45 blur-[2px]" />
              </div>

              {/* Optional tilted ring */}
              {planet.ring && (
                <div
                  className="pointer-events-none absolute rounded-full border-[3px] border-[#fff9f2]/75"
                  style={{
                    width: planet.size * 1.48,
                    height: planet.size * 0.42,
                    transform: "rotate(-16deg)",
                  }}
                />
              )}

              {/* Optional tiny moon */}
              {planet.moonColor && (
                <span
                  className="pointer-events-none absolute -top-1 -right-2 h-3.5 w-3.5 rounded-full border border-white/70 shadow"
                  style={{ backgroundColor: planet.moonColor }}
                />
              )}
            </div>

            <span className="mt-2.5 rounded-full border border-white/30 bg-[#3c2d5e]/75 px-3 py-0.5 text-[11px] font-semibold text-white shadow backdrop-blur-md transition group-hover:bg-white group-hover:text-[#3b295e]">
              {planet.label}
            </span>
          </motion.button>
        ))}

        {/* Hidden Collectible Star #2 */}
        <div className="absolute top-[12%] right-[8%] z-20">
          <CollectibleStar
            id="star-universe"
            collected={hasStar("star-universe")}
            onCollect={onCollectStar}
            hint="A tiny star hidden near the outer orbit!"
            size={22}
          />
        </div>
      </div>
    </div>
  );
}

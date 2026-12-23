"use client";

import { useEffect, useState } from "react";
import type { WallpaperId } from "@/types/os";

interface WallpapersProps {
  wallpaper: WallpaperId;
  reducedMotion?: boolean;
}

/**
 * Full-composition illustrated Dreamscape wallpapers with subtle cursor parallax,
 * puffy clouds, delicate flowers, stars, and drifting petals.
 */
export function Wallpapers({ wallpaper, reducedMotion = false }: WallpapersProps) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) {
      setParallax({ x: 0, y: 0 });
      return;
    }
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  const driftA = reducedMotion ? "" : "animate-[dream-drift_18s_ease-in-out_infinite]";
  const driftB = reducedMotion ? "" : "animate-[dream-drift-reverse_24s_ease-in-out_infinite]";
  const twinkle = reducedMotion ? "" : "animate-[dream-twinkle_4.2s_ease-in-out_infinite]";
  const bob = reducedMotion ? "" : "animate-[dream-bob_7s_ease-in-out_infinite]";

  const shift = (factor: number) =>
    reducedMotion
      ? undefined
      : {
          transform: `translate3d(${parallax.x * factor}px, ${parallax.y * factor}px, 0)`,
          transition: "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)",
        };

  if (wallpaper === "starry-wisteria") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-[#45386b] via-[#705d9b] to-[#d9b8df]">
        {/* Twinkling stars */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
          {[
            [180, 120, 1.0],
            [360, 210, 0.7],
            [620, 95, 1.1],
            [880, 160, 0.85],
            [1150, 110, 0.95],
            [1310, 240, 0.75],
            [970, 270, 0.65],
            [490, 145, 0.6],
          ].map(([cx, cy, s], i) => (
            <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`} className={twinkle} style={{ animationDelay: `${i * 0.45}s` }}>
              <path d="M0 -9L2.2 -2.2L9 0L2.2 2.2L0 9L-2.2 2.2L-9 0L-2.2 -2.2L0 -9Z" fill="#fff6e8" />
            </g>
          ))}
        </svg>

        {/* Crescent moon */}
        <div className="absolute top-20 right-[18%]" style={shift(-0.6)}>
          <svg width="110" height="110" viewBox="0 0 110 110" fill="none" className={bob}>
            <circle cx="55" cy="55" r="46" fill="#fff5df" fillOpacity="0.16" />
            <path
              d="M66 20C47.2 20 32 35.2 32 54C32 72.8 47.2 88 66 88C72 88 77.6 86.4 82.5 83.7C78.7 84.8 74.6 85.4 70.4 85C54 83.4 42.3 69 43.9 52.6C45.3 38.4 55.6 26.8 66 20Z"
              fill="#fff3d6"
            />
          </svg>
        </div>

        {/* Hanging wisteria blossoms */}
        <svg className="absolute inset-x-0 top-0 h-64 w-full" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMin slice" fill="none">
          {[110, 170, 235, 1180, 1250, 1320, 1380].map((x, idx) => (
            <g key={x} transform={`translate(${x} 0)`} className={idx % 2 === 0 ? driftA : driftB}>
              <path d="M0 0V145" stroke="#c7b2ea" strokeOpacity="0.55" strokeWidth="1.5" />
              {[34, 56, 78, 100, 122, 144].map((y, j) => (
                <circle
                  key={y}
                  cx={j % 2 === 0 ? -7 : 7}
                  cy={y}
                  r={11 - j * 1.1}
                  fill={j % 2 === 0 ? "#e6c7f0" : "#cbb3f3"}
                  fillOpacity={0.85 - j * 0.08}
                />
              ))}
            </g>
          ))}
        </svg>

        {/* Soft rolling hills */}
        <svg className="absolute inset-x-0 bottom-0 h-[42vh] w-full" viewBox="0 0 1440 360" preserveAspectRatio="none" fill="none" style={shift(0.5)}>
          <path d="M0 160C240 80 510 210 780 150C1060 90 1260 190 1440 120V360H0V160Z" fill="#a28ac4" fillOpacity="0.7" />
          <path d="M0 220C320 150 580 280 900 210C1150 155 1300 230 1440 195V360H0V220Z" fill="#6f5a96" fillOpacity="0.88" />
          <path d="M0 280C260 245 580 325 940 265C1190 225 1340 285 1440 265V360H0V280Z" fill="#4f3e71" />
        </svg>
        <div className="dream-paper-grain absolute inset-0 opacity-45" />
      </div>
    );
  }

  if (wallpaper === "peach-cloudscape") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-[#fff5ea] via-[#fde1cb] to-[#f8d0e0]">
        {/* Soft pastel rainbow arc */}
        <svg className="absolute top-[12%] left-1/2 w-[900px] max-w-[130vw] -translate-x-1/2 opacity-55" viewBox="0 0 900 450" fill="none" style={shift(-0.35)}>
          <path d="M90 450A360 360 0 0 1 810 450" stroke="#f7b6cf" strokeWidth="26" />
          <path d="M122 450A328 328 0 0 1 778 450" stroke="#fcd5b5" strokeWidth="26" />
          <path d="M154 450A296 296 0 0 1 746 450" stroke="#fff3c9" strokeWidth="24" />
          <path d="M184 450A266 266 0 0 1 716 450" stroke="#c8e7d9" strokeWidth="24" />
          <path d="M214 450A236 236 0 0 1 686 450" stroke="#d9c6fb" strokeWidth="24" />
        </svg>

        {/* Puffy illustrated clouds */}
        <div className={`absolute top-[18%] left-[8%] ${driftA}`} style={shift(0.45)}>
          <CloudShape width={190} color="#fffaf4" />
        </div>
        <div className={`absolute top-[14%] right-[10%] ${driftB}`} style={shift(-0.4)}>
          <CloudShape width={220} color="#fffaf4" />
        </div>
        <div className={`absolute bottom-[16%] left-[18%] ${driftB}`} style={shift(0.6)}>
          <CloudShape width={250} color="#fff6f1" />
        </div>
        <div className={`absolute bottom-[12%] right-[14%] ${driftA}`} style={shift(0.5)}>
          <CloudShape width={260} color="#fff8f5" />
        </div>

        {/* Lower cloud bank */}
        <svg className="absolute inset-x-0 bottom-0 h-[34vh] w-full" viewBox="0 0 1440 280" preserveAspectRatio="none" fill="none">
          <path d="M0 150C120 90 250 110 340 160C440 85 620 90 720 155C840 90 1040 95 1160 160C1270 100 1370 120 1440 145V280H0V150Z" fill="#fffaf5" fillOpacity="0.88" />
          <path d="M0 205C180 150 380 185 560 215C760 140 1020 160 1220 210C1320 180 1390 190 1440 205V280H0V205Z" fill="#ffffff" fillOpacity="0.92" />
        </svg>

        {/* Stars */}
        <SparkleField color="#fffdf8" twinkleClass={twinkle} />
        <div className="dream-paper-grain absolute inset-0 opacity-50" />
      </div>
    );
  }

  if (wallpaper === "blush-garden") {
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-br from-[#fffaf4] via-[#f9e5ee] to-[#eae0fa]">
        {/* Soft watercolor blobs */}
        <div className="absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-[#f9c6da]/45 blur-[95px]" />
        <div className="absolute -right-24 bottom-[-80px] h-[500px] w-[500px] rounded-full bg-[#cbb8f6]/45 blur-[100px]" />

        {/* Corner botanical wildflowers */}
        <svg className="absolute bottom-0 left-0 h-80 w-80 opacity-90" viewBox="0 0 320 320" fill="none" style={shift(0.45)}>
          <path d="M40 320C55 240 85 185 120 140" stroke="#9ac9b4" strokeWidth="4" strokeLinecap="round" />
          <path d="M90 320C95 255 118 210 165 180" stroke="#9ac9b4" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M16 320C28 265 40 230 62 195" stroke="#85bba2" strokeWidth="3.5" strokeLinecap="round" />
          <Daisy cx={122} cy={138} r={22} petal="#fffaf6" center="#f8c58c" />
          <Daisy cx={168} cy={176} r={18} petal="#e4d6fb" center="#f7b6cf" />
          <Daisy cx={60} cy={196} r={16} petal="#fde0ec" center="#f7c58f" />
          <circle cx="96" cy="238" r="10" fill="#c9b4f5" />
          <circle cx="212" cy="252" r="12" fill="#f9c2d8" fillOpacity="0.85" />
        </svg>

        <svg className="absolute right-0 bottom-0 h-80 w-80 opacity-90" viewBox="0 0 320 320" fill="none" style={shift(-0.4)}>
          <path d="M280 320C260 240 230 185 190 135" stroke="#9ac9b4" strokeWidth="4" strokeLinecap="round" />
          <path d="M225 320C215 260 190 218 152 190" stroke="#85bba2" strokeWidth="3.5" strokeLinecap="round" />
          <Daisy cx={188} cy={134} r={24} petal="#fffaf6" center="#f8c58c" />
          <Daisy cx={150} cy={188} r={17} petal="#fce0ec" center="#c9aef5" />
          <Daisy cx={255} cy={205} r={18} petal="#e2d2fc" center="#f7c58f" />
        </svg>

        <SparkleField color="#d9b6f0" twinkleClass={twinkle} />
        <div className="dream-paper-grain absolute inset-0 opacity-65" />
      </div>
    );
  }

  // Default: Lavender Meadow (signature Dreamscape wallpaper)
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-[#e9dcf9] via-[#f7dce9] to-[#fff2e3]">
      {/* Warm sunlit halo */}
      <div
        className="absolute top-[10%] left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-75 blur-[60px]"
        style={{ background: "radial-gradient(circle, #fffaf0 0%, rgba(252,213,181,0.45) 45%, transparent 72%)" }}
      />

      {/* Soft crescent moon / morning charm */}
      <div className="absolute top-[13%] right-[16%]" style={shift(-0.5)}>
        <svg width="86" height="86" viewBox="0 0 86 86" fill="none" className={bob}>
          <circle cx="43" cy="43" r="34" fill="#fffaf0" fillOpacity="0.45" />
          <path
            d="M52 18C38 18 26.5 29.5 26.5 43.5C26.5 57.5 38 69 52 69C56.5 69 60.7 67.8 64.4 65.8C61.5 66.7 58.4 67.1 55.2 66.8C43 65.6 34.2 54.8 35.4 42.6C36.4 31.8 44.2 23.1 52 18Z"
            fill="#fff9ed"
          />
        </svg>
      </div>

      {/* Illustrated clouds */}
      <div className={`absolute top-[16%] left-[12%] ${driftA}`} style={shift(0.4)}>
        <CloudShape width={190} color="#fffaf6" />
      </div>
      <div className={`absolute top-[28%] right-[9%] ${driftB}`} style={shift(-0.45)}>
        <CloudShape width={170} color="#fff7fb" />
      </div>
      <div className={`absolute top-[42%] left-[28%] opacity-75 ${driftB}`} style={shift(0.25)}>
        <CloudShape width={135} color="#fffdf9" />
      </div>

      {/* Twinkling stars */}
      <SparkleField color="#fffdf9" twinkleClass={twinkle} />

      {/* Gently falling blossom petals */}
      {!reducedMotion &&
        [
          { left: "14%", delay: "0s", dur: "14s", color: "#f9b8d0" },
          { left: "38%", delay: "3.5s", dur: "17s", color: "#fff7ef" },
          { left: "64%", delay: "1.8s", dur: "15s", color: "#dfd0fb" },
          { left: "82%", delay: "5.2s", dur: "18s", color: "#f9c6da" },
        ].map((p, i) => (
          <span
            key={i}
            className="absolute top-0 h-3 w-4 rounded-[60%_40%_60%_40%] opacity-0"
            style={{
              left: p.left,
              backgroundColor: p.color,
              animation: `dream-petal ${p.dur} linear ${p.delay} infinite`,
            }}
          />
        ))}

      {/* Rolling pastel hills with tiny daisies */}
      <svg
        className="absolute inset-x-0 bottom-0 h-[40vh] w-full"
        viewBox="0 0 1440 340"
        preserveAspectRatio="none"
        fill="none"
        style={shift(0.55)}
      >
        {/* Distant hill */}
        <path
          d="M0 140C240 60 520 190 790 120C1060 50 1280 170 1440 110V340H0V140Z"
          fill="#dfd0f9"
          fillOpacity="0.88"
        />
        {/* Mid blush-lavender hill */}
        <path
          d="M0 205C300 135 590 250 920 180C1150 130 1300 205 1440 175V340H0V205Z"
          fill="#cbb5f2"
          fillOpacity="0.85"
        />
        {/* Foreground warm cream-sage meadow */}
        <path
          d="M0 265C260 220 560 300 940 245C1190 210 1350 260 1440 245V340H0V265Z"
          fill="#f7e5f0"
        />
      </svg>

      {/* Scattered illustrated meadow daisies */}
      <svg className="absolute inset-x-0 bottom-16 h-24 w-full opacity-95" viewBox="0 0 1440 96" preserveAspectRatio="xMidYMax slice" fill="none" style={shift(0.7)}>
        <Daisy cx={160} cy={58} r={11} petal="#fffaf6" center="#f8c58c" />
        <Daisy cx={210} cy={72} r={8} petal="#f9d2e4" center="#f7c58f" />
        <Daisy cx={540} cy={68} r={9} petal="#fffaf6" center="#c9aef5" />
        <Daisy cx={980} cy={56} r={12} petal="#fffaf6" center="#f8c58c" />
        <Daisy cx={1045} cy={70} r={8.5} petal="#e5d7fc" center="#f8c58c" />
        <Daisy cx={1290} cy={60} r={10.5} petal="#fde1ec" center="#f8c58c" />
      </svg>

      <div className="dream-paper-grain absolute inset-0 opacity-60" />
    </div>
  );
}

function CloudShape({ width, color }: { width: number; color: string }) {
  return (
    <svg width={width} viewBox="0 0 200 90" fill="none">
      <path
        d="M36 74H164C181 74 193 62 193 47C193 33 182 22 168 21C163 9 151 2 137 2C125 2 114 8 108 17C103 14 97 12 90 12C73 12 59 25 57 42C55 41 52 41 50 41C31 41 16 55 16 74H36Z"
        fill={color}
        fillOpacity="0.92"
      />
    </svg>
  );
}

function Daisy({
  cx,
  cy,
  r,
  petal,
  center,
}: {
  cx: number;
  cy: number;
  r: number;
  petal: string;
  center: string;
}) {
  const offset = r * 0.56;
  const pr = r * 0.38;
  return (
    <g>
      <circle cx={cx} cy={cy - offset} r={pr} fill={petal} />
      <circle cx={cx} cy={cy + offset} r={pr} fill={petal} />
      <circle cx={cx - offset} cy={cy} r={pr} fill={petal} />
      <circle cx={cx + offset} cy={cy} r={pr} fill={petal} />
      <circle cx={cx - offset * 0.7} cy={cy - offset * 0.7} r={pr * 0.85} fill={petal} />
      <circle cx={cx + offset * 0.7} cy={cy - offset * 0.7} r={pr * 0.85} fill={petal} />
      <circle cx={cx - offset * 0.7} cy={cy + offset * 0.7} r={pr * 0.85} fill={petal} />
      <circle cx={cx + offset * 0.7} cy={cy + offset * 0.7} r={pr * 0.85} fill={petal} />
      <circle cx={cx} cy={cy} r={r * 0.34} fill={center} />
    </g>
  );
}

function SparkleField({ color, twinkleClass }: { color: string; twinkleClass: string }) {
  const stars = [
    [130, 145, 0.9],
    [340, 95, 0.65],
    [560, 165, 0.8],
    [790, 90, 0.7],
    [1020, 150, 0.95],
    [1250, 110, 0.75],
    [910, 270, 0.55],
    [260, 320, 0.6],
  ];
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
      {stars.map(([x, y, s], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) scale(${s})`}
          className={twinkleClass}
          style={{ animationDelay: `${i * 0.5}s` }}
        >
          <path d="M0 -10L2.4 -2.4L10 0L2.4 2.4L0 10L-2.4 2.4L-10 0L-2.4 -2.4L0 -10Z" fill={color} />
        </g>
      ))}
    </svg>
  );
}

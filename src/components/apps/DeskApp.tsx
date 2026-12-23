"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { AppId, StarId } from "@/types/os";
import { OWNER_CONFIG } from "@/data/portfolio";
import { CollectibleStar } from "@/components/os/CollectibleStar";

interface DeskAppProps {
  onOpenApp: (id: AppId) => void;
  hasStar: (id: StarId) => boolean;
  onCollectStar: (id: StarId) => void;
}

export function DeskApp({ onOpenApp, hasStar, onCollectStar }: DeskAppProps) {
  const [label, setLabel] = useState("Click any object on Brajraj's desk to explore!");

  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-gradient-to-b from-[#f9e9f4] via-[#fdf0e8] to-[#f4e4d6] text-[#2e2240] select-none">
      {/* Top room header */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-5 pt-4">
        <div>
          <h2 className="font-serif text-lg font-semibold text-[#2e2240]">Brajraj&apos;s Desk</h2>
          <p className="text-[11px] text-[#7c6a96]">A cozy corner of Braverse</p>
        </div>
        <span className="rounded-full border border-white/95 bg-white/80 px-3.5 py-1 text-[11px] font-medium text-[#5a4578] shadow-sm backdrop-blur-md">
          {label}
        </span>
      </div>

      {/* Interactive Room Scene */}
      <div className="relative flex-1 overflow-hidden">
        {/* Wall window (decorative soft sky) */}
        <div className="pointer-events-none absolute top-5 left-1/2 h-36 w-56 -translate-x-1/2 overflow-hidden rounded-t-[48px] rounded-b-xl border-[6px] border-white bg-gradient-to-b from-[#dfd0fb] via-[#f9dce9] to-[#fff4e6] shadow-inner">
          <div className="absolute top-6 right-8 h-9 w-9 rounded-full bg-[#fffaf0]/90" />
          <div className="absolute bottom-3 left-5 h-5 w-16 rounded-full bg-white/85" />
          <div className="absolute inset-x-0 top-1/2 h-1.5 bg-white/90" />
          <div className="absolute inset-y-0 left-1/2 w-1.5 -translate-x-1/2 bg-white/90" />
        </div>

        {/* 1. BOOKSHELF (top left) -> Certifications */}
        <motion.button
          type="button"
          onClick={() => onOpenApp("certifications")}
          onMouseEnter={() => setLabel("Bookshelf → Open Certifications")}
          onMouseLeave={() => setLabel("Click any object on Brajraj's desk to explore!")}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Bookshelf: Open Certifications"
          className="absolute top-8 left-6 cursor-pointer focus:outline-none sm:left-10"
        >
          <div className="relative flex w-32 flex-col items-center">
            <div className="flex items-end gap-1 px-2">
              <div className="h-14 w-5 rounded-t-md border border-white bg-[#cbb5f5]" />
              <div className="h-11 w-4.5 rounded-t-md border border-white bg-[#f7bcd4]" />
              <div className="h-16 w-5.5 rounded-t-md border border-white bg-[#a8e2cc]" />
              <div className="h-12 w-5 rounded-t-md border border-white bg-[#fcd5b5]" />
            </div>
            <div className="h-3 w-32 rounded-full border border-white bg-[#dfba9a] shadow" />
            <span className="mt-1.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#544073] shadow-sm">
              Bookshelf
            </span>
          </div>
        </motion.button>

        {/* Hidden Collectible Star #3 perched above bookshelf */}
        <div className="absolute top-3 left-[138px] z-20 sm:left-[156px]">
          <CollectibleStar
            id="star-desk"
            collected={hasStar("star-desk")}
            onCollect={onCollectStar}
            hint="A sneaky star tucked by the bookshelf!"
            size={20}
          />
        </div>

        {/* 2. CALENDAR (top right) -> Experience */}
        <motion.button
          type="button"
          onClick={() => onOpenApp("experience")}
          onMouseEnter={() => setLabel("Calendar → Open Experience (Zippey Internship)")}
          onMouseLeave={() => setLabel("Click any object on Brajraj's desk to explore!")}
          whileHover={{ scale: 1.06, rotate: 2 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Calendar: Open Experience"
          className="absolute top-8 right-6 cursor-pointer focus:outline-none sm:right-12"
        >
          <div className="flex w-24 flex-col items-center">
            <div className="w-20 overflow-hidden rounded-2xl border-2 border-white bg-[#fffaf5] shadow-md">
              <div className="bg-[#f4a9c6] py-1 text-center text-[9px] font-bold tracking-wider text-white uppercase">
                2026
              </div>
              <div className="py-2 text-center">
                <p className="font-serif text-lg leading-none font-bold text-[#3f3056]">JUN</p>
                <p className="mt-1 text-[8px] font-semibold text-[#8468c8]">Zippey</p>
              </div>
            </div>
            <span className="mt-1.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[10px] font-semibold text-[#544073] shadow-sm">
              Calendar
            </span>
          </div>
        </motion.button>

        {/* Desk Surface */}
        <div className="absolute inset-x-0 bottom-0 h-[44%] border-t-4 border-white bg-gradient-to-b from-[#eed0b6] to-[#e2b99a] shadow-[inset_0_10px_24px_rgba(255,255,255,0.45)]" />

        {/* 3. DIARY (desk left) -> About */}
        <motion.button
          type="button"
          onClick={() => onOpenApp("about")}
          onMouseEnter={() => setLabel("Diary → Open About Brajraj")}
          onMouseLeave={() => setLabel("Click any object on Brajraj's desk to explore!")}
          whileHover={{ scale: 1.07, rotate: -4, y: -4 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Diary: Open About"
          className="absolute bottom-14 left-6 z-10 cursor-pointer focus:outline-none sm:left-16"
        >
          <div className="flex flex-col items-center">
            <div className="relative h-24 w-20 -rotate-6 rounded-r-2xl rounded-l-md border-2 border-white bg-gradient-to-br from-[#f8c4d9] to-[#e6a9c6] p-2.5 shadow-[0_12px_20px_-8px_rgba(92,50,72,0.35)]">
              <div className="absolute inset-y-0 left-1.5 w-1 rounded bg-white/45" />
              <div className="mt-3 rounded-lg bg-white/80 px-1.5 py-1 text-center font-serif text-[9px] font-semibold text-[#7a3f62]">
                My Diary
              </div>
              <span className="mt-2 block text-center text-xs text-white">♡</span>
            </div>
            <span className="mt-2 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#544073] shadow-sm">
              Diary
            </span>
          </div>
        </motion.button>

        {/* 4. LAPTOP (desk center) -> Projects */}
        <motion.button
          type="button"
          onClick={() => onOpenApp("projects")}
          onMouseEnter={() => setLabel("Laptop → Open Projects")}
          onMouseLeave={() => setLabel("Click any object on Brajraj's desk to explore!")}
          whileHover={{ scale: 1.05, y: -4 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Laptop: Open Projects"
          className="absolute bottom-14 left-1/2 z-10 -translate-x-1/2 cursor-pointer focus:outline-none"
        >
          <div className="flex flex-col items-center">
            {/* Screen */}
            <div className="flex h-28 w-44 flex-col justify-between rounded-t-2xl border-[4px] border-white bg-gradient-to-br from-[#d7c4fb] via-[#f2d8f0] to-[#fff2e6] p-2.5 shadow-lg">
              <div className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-[#f79eb9]" />
                <span className="h-2 w-2 rounded-full bg-[#f9d09c]" />
                <span className="h-2 w-2 rounded-full bg-[#a5dfc5]" />
              </div>
              <div className="space-y-1.5 text-left">
                <p className="font-serif text-xs font-semibold text-[#3f2f5c]">Projects</p>
                <div className="flex gap-1">
                  <span className="h-2 w-10 rounded-full bg-white/80" />
                  <span className="h-2 w-8 rounded-full bg-[#f7b6cf]/80" />
                </div>
                <div className="h-2 w-20 rounded-full bg-white/75" />
              </div>
            </div>
            {/* Base */}
            <div className="h-3.5 w-52 rounded-b-xl border border-white bg-[#fff9f3] shadow-md" />
            <span className="mt-2 rounded-full bg-white/90 px-3 py-0.5 text-[10px] font-semibold text-[#544073] shadow-sm">
              Laptop · Projects
            </span>
          </div>
        </motion.button>

        {/* 5. POLAROIDS (desk right) -> Resume */}
        <motion.button
          type="button"
          onClick={() => onOpenApp("resume")}
          onMouseEnter={() => setLabel("Polaroids → Open Resume")}
          onMouseLeave={() => setLabel("Click any object on Brajraj's desk to explore!")}
          whileHover={{ scale: 1.07, rotate: 4, y: -4 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Polaroids: Open Resume"
          className="absolute right-6 bottom-14 z-10 cursor-pointer focus:outline-none sm:right-14"
        >
          <div className="relative flex flex-col items-center">
            <div className="relative h-24 w-24">
              <div className="absolute top-1 left-0 h-20 w-16 -rotate-12 rounded-xl border border-[#efe2f7] bg-white p-1.5 pb-4 shadow-md">
                <div className="h-full w-full rounded bg-gradient-to-br from-[#d9c6fb] to-[#fce1ee]" />
              </div>
              <div className="absolute top-2 right-0 h-20 w-16 rotate-6 rounded-xl border border-[#efe2f7] bg-white p-1.5 pb-4 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={OWNER_CONFIG.profilePhotoPath}
                  alt={OWNER_CONFIG.shortName}
                  className="h-full w-full rounded object-cover"
                />
              </div>
            </div>
            <span className="mt-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-[#544073] shadow-sm">
              Polaroids
            </span>
          </div>
        </motion.button>
      </div>
    </div>
  );
}

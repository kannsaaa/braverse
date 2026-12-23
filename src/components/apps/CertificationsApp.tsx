"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Bot, Code2, Layers, Workflow } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";
import type { CertificationCategory, CertificationItem } from "@/types/os";

const CATEGORIES: Array<"All" | CertificationCategory> = [
  "All",
  "AI",
  "Automation",
  "Development",
  "Programming",
];

function getCategoryIcon(category: CertificationCategory) {
  const cls = "h-5 w-5 text-[#6649ae]";
  switch (category) {
    case "AI":
      return <Bot className={cls} />;
    case "Automation":
      return <Workflow className={cls} />;
    case "Development":
      return <Layers className={cls} />;
    case "Programming":
      return <Code2 className={cls} />;
  }
}

function getCategoryBadgeStyle(category: CertificationCategory) {
  switch (category) {
    case "AI":
      return "border-[#f3c7dc] bg-[#fdf0f6] text-[#9e4c73]";
    case "Automation":
      return "border-[#dccbf8] bg-[#f4eefe] text-[#6d4eb3]";
    case "Development":
      return "border-[#c7dff8] bg-[#eff6fe] text-[#3a6899]";
    case "Programming":
      return "border-[#f7d8bc] bg-[#fff5eb] text-[#9c6336]";
  }
}

function getCategoryTileBg(category: CertificationCategory) {
  switch (category) {
    case "AI":
      return "from-[#fde3ef] to-[#efe3fc]";
    case "Automation":
      return "from-[#e9dcfb] to-[#fcebf3]";
    case "Development":
      return "from-[#e1f0fc] to-[#ede5fc]";
    case "Programming":
      return "from-[#fde8d5] to-[#fae1ec]";
  }
}

function CertificationCard({ cert, index }: { cert: CertificationItem; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
      className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-white/95 bg-white/82 p-5 shadow-[0_12px_28px_-16px_rgba(88,60,128,0.18)] transition-colors hover:border-[#dfcffa]"
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white bg-gradient-to-br shadow-sm transition-transform group-hover:scale-105 ${getCategoryTileBg(cert.category)}`}
        >
          {getCategoryIcon(cert.category)}
        </div>

        <span
          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${getCategoryBadgeStyle(cert.category)}`}
        >
          {cert.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <h3 className="font-serif text-base leading-snug font-semibold tracking-tight text-[#2e2240]">
          {cert.title}
        </h3>

        <div className="mt-auto flex flex-col gap-1 pt-2 text-xs text-[#5d4c78]">
          {cert.issuer && (
            <p className="flex items-center gap-1.5">
              <span className="text-[#9582af]">Issuer:</span>
              <span className="font-semibold text-[#6e4fb6]">{cert.issuer}</span>
            </p>
          )}
          {cert.platform && (
            <p className="flex items-center gap-1.5">
              <span className="text-[#9582af]">Platform:</span>
              <span className="font-medium text-[#3b2d52]">{cert.platform}</span>
            </p>
          )}
          {cert.type && (
            <p className="flex items-center gap-1.5">
              <span className="text-[#9582af]">Type:</span>
              <span className="font-medium text-[#3b2d52]">{cert.type}</span>
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function CertificationsApp() {
  const [filter, setFilter] = useState<"All" | CertificationCategory>("All");

  const visible =
    filter === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-gradient-to-b from-[#fffaf6]/45 to-[#f5edfc]/55 text-[#2e2240]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe2f7] bg-white/60 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-[#fde4ce] to-[#fae0ec] shadow-sm">
            <Award className="h-4 w-4 text-[#8d5c38]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-serif text-base font-semibold tracking-tight text-[#2e2240]">
                Certifications
              </h2>
              <span className="rounded-full bg-[#f1e9fd] px-2 py-0.5 text-[10px] font-semibold text-[#7557be]">
                {visible.length}
              </span>
            </div>
            <p className="text-[11px] text-[#7e6a99]">Courses and professional certificates</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setFilter(category)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-gradient-to-r from-[#a68aef] to-[#ee9ec1] text-white shadow-sm"
                    : "bg-white/75 text-[#665480] hover:bg-white hover:text-[#2e2240]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {visible.map((cert, index) => (
            <CertificationCard key={cert.id} cert={cert} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

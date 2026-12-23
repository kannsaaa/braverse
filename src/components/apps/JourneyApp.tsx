"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, Briefcase, Code2, GraduationCap, Sparkles } from "lucide-react";
import type { AppId } from "@/types/os";

interface JourneyAppProps {
  onOpenApp: (id: AppId) => void;
}

interface Milestone {
  id: string;
  phase: string;
  title: string;
  summary: string;
  details: string;
  accent: string;
  icon: "edu" | "code" | "cert" | "build" | "work";
  actionApp?: AppId;
  actionLabel?: string;
}

const MILESTONES: Milestone[] = [
  {
    id: "jecrc",
    phase: "2023",
    title: "Started B.Tech CSE at JECRC University",
    summary: "Began Computer Science & Engineering in Jaipur, Rajasthan.",
    details:
      "Currently pursuing B.Tech in Computer Science and Engineering (2023–2027) at JECRC University with a CGPA of 7.23, building strong fundamentals in programming and web development.",
    accent: "from-[#f7d8e8] to-[#ede2fc]",
    icon: "edu",
    actionApp: "about",
    actionLabel: "Open About",
  },
  {
    id: "foundations",
    phase: "Foundations",
    title: "Full-Stack & Core Technologies",
    summary: "Learned frontend, backend, databases, and developer tooling.",
    details:
      "Explored HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Express, Java, Spring Boot, Python, MongoDB, MySQL, PostgreSQL, Git, GitHub, Postman, and Docker.",
    accent: "from-[#ede2fc] to-[#e4f0fd]",
    icon: "code",
    actionApp: "skills",
    actionLabel: "View Skills",
  },
  {
    id: "certs",
    phase: "Learning",
    title: "Completed 5 Certifications",
    summary: "Automation, Kotlin, MCP, Make & Full Stack Web Development.",
    details:
      "Completed Google IT Automation with Python (Coursera), Kotlin Programming (Udemy), Introduction to Model Context Protocol by Anthropic, Make Foundation, and Full Stack Web Development Bootcamp (Udemy).",
    accent: "from-[#fff1e4] to-[#fde4f0]",
    icon: "cert",
    actionApp: "certifications",
    actionLabel: "See Certifications",
  },
  {
    id: "projects",
    phase: "Building",
    title: "Turning Ideas into Working Projects",
    summary: "Chatora V2, Breaking Bias, Local MCP, Devora & SwasthyaSetu.",
    details:
      "Built real-time chat (Chatora V2), AI fake news analysis (Breaking Bias), a local Python MCP client-server integrating Ollama, and actively exploring Devora and SwasthyaSetu.",
    accent: "from-[#e6f7f1] to-[#ede4fd]",
    icon: "build",
    actionApp: "projects",
    actionLabel: "Open Projects",
  },
  {
    id: "zippey",
    phase: "Jun – Aug 2026",
    title: "Full Stack Developer Intern at Zippey",
    summary: "Ratlam, Remote · Backend API & workflow experience.",
    details:
      "Worked with Node.js and Express fundamentals, explored backend API development and testing, used Postman for API testing, and collaborated with Git and GitHub.",
    accent: "from-[#fde5d2] to-[#f9d9e8]",
    icon: "work",
    actionApp: "experience",
    actionLabel: "View Experience",
  },
];

function MilestoneIcon({ kind }: { kind: Milestone["icon"] }) {
  const cls = "h-4.5 w-4.5 text-[#5e449e]";
  switch (kind) {
    case "edu":
      return <GraduationCap className={cls} />;
    case "code":
      return <Code2 className={cls} />;
    case "cert":
      return <Award className={cls} />;
    case "build":
      return <Sparkles className={cls} />;
    case "work":
      return <Briefcase className={cls} />;
  }
}

export function JourneyApp({ onOpenApp }: JourneyAppProps) {
  const [selectedId, setSelectedId] = useState<string>(MILESTONES[0].id);
  const active = MILESTONES.find((m) => m.id === selectedId) ?? MILESTONES[0];

  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto bg-gradient-to-b from-[#fffaf6]/55 to-[#f5edfc]/55 p-5 text-[#2e2240] md:p-6">
      <div>
        <h2 className="font-serif text-xl font-semibold tracking-tight text-[#2e2240]">
          Developer Journey
        </h2>
        <p className="text-xs text-[#7c6a96]">
          Click any constellation stop to read about that chapter.
        </p>
      </div>

      {/* Interactive Milestone Selector Strip */}
      <div className="relative flex flex-wrap items-center gap-2 rounded-3xl border border-white/95 bg-white/75 p-3 shadow-sm">
        {MILESTONES.map((m, idx) => {
          const isSelected = m.id === selectedId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                isSelected
                  ? "bg-gradient-to-r from-[#a68aef] to-[#ee9ec1] text-white shadow-sm"
                  : "bg-[#f8f3fd] text-[#5c4a75] hover:bg-white"
              }`}
            >
              <span className="opacity-80">{idx + 1}.</span>
              <span>{m.phase}</span>
            </button>
          );
        })}
      </div>

      {/* Active Milestone Card */}
      <motion.article
        key={active.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className={`rounded-3xl border border-white/95 bg-gradient-to-br p-6 shadow-[0_14px_34px_-16px_rgba(88,60,128,0.22)] ${active.accent}`}
      >
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white bg-white/85 shadow-sm">
            <MilestoneIcon kind={active.icon} />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <span className="inline-block rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#7557be] uppercase">
              {active.phase}
            </span>
            <h3 className="font-serif text-xl font-semibold text-[#2e2240]">{active.title}</h3>
            <p className="text-sm font-medium text-[#4d3d66]">{active.summary}</p>
            <p className="pt-1 text-sm leading-relaxed text-[#5c4a75]">{active.details}</p>

            {active.actionApp && active.actionLabel && (
              <button
                type="button"
                onClick={() => onOpenApp(active.actionApp!)}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#684bb5] shadow-sm transition hover:bg-[#fffaf5]"
              >
                {active.actionLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </motion.article>

      {/* Compact Vertical Preview List */}
      <div className="relative space-y-2.5 pl-6">
        <div className="absolute top-2 bottom-2 left-[8px] w-[2px] rounded-full bg-gradient-to-b from-[#cbb6f8] to-[#f7b6cf]" />
        {MILESTONES.map((m) => {
          const isSelected = m.id === selectedId;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              className={`relative flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-left transition ${
                isSelected
                  ? "border-[#c7b0f5] bg-white shadow-sm"
                  : "border-white/75 bg-white/55 hover:bg-white/85"
              }`}
            >
              <span
                className={`absolute top-1/2 -left-6 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-white ${
                  isSelected ? "bg-[#a585ed]" : "bg-[#e7d4f8]"
                }`}
              />
              <span className="truncate text-xs font-semibold text-[#3a2c50]">{m.title}</span>
              <span className="shrink-0 text-[10px] font-medium text-[#8a76a6]">{m.phase}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

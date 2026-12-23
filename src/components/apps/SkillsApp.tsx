"use client";

import {
  Bot,
  Box,
  Braces,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

function getCategoryIcon(id: string) {
  switch (id) {
    case "frontend":
      return <Globe className="h-4 w-4 text-violet-300" />;
    case "backend":
      return <Server className="h-4 w-4 text-violet-300" />;
    case "database":
      return <Database className="h-4 w-4 text-violet-300" />;
    case "tools":
      return <Wrench className="h-4 w-4 text-violet-300" />;
    case "ai":
      return <Bot className="h-4 w-4 text-violet-300" />;
    default:
      return <Layers className="h-4 w-4 text-violet-300" />;
  }
}

function getSkillIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("git")) return <GitBranch className="h-3.5 w-3.5 text-violet-300" />;
  if (lower.includes("docker")) return <Box className="h-3.5 w-3.5 text-violet-300" />;
  if (
    lower.includes("mongo") ||
    lower.includes("mysql") ||
    lower.includes("postgres")
  ) {
    return <Database className="h-3.5 w-3.5 text-violet-300" />;
  }
  if (
    lower.includes("gemini") ||
    lower.includes("mcp") ||
    lower.includes("ollama") ||
    lower.includes("llm")
  ) {
    return <Sparkles className="h-3.5 w-3.5 text-violet-300" />;
  }
  if (lower.includes("api") || lower.includes("postman")) {
    return <Braces className="h-3.5 w-3.5 text-violet-300" />;
  }
  if (lower.includes("code") || lower.includes("antigravity")) {
    return <Terminal className="h-3.5 w-3.5 text-violet-300" />;
  }
  if (lower.includes("node") || lower.includes("express") || lower.includes("spring")) {
    return <Cpu className="h-3.5 w-3.5 text-violet-300" />;
  }
  return <Code2 className="h-3.5 w-3.5 text-violet-300" />;
}

export function SkillsApp() {
  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-5 text-zinc-100 md:p-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-white">Skills & Technologies</h2>
        <p className="text-xs text-zinc-400">
          Languages, frameworks, databases, tools, and AI technologies I work with.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => (
          <section
            key={category.id}
            className="flex flex-col gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/25 bg-violet-500/15">
                {getCategoryIcon(category.id)}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">{category.title}</h3>
                <p className="text-[11px] text-zinc-400">{category.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/25 px-3 py-1.5 text-xs transition hover:border-violet-400/35 hover:bg-violet-500/10"
                >
                  {getSkillIcon(item.name)}
                  <span className="font-medium text-zinc-100">{item.name}</span>
                  <span className="hidden text-[10px] text-zinc-500 sm:inline">{item.tag}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

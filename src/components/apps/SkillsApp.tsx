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
  const cls = "h-4 w-4 text-[#6d4eb3]";
  switch (id) {
    case "frontend":
      return <Globe className={cls} />;
    case "backend":
      return <Server className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "tools":
      return <Wrench className={cls} />;
    case "ai":
      return <Bot className={cls} />;
    default:
      return <Layers className={cls} />;
  }
}

function getCategoryTint(id: string) {
  switch (id) {
    case "frontend":
      return "from-[#f3eafe] to-[#fdeef6]";
    case "backend":
      return "from-[#fff2e6] to-[#f8e8f4]";
    case "database":
      return "from-[#e9f5fd] to-[#f0eafe]";
    case "tools":
      return "from-[#edf8f3] to-[#f5effe]";
    default:
      return "from-[#fcebf4] to-[#efe7fd]";
  }
}

function getSkillIcon(name: string) {
  const lower = name.toLowerCase();
  const cls = "h-3.5 w-3.5 text-[#8668cf]";
  if (lower.includes("git")) return <GitBranch className={cls} />;
  if (lower.includes("docker")) return <Box className={cls} />;
  if (lower.includes("mongo") || lower.includes("mysql") || lower.includes("postgres")) {
    return <Database className={cls} />;
  }
  if (
    lower.includes("gemini") ||
    lower.includes("mcp") ||
    lower.includes("ollama") ||
    lower.includes("llm")
  ) {
    return <Sparkles className={cls} />;
  }
  if (lower.includes("api") || lower.includes("postman")) return <Braces className={cls} />;
  if (lower.includes("code") || lower.includes("antigravity")) return <Terminal className={cls} />;
  if (lower.includes("node") || lower.includes("express") || lower.includes("spring")) {
    return <Cpu className={cls} />;
  }
  return <Code2 className={cls} />;
}

export function SkillsApp() {
  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto bg-gradient-to-b from-[#fffaf6]/50 to-[#f5edfc]/55 p-5 text-[#2e2240] md:p-6">
      <div>
        <h2 className="font-serif text-xl font-semibold tracking-tight text-[#2e2240]">
          Skills & Technologies
        </h2>
        <p className="text-xs text-[#7c6a96]">
          Languages, frameworks, databases, tools, and AI technologies I work with.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SKILL_CATEGORIES.map((category) => (
          <section
            key={category.id}
            className="flex flex-col gap-3.5 rounded-3xl border border-white/95 bg-white/80 p-4 shadow-[0_12px_28px_-16px_rgba(88,60,128,0.18)]"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-2xl border border-white bg-gradient-to-br shadow-sm ${getCategoryTint(category.id)}`}
              >
                {getCategoryIcon(category.id)}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#2e2240]">{category.title}</h3>
                <p className="text-[11px] text-[#7e6a99]">{category.subtitle}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-full border border-[#eee2f8] bg-[#fcf9ff] px-3 py-1.5 text-xs transition hover:-translate-y-0.5 hover:border-[#d5bdf8] hover:bg-white"
                >
                  {getSkillIcon(item.name)}
                  <span className="font-medium text-[#3b2d52]">{item.name}</span>
                  <span className="hidden text-[10px] text-[#9b88b5] sm:inline">{item.tag}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

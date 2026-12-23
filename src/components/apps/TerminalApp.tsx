"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  APP_CATALOG,
  EXPERIENCES,
  OWNER_CONFIG,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import type { AppId, StarId } from "@/types/os";
import { CollectibleStar } from "@/components/os/CollectibleStar";

interface TerminalEntry {
  id: number;
  kind: "input" | "output" | "error";
  text: string;
  showSecretStar?: boolean;
}

interface TerminalAppProps {
  onOpenApp: (id: AppId) => void;
  hasStar: (id: StarId) => boolean;
  onCollectStar: (id: StarId) => void;
}

const AVAILABLE_COMMANDS = [
  "help",
  "whoami",
  "about",
  "projects",
  "journey",
  "funfact",
  "secret",
  "skills",
  "experience",
  "github",
  "contact",
  "resume",
  "open",
  "flowers",
  "clear",
];

const FUN_FACTS = [
  "Braverse was redesigned from a dark dashboard into a pastel universe because software should feel joyful.",
  "Mochi (the little cloud companion) enjoys roaming near the bottom-right corner above the dock.",
  "There are 5 hidden stars tucked across Braverse — desktop, Universe, Desk, Terminal, and Trash.",
  "Jaipur, where Brajraj studies CSE, is famously known as the Pink City.",
];

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    kind: "output",
    text: `✦ ${OWNER_CONFIG.osName} ${OWNER_CONFIG.osEdition} v${OWNER_CONFIG.osVersion}\nWelcome to the dreamy retro console. Type 'help' to begin.`,
  },
];

export function TerminalApp({ onOpenApp, hasStar, onCollectStar }: TerminalAppProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [factIdx, setFactIdx] = useState(0);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  const append = (kind: TerminalEntry["kind"], text: string, showSecretStar = false) => {
    setEntries((prev) => [
      ...prev,
      { id: Date.now() + Math.random(), kind, text, showSecretStar },
    ]);
  };

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    append("input", `brajraj@braverse:~$ ${trimmed}`);
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();

    switch (cmd) {
      case "help":
        append(
          "output",
          [
            "Available commands:",
            "  help         Show this command list",
            "  whoami       Print current OS user",
            "  about        Display short bio & education",
            "  projects     List portfolio projects",
            "  journey      Show Brajraj's developer journey",
            "  funfact      Share a playful Braverse fact",
            "  secret       Unlock a hidden star surprise",
            "  skills       Show technical skill categories",
            "  experience   Display internship experience",
            "  github       Print GitHub profile URL",
            "  contact      Show contact information",
            "  open <app>   Launch an app window (e.g. open universe)",
            "  flowers      Pick a tiny ASCII bouquet",
            "  clear        Clear the terminal screen",
          ].join("\n")
        );
        break;

      case "about":
        append(
          "output",
          `${OWNER_CONFIG.name}\n${OWNER_CONFIG.location}\n\n${OWNER_CONFIG.intro}\n\nEducation: ${OWNER_CONFIG.education[0].degree} — ${OWNER_CONFIG.education[0].institution} (${OWNER_CONFIG.education[0].period}, ${OWNER_CONFIG.education[0].detail})`
        );
        break;

      case "projects":
        append(
          "output",
          PROJECTS.map(
            (p, idx) =>
              `${idx + 1}. ${p.title} [${p.status}]\n   ${p.description}\n   Focus: ${p.tech.join(", ")}${
                p.liveUrl ? `\n   Live: ${p.liveUrl}` : ""
              }`
          ).join("\n\n")
        );
        break;

      case "skills":
        append(
          "output",
          SKILL_CATEGORIES.map(
            (cat) => `${cat.title}: ${cat.items.map((i) => i.name).join(", ")}`
          ).join("\n")
        );
        break;

      case "experience":
        append(
          "output",
          EXPERIENCES.map(
            (e) =>
              `${e.company} — ${e.role}\n${e.location} | ${e.period}\n` +
              e.points.map((pt) => `  - ${pt}`).join("\n")
          ).join("\n\n")
        );
        break;

      case "github":
        append("output", `GitHub: ${OWNER_CONFIG.githubUrl}`);
        break;

      case "contact":
        append(
          "output",
          [
            `Location: ${OWNER_CONFIG.location}`,
            `Email:    ${OWNER_CONFIG.email}`,
            `GitHub:   ${OWNER_CONFIG.githubUrl}`,
            `LinkedIn: ${OWNER_CONFIG.linkedinUrl}`,
          ].join("\n")
        );
        break;

      case "resume":
        append("output", `Opening Resume app (${OWNER_CONFIG.resumePdfPath})...`);
        onOpenApp("resume");
        break;

      case "whoami":
        append("output", `${OWNER_CONFIG.name} (${OWNER_CONFIG.handle}) — Braverse`);
        break;

      case "journey":
        append(
          "output",
          [
            "Developer Journey:",
            "  2023         → Started B.Tech CSE at JECRC University, Jaipur (CGPA: 7.23)",
            "  Foundations  → Learned full-stack web dev, backend APIs, databases & tools",
            "  Learning     → 5 certifications (Google/Coursera, Udemy, Anthropic, Make)",
            "  Building     → Chatora V2, Breaking Bias, Local MCP, Devora & SwasthyaSetu",
            "  Jun–Aug 2026 → Full Stack Developer Intern at Zippey (Ratlam, Remote)",
            "\nTip: run 'open journey' to view the illustrated timeline!",
          ].join("\n")
        );
        break;

      case "funfact": {
        const fact = FUN_FACTS[factIdx % FUN_FACTS.length];
        setFactIdx((prev) => prev + 1);
        append("output", `Fun fact: ${fact}`);
        break;
      }

      case "secret":
        append(
          "output",
          hasStar("star-terminal")
            ? "You already collected the Terminal's secret star! Check the Universe, Desk, Desktop & Trash for the others."
            : "✦ You discovered the Terminal's secret! Click the glowing star below to collect it:",
          !hasStar("star-terminal")
        );
        break;

      case "flowers":
        append(
          "output",
          [
            "    ✿   ❀   ✦",
            "   \\|/ \\|/  |",
            "    |   |   |",
            "   ~ ~ ~ ~ ~ ~  for visiting Braverse ♡",
          ].join("\n")
        );
        break;

      case "open": {
        const target = args[0]?.toLowerCase() as AppId | undefined;
        const found = APP_CATALOG.find((a) => a.id === target);
        if (!target || !found) {
          append(
            "error",
            `Usage: open <app>\nValid apps: ${APP_CATALOG.map((a) => a.id).join(", ")}`
          );
        } else {
          onOpenApp(found.id);
          append("output", `Launching ${found.windowTitle}...`);
        }
        break;
      }

      case "clear":
        setEntries([]);
        break;

      default:
        append("error", `Command not found: ${cmd}. Type 'help' to see available commands.`);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    execute(input);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const next = Math.min(history.length - 1, historyIndex + 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  return (
    <div
      className="flex h-full flex-col bg-[#2f2442] font-mono text-xs text-[#f6effc]"
      onClick={() => inputRef.current?.focus()}
    >
      {/* Subtle retro CRT top strip */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#3a2d50] px-4 py-1.5 text-[10px] text-[#d5c3ee]">
        <span>dream-shell v2.6</span>
        <span>✿ retro pastel mode</span>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto p-4 leading-relaxed">
        {entries.map((entry) => (
          <div key={entry.id} className="space-y-1">
            <pre
              className={`whitespace-pre-wrap break-words font-mono ${
                entry.kind === "input"
                  ? "text-[#f8c1d8]"
                  : entry.kind === "error"
                    ? "text-[#f9b1a5]"
                    : "text-[#f4edfb]"
              }`}
            >
              {entry.text}
            </pre>
            {entry.showSecretStar && (
              <div className="flex items-center gap-2 pl-1">
                <CollectibleStar
                  id="star-terminal"
                  collected={hasStar("star-terminal")}
                  onCollect={onCollectStar}
                  hint="Collect the secret Terminal star!"
                  size={24}
                />
                {hasStar("star-terminal") && (
                  <span className="text-[11px] text-[#ffe49e]">Star collected! ✦</span>
                )}
              </div>
            )}
          </div>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <span className="shrink-0 text-[#a5e6cb]">brajraj@braverse:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            autoCapitalize="off"
            autoComplete="off"
            spellCheck={false}
            aria-label="Terminal command input"
            className="min-w-0 flex-1 bg-transparent font-mono text-xs text-[#fffaf5] caret-[#f8c1d8] focus:outline-none"
          />
        </form>
        <div ref={endRef} />
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-[#382b4d] px-4 py-2 text-[10px] text-[#cab7e8]">
        <span>Try:</span>
        {["help", "journey", "funfact", "secret", "clear"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              execute(cmd);
              inputRef.current?.focus();
            }}
            className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[#fff6fb] transition hover:bg-[#f7b6cf]/30"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import {
  APP_CATALOG,
  EXPERIENCES,
  OWNER_CONFIG,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import type { AppId } from "@/types/os";

interface TerminalEntry {
  id: number;
  kind: "input" | "output" | "error";
  text: string;
}

interface TerminalAppProps {
  onOpenApp: (id: AppId) => void;
}

const AVAILABLE_COMMANDS = [
  "help",
  "about",
  "projects",
  "skills",
  "experience",
  "github",
  "contact",
  "resume",
  "open",
  "whoami",
  "clear",
];

const INITIAL_ENTRIES: TerminalEntry[] = [
  {
    id: 1,
    kind: "output",
    text: `${OWNER_CONFIG.osName} ${OWNER_CONFIG.osEdition} v${OWNER_CONFIG.osVersion}\nType 'help' to see available commands.`,
  },
];

export function TerminalApp({ onOpenApp }: TerminalAppProps) {
  const [entries, setEntries] = useState<TerminalEntry[]>(INITIAL_ENTRIES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [entries]);

  const append = (kind: TerminalEntry["kind"], text: string) => {
    setEntries((prev) => [...prev, { id: Date.now() + Math.random(), kind, text }]);
  };

  const execute = (raw: string) => {
    const trimmed = raw.trim();
    append("input", `brajraj@brajos:~$ ${trimmed}`);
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
            "  about        Display short bio & education",
            "  projects     List portfolio projects",
            "  skills       Show technical skill categories",
            "  experience   Display internship experience",
            "  github       Print GitHub profile URL",
            "  contact      Show contact information",
            "  open <app>   Launch an app window (e.g. open projects)",
            "  whoami       Print current OS user",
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
              `${idx + 1}. ${p.title} [${p.status}]\n   ${p.description}\n   Stack: ${p.tech.join(", ")}${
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
            `Email:    ${OWNER_CONFIG.email}${OWNER_CONFIG.emailIsPlaceholder ? " (placeholder)" : ""}`,
            `GitHub:   ${OWNER_CONFIG.githubUrl}`,
            `LinkedIn: ${OWNER_CONFIG.linkedinUrl}${OWNER_CONFIG.linkedinIsPlaceholder ? " (placeholder)" : ""}`,
          ].join("\n")
        );
        break;

      case "resume":
        append("output", `Opening Resume app (${OWNER_CONFIG.resumePdfPath})...`);
        onOpenApp("resume");
        break;

      case "whoami":
        append("output", `${OWNER_CONFIG.name} (${OWNER_CONFIG.handle}) — BrajOS Developer Edition`);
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
        append(
          "error",
          `Command not found: ${cmd}. Type 'help' to see available commands.`
        );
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
      className="flex h-full flex-col bg-[#0b0b10] font-mono text-xs text-zinc-200"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="flex-1 space-y-2 overflow-y-auto p-4 leading-relaxed">
        {entries.map((entry) => (
          <pre
            key={entry.id}
            className={`whitespace-pre-wrap break-words font-mono ${
              entry.kind === "input"
                ? "text-violet-300"
                : entry.kind === "error"
                  ? "text-rose-400"
                  : "text-zinc-200"
            }`}
          >
            {entry.text}
          </pre>
        ))}

        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <span className="shrink-0 text-emerald-400">brajraj@brajos:~$</span>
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
            className="min-w-0 flex-1 bg-transparent font-mono text-xs text-white caret-violet-400 focus:outline-none"
          />
        </form>
        <div ref={endRef} />
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-white/8 bg-white/[0.02] px-4 py-2 text-[10px] text-zinc-500">
        <span>Quick commands:</span>
        {["help", "about", "projects", "skills", "clear"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              execute(cmd);
              inputRef.current?.focus();
            }}
            className="rounded border border-white/10 bg-white/5 px-2 py-0.5 text-zinc-300 transition hover:border-violet-400/40 hover:text-white"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}

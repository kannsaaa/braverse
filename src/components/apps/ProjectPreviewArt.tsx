"use client";

import type { ProjectItem } from "@/types/os";

interface ProjectPreviewArtProps {
  kind: ProjectItem["previewKind"];
}

export function ProjectPreviewArt({ kind }: ProjectPreviewArtProps) {
  if (kind === "chatora") {
    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#171226] via-[#111118] to-[#1e1233] p-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="text-[10px] font-medium text-zinc-300">Chatora V2 · Live WS</span>
          </div>
          <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-[9px] text-violet-300">
            Direct Chat
          </span>
        </div>
        <div className="flex flex-col gap-1.5 py-1">
          <div className="max-w-[75%] self-start rounded-lg rounded-tl-sm bg-white/10 px-2.5 py-1 text-[10px] text-zinc-200">
            WebSocket connected! Ready to chat.
          </div>
          <div className="max-w-[70%] self-end rounded-lg rounded-tr-sm bg-violet-600/85 px-2.5 py-1 text-[10px] text-white">
            Awesome, real-time sync looks smooth.
          </div>
          <div className="max-w-[58%] self-start rounded-lg rounded-tl-sm bg-white/10 px-2.5 py-1 text-[10px] text-zinc-300">
            Friends list synced via MongoDB
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/30 px-2.5 py-1">
          <span className="text-[10px] text-zinc-500">Type a message...</span>
          <span className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400" />
        </div>
      </div>
    );
  }

  if (kind === "breaking-bias") {
    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#141022] via-[#12121a] to-[#231438] p-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-zinc-200">Breaking Bias · AI Analyzer</span>
          <span className="rounded-full bg-purple-500/20 px-2 py-0.5 text-[9px] text-purple-300">
            Gemini API
          </span>
        </div>
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-black/30 p-2.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-violet-400/70 bg-violet-500/15 text-[10px] font-semibold text-violet-200">
            AI
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="h-2 w-4/5 rounded bg-white/20" />
            <div className="h-1.5 w-full rounded bg-white/10" />
            <div className="h-1.5 w-3/5 rounded bg-violet-400/40" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-[9px]">
          <div className="rounded bg-white/5 px-2 py-1 text-center text-zinc-300">Spring Boot</div>
          <div className="rounded bg-white/5 px-2 py-1 text-center text-zinc-300">MySQL</div>
          <div className="rounded bg-violet-500/20 px-2 py-1 text-center text-violet-200">
            Credibility
          </div>
        </div>
      </div>
    );
  }

  if (kind === "devora") {
    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#121121] via-[#101018] to-[#1b1530] p-3">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium text-zinc-200">Devora · Team Matching</span>
          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[9px] text-amber-300">
            In Development
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/5 p-2">
            <div className="mb-1 flex items-center gap-1.5">
              <div className="h-4 w-4 rounded-full bg-violet-500/50" />
              <div className="h-1.5 w-12 rounded bg-white/25" />
            </div>
            <div className="flex gap-1">
              <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-[8px] text-violet-200">
                Next.js
              </span>
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[8px] text-zinc-300">
                TS
              </span>
            </div>
          </div>
          <div className="rounded-lg border border-violet-400/25 bg-violet-500/10 p-2">
            <div className="mb-1 flex items-center gap-1.5">
              <div className="h-4 w-4 rounded-full bg-fuchsia-500/50" />
              <div className="h-1.5 w-12 rounded bg-white/25" />
            </div>
            <div className="flex gap-1">
              <span className="rounded bg-white/10 px-1.5 py-0.5 text-[8px] text-zinc-300">
                Spring
              </span>
              <span className="rounded bg-violet-500/25 px-1.5 py-0.5 text-[8px] text-violet-200">
                Redis
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] text-zinc-400">
          <span>PostgreSQL · Redis · Gemini AI</span>
          <span className="text-violet-300">Concept → Build</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#0d0d12] p-3 font-mono">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-rose-400/80" />
        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        <span className="ml-2 text-[9px] text-zinc-500">mcp_server.py</span>
      </div>
      <div className="space-y-1 text-[10px] leading-relaxed">
        <div className="text-violet-400">$ python server.py --model ollama</div>
        <div className="text-zinc-400">[mcp] protocol initialized</div>
        <div className="text-zinc-300">[llm] connected local Ollama instance</div>
        <div className="text-emerald-400/90">[ok] client-server bridge active</div>
      </div>
      <div className="text-[9px] text-zinc-500">Local Model Context Protocol · Python</div>
    </div>
  );
}

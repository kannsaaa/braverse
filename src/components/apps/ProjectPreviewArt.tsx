"use client";

import type { ProjectItem } from "@/types/os";

interface ProjectPreviewArtProps {
  kind: ProjectItem["previewKind"];
}

export function ProjectPreviewArt({ kind }: ProjectPreviewArtProps) {
  if (kind === "chatora") {
    return (
      <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-gradient-to-br from-[#ede3fc] via-[#fce9f2] to-[#fff5e8] p-3.5 shadow-inner">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7fd3b3]" />
            <span className="text-[10px] font-semibold text-[#4b3868]">Chatora V2 · Live WS</span>
          </div>
          <span className="rounded-full bg-white/80 px-2 py-0.5 text-[9px] font-semibold text-[#7b5dc4]">
            Direct Chat
          </span>
        </div>
        <div className="flex flex-col gap-1.5 py-1">
          <div className="max-w-[76%] self-start rounded-2xl rounded-tl-sm bg-white/90 px-3 py-1.5 text-[10px] text-[#493863] shadow-sm">
            WebSocket connected! Ready to chat.
          </div>
          <div className="max-w-[72%] self-end rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#a88ef0] to-[#ee9ec1] px-3 py-1.5 text-[10px] font-medium text-white shadow-sm">
            Awesome, real-time sync is smooth ✦
          </div>
          <div className="max-w-[60%] self-start rounded-2xl rounded-tl-sm bg-white/85 px-3 py-1 text-[10px] text-[#6d5c86]">
            Friends synced via MongoDB
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-full border border-white bg-white/80 px-3 py-1">
          <span className="text-[10px] text-[#9b88b5]">Write a message...</span>
          <span className="ml-auto h-2 w-2 rounded-full bg-[#e895bb]" />
        </div>
      </div>
    );
  }

  if (kind === "breaking-bias") {
    return (
      <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-gradient-to-br from-[#f8e6f1] via-[#fff2ea] to-[#ebe2fc] p-3.5 shadow-inner">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-[#4b3868]">Breaking Bias · AI Check</span>
          <span className="rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-semibold text-[#a85c82]">
            Gemini API
          </span>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/85 p-3 shadow-sm">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#d9c6fb] to-[#f8c2d8] text-xs font-bold text-white">
            AI
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div className="h-2.5 w-4/5 rounded-full bg-[#d8c7f2]" />
            <div className="h-2 w-full rounded-full bg-[#f4dfeb]" />
            <div className="h-2 w-3/5 rounded-full bg-[#b99cf0]/75" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1.5 text-[9px] font-semibold">
          <div className="rounded-full bg-white/80 px-2 py-1 text-center text-[#5c4a75]">Spring Boot</div>
          <div className="rounded-full bg-white/80 px-2 py-1 text-center text-[#5c4a75]">MySQL</div>
          <div className="rounded-full bg-[#f9dceb] px-2 py-1 text-center text-[#9e4f73]">
            Credibility
          </div>
        </div>
      </div>
    );
  }

  if (kind === "devora") {
    return (
      <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-gradient-to-br from-[#fff5ea] via-[#f9e7f2] to-[#e4dcfb] p-3.5 shadow-inner">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-semibold text-[#4b3868]">Devora · Team Matching</span>
          <span className="rounded-full bg-[#fde8cf] px-2 py-0.5 text-[9px] font-semibold text-[#9a6337]">
            In Development
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-white bg-white/85 p-2.5 shadow-sm">
            <div className="mb-1.5 flex items-center gap-1.5">
              <div className="h-5 w-5 rounded-full bg-gradient-to-br from-[#b89cf7] to-[#dfd0fb]" />
              <div className="h-2 w-12 rounded-full bg-[#d8c7f2]" />
            </div>
            <div className="flex gap-1">
              <span className="rounded-full bg-[#f1e9fd] px-1.5 py-0.5 text-[8px] font-semibold text-[#6f52b3]">
                Next.js
              </span>
              <span className="rounded-full bg-[#fdf0f6] px-1.5 py-0.5 text-[8px] font-semibold text-[#9b4f74]">
                TS
              </span>
            </div>
          </div>
          <div className="rounded-2xl border border-white bg-white/85 p-2.5 shadow-sm">
            <div className="mb-1.5 flex items-center gap-1.5">
              <div className="h-5 w-5 rounded-full bg-gradient-to-br from-[#f7b6cf] to-[#fcd5b5]" />
              <div className="h-2 w-12 rounded-full bg-[#f5d3e3]" />
            </div>
            <div className="flex gap-1">
              <span className="rounded-full bg-[#fff3e8] px-1.5 py-0.5 text-[8px] font-semibold text-[#9e6238]">
                Spring
              </span>
              <span className="rounded-full bg-[#f1e9fd] px-1.5 py-0.5 text-[8px] font-semibold text-[#6f52b3]">
                Redis
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[9px] font-medium text-[#6f5d88]">
          <span>PostgreSQL · Redis · Gemini AI</span>
          <span className="text-[#8868cf]">Concept → Build</span>
        </div>
      </div>
    );
  }

  if (kind === "swasthyasetu") {
    return (
      <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-gradient-to-br from-[#dff3fb] via-[#e7f7f5] to-[#e4f9ee] p-3.5 shadow-inner">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#4fc3a1]" />
            <span className="text-[10px] font-semibold text-[#184f5c]">
              SwasthyaSetu · Care Grid
            </span>
          </div>
          <span className="rounded-full bg-white/85 px-2 py-0.5 text-[9px] font-semibold text-[#0e7490]">
            Concept Preview
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-2 flex flex-col justify-between rounded-2xl border border-white bg-white/80 p-2 shadow-sm">
            <span className="text-[8px] font-semibold tracking-wider text-[#0284c7] uppercase">
              Network
            </span>
            <svg viewBox="0 0 90 36" className="my-0.5 h-8 w-full" fill="none">
              <path
                d="M14 24L45 10L76 22M14 24L46 28L76 22"
                stroke="#38bdf8"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
              <circle cx="14" cy="24" r="4.2" fill="#38bdf8" />
              <circle cx="45" cy="10" r="4.8" fill="#06b6d4" />
              <circle cx="46" cy="28" r="3.5" fill="#34d399" />
              <circle cx="76" cy="22" r="4.2" fill="#0ea5e9" />
            </svg>
            <span className="text-[8px] font-medium text-[#2c6673]">Hospital Link</span>
          </div>

          <div className="col-span-3 flex flex-col justify-between gap-1.5 rounded-2xl border border-white bg-white/80 p-2 shadow-sm">
            <div className="flex items-center justify-between text-[8px]">
              <span className="font-semibold tracking-wider text-[#0f766e] uppercase">
                Stock View
              </span>
              <span className="text-[#5d848d]">Sample UI</span>
            </div>
            <div className="space-y-1.5">
              <div>
                <div className="mb-0.5 flex justify-between text-[8px] font-medium text-[#245966]">
                  <span>Availability</span>
                  <span className="text-[#16a37f]">OK</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#dceff3]">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#38bdf8] to-[#34d399]" />
                </div>
              </div>
              <div>
                <div className="mb-0.5 flex justify-between text-[8px] font-medium text-[#245966]">
                  <span>Forecast</span>
                  <span className="text-[#0284c7]">Review</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#dceff3]">
                  <div className="h-full w-3/5 rounded-full bg-gradient-to-r from-[#60a5fa] to-[#22d3ee]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[9px] font-medium">
          <span className="text-[#23606e]">Inventory · Supplier Match · Verification</span>
          <span className="text-[#0f766e]">In Dev</span>
        </div>
      </div>
    );
  }

  // Local MCP retro pastel terminal preview
  return (
    <div className="relative flex h-40 w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/90 bg-[#322647] p-3.5 font-mono shadow-inner">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f79eb9]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#f9d09c]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#a5dfc5]" />
        <span className="ml-2 text-[9px] text-[#c7b6e3]">mcp_server.py</span>
      </div>
      <div className="space-y-1 text-[10px] leading-relaxed">
        <div className="text-[#f7c2d6]">$ python server.py --model ollama</div>
        <div className="text-[#d6c8ef]">[mcp] protocol initialized</div>
        <div className="text-[#fff2e6]">[llm] local Ollama bridge ready</div>
        <div className="text-[#a5e6cb]">[ok] client-server connected ✦</div>
      </div>
      <div className="text-[9px] text-[#bda8de]">Local Model Context Protocol · Python</div>
    </div>
  );
}

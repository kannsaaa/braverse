"use client";

import { useState } from "react";
import { FileCode2, Folder, Trash2 } from "lucide-react";
import { TRASH_ITEMS } from "@/data/portfolio";
import type { TrashEasterEgg } from "@/types/os";

export function TrashApp() {
  const [selected, setSelected] = useState<TrashEasterEgg | null>(TRASH_ITEMS[0]);
  const [emptyMessage, setEmptyMessage] = useState<string | null>(null);

  return (
    <div className="flex h-full flex-col overflow-hidden text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2">
          <Trash2 className="h-4 w-4 text-zinc-400" />
          <span className="text-xs font-semibold text-white">Trash</span>
          <span className="rounded-full bg-white/8 px-2 py-0.5 text-[10px] text-zinc-400">
            {TRASH_ITEMS.length} items
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            setEmptyMessage(
              "Nice try — these easter eggs are protected by plot armor and stay right here."
            )
          }
          className="rounded-lg border border-white/12 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-rose-400/40 hover:bg-rose-500/15 hover:text-rose-200"
        >
          Empty Trash
        </button>
      </div>

      {emptyMessage && (
        <div className="border-b border-violet-400/20 bg-violet-500/10 px-4 py-2 text-xs text-violet-200">
          {emptyMessage}
        </div>
      )}

      <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-5">
        <div className="divide-y divide-white/6 border-white/8 md:col-span-3 md:border-r">
          {TRASH_ITEMS.map((item) => {
            const active = selected?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                  active ? "bg-violet-500/15" : "hover:bg-white/[0.04]"
                }`}
              >
                {item.kind === "Folder" ? (
                  <Folder className="h-4 w-4 shrink-0 text-violet-300" />
                ) : (
                  <FileCode2 className="h-4 w-4 shrink-0 text-zinc-400" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-medium text-zinc-100">{item.name}</p>
                  <p className="text-[10px] text-zinc-500">
                    {item.kind} · {item.size}
                  </p>
                </div>
                <span className="shrink-0 text-[10px] text-zinc-500">{item.deletedAt}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 p-4 md:col-span-2">
          <span className="text-[10px] font-semibold tracking-[0.14em] text-zinc-500 uppercase">
            Quick Look
          </span>
          {selected ? (
            <div className="space-y-3 rounded-xl border border-white/10 bg-black/25 p-4">
              <div>
                <h3 className="break-all text-xs font-semibold text-white">{selected.name}</h3>
                <p className="text-[11px] text-zinc-400">
                  {selected.kind} · {selected.size}
                </p>
              </div>
              <pre className="whitespace-pre-wrap rounded-lg bg-white/[0.04] p-3 font-mono text-[11px] leading-relaxed text-violet-200">
                {selected.note}
              </pre>
            </div>
          ) : (
            <p className="text-xs text-zinc-500">Select an item to peek inside.</p>
          )}
        </div>
      </div>
    </div>
  );
}

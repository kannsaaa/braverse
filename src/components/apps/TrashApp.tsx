"use client";

import { useState } from "react";
import { FileCode2, Folder, Trash2 } from "lucide-react";
import { TRASH_ITEMS } from "@/data/portfolio";
import type { StarId, TrashEasterEgg } from "@/types/os";
import { CollectibleStar } from "@/components/os/CollectibleStar";

interface TrashAppProps {
  hasStar: (id: StarId) => boolean;
  onCollectStar: (id: StarId) => void;
}

export function TrashApp({ hasStar, onCollectStar }: TrashAppProps) {
  const [selected, setSelected] = useState<TrashEasterEgg | null>(TRASH_ITEMS[0]);
  const [emptyMessage, setEmptyMessage] = useState<string | null>(null);

  return (
    <div className="flex h-full flex-col overflow-hidden bg-gradient-to-b from-[#fffaf6]/50 to-[#f6effc]/55 text-[#2e2240]">
      <div className="flex items-center justify-between border-b border-[#efe2f7] bg-white/65 px-4 py-3">
        <div className="flex items-center gap-2">
          <Trash2 className="h-4 w-4 text-[#8c79a6]" />
          <span className="text-xs font-semibold text-[#2e2240]">Trash</span>
          <span className="rounded-full bg-[#f1e9fd] px-2 py-0.5 text-[10px] font-semibold text-[#7557be]">
            {TRASH_ITEMS.length} items
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            setEmptyMessage(
              "Nice try ✿ — these little easter eggs are safely tucked under plot armor."
            )
          }
          className="rounded-full border border-[#f2c6d9] bg-white px-3 py-1 text-[11px] font-semibold text-[#a45276] transition hover:bg-[#fdf0f6]"
        >
          Empty Trash
        </button>
      </div>

      {emptyMessage && (
        <div className="border-b border-[#f0e0f7] bg-[#fdf1f8] px-4 py-2 text-xs font-medium text-[#7e4a6d]">
          {emptyMessage}
        </div>
      )}

      <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-5">
        <div className="divide-y divide-[#f1e6f8] border-[#efe2f7] md:col-span-3 md:border-r">
          {TRASH_ITEMS.map((item) => {
            const active = selected?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`flex w-full items-center gap-3 px-4 py-3 text-left transition ${
                  active ? "bg-[#f2eafd]" : "hover:bg-white/60"
                }`}
              >
                {item.kind === "Folder" ? (
                  <Folder className="h-4 w-4 shrink-0 text-[#8b6fd9]" />
                ) : (
                  <FileCode2 className="h-4 w-4 shrink-0 text-[#c97da2]" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[#3a2c50]">{item.name}</p>
                  <p className="text-[10px] text-[#8d7aa6]">
                    {item.kind} · {item.size}
                  </p>
                </div>
                <span className="shrink-0 text-[10px] text-[#9c8ab5]">{item.deletedAt}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 p-4 md:col-span-2">
          <span className="text-[10px] font-semibold tracking-[0.16em] text-[#8b77a6] uppercase">
            Quick Look
          </span>
          {selected ? (
            <div className="space-y-3 rounded-2xl border border-white/95 bg-white/85 p-4 shadow-sm">
              <div>
                <h3 className="break-all text-xs font-semibold text-[#2e2240]">{selected.name}</h3>
                <p className="text-[11px] text-[#85729e]">
                  {selected.kind} · {selected.size}
                </p>
              </div>
              <pre className="whitespace-pre-wrap rounded-xl bg-[#faf5fe] p-3 font-mono text-[11px] leading-relaxed text-[#5c438a]">
                {selected.note}
              </pre>
              {!hasStar("star-trash") && (
                <div className="flex items-center justify-between rounded-xl border border-[#f5e3bd] bg-[#fff9ec] px-3 py-2 text-[10px] text-[#8a6830]">
                  <span>Something shiny is hiding here...</span>
                  <CollectibleStar
                    id="star-trash"
                    collected={hasStar("star-trash")}
                    onCollect={onCollectStar}
                    hint="A star hiding inside the Trash!"
                    size={20}
                  />
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-[#8d7aa6]">Select an item to peek inside.</p>
          )}
        </div>
      </div>
    </div>
  );
}

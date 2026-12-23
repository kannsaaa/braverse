"use client";

import { useEffect, useState } from "react";
import { Download, ExternalLink, FileText, Info } from "lucide-react";
import { OWNER_CONFIG } from "@/data/portfolio";

export function ResumeApp() {
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    fetch(OWNER_CONFIG.resumePdfPath, { method: "HEAD" })
      .then((res) => {
        if (!active) return;
        const type = res.headers.get("content-type") || "";
        setPdfAvailable(res.ok && !type.includes("text/html"));
      })
      .catch(() => {
        if (active) setPdfAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex h-full flex-col overflow-hidden text-zinc-100">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/8 bg-white/[0.02] px-4 py-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-violet-400" />
          <span className="text-xs font-semibold text-white">{OWNER_CONFIG.resumeFileName}</span>
          <span className="hidden rounded bg-white/8 px-2 py-0.5 font-mono text-[10px] text-zinc-400 sm:inline">
            {OWNER_CONFIG.resumePdfPath}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={OWNER_CONFIG.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-violet-400/35 hover:bg-white/10"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open in New Tab
          </a>
          <a
            href={OWNER_CONFIG.resumePdfPath}
            download={OWNER_CONFIG.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-violet-500"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      {/* Preview area */}
      <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto p-5">
        {pdfAvailable === true ? (
          <iframe
            src={OWNER_CONFIG.resumePdfPath}
            title="Brajraj Resume PDF"
            className="h-full min-h-[380px] w-full rounded-xl border border-white/10 bg-zinc-900"
          />
        ) : (
          <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-2xl border border-dashed border-violet-400/35 bg-white/[0.025] p-8 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/30 bg-violet-500/15">
              <FileText className="h-7 w-7 text-violet-300" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-white">Resume PDF Preview Placeholder</h3>
              <p className="text-xs leading-relaxed text-zinc-400">
                No fake PDF is generated. Add your real resume file to{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-violet-200">
                  public/resume/{OWNER_CONFIG.resumeFileName}
                </code>{" "}
                and it will automatically render right here.
              </p>
            </div>
            <div className="flex w-full items-start gap-2 rounded-xl border border-white/8 bg-black/30 p-3 text-left text-[11px] text-zinc-400">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-400" />
              <span>
                The asset path is configurable in{" "}
                <code className="text-zinc-200">src/data/portfolio.ts</code> under{" "}
                <code className="text-zinc-200">OWNER_CONFIG.resumePdfPath</code>.
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <span className="rounded-full bg-white/6 px-3 py-1 text-[11px] text-zinc-400">
                {pdfAvailable === null ? "Checking asset path..." : "PDF not yet placed"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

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
    <div className="flex h-full flex-col overflow-hidden bg-gradient-to-b from-[#fffaf6]/50 to-[#f5edfc]/55 text-[#2e2240]">
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#efe2f7] bg-white/65 px-4 py-3">
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-[#8b6fd9]" />
          <span className="text-xs font-semibold text-[#2e2240]">{OWNER_CONFIG.resumeFileName}</span>
          <span className="hidden rounded-full bg-[#f4eefe] px-2.5 py-0.5 font-mono text-[10px] text-[#7c6a96] sm:inline">
            {OWNER_CONFIG.resumePdfPath}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={OWNER_CONFIG.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#e3d6f4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#544073] transition hover:bg-[#f6effd]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Open in New Tab
          </a>
          <a
            href={OWNER_CONFIG.resumePdfPath}
            download={OWNER_CONFIG.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#9f82e6] to-[#ed9cbe] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-105"
          >
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </a>
        </div>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto p-4 md:p-5">
        {pdfAvailable === true ? (
          <iframe
            src={OWNER_CONFIG.resumePdfPath}
            title="Brajraj Resume PDF"
            className="h-full min-h-[380px] w-full rounded-2xl border border-white/95 bg-white shadow-[0_14px_34px_-16px_rgba(88,60,128,0.2)]"
          />
        ) : (
          <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-dashed border-[#d7c4f5] bg-white/75 p-8 text-center shadow-sm">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3ecfe]">
              <FileText className="h-7 w-7 text-[#8b6fd9]" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-serif text-lg font-semibold text-[#2e2240]">
                Resume PDF Preview
              </h3>
              <p className="text-xs leading-relaxed text-[#6f5e88]">
                Add your resume file to{" "}
                <code className="rounded bg-[#f1e9fd] px-1.5 py-0.5 text-[#5e41a3]">
                  public/resume/{OWNER_CONFIG.resumeFileName}
                </code>{" "}
                to preview it here.
              </p>
            </div>
            <div className="flex w-full items-start gap-2 rounded-2xl border border-[#efe2f7] bg-[#fcf8ff] p-3 text-left text-[11px] text-[#75628f]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8b6fd9]" />
              <span>
                Configurable in <code className="text-[#4b3869]">src/data/portfolio.ts</code>.
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

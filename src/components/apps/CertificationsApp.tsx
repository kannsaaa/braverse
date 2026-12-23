"use client";

import { ArrowUpRight, Award, Info } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export function CertificationsApp() {
  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-5 text-zinc-100 md:p-6">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15">
          <Award className="h-4.5 w-4.5 text-violet-300" />
        </div>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white">Certifications</h2>
          <p className="text-xs text-zinc-400">Verified learning programs and courses</p>
        </div>
      </div>

      <div className="space-y-3.5">
        {CERTIFICATIONS.map((cert) => (
          <article
            key={cert.id}
            className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-violet-400/30"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white">{cert.title}</h3>
                <p className="text-xs font-medium text-violet-300">{cert.issuer}</p>
              </div>
              {cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-violet-500"
                >
                  View Certificate
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-2.5 py-1 text-[10px] font-medium text-zinc-400">
                  Link pending
                </span>
              )}
            </div>
            <p className="text-xs leading-relaxed text-zinc-300">{cert.description}</p>
          </article>
        ))}
      </div>

      <div className="flex items-start gap-2.5 rounded-xl border border-violet-400/20 bg-violet-500/8 p-3.5 text-xs text-zinc-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
        <p>
          Certificate URLs are configured as placeholders in{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-zinc-200">
            src/data/portfolio.ts
          </code>{" "}
          until you add your shareable links.
        </p>
      </div>
    </div>
  );
}

"use client";

import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceApp() {
  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-5 text-zinc-100 md:p-6">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15">
          <Briefcase className="h-4.5 w-4.5 text-violet-300" />
        </div>
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white">Experience</h2>
          <p className="text-xs text-zinc-400">Internship and hands-on development workflow</p>
        </div>
      </div>

      <div className="relative space-y-5 pl-6">
        <div className="absolute top-2 bottom-2 left-[9px] w-px bg-gradient-to-b from-violet-400/70 via-violet-500/30 to-transparent" />

        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-violet-400/30"
          >
            <span className="absolute top-6 -left-6 h-3.5 w-3.5 rounded-full border-2 border-violet-400 bg-[#0d0c14]" />

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-white">{exp.company}</h3>
                <p className="text-sm font-medium text-violet-300">{exp.role}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300">
                <Calendar className="h-3 w-3 text-violet-400" />
                {exp.period}
              </span>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-violet-400" />
                {exp.location}
              </span>
              <span className="rounded bg-white/8 px-2 py-0.5 text-[10px] text-zinc-300">
                {exp.type}
              </span>
            </div>

            <ul className="mt-4 space-y-2 text-sm text-zinc-200">
              {exp.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-3.5">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-violet-400/20 bg-violet-500/10 px-2.5 py-1 text-[11px] font-medium text-violet-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

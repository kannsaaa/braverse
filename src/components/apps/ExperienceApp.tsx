"use client";

import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceApp() {
  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto bg-gradient-to-b from-[#fffaf5]/55 to-[#f6effc]/55 p-5 text-[#2e2240] md:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white bg-gradient-to-br from-[#fde1c8] to-[#f9d3e4] shadow-sm">
          <Briefcase className="h-4.5 w-4.5 text-[#8a516c]" />
        </div>
        <div>
          <h2 className="font-serif text-xl font-semibold tracking-tight text-[#2e2240]">
            Experience
          </h2>
          <p className="text-xs text-[#7e6a99]">Hands-on internship & workflow journey</p>
        </div>
      </div>

      <div className="relative space-y-5 pl-7">
        <div className="absolute top-2 bottom-2 left-[10px] w-[2px] rounded-full bg-gradient-to-b from-[#cbb6f8] via-[#f7b6cf] to-[#fde0c7]" />

        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            className="relative rounded-3xl border border-white/95 bg-white/82 p-5 shadow-[0_14px_32px_-16px_rgba(88,60,128,0.2)]"
          >
            <span className="absolute top-6 -left-7 h-4 w-4 rounded-full border-2 border-white bg-gradient-to-br from-[#b89cf7] to-[#f4a9c6] shadow-sm" />

            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#2e2240]">{exp.company}</h3>
                <p className="text-sm font-semibold text-[#7f62c9]">{exp.role}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e7daf9] bg-[#f6f0fe] px-3 py-1 text-[11px] font-semibold text-[#6b4fb5]">
                <Calendar className="h-3 w-3" />
                {exp.period}
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs text-[#725f8d]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf1f6] px-2.5 py-0.5">
                <MapPin className="h-3.5 w-3.5 text-[#d47ca3]" />
                {exp.location}
              </span>
              <span className="rounded-full bg-[#fff3e6] px-2.5 py-0.5 text-[11px] font-medium text-[#9a6337]">
                {exp.type}
              </span>
            </div>

            <ul className="mt-4 space-y-2 text-sm text-[#493963]">
              {exp.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e99ec1]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#f0e5f9] pt-3.5">
              {exp.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#e7d9f8] bg-[#faf5fe] px-3 py-1 text-[11px] font-medium text-[#644e86]"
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

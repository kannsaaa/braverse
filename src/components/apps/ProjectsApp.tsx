"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Code2, Globe, Sparkles, X } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import type { ProjectItem } from "@/types/os";
import { ProjectPreviewArt } from "./ProjectPreviewArt";

const FILTERS: Array<"All" | ProjectItem["status"]> = [
  "All",
  "Live",
  "In Development",
  "Local Project",
];

function statusStyle(status: ProjectItem["status"]) {
  if (status === "Live") {
    return "border-[#a5dec6] bg-[#eaf9f2] text-[#2c7a5f]";
  }
  if (status === "In Development") {
    return "border-[#f6d3af] bg-[#fff4e6] text-[#9c6334]";
  }
  return "border-[#d8c8f5] bg-[#f3edfe] text-[#6d4fb6]";
}

export function ProjectsApp() {
  const [filter, setFilter] = useState<"All" | ProjectItem["status"]>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((project) => project.status === filter);

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-[#fffaf6]/45 to-[#f6effc]/55 text-[#2e2240]">
      {/* Header & filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe2f7] bg-white/60 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#9676e0]" />
          <span className="font-serif text-base font-semibold text-[#2e2240]">Selected Builds</span>
          <span className="rounded-full bg-[#f1e9fd] px-2 py-0.5 text-[11px] font-semibold text-[#7557be]">
            {visibleProjects.length}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-gradient-to-r from-[#a68aef] to-[#ee9ec1] text-white shadow-sm"
                    : "bg-white/75 text-[#665480] hover:bg-white hover:text-[#2e2240]"
                }`}
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="group flex flex-col gap-3.5 rounded-3xl border border-white/95 bg-white/80 p-4 shadow-[0_12px_28px_-16px_rgba(88,60,128,0.2)] transition-colors hover:border-[#dfcffa]"
            >
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="w-full cursor-pointer rounded-2xl text-left focus:outline-none focus:ring-2 focus:ring-[#b89cf7]"
                aria-label={`Inspect ${project.title}`}
              >
                <ProjectPreviewArt kind={project.previewKind} />
              </button>

              <div className="flex flex-1 flex-col gap-2.5 px-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-lg font-semibold tracking-tight text-[#2e2240]">
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#7d6a99]">{project.subtitle}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusStyle(project.status)}`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-[#54446e]">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#ede2f8] bg-[#faf5fe] px-2.5 py-0.5 text-[10px] font-medium text-[#655087]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#9f82e6] to-[#ed9cbe] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:brightness-105"
                    >
                      <Globe className="h-3.5 w-3.5" />
                      Live Demo
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#e3d6f4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#544073] transition hover:bg-[#f6effd]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="ml-auto rounded-full px-3 py-1.5 text-xs font-semibold text-[#7f62c9] transition hover:bg-[#f2eafd]"
                  >
                    Details ✦
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* In-window detail modal */}
      {selected && (
        <div
          className="absolute inset-0 z-20 flex items-center justify-center bg-[#3a2a54]/28 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full max-w-lg flex-col gap-4 overflow-y-auto rounded-3xl border border-white/95 bg-[#fffafd]/96 p-5 shadow-[0_28px_68px_-16px_rgba(88,60,128,0.34)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-xl font-semibold text-[#2e2240]">
                    {selected.title}
                  </h3>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusStyle(selected.status)}`}
                  >
                    {selected.status}
                  </span>
                </div>
                <p className="text-xs text-[#7c6a96]">{selected.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full p-1.5 text-[#7e6a99] transition hover:bg-[#f2e8fb] hover:text-[#2e2240]"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProjectPreviewArt kind={selected.previewKind} />

            <p className="text-sm leading-relaxed text-[#4f3f69]">{selected.description}</p>

            <div className="space-y-2 rounded-2xl border border-[#f0e5f9] bg-[#fcf8ff] p-3.5">
              <h4 className="text-[10px] font-semibold tracking-[0.16em] text-[#8468c8] uppercase">
                Key Focus
              </h4>
              <ul className="space-y-1.5 text-xs text-[#4f3f69]">
                {selected.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e89ec0]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#e8dbf7] bg-white px-2.5 py-1 text-[11px] font-medium text-[#5c487c]"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[#f0e5f9] pt-3">
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#9f82e6] to-[#ed9cbe] px-4 py-2 text-xs font-semibold text-white transition hover:brightness-105"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Open Live App
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {selected.githubUrl && (
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e3d6f4] bg-white px-4 py-2 text-xs font-semibold text-[#544073] transition hover:bg-[#f6effd]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  View Source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {!selected.liveUrl && !selected.githubUrl && (
                <span className="text-xs text-[#7c6a96]">
                  Repository and demo links will be added when published.
                </span>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

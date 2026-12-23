"use client";

import { useState } from "react";
import { ArrowUpRight, Code2, Globe, Layers, X } from "lucide-react";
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
    return "border-emerald-400/30 bg-emerald-500/15 text-emerald-300";
  }
  if (status === "In Development") {
    return "border-amber-400/30 bg-amber-500/15 text-amber-300";
  }
  return "border-violet-400/30 bg-violet-500/15 text-violet-200";
}

export function ProjectsApp() {
  const [filter, setFilter] = useState<"All" | ProjectItem["status"]>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((project) => project.status === filter);

  return (
    <div className="relative flex h-full flex-col overflow-hidden text-zinc-100">
      {/* Header & filter bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-white/[0.02] px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-violet-400" />
          <span className="text-sm font-semibold text-white">Selected Builds</span>
          <span className="rounded-full bg-white/8 px-2 py-0.5 text-[11px] text-zinc-400">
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
                className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-violet-600 text-white"
                    : "bg-white/[0.04] text-zinc-400 hover:bg-white/10 hover:text-zinc-200"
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
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-violet-400/35 hover:bg-white/[0.05]"
            >
              <button
                type="button"
                onClick={() => setSelected(project)}
                className="w-full cursor-pointer text-left focus:outline-none focus:ring-2 focus:ring-violet-500/60 rounded-xl"
                aria-label={`Inspect ${project.title}`}
              >
                <ProjectPreviewArt kind={project.previewKind} />
              </button>

              <div className="flex flex-1 flex-col gap-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="text-xs text-zinc-400">{project.subtitle}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusStyle(project.status)}`}
                  >
                    {project.status}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-zinc-300">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-white/8 bg-white/[0.04] px-2 py-0.5 text-[10px] font-medium text-zinc-300"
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
                      className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-violet-500"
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
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-violet-400/35 hover:bg-white/10"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="ml-auto rounded-lg px-2.5 py-1.5 text-xs font-medium text-violet-300 transition hover:bg-violet-500/15 hover:text-violet-200"
                  >
                    Details
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* In-window detail modal */}
      {selected && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="flex max-h-full w-full max-w-lg flex-col gap-4 overflow-y-auto rounded-2xl border border-white/15 bg-[#121118] p-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-semibold text-white">{selected.title}</h3>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusStyle(selected.status)}`}
                  >
                    {selected.status}
                  </span>
                </div>
                <p className="text-xs text-zinc-400">{selected.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProjectPreviewArt kind={selected.previewKind} />

            <p className="text-sm leading-relaxed text-zinc-300">{selected.description}</p>

            <div className="space-y-2">
              <h4 className="text-[11px] font-semibold tracking-[0.14em] text-violet-300 uppercase">
                Key Focus
              </h4>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {selected.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {selected.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-200"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-white/8 pt-3">
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-violet-500"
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
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/5 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:bg-white/10"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  View Source
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {!selected.liveUrl && !selected.githubUrl && (
                <span className="text-xs text-zinc-400">
                  Repository and demo links will be added when published.
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

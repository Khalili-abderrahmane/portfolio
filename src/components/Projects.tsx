"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  Calendar,
  Code2,
  Cpu,
  Flame,
  Gauge,
} from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

function getCategoryStyle(category: ProjectItem["category"]) {
  switch (category) {
    case "Energy & Thermal":
      return {
        icon: Flame,
        badge: "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
        hover: "hover:border-emerald-400/40",
        metric: "text-emerald-300",
      };
    case "Automation & Electrical":
      return {
        icon: Cpu,
        badge: "border-cyan-400/25 bg-cyan-500/10 text-cyan-300",
        hover: "hover:border-cyan-400/40",
        metric: "text-cyan-300",
      };
    case "Software & AI":
      return {
        icon: Code2,
        badge: "border-sky-400/25 bg-sky-500/10 text-sky-300",
        hover: "hover:border-sky-400/40",
        metric: "text-sky-300",
      };
  }
}

export function Projects() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const counts = useMemo(() => {
    const map: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      "Energy & Thermal": 0,
      "Automation & Electrical": 0,
      "Software & AI": 0,
    };
    for (const p of PROJECTS) {
      map[p.category] += 1;
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="border-b border-white/5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="03"
            eyebrow="Projects"
            title="Selected Engineering Projects"
            description="Applied work spanning thermal sizing and CFD analysis, industrial cooling automation, TGBT distribution, hybrid renewable installations, and Python software."
            accent="cyan"
          />
        </Reveal>

        {/* Filter bar */}
        <Reveal>
          <div
            className="mb-8 flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter projects by discipline"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200 shadow-sm shadow-cyan-500/10"
                      : "border-white/10 bg-zinc-900/70 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                      active
                        ? "bg-cyan-400/20 text-cyan-200"
                        : "bg-zinc-800 text-zinc-500"
                    }`}
                  >
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Project Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const style = getCategoryStyle(project.category);
            const Icon = style.icon;
            return (
              <article
                key={project.id}
                className={`group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#101014] p-5 transition-all duration-200 hover:-translate-y-0.5 ${style.hover}`}
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${style.badge}`}
                  >
                    <Icon className="h-3 w-3" aria-hidden="true" />
                    {project.category}
                  </span>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {project.code}
                  </span>
                </div>

                <h3 className="text-base font-semibold leading-snug text-zinc-100 transition-colors group-hover:text-white">
                  {project.title}
                </h3>

                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-500">
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="h-3 w-3" aria-hidden="true" />
                    {project.organization}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {project.period}
                  </span>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                {project.metric ? (
                  <div className="mt-4 flex items-center gap-1.5 rounded-lg border border-white/[0.06] bg-zinc-950/70 px-3 py-2 font-mono text-[11px]">
                    <Gauge
                      className={`h-3.5 w-3.5 ${style.metric}`}
                      aria-hidden="true"
                    />
                    <span className="text-zinc-500">Highlight:</span>
                    <span className={style.metric}>{project.metric}</span>
                  </div>
                ) : null}

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-3.5">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-white/[0.07] bg-zinc-950/80 px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

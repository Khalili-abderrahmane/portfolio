"use client";

import { useMemo, useState } from "react";
import { Calendar, Megaphone, Sparkles, Users } from "lucide-react";
import { LEADERSHIP, type LeadershipGroup } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const GROUPS: LeadershipGroup[] = ["All", "Leadership", "Events & Engagement"];

export function Leadership() {
  const [activeGroup, setActiveGroup] = useState<LeadershipGroup>("All");

  const items = useMemo(() => {
    if (activeGroup === "All") return LEADERSHIP;
    return LEADERSHIP.filter((entry) => entry.group === activeGroup);
  }, [activeGroup]);

  return (
    <section id="leadership" className="border-b border-white/5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="05"
            eyebrow="Leadership"
            title="Leadership & Extracurricular Activities"
            description="Driving student organizations, industrial partnerships, public speaking initiatives, and large-scale campus events at ENSA Berrechid and ENSA Settat."
            accent="cyan"
          />
        </Reveal>

        <Reveal>
          <div
            className="mb-7 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter leadership roles"
          >
            {GROUPS.map((group) => {
              const active = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(group)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                    active
                      ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-200"
                      : "border-white/10 bg-zinc-900/70 text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const isLeadership = item.group === "Leadership";
            const Icon = isLeadership ? Megaphone : Users;
            return (
              <article
                key={`${item.organization}-${item.role}`}
                className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#101014] p-5 transition-colors hover:border-emerald-400/30"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                      isLeadership
                        ? "border-cyan-400/25 bg-cyan-500/10 text-cyan-300"
                        : "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-zinc-950/80 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                    <Calendar className="h-3 w-3" aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <h3 className="text-sm font-semibold leading-snug text-zinc-100 sm:text-base">
                  {item.role}
                </h3>
                <p className="mt-1 text-xs font-medium text-cyan-300/90">
                  {item.organization}
                </p>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>

                {item.stat ? (
                  <div className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{item.stat}</span>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

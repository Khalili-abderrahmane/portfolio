import { Cpu, Flame, GraduationCap, MapPin, Terminal } from "lucide-react";
import { CORE_PILLARS, EDUCATION } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const PILLAR_ICONS = {
  "SYS-01": Cpu,
  "THM-02": Flame,
  "DEV-03": Terminal,
} as const;

export function AboutEducation() {
  return (
    <section id="about" className="border-b border-white/5 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="01"
            eyebrow="About & Education"
            title="Engineering Foundation & Academic Track"
            description="A progressive path from electrical technology and industrial automation to energy engineering, thermal modeling, and applied AI."
            accent="cyan"
          />
        </Reveal>

        {/* Core pillars */}
        <div className="mb-14 grid gap-4 md:grid-cols-3">
          {CORE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.code];
            const isEmerald = pillar.accent === "emerald";
            return (
              <Reveal key={pillar.code} delayMs={idx * 70}>
                <div className="group h-full rounded-xl border border-white/[0.08] bg-[#101014] p-5 transition-all hover:border-cyan-400/30 hover:bg-[#131319]">
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                        isEmerald
                          ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                          : "border-cyan-400/25 bg-cyan-500/10 text-cyan-300"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] tracking-wider text-zinc-500">
                      {pillar.code}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-zinc-100">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {pillar.summary}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Education Timeline */}
        <Reveal>
          <div className="mb-6 flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-zinc-100">
              Education Timeline
            </h3>
          </div>
        </Reveal>

        <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[7px] before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-emerald-400/30 before:to-zinc-800 sm:pl-8">
          {EDUCATION.map((item, idx) => (
            <Reveal key={item.institution} delayMs={idx * 60}>
              <article className="relative rounded-xl border border-white/[0.08] bg-[#101014] p-5 transition-colors hover:border-white/20 sm:p-6">
                <span
                  className={`absolute top-6 -left-[22px] h-3.5 w-3.5 rounded-full border-2 sm:-left-[30px] ${
                    item.current
                      ? "border-emerald-300 bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]"
                      : "border-cyan-400/70 bg-zinc-950"
                  }`}
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h4 className="text-base font-semibold text-zinc-100 sm:text-lg">
                      {item.institution}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-cyan-300/90">
                      {item.degree}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${
                        item.current
                          ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                          : "border-white/10 bg-zinc-900 text-zinc-300"
                      }`}
                    >
                      {item.period}
                    </span>
                  </div>
                </div>

                <div className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.location}</span>
                </div>

                {item.coursework && item.coursework.length > 0 ? (
                  <div className="mt-4">
                    <p className="mb-2 font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-md border border-white/[0.08] bg-zinc-950/80 px-2.5 py-1 text-xs text-zinc-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

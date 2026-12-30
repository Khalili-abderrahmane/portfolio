import { Cpu, Flame, Users, Wrench } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const CATEGORY_ICONS = {
  "AUT-01": Cpu,
  "SFT-02": Wrench,
  "ENG-03": Flame,
  "LDR-04": Users,
} as const;

export function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-white/5 bg-[#0c0c0f]/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="04"
            eyebrow="Skills"
            title="Technical & Leadership Capabilities"
            description="Core competencies across industrial automation, engineering CAD/simulation tools, sustainable energy systems, and cross-functional teamwork."
            accent="emerald"
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const Icon =
              CATEGORY_ICONS[cat.code as keyof typeof CATEGORY_ICONS] ?? Cpu;
            const isEmerald = cat.accent === "emerald";
            return (
              <Reveal key={cat.code} delayMs={idx * 65}>
                <div className="h-full rounded-2xl border border-white/[0.08] bg-[#101014] p-6 transition-colors hover:border-white/20">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                          isEmerald
                            ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-300"
                            : "border-cyan-400/25 bg-cyan-500/10 text-cyan-300"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-semibold text-zinc-100 sm:text-lg">
                        {cat.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {cat.code}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                          isEmerald
                            ? "border-emerald-400/15 bg-zinc-950/80 text-zinc-200 hover:border-emerald-400/40 hover:text-emerald-200"
                            : "border-cyan-400/15 bg-zinc-950/80 text-zinc-200 hover:border-cyan-400/40 hover:text-cyan-200"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isEmerald ? "bg-emerald-400" : "bg-cyan-400"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-b border-white/5 bg-[#0c0c0f]/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="02"
            eyebrow="Experience"
            title="Industrial & Field Experience"
            description="Hands-on electrical maintenance, automation cabinet engineering, Siemens PLC/VFD programming, and low-voltage distribution work across industrial facilities in Casablanca."
            accent="emerald"
          />
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-2">
          {EXPERIENCE.map((exp, idx) => {
            const isSpecialist = exp.type === "Specialist";
            return (
              <Reveal
                key={`${exp.company}-${exp.role}`}
                delayMs={idx * 70}
                className={isSpecialist ? "lg:col-span-2" : ""}
              >
                <article
                  className={`flex h-full flex-col rounded-2xl border bg-[#101014] p-6 transition-all hover:border-cyan-400/30 ${
                    isSpecialist
                      ? "border-emerald-400/25 shadow-lg shadow-emerald-950/20"
                      : "border-white/[0.08]"
                  }`}
                >
                  <div className="flex flex-col gap-3 border-b border-white/[0.07] pb-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="mb-1.5 flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase ${
                            isSpecialist
                              ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-300"
                              : "border-cyan-400/25 bg-cyan-500/10 text-cyan-300"
                          }`}
                        >
                          <Briefcase className="h-3 w-3" aria-hidden="true" />
                          {exp.type}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-zinc-50 sm:text-xl">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-cyan-300">
                        {exp.company}
                      </p>
                    </div>

                    <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-1 font-mono text-xs text-zinc-300">
                      <Calendar className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      {exp.period}
                    </span>
                  </div>

                  <ul
                    className={`mt-4 flex-1 space-y-3 text-sm leading-relaxed text-zinc-300 ${
                      isSpecialist ? "grid gap-3 space-y-0 md:grid-cols-2" : ""
                    }`}
                  >
                    {exp.highlights.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className={`flex items-start gap-2.5 ${
                          isSpecialist
                            ? "rounded-xl border border-white/[0.06] bg-zinc-950/60 p-3.5"
                            : ""
                        }`}
                      >
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isSpecialist ? "text-emerald-400" : "text-cyan-400"
                          }`}
                          aria-hidden="true"
                        />
                        <span>
                          {bullet.lead ? (
                            <>
                              <strong className="font-semibold text-zinc-100">
                                {bullet.lead}:
                              </strong>{" "}
                              <span className="text-zinc-400">{bullet.text}</span>
                            </>
                          ) : (
                            <span className="text-zinc-400">{bullet.text}</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-zinc-950 px-2.5 py-1 font-mono text-[11px] text-zinc-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Cpu,
  Download,
  Flame,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/5 pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      {/* Blueprint grid and atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-cyan-500/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-1/4 -bottom-24 h-80 w-80 rounded-full bg-emerald-500/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Identity & CTA */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span>Open to Engineering Opportunities</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1 font-mono text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 bg-gradient-to-r from-cyan-300 via-zinc-100 to-emerald-300 bg-clip-text text-base font-medium text-transparent sm:text-lg">
              {PROFILE.title}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {PROFILE.heroBio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/15 transition-all hover:brightness-110"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-zinc-900/90 px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download CV</span>
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-950/60 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-zinc-100"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Contact</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-white/5 pt-6">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition-colors hover:text-cyan-300"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <span className="text-zinc-700" aria-hidden="true">
                |
              </span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition-colors hover:text-cyan-300"
              >
                <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span className="text-zinc-700" aria-hidden="true">
                |
              </span>
              <a
                href={PROFILE.emailHref}
                className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition-colors hover:text-emerald-300"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          {/* Right column: Engineering Dashboard Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-white/10 bg-[#101014]/90 p-5 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium tracking-wider text-zinc-300 uppercase">
                    System Overview
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300 uppercase">
                  <Activity className="h-3 w-3" aria-hidden="true" />
                  ENSA Berrechid
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {HERO_METRICS.map((metric) => {
                  const isEmerald = metric.accent === "emerald";
                  return (
                    <div
                      key={metric.label}
                      className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5 transition-colors hover:border-white/15"
                    >
                      <div
                        className={`font-mono text-2xl font-semibold tracking-tight ${
                          isEmerald ? "text-emerald-400" : "text-cyan-400"
                        }`}
                      >
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs font-medium text-zinc-200">
                        {metric.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-zinc-500">
                        {metric.detail}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 space-y-2.5 rounded-xl border border-white/[0.07] bg-zinc-950/70 p-4">
                <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-zinc-300">
                    <Cpu className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    Automation & TGBT
                  </span>
                  <span className="text-cyan-400">Siemens · VFD · Caneco</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-cyan-500 to-cyan-300" />
                </div>

                <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-zinc-300">
                    <Flame className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Thermal & Energy
                  </span>
                  <span className="text-emerald-400">Solarflow · CFD · HVAC</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-emerald-500 to-emerald-300" />
                </div>

                <div className="flex items-center justify-between pt-1 font-mono text-[11px] text-zinc-400">
                  <span className="inline-flex items-center gap-1.5 text-zinc-300">
                    <Terminal className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    Python & Applied AI
                  </span>
                  <span className="text-cyan-400">CRUD · Modeling · QA/QC</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

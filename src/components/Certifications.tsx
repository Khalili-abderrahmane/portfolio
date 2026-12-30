import {
  Award,
  Bot,
  Flame,
  FlaskConical,
  MessageSquare,
  ShieldCheck,
} from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

function getDomainConfig(domain: CertificationItem["domain"]) {
  switch (domain) {
    case "AI & Tech":
      return {
        icon: Bot,
        pill: "border-cyan-400/25 bg-cyan-500/10 text-cyan-300",
      };
    case "ISO & Management":
      return {
        icon: ShieldCheck,
        pill: "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
      };
    case "Energy & HVAC":
      return {
        icon: Flame,
        pill: "border-emerald-400/25 bg-emerald-500/10 text-emerald-300",
      };
    case "Science":
      return {
        icon: FlaskConical,
        pill: "border-sky-400/25 bg-sky-500/10 text-sky-300",
      };
    case "Soft Skills":
      return {
        icon: MessageSquare,
        pill: "border-zinc-500/30 bg-zinc-800/80 text-zinc-300",
      };
  }
}

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-white/5 bg-[#0c0c0f]/50 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="06"
            eyebrow="Certifications"
            title="Training & Certifications"
            description="Verified foundations in ISO 50001 energy management, ISO 9001 quality systems, solar thermal sizing, HVAC, project management, and AI."
            accent="emerald"
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATIONS.map((cert, idx) => {
            const cfg = getDomainConfig(cert.domain);
            const Icon = cfg.icon;
            return (
              <Reveal key={`${cert.title}-${cert.issuer}`} delayMs={(idx % 6) * 45}>
                <article className="flex h-full flex-col rounded-xl border border-white/[0.08] bg-[#101014] p-5 transition-colors hover:border-cyan-400/30">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wide uppercase ${cfg.pill}`}
                    >
                      <Icon className="h-3 w-3" aria-hidden="true" />
                      {cert.domain}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="flex-1 text-sm font-semibold leading-snug text-zinc-100">
                    {cert.title}
                  </h3>

                  <div className="mt-4 flex items-center gap-1.5 border-t border-white/[0.06] pt-3 text-xs text-zinc-400">
                    <Award className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>{cert.issuer}</span>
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

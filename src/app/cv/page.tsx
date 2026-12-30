"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  LEADERSHIP,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

export default function CvPage() {
  return (
    <div className="min-h-screen bg-[#09090b] py-8 text-zinc-900 print:bg-white print:py-0">
      {/* Toolbar */}
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3 px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition-all hover:brightness-110"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Printable A4 Sheet */}
      <article className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow-2xl print:max-w-none print:rounded-none print:p-2 print:shadow-none sm:p-10">
        <header className="border-b-2 border-zinc-900 pb-4">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950">
            {PROFILE.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-cyan-800">
            {PROFILE.title}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-700">
            <span>{PROFILE.location}</span>
            <span>{PROFILE.phone}</span>
            <span>{PROFILE.email}</span>
            <span>linkedin.com/in/khaliliabderrahmane</span>
            <span>github.com/Khalili-abderrahmane</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-zinc-700">
            {PROFILE.heroBio}
          </p>
        </header>

        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold tracking-wider text-zinc-900 uppercase">
            Education
          </h2>
          <div className="mt-2.5 space-y-2.5">
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="text-xs">
                <div className="flex flex-wrap justify-between gap-1 font-semibold text-zinc-900">
                  <span>{edu.institution}</span>
                  <span className="font-mono text-[11px] text-zinc-600">
                    {edu.period}
                  </span>
                </div>
                <p className="text-zinc-800">{edu.degree}</p>
                {edu.coursework ? (
                  <p className="text-[11px] text-zinc-600">
                    Coursework: {edu.coursework.join(", ")}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold tracking-wider text-zinc-900 uppercase">
            Professional Experience
          </h2>
          <div className="mt-2.5 space-y-3">
            {EXPERIENCE.map((exp) => (
              <div key={`${exp.company}-${exp.role}`} className="text-xs">
                <div className="flex flex-wrap justify-between gap-1 font-semibold text-zinc-900">
                  <span>
                    {exp.role} — {exp.company} ({exp.location})
                  </span>
                  <span className="font-mono text-[11px] text-zinc-600">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-zinc-700">
                  {exp.highlights.map((h, i) => (
                    <li key={i}>
                      {h.lead ? (
                        <strong className="text-zinc-900">{h.lead}: </strong>
                      ) : null}
                      {h.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold tracking-wider text-zinc-900 uppercase">
            Selected Projects
          </h2>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {PROJECTS.map((prj) => (
              <div key={prj.id} className="text-xs">
                <div className="font-semibold text-zinc-900">{prj.title}</div>
                <div className="text-[11px] text-zinc-500">
                  {prj.organization} | {prj.period}
                </div>
                <p className="mt-0.5 text-[11px] leading-snug text-zinc-700">
                  {prj.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-5">
          <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold tracking-wider text-zinc-900 uppercase">
            Technical & Soft Skills
          </h2>
          <div className="mt-2 space-y-1 text-xs text-zinc-700">
            {SKILL_CATEGORIES.map((cat) => (
              <p key={cat.code}>
                <strong className="text-zinc-900">{cat.title}:</strong>{" "}
                {cat.skills.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold tracking-wider text-zinc-900 uppercase">
              Leadership & Activities
            </h2>
            <ul className="mt-2 space-y-1 text-[11px] text-zinc-700">
              {LEADERSHIP.map((l) => (
                <li key={`${l.organization}-${l.role}`}>
                  <strong className="text-zinc-900">{l.role}</strong> —{" "}
                  {l.organization} ({l.period})
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold tracking-wider text-zinc-900 uppercase">
              Training & Certifications
            </h2>
            <ul className="mt-2 space-y-1 text-[11px] text-zinc-700">
              {CERTIFICATIONS.map((c) => (
                <li key={`${c.title}-${c.issuer}`}>
                  <strong className="text-zinc-900">{c.title}</strong> —{" "}
                  {c.issuer} ({c.date})
                </li>
              ))}
            </ul>
          </div>
        </section>
      </article>
    </div>
  );
}

import Link from "next/link";
import { Mail, Phone, Zap } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { NAV_LINKS, PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#070709] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#top"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-100"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span>{PROFILE.name}</span>
            </a>
            <p className="mt-2 text-xs text-zinc-500">
              Energy Engineering & Industrial Automation · {PROFILE.location}
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-5 gap-y-2"
            aria-label="Footer navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-zinc-400 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/cv"
              className="text-xs text-emerald-400 transition-colors hover:text-emerald-300"
            >
              CV
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.emailHref}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
              aria-label="Phone"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
              aria-label="GitHub"
            >
              <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-zinc-600">
            Built with Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "phone" | null>(null);

  async function handleCopy(value: string, field: "email" | "phone") {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please complete your name, email address, and message.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitted(true);
  }

  function handleReset() {
    setName("");
    setEmail("");
    setMessage("");
    setError(null);
    setSubmitted(false);
  }

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            index="07"
            eyebrow="Contact"
            title="Let's Build Reliable Engineering Solutions"
            description="Available for industrial automation, electrical systems, energy efficiency, and applied AI opportunities. Reach out directly or send a message below."
            accent="cyan"
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Channels */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#101014] p-4 transition-colors hover:border-cyan-400/35">
                <a
                  href={PROFILE.emailHref}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium text-zinc-100">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, "email")}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-zinc-950 text-zinc-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedField === "email" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#101014] p-4 transition-colors hover:border-emerald-400/35">
                <a
                  href={PROFILE.phoneHref}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      Phone
                    </p>
                    <p className="font-mono text-sm font-medium text-zinc-100">
                      {PROFILE.phone}
                    </p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, "phone")}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-white/10 bg-zinc-950 text-zinc-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
                  aria-label="Copy phone number"
                  title="Copy phone"
                >
                  {copiedField === "phone" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#101014] p-4 transition-colors hover:border-cyan-400/35"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                    <LinkedInIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-zinc-100">
                      linkedin.com/in/khaliliabderrahmane
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#101014] p-4 transition-colors hover:border-emerald-400/35"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-emerald-400/25 bg-emerald-500/10 text-emerald-300">
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-zinc-100">
                      github.com/Khalili-abderrahmane
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-300"
                  aria-hidden="true"
                />
              </a>

              <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-zinc-950/60 px-4 py-3 text-xs text-zinc-400">
                <MapPin className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Based in {PROFILE.location}</span>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal className="lg:col-span-7" delayMs={80}>
            <div className="rounded-2xl border border-white/[0.08] bg-[#101014] p-6 sm:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-semibold text-zinc-100">
                    Message Received
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-zinc-400">
                    Thank you, <span className="text-zinc-200">{name}</span>. Your
                    message has been recorded locally in this preview. For an
                    immediate reply, please email{" "}
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        `Portfolio Inquiry from ${name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email}\n\n${message}`
                      )}`}
                      className="text-cyan-300 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-200"
                    >
                      {PROFILE.email}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 rounded-lg border border-white/15 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
                    <h3 className="text-base font-semibold text-zinc-100">
                      Send a Message
                    </h3>
                    <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      Direct Inquiry
                    </span>
                  </div>

                  {error ? (
                    <div
                      role="alert"
                      className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200"
                    >
                      {error}
                    </div>
                  ) : null}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-white/10 bg-zinc-950/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-cyan-400/60 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-zinc-300"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-lg border border-white/10 bg-zinc-950/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-cyan-400/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the project, internship, or engineering opportunity..."
                      className="w-full resize-none rounded-lg border border-white/10 bg-zinc-950/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-cyan-400/60 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-cyan-500/15 transition-all hover:brightness-110 sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

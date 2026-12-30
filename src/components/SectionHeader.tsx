interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  accent?: "cyan" | "emerald";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  accent = "cyan",
}: SectionHeaderProps) {
  const accentText = accent === "emerald" ? "text-emerald-400" : "text-cyan-400";
  const accentDot = accent === "emerald" ? "bg-emerald-400" : "bg-cyan-400";

  return (
    <div className="mb-10 md:mb-12">
      <div className="mb-3 flex items-center gap-3">
        <span
          className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 font-mono text-xs tracking-wider uppercase ${accentText}`}
        >
          <span className={`h-1.5 w-1.5 rounded-full ${accentDot}`} />
          <span>{index}</span>
          <span className="text-zinc-600">/</span>
          <span className="text-zinc-300">{eyebrow}</span>
        </span>
        <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}

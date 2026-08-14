import type { LanguageStat } from "@/lib/scoring";

const BAR_SEGMENTS = 20;

const LANG_COLORS: Record<string, string> = {
  JavaScript: "text-signal-amber",
  TypeScript: "text-signal-blue",
  Python: "text-signal-green",
  PHP: "text-[#c084fc]",
  CSS: "text-[#38bdf8]",
  HTML: "text-signal-red",
  Java: "text-[#f97316]",
  Go: "text-[#22d3ee]",
  Ruby: "text-signal-red",
  Rust: "text-[#fb923c]",
  Shell: "text-muted",
  C: "text-muted",
  "C++": "text-[#f472b6]",
  "C#": "text-[#a78bfa]",
  Swift: "text-signal-amber",
  Kotlin: "text-[#c084fc]",
  SQL: "text-signal-blue",
};

export default function TechStack({
  languages,
  roast,
}: {
  languages: LanguageStat[];
  roast: string;
}) {
  if (languages.length === 0) {
    return (
      <div className="card p-6">
        <p className="label-tag mb-4">Your Tech Stack</p>
        <p className="font-mono text-sm text-dim">
          No detectable languages. Either a README-only life, or GitHub is
          being modest on your behalf.
        </p>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <p className="label-tag mb-5">Your Tech Stack</p>
      <div className="space-y-3">
        {languages.map((lang) => {
          const filled = Math.round((lang.percent / 100) * BAR_SEGMENTS);
          const color = LANG_COLORS[lang.language] ?? "text-signal-green";
          return (
            <div key={lang.language} className="flex items-center gap-3 font-mono text-sm">
              <span className="w-28 shrink-0 truncate text-muted sm:w-32">
                {lang.language}
              </span>
              <span className="flex-1 whitespace-nowrap leading-none">
                <span className={color}>{"█".repeat(filled)}</span>
                <span className="text-border-hover">
                  {"░".repeat(BAR_SEGMENTS - filled)}
                </span>
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-6 rounded-md border border-border bg-raised p-4">
        <p className="text-balance font-mono text-sm leading-relaxed text-foreground">
          {roast}
        </p>
      </div>
    </div>
  );
}

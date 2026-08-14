import { forwardRef, type CSSProperties } from "react";
import type { AnalysisResult } from "@/lib/report-generator";

const MINI_SEGMENTS = 14;

// html-to-image renders through an SVG <foreignObject>, where Chrome's
// flexbox implementation (particularly `justify-content` / stretch sizing)
// is unreliable — rows collapse to content width instead of filling the
// card, leaving the right side blank in exports. Table layout doesn't have
// that problem, so every label/value row below uses `display: table`
// instead of `flex … justify-between`.
const row: CSSProperties = { display: "table", width: "100%" };
const cellLeft: CSSProperties = { display: "table-cell", verticalAlign: "middle" };
const cellRight: CSSProperties = {
  display: "table-cell",
  verticalAlign: "middle",
  textAlign: "right",
  whiteSpace: "nowrap",
};

function MiniBar({ value, color }: { value: number; color: string }) {
  const filled = Math.round((value / 100) * MINI_SEGMENTS);
  return (
    <span className="whitespace-nowrap font-mono text-[10px] leading-none">
      <span className={color}>{"█".repeat(filled)}</span>
      <span className="text-[#2a2a2a]">{"░".repeat(MINI_SEGMENTS - filled)}</span>
    </span>
  );
}

const ReportCard = forwardRef<HTMLDivElement, { result: AnalysisResult }>(
  function ReportCard({ result }, ref) {
    const { profile, personality, skills, aiDependencyTier, mostRidiculousStat } = result;
    const health = profile.metrics.developerHealth;
    const healthColor =
      health >= 70 ? "#39ff88" : health >= 40 ? "#ffb84d" : "#ff4d4d";

    return (
      <div
        ref={ref}
        className="relative mx-auto w-full max-w-[380px] overflow-hidden rounded-xl border p-6"
        style={{
          // Fixed height rather than `aspect-ratio` or a flex layout: both
          // resolve unreliably inside the exported <foreignObject>.
          height: "676px",
          background:
            "radial-gradient(circle at 20% 0%, #0f1f16 0%, #050505 55%)",
          borderColor: "#232323",
          color: "#f2f2f2",
          fontFamily: "var(--font-mono), monospace",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <div className="relative" style={row}>
          <div style={cellLeft}>
            <p className="text-lg font-extrabold tracking-tighter">
              DEVIL<span style={{ color: "#39ff88" }}>™</span>
            </p>
            <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em]" style={{ color: "#6b6b6b" }}>
              Emotional Damage Report
            </p>
          </div>
          <p className="text-[9px] uppercase tracking-[0.2em]" style={{ ...cellRight, color: "#6b6b6b" }}>
            {result.profile.grade}-Grade
          </p>
        </div>

        <div className="relative mt-6">
          <img
            src={result.avatarUrl}
            alt={result.username}
            crossOrigin="anonymous"
            width={52}
            height={52}
            className="h-[52px] w-[52px] rounded-md border align-middle"
            style={{ borderColor: "#232323", display: "inline-block", marginRight: "12px" }}
          />
          <div style={{ display: "inline-block", verticalAlign: "middle", maxWidth: "280px" }}>
            <p className="truncate text-sm font-bold">
              {result.name || `@${result.username}`}
            </p>
            <p className="truncate text-xs" style={{ color: "#8a8a8a" }}>
              @{result.username}
            </p>
          </div>
        </div>

        <div className="relative mt-6 text-center">
          <p className="text-[9px] uppercase tracking-[0.2em]" style={{ color: "#6b6b6b" }}>
            Developer Health
          </p>
          <p
            className="mt-1 text-5xl font-extrabold"
            style={{ color: healthColor }}
          >
            {health}%
          </p>
        </div>

        <div className="relative mt-5 space-y-2.5">
          <div style={row}>
            <span className="text-[10px]" style={{ ...cellLeft, color: "#8a8a8a" }}>
              AI Dependency
            </span>
            <span style={cellRight}>
              <MiniBar value={profile.metrics.aiDependency} color="text-signal-red" />
              <span className="text-[10px] font-bold" style={{ marginLeft: "8px" }}>
                {profile.metrics.aiDependency}%
              </span>
            </span>
          </div>
          <div style={row}>
            <span className="text-[10px]" style={{ ...cellLeft, color: "#8a8a8a" }}>
              Production Anxiety
            </span>
            <span style={cellRight}>
              <MiniBar value={profile.metrics.productionAnxiety} color="text-signal-amber" />
              <span className="text-[10px] font-bold" style={{ marginLeft: "8px" }}>
                {profile.metrics.productionAnxiety}%
              </span>
            </span>
          </div>
          <div style={row}>
            <span className="text-[10px]" style={{ ...cellLeft, color: "#8a8a8a" }}>
              {mostRidiculousStat.label}
            </span>
            <span style={cellRight}>
              <MiniBar value={mostRidiculousStat.value} color="text-signal-green" />
              <span className="text-[10px] font-bold" style={{ marginLeft: "8px" }}>
                {mostRidiculousStat.value}%
              </span>
            </span>
          </div>
        </div>

        <div
          className="relative mt-5 rounded-md border p-3"
          style={{ borderColor: "#232323", background: "#0d0d0d" }}
        >
          <p className="text-[9px] uppercase tracking-[0.2em]" style={{ color: "#6b6b6b" }}>
            Tech Personality
          </p>
          <p className="mt-1 text-sm font-extrabold" style={{ color: "#39ff88" }}>
            {personality.title}
          </p>
        </div>

        <div className="relative mt-4 space-y-1.5">
          {skills.slice(0, 4).map((s) => (
            <div key={s.label} className="text-[10px]" style={row}>
              <span style={{ ...cellLeft, color: "#8a8a8a" }}>{s.label}</span>
              <span style={cellRight}>{s.tier}</span>
            </div>
          ))}
          <div className="text-[10px]" style={row}>
            <span style={{ ...cellLeft, color: "#8a8a8a" }}>AI Dependency</span>
            <span
              className="font-bold"
              style={{
                ...cellRight,
                color:
                  aiDependencyTier === "EXTREME" || aiDependencyTier === "HIGH"
                    ? "#ff4d4d"
                    : aiDependencyTier === "MEDIUM"
                      ? "#ffb84d"
                      : "#39ff88",
              }}
            >
              {aiDependencyTier}
            </span>
          </div>
        </div>

        <div className="relative mt-8 text-center">
          <p className="text-[9px] uppercase tracking-[0.2em]" style={{ color: "#6b6b6b" }}>
            Final Grade
          </p>
          <p className="text-4xl font-extrabold" style={{ color: healthColor }}>
            {profile.grade}
          </p>
          <p className="mx-auto mt-2 max-w-[260px] text-[10px] italic leading-relaxed" style={{ color: "#8a8a8a" }}>
            &ldquo;{result.gradeComment}&rdquo;
          </p>
        </div>

        <div
          className="relative mt-5 border-t pt-3 text-[9px]"
          style={{ ...row, borderColor: "#232323", color: "#5a5a5a" }}
        >
          <span style={cellLeft}>devil.dev</span>
          <span style={cellRight}>github.com/{result.username}</span>
        </div>
      </div>
    );
  }
);

export default ReportCard;

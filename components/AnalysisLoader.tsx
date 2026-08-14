"use client";

import { useEffect, useState } from "react";

interface LoaderLine {
  cmd: string;
  result: string;
  isError?: boolean;
}

const SCRIPT: LoaderLine[] = [
  { cmd: "Connecting to GitHub...", result: "Connected" },
  { cmd: "Inspecting repositories...", result: "Repositories found" },
  { cmd: "Analyzing commit history...", result: "This is concerning" },
  { cmd: "Detecting tech stack...", result: "Stack detected" },
  { cmd: "Measuring developer sanity...", result: "ERROR", isError: true },
  { cmd: "Cross-referencing Stack Overflow tabs...", result: "Too many" },
  { cmd: "Calculating emotional damage...", result: "" },
];

export default function AnalysisLoader({
  username,
  ready,
  failed,
  onFinished,
}: {
  username: string;
  ready: boolean;
  failed: boolean;
  onFinished: () => void;
}) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [progress, setProgress] = useState(0);
  const [finalizing, setFinalizing] = useState(false);

  useEffect(() => {
    if (visibleCount >= SCRIPT.length) return;
    const t = setTimeout(() => setVisibleCount((c) => c + 1), 520);
    return () => clearTimeout(t);
  }, [visibleCount]);

  useEffect(() => {
    if (visibleCount < SCRIPT.length) return;
    const cap = ready ? 100 : 96;
    const t = setInterval(() => {
      setProgress((p) => {
        if (p >= cap) return p;
        const next = p + (cap - p) * 0.18 + 0.4;
        return Math.min(next, cap);
      });
    }, 90);
    return () => clearInterval(t);
  }, [visibleCount, ready]);

  const isComplete = ready && visibleCount >= SCRIPT.length && progress >= 99;

  // Depends only on the boolean gate (not the ever-changing `progress`
  // value) so this effect fires exactly once and its timeout is never
  // cancelled by a subsequent progress tick before it can run.
  useEffect(() => {
    if (!isComplete) return;
    setFinalizing(true);
    const t = setTimeout(onFinished, 650);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isComplete]);

  const barWidth = Math.round(progress);
  const filled = Math.round((barWidth / 100) * 24);

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="card overflow-hidden">
        <div className="flex items-center gap-1.5 border-b border-border bg-raised px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-signal-red/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-signal-amber/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-signal-green/70" />
          <span className="ml-3 font-mono text-[11px] text-dim">
            devil@analysis:~/{username}
          </span>
        </div>
        <div className="min-h-[280px] px-5 py-5 font-mono text-[13px] leading-relaxed sm:text-sm">
          {SCRIPT.slice(0, visibleCount).map((line, i) => {
            const isLast = i === SCRIPT.length - 1;
            return (
              <div key={i} className="mb-2.5">
                <p className="text-muted">
                  <span className="text-signal-green">$</span> {line.cmd}
                </p>
                {isLast ? (
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-dim">[{"█".repeat(filled).padEnd(24, "░")}]</span>
                    <span className="text-signal-green">{barWidth}%</span>
                  </div>
                ) : (
                  <p className={line.isError ? "text-signal-red" : "text-foreground"}>
                    <span className={line.isError ? "text-signal-red" : "text-signal-green"}>
                      ✓{" "}
                    </span>
                    {line.result}
                  </p>
                )}
              </div>
            );
          })}

          {visibleCount >= SCRIPT.length && (
            <div className="mt-3">
              <p className="text-muted">
                <span className="text-signal-green">$</span> Preparing report...
              </p>
              {finalizing && failed && (
                <p className="text-signal-red">✗ Analysis interrupted</p>
              )}
              {finalizing && !failed && (
                <p className="text-signal-green">✓ Done</p>
              )}
              {!finalizing && <p className="text-dim caret" />}
            </div>
          )}

          {visibleCount < SCRIPT.length && (
            <span className="caret text-dim" />
          )}
        </div>
      </div>
    </div>
  );
}

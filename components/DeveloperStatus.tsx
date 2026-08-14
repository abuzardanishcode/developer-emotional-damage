import type { StatusEntry } from "@/data/statuses";

export default function DeveloperStatus({ status }: { status: StatusEntry }) {
  return (
    <div className="card relative overflow-hidden border-signal-green/20 bg-gradient-to-b from-surface to-raised p-7 text-center sm:p-9">
      <div className="animate-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal-green/60 to-transparent" />
      <p className="label-tag mb-4">Current Status</p>
      <div className="mb-2 text-4xl sm:text-5xl">{status.emoji}</div>
      <p className="text-balance font-mono text-lg font-bold leading-snug text-foreground sm:text-2xl">
        &ldquo;{status.text}&rdquo;
      </p>
    </div>
  );
}

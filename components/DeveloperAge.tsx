import type { DeveloperAgeResult } from "@/lib/developer-age";

export default function DeveloperAge({ age }: { age: DeveloperAgeResult }) {
  return (
    <div className="card p-6 text-center">
      <div className="mb-3 flex items-center justify-center gap-2">
        <p className="label-tag">Your GitHub Age</p>
        <span className="font-mono text-[10px] text-signal-green">Devil Estimate™</span>
      </div>
      <p className="font-mono text-5xl font-extrabold text-foreground sm:text-6xl">
        {age.age} <span className="text-2xl text-muted sm:text-3xl">years old</span>
      </p>
      <p className="mx-auto mt-3 max-w-md text-sm text-muted">{age.label}</p>
      <p className="mt-4 font-mono text-[11px] text-dim">
        Not your actual age. Please don&apos;t sue us.
      </p>
    </div>
  );
}

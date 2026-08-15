"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

const USERNAME_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

export default function BattleForm({
  initialA = "",
  initialB = "",
}: {
  initialA?: string;
  initialB?: string;
}) {
  const router = useRouter();
  const [a, setA] = useState(initialA);
  const [b, setB] = useState(initialB);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const ua = a.trim().replace(/^@/, "");
    const ub = b.trim().replace(/^@/, "");

    if (!ua || !ub) {
      setError("Enter both usernames. Battles require two participants.");
      return;
    }
    if (!USERNAME_PATTERN.test(ua) || !USERNAME_PATTERN.test(ub)) {
      setError("One of those isn't a valid GitHub username.");
      return;
    }
    if (ua.toLowerCase() === ub.toLowerCase()) {
      setError("You can't battle yourself. That's just therapy.");
      return;
    }

    setError(null);
    setPending(true);
    router.push(`/battle/${encodeURIComponent(ua)}-vs-${encodeURIComponent(ub)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto w-full max-w-md">
      <div className="flex flex-col items-center gap-3">
        <div className="w-full rounded-md border border-border bg-surface px-4 py-3.5 font-mono text-sm focus-within:border-signal-green">
          <span className="select-none text-dim">@</span>
          <input
            value={a}
            onChange={(e) => setA(e.target.value)}
            placeholder="your-username"
            spellCheck={false}
            autoComplete="off"
            className="w-full bg-transparent pl-0.5 text-foreground outline-none placeholder:text-dim"
            aria-label="Your GitHub username"
          />
        </div>

        <p className="font-mono text-xs font-bold uppercase tracking-widest text-signal-red">
          vs
        </p>

        <div className="w-full rounded-md border border-border bg-surface px-4 py-3.5 font-mono text-sm focus-within:border-signal-green">
          <span className="select-none text-dim">@</span>
          <input
            value={b}
            onChange={(e) => setB(e.target.value)}
            placeholder="friend-username"
            spellCheck={false}
            autoComplete="off"
            className="w-full bg-transparent pl-0.5 text-foreground outline-none placeholder:text-dim"
            aria-label="Opponent GitHub username"
          />
        </div>

        <button type="submit" disabled={pending} className="btn-primary mt-2 w-full">
          {pending ? "LOADING…" : "START BATTLE ⚔️"}
        </button>
      </div>
      {error && <p className="mt-3 text-center font-mono text-xs text-signal-red">{error}</p>}
    </form>
  );
}

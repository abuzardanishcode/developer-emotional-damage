"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";

const USERNAME_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

export default function GithubInput({
  autoFocus = false,
  basePath = "/analyze",
  buttonLabel = "ANALYZE ME 💀",
}: {
  autoFocus?: boolean;
  basePath?: string;
  buttonLabel?: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = value.trim().replace(/^@/, "");

    if (!trimmed) {
      setError("Enter a username. Even a fake one. We'll know.");
      return;
    }
    if (!USERNAME_PATTERN.test(trimmed)) {
      setError("That's not a valid GitHub username. Nice try though.");
      return;
    }

    setError(null);
    startTransition(() => {
      router.push(`${basePath}/${encodeURIComponent(trimmed)}`);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="group flex flex-1 items-center rounded-md border border-border bg-surface px-4 py-3.5 font-mono text-sm text-foreground transition-colors focus-within:border-signal-green">
          <span className="select-none text-dim">github.com/</span>
          <input
            autoFocus={autoFocus}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="your-username"
            spellCheck={false}
            autoComplete="off"
            className="w-full flex-1 bg-transparent pl-0.5 text-foreground outline-none placeholder:text-dim"
            aria-label="GitHub username"
          />
        </div>
        <button
          type="submit"
          disabled={isPending}
          className="btn-primary shrink-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "LOADING…" : buttonLabel}
        </button>
      </div>
      {error && (
        <p className="mt-2 font-mono text-xs text-signal-red">{error}</p>
      )}
    </form>
  );
}

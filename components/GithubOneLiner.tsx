"use client";

import { useState } from "react";

export default function GithubOneLiner({ sentence }: { sentence: string }) {
  const [copyLabel, setCopyLabel] = useState("COPY MY SENTENCE");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(sentence);
      setCopyLabel("COPIED ✓");
    } catch {
      setCopyLabel("COPY FAILED");
    }
    setTimeout(() => setCopyLabel("COPY MY SENTENCE"), 1800);
  }

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({ text: sentence, title: "DEVIL — GitHub in one sentence" });
        return;
      } catch {
        return;
      }
    }
    await handleCopy();
  }

  return (
    <div className="card p-6 text-center">
      <p className="label-tag mb-4">Your GitHub In One Sentence</p>
      <p className="mx-auto max-w-lg text-balance font-mono text-lg font-bold leading-snug text-foreground sm:text-xl">
        &ldquo;{sentence}&rdquo;
      </p>
      <div className="mx-auto mt-6 flex max-w-sm flex-col gap-3 sm:flex-row">
        <button onClick={handleCopy} className="btn-secondary flex-1">
          {copyLabel}
        </button>
        <button onClick={handleShare} className="btn-primary flex-1">
          SHARE THIS 💀
        </button>
      </div>
    </div>
  );
}

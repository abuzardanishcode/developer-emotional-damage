import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 font-mono text-xs text-dim sm:flex-row">
        <p>
          DEVIL<span className="text-signal-green">.</span> — devil.dev — built
          out of love and mild trauma.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link href="/leaderboard" className="hover:text-muted">
            Leaderboard
          </Link>
          <Link href="/about" className="hover:text-muted">
            About
          </Link>
          <span className="text-dim">no cookies, no oauth, no mercy</span>
        </div>
      </div>
    </footer>
  );
}

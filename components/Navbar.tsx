import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-void/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="font-mono text-xl font-extrabold tracking-tighter text-foreground transition-colors hover:text-signal-green"
        >
          DEVIL<span className="text-signal-green">.</span>
        </Link>
        <div className="flex items-center gap-6 font-mono text-sm text-muted">
          <Link href="/analyze" className="transition-colors hover:text-foreground">
            Analyze
          </Link>
          <Link
            href="/leaderboard"
            className="transition-colors hover:text-foreground"
          >
            Leaderboard
          </Link>
          <Link href="/about" className="transition-colors hover:text-foreground">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}

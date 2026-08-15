"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "/analyze", label: "Analyze" },
  { href: "/battle", label: "Battle ⚔️" },
  { href: "/red-flags", label: "Red Flags 🚩" },
  { href: "/dating", label: "Dating 💘" },
  { href: "/graveyard", label: "Graveyard 🪦" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-void/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="font-mono text-xl font-extrabold tracking-tighter text-foreground transition-colors hover:text-signal-green"
        >
          DEVIL<span className="text-signal-green">.</span>
        </Link>

        <div className="hidden items-center gap-5 font-mono text-sm text-muted md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="flex flex-col items-center justify-center gap-1.5 rounded-md border border-border p-2.5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span
            className={`block h-0.5 w-4 bg-foreground transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-4 bg-foreground transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-4 bg-foreground transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-void px-5 py-4 font-mono text-sm text-muted md:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

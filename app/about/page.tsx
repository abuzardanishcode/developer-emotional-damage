import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "What DEVIL is, what it isn't, and why your AI Dependency score isn't a real medical diagnosis.",
};

const FAQS = [
  {
    q: "Is this real science?",
    a: "No. DEVIL's metrics are labeled DEVIL'S TOTALLY SCIENTIFIC ESTIMATION™ for a reason — they're deterministically generated from your public GitHub data, but 'AI Dependency' and 'Coffee Dependency' are not things GitHub actually measures. Nobody's is.",
  },
  {
    q: "Do you store my GitHub data?",
    a: "No accounts, no database, no OAuth. We fetch your public profile from the GitHub REST API at request time, compute your results in memory, and forget you exist. Like most of your side projects.",
  },
  {
    q: "Why did I get the same score twice?",
    a: "Everything is deterministic — the same username always produces the same (approximate) results, seeded from your public stats. No randomness, no reloading for a better grade.",
  },
  {
    q: "Is the roast personal?",
    a: "Never. The roast engine jokes about patterns in public data — repo counts, languages, stale projects — never about you as a person. If something ever reads as genuinely mean, that's a bug, not a feature.",
  },
  {
    q: "Can I remove my result?",
    a: "There's nothing to remove — we don't persist anything. Refresh the page and your 'record' is already gone.",
  },
];

export default function AboutPage() {
  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-5 py-16 sm:py-20">
          <p className="label-tag mb-3 text-center">About</p>
          <h1 className="text-balance text-center font-mono text-3xl font-extrabold tracking-tight sm:text-4xl">
            WHAT IS DEVIL, ACTUALLY?
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-balance text-center text-muted">
            DEVIL is a completely unnecessary, deeply unserious diagnostic
            tool for developers. It reads your public GitHub profile, runs it
            through a deterministic roast engine, and hands you a
            screenshot-ready verdict on your emotional state.
          </p>

          <div className="mt-12 space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="card group p-5 open:border-border-hover"
              >
                <summary className="cursor-pointer list-none font-mono text-sm font-bold text-foreground marker:content-none">
                  <span className="mr-2 text-signal-green">?</span>
                  {f.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {f.a}
                </p>
              </details>
            ))}
          </div>

          <div className="mt-14 text-center">
            <p className="mb-5 text-muted">Still here? Might as well.</p>
            <Link href="/analyze" className="btn-primary">
              ANALYZE MY DEVELOPER HEALTH →
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

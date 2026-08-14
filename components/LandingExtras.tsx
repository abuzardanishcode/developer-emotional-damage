import Link from "next/link";

const FEATURES = [
  {
    title: "Developer Health",
    desc: "One brutal number that sums up your entire GitHub existence.",
    icon: "❤️‍🩹",
  },
  {
    title: "Totally Scientific Estimation™",
    desc: "AI Dependency, Coffee Dependency, Production Anxiety — not real metrics, deeply accurate vibes.",
    icon: "🧪",
  },
  {
    title: "Tech Personality",
    desc: "Framework Collector? Github Ghost? We diagnose you from your repos.",
    icon: "🪪",
  },
  {
    title: "Roast Engine",
    desc: "Context-aware jokes generated from your actual stats. Playful, not personal.",
    icon: "🔥",
  },
  {
    title: "Achievements",
    desc: "Unlock badges like NECROMANCER and FRIDAY DEPLOYER. Never sanctioned by HR.",
    icon: "🏆",
  },
  {
    title: "Shareable Report Card",
    desc: "A screenshot-ready card built for LinkedIn flexing and group-chat roasting.",
    icon: "🪪",
  },
];

export default function LandingExtras() {
  return (
    <>
      <section className="border-b border-border bg-surface/40">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <p className="label-tag mb-3 text-center">what we analyze</p>
          <h3 className="mb-12 text-center text-2xl font-bold sm:text-3xl">
            Your GitHub, under a very unflattering microscope
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="card p-6 transition-colors hover:border-border-hover"
              >
                <div className="mb-3 text-2xl">{f.icon}</div>
                <h4 className="mb-1.5 font-mono text-sm font-bold uppercase tracking-wide text-foreground">
                  {f.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center">
          <p className="label-tag mb-4">the viral loop</p>
          <h3 className="mb-3 text-2xl font-bold sm:text-3xl">
            Think your score is bad?
          </h3>
          <p className="mb-8 text-muted">
            Analyze your friend&apos;s GitHub. Watch chaos unfold in the group
            chat.
          </p>
          <Link href="/analyze" className="btn-secondary">
            ROAST MY FRIEND →
          </Link>
        </div>
      </section>
    </>
  );
}

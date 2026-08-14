import GithubInput from "./GithubInput";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="bg-grid bg-grid-fade absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-signal-green/5 blur-[120px]" />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-5 pb-24 pt-20 text-center sm:pt-28">
        <p className="animate-fade-up font-mono text-[11px] uppercase tracking-[0.3em] text-signal-green">
          Developer Emotional Damage Dashboard™
        </p>

        <h1 className="animate-fade-up mt-6 font-mono text-6xl font-extrabold tracking-tighter text-foreground sm:text-8xl">
          DEVIL
        </h1>

        <h2
          className="animate-fade-up mt-8 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
          style={{ animationDelay: "80ms" }}
        >
          WELCOME, DEVELOPER.
        </h2>
        <p
          className="animate-fade-up mt-3 text-balance text-xl font-semibold text-muted sm:text-2xl"
          style={{ animationDelay: "140ms" }}
        >
          Let&apos;s see how badly you&apos;ve been doing.
        </p>

        <p
          className="animate-fade-up mt-5 max-w-lg text-balance font-mono text-sm text-dim"
          style={{ animationDelay: "200ms" }}
        >
          We analyzed your GitHub activity so you don&apos;t have to pretend
          everything is fine.
        </p>

        <div
          className="animate-fade-up mt-10 flex w-full flex-col items-center"
          style={{ animationDelay: "260ms" }}
        >
          <GithubInput autoFocus />
          <p className="mt-4 font-mono text-[11px] text-dim">
            No recruiters were harmed during this analysis.
          </p>
        </div>
      </div>
    </section>
  );
}

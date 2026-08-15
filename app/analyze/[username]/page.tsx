"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnalysisLoader from "@/components/AnalysisLoader";
import HealthScore from "@/components/HealthScore";
import MetricCard from "@/components/MetricCard";
import DeveloperStatus from "@/components/DeveloperStatus";
import TechStack from "@/components/TechStack";
import PersonalityCard from "@/components/PersonalityCard";
import GithubFindings from "@/components/GithubFindings";
import AchievementGrid from "@/components/AchievementGrid";
import ReportCard from "@/components/ReportCard";
import ShareButtons from "@/components/ShareButtons";
import SectionReveal from "@/components/SectionReveal";
import Graveyard from "@/components/Graveyard";
import CommitPersonality from "@/components/CommitPersonality";
import RelationshipStatus from "@/components/RelationshipStatus";
import DeveloperAge from "@/components/DeveloperAge";
import ProductionTest from "@/components/ProductionTest";
import FrameworkCommitment from "@/components/FrameworkCommitment";
import AIDependencyTest from "@/components/AIDependencyTest";
import RedFlags from "@/components/RedFlags";
import DatingProfile from "@/components/DatingProfile";
import GithubOneLiner from "@/components/GithubOneLiner";
import DailyRoast from "@/components/DailyRoast";
import DevilXP from "@/components/DevilXP";
import RoastMeAgain from "@/components/RoastMeAgain";
import { renderReportCardCanvas } from "@/lib/canvas-report";
import type { AnalysisResult } from "@/lib/report-generator";

interface ApiError {
  error: string;
  message: string;
  submessage?: string;
}

const EXTRA_METRICS: { key: keyof AnalysisResult["profile"]["metrics"]; label: string; hint: string }[] = [
  { key: "projectHoarding", label: "Project Hoarding", hint: "Repos collected, rarely finished." },
  { key: "tutorialDependency", label: "Tutorial Dependency", hint: "Estimated hours in 'follow along' mode." },
  { key: "mainCharacterEnergy", label: "Main Character Energy", hint: "Powered by stars & followers." },
  { key: "commitAnxiety", label: "Commit Anxiety", hint: "Frantic pushes at questionable hours." },
  { key: "productionConfidence", label: "Production Confidence", hint: "Inverse of Production Anxiety." },
  { key: "refactorLater", label: "\"I'll Refactor Later\"", hint: "Narrator: they did not." },
  { key: "sideProjectGraveyard", label: "Side Project Graveyard", hint: "Repos resting in peace." },
  { key: "readmeConfidence", label: "README Confidence", hint: "Based on documentation presence." },
];

function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mb-5 text-center">
      <h2 className="font-mono text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
        {title}
      </h2>
      {sub && <p className="mt-1.5 text-sm text-muted">{sub}</p>}
    </div>
  );
}

export default function AnalyzeUserPage({
  params,
}: {
  params: { username: string };
}) {
  const username = decodeURIComponent(params.username);
  const [fetchState, setFetchState] = useState<"pending" | "ok" | "error">(
    "pending"
  );
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorInfo, setErrorInfo] = useState<ApiError | null>(null);
  const [easterEggs, setEasterEggs] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    setFetchState("pending");
    setRevealed(false);
    setResult(null);
    setErrorInfo(null);

    fetch(`/api/github/${encodeURIComponent(username)}`)
      .then(async (res) => {
        const body = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setErrorInfo(body as ApiError);
          setFetchState("error");
          return;
        }
        setResult(body.analysis as AnalysisResult);
        setEasterEggs(body.easterEggs ?? []);
        setFetchState("ok");
      })
      .catch(() => {
        if (cancelled) return;
        setErrorInfo({
          error: "NETWORK_ERROR",
          message: "The internet has entered production.",
          submessage: "Check your connection and try again.",
        });
        setFetchState("error");
      });

    return () => {
      cancelled = true;
    };
  }, [username]);

  const onLoaderFinished = useCallback(() => setRevealed(true), []);

  const showLoader = !revealed;
  const showError = revealed && fetchState === "error";
  const showDashboard = revealed && fetchState === "ok" && result;

  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {showLoader && (
          <div className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
            <p className="mb-8 text-center font-mono text-sm text-dim">
              Analyzing <span className="text-signal-green">@{username}</span>
              &hellip;
            </p>
            <AnalysisLoader
              username={username}
              ready={fetchState !== "pending"}
              failed={fetchState === "error"}
              onFinished={onLoaderFinished}
            />
          </div>
        )}

        {showError && errorInfo && (
          <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
            <p className="mb-4 text-5xl">
              {errorInfo.error === "RATE_LIMITED" ? "☕" : errorInfo.error === "NOT_FOUND" ? "👻" : "💥"}
            </p>
            <h1 className="text-balance font-mono text-2xl font-bold text-foreground sm:text-3xl">
              {errorInfo.message}
            </h1>
            {errorInfo.submessage && (
              <p className="mt-3 text-balance text-muted">{errorInfo.submessage}</p>
            )}
            <Link href="/analyze" className="btn-primary mt-8">
              TRY ANOTHER USERNAME
            </Link>
          </div>
        )}

        {showDashboard && result && (
          <div className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
            {/* ---------- OVERVIEW ---------- */}
            {easterEggs.length > 0 && (
              <div className="mb-8 space-y-2">
                {easterEggs.map((egg, i) => (
                  <div
                    key={i}
                    className="rounded-md border border-signal-amber/30 bg-signal-amber/5 px-4 py-2.5 text-center font-mono text-xs text-signal-amber"
                  >
                    {egg}
                  </div>
                ))}
              </div>
            )}

            <div className="mb-10 flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
              <img
                src={result.avatarUrl}
                alt={result.username}
                width={72}
                height={72}
                className="h-[72px] w-[72px] rounded-lg border border-border"
              />
              <div>
                <h1 className="font-mono text-2xl font-extrabold tracking-tight text-foreground">
                  {result.name || `@${result.username}`}
                </h1>
                <a
                  href={result.htmlUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm text-signal-green hover:underline"
                >
                  github.com/{result.username}
                </a>
                {result.bio && (
                  <p className="mt-1 max-w-md text-sm text-muted">{result.bio}</p>
                )}
              </div>
            </div>

            <section className="mb-10">
              <GithubOneLiner sentence={result.oneLiner} />
            </section>

            {/* ---------- YOUR DAMAGE ---------- */}
            <SectionReveal>
              <section className="mb-10">
                <HealthScore score={result.profile.metrics.developerHealth} />
              </section>
            </SectionReveal>

            <section className="mb-10">
              <DeveloperStatus status={result.status} />
            </section>

            <section className="mb-10">
              <div className="mb-4 flex items-center justify-between">
                <p className="label-tag">Developer Statistics</p>
                <p className="font-mono text-[10px] uppercase tracking-wide text-signal-green">
                  Devil&apos;s Totally Scientific Estimation™
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <MetricCard label="AI Dependency" value={result.profile.metrics.aiDependency} delay={0} />
                <MetricCard
                  label="Stack Overflow Dependency"
                  value={result.profile.metrics.stackOverflowDependency}
                  delay={60}
                />
                <MetricCard label="Coffee Dependency" value={result.profile.metrics.coffeeDependency} delay={120} />
                <MetricCard label="Production Anxiety" value={result.profile.metrics.productionAnxiety} delay={180} />
                <MetricCard label="GitHub Activity" value={result.profile.metrics.githubActivity} delay={240} />
              </div>
            </section>

            <section className="mb-10">
              <p className="label-tag mb-4">More Diagnostics</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {EXTRA_METRICS.map((m, i) => (
                  <MetricCard
                    key={m.key}
                    label={m.label}
                    value={result.profile.metrics[m.key]}
                    hint={m.hint}
                    delay={i * 40}
                  />
                ))}
              </div>
            </section>

            <section className="mb-14">
              <GithubFindings stats={result.stats} />
            </section>

            {/* ---------- YOUR PERSONALITY ---------- */}
            <SectionReveal>
              <div>
                <SectionHeading title="YOUR PERSONALITY" />
                <section className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <PersonalityCard
                    emoji={result.personality.emoji}
                    title={result.personality.title}
                    tagline={result.personality.tagline}
                  />
                  <DeveloperAge age={result.developerAge} />
                </section>
                <section className="mb-6">
                  <TechStack languages={result.profile.languages} roast={result.techStackRoast} />
                </section>
                <section className="mb-14">
                  <FrameworkCommitment result={result.frameworkCommitment} />
                </section>
              </div>
            </SectionReveal>

            {/* ---------- YOUR RED FLAGS ---------- */}
            <SectionReveal>
              <div>
                <SectionHeading
                  title="YOUR RED FLAGS 🚩"
                  sub="Context-aware, entirely deserved."
                />
                <section className="mb-4">
                  <RedFlags result={result.redFlags} />
                </section>
                <div className="mb-14 text-center">
                  <Link href={`/red-flags/${result.username}`} className="btn-secondary">
                    VIEW FULL RED FLAG REPORT
                  </Link>
                </div>
              </div>
            </SectionReveal>

            {/* ---------- YOUR GRAVEYARD ---------- */}
            <SectionReveal>
              <div>
                <SectionHeading
                  title="YOUR PROJECT GRAVEYARD 🪦"
                  sub="Repositories that didn't make it."
                />
                <section className="mb-4">
                  <Graveyard graveyard={result.graveyard} />
                </section>
                <div className="mb-14 text-center">
                  <Link href={`/graveyard/${result.username}`} className="btn-secondary">
                    VIEW FULL GRAVEYARD
                  </Link>
                </div>
              </div>
            </SectionReveal>

            {/* ---------- YOUR COMMIT PERSONALITY ---------- */}
            <SectionReveal>
              <section className="mb-10">
                <CommitPersonality analysis={result.commitAnalysis} />
              </section>
            </SectionReveal>

            <SectionReveal>
              <section className="mb-14">
                <RelationshipStatus relationship={result.relationship} />
              </section>
            </SectionReveal>

            {/* ---------- PRODUCTION TEST ---------- */}
            <SectionReveal>
              <section className="mb-14">
                <SectionHeading title="CAN YOU SURVIVE PRODUCTION?" />
                <ProductionTest result={result.productionSurvival} />
              </section>
            </SectionReveal>

            {/* ---------- AI DEPENDENCY ---------- */}
            <SectionReveal>
              <section className="mb-14">
                <AIDependencyTest />
              </section>
            </SectionReveal>

            {/* ---------- DEVELOPER DATING PROFILE ---------- */}
            <SectionReveal>
              <div>
                <SectionHeading title="YOUR DEVELOPER DATING PROFILE 💘" />
                <section className="mb-4">
                  <DatingProfile profile={result.datingProfile} username={result.username} />
                </section>
                <div className="mb-14 text-center">
                  <Link href={`/dating/${result.username}`} className="btn-secondary">
                    VIEW FULL DATING PROFILE
                  </Link>
                </div>
              </div>
            </SectionReveal>

            <section className="mb-10">
              <div className="card p-6">
                <p className="label-tag mb-4">More Roasts</p>
                <ul className="space-y-2.5">
                  {result.roasts.map((r, i) => (
                    <li key={i} className="flex gap-2.5 text-sm text-muted">
                      <span className="text-signal-green">›</span>
                      <span className="text-balance">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="mb-10">
              <AchievementGrid achievements={result.achievements} />
            </section>

            <section className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <DevilXP xp={result.xp} />
              <DailyRoast />
            </section>

            <section className="mb-14">
              <RoastMeAgain seedIndex={result.profile.seed} />
            </section>

            {/* ---------- REPORT CARD ---------- */}
            <SectionReveal>
              <section className="mb-12">
                <div className="mb-6 text-center">
                  <h2 className="font-mono text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                    YOUR DAMAGE HAS BEEN CALCULATED.
                  </h2>
                  <p className="mt-2 label-tag">Share My Damage</p>
                </div>
                <ReportCard ref={cardRef} result={result} />
                <div className="mx-auto mt-6 max-w-[380px]">
                  <ShareButtons
                    renderCanvas={() => renderReportCardCanvas(result)}
                    filename={`devil-report-${result.username}.png`}
                    shareTitle="DEVIL — Developer Emotional Damage Report"
                    shareText="I just found out how emotionally damaged I am as a developer. Check your own on DEVIL."
                  />
                </div>
              </section>
            </SectionReveal>

            <section className="border-t border-border pt-10 text-center">
              <p className="mb-1 text-lg font-bold text-foreground">
                Think your score is bad?
              </p>
              <p className="mb-6 text-muted">Analyze your friend&apos;s GitHub.</p>
              <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/analyze" className="btn-secondary">
                  ROAST MY FRIEND →
                </Link>
                <Link href={`/battle?a=${encodeURIComponent(result.username)}`} className="btn-primary">
                  CHALLENGE A FRIEND ⚔️
                </Link>
              </div>
            </section>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

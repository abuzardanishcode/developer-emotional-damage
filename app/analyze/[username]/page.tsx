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
              <HealthScore score={result.profile.metrics.developerHealth} />
            </section>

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

            <section className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <GithubFindings stats={result.stats} />
              <PersonalityCard
                emoji={result.personality.emoji}
                title={result.personality.title}
                tagline={result.personality.tagline}
              />
            </section>

            <section className="mb-10">
              <TechStack languages={result.profile.languages} roast={result.techStackRoast} />
            </section>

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

            <section className="mb-10">
              <AchievementGrid achievements={result.achievements} />
            </section>

            <section className="mb-12">
              <div className="mb-6 text-center">
                <h2 className="font-mono text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                  YOUR DAMAGE HAS BEEN CALCULATED.
                </h2>
                <p className="mt-2 label-tag">Share My Damage</p>
              </div>
              <ReportCard ref={cardRef} result={result} />
              <div className="mx-auto mt-6 max-w-[380px]">
                <ShareButtons cardRef={cardRef} username={result.username} />
              </div>
            </section>

            <section className="border-t border-border pt-10 text-center">
              <p className="mb-1 text-lg font-bold text-foreground">
                Think your score is bad?
              </p>
              <p className="mb-6 text-muted">Analyze your friend&apos;s GitHub.</p>
              <Link href="/analyze" className="btn-secondary">
                ROAST MY FRIEND →
              </Link>
            </section>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnalysisLoader from "@/components/AnalysisLoader";
import Graveyard from "@/components/Graveyard";
import ShareButtons from "@/components/ShareButtons";
import { renderGraveyardCardCanvas } from "@/lib/canvas-cards";
import type { AnalysisResult } from "@/lib/report-generator";

interface ApiError {
  error: string;
  message: string;
  submessage?: string;
}

export default function GraveyardPage({
  params,
}: {
  params: { username: string };
}) {
  const username = decodeURIComponent(params.username);
  const [fetchState, setFetchState] = useState<"pending" | "ok" | "error">("pending");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorInfo, setErrorInfo] = useState<ApiError | null>(null);
  const [revealed, setRevealed] = useState(false);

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
  const showResult = revealed && fetchState === "ok" && result;

  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {showLoader && (
          <div className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
            <p className="mb-8 text-center font-mono text-sm text-dim">
              Digging up <span className="text-signal-green">@{username}</span>&apos;s
              graveyard&hellip;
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
            <p className="mb-4 text-5xl">🪦</p>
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

        {showResult && result && (
          <div className="mx-auto max-w-3xl px-5 py-12 sm:py-16">
            <div className="mb-8 flex items-center gap-4 text-center sm:text-left">
              <img
                src={result.avatarUrl}
                alt={result.username}
                width={56}
                height={56}
                className="h-14 w-14 rounded-lg border border-border"
              />
              <div>
                <h1 className="font-mono text-xl font-extrabold text-foreground">
                  {result.name || `@${result.username}`}
                </h1>
                <p className="font-mono text-sm text-signal-green">
                  @{result.username}
                </p>
              </div>
            </div>

            <Graveyard graveyard={result.graveyard} />

            <div className="mx-auto mt-6 max-w-[380px]">
              <ShareButtons
                renderCanvas={() =>
                  renderGraveyardCardCanvas(
                    { username: result.username, name: result.name, avatarUrl: result.avatarUrl },
                    result.graveyard
                  )
                }
                filename={`devil-graveyard-${result.username}.png`}
                shareTitle="DEVIL — Project Graveyard"
                shareText={`@${result.username}'s GitHub graveyard: ${result.graveyard.dead} projects buried, ${result.graveyard.survivalRate}% survival rate.`}
              />
            </div>

            <div className="mt-10 text-center">
              <Link href={`/analyze/${result.username}`} className="btn-secondary">
                VIEW FULL ANALYSIS
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

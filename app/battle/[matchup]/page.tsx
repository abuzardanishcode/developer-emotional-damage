"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnalysisLoader from "@/components/AnalysisLoader";
import BattleResult from "@/components/BattleResult";
import type { BattleResult as BattleResultType } from "@/lib/battle";

interface ApiError {
  error: string;
  message: string;
  submessage?: string;
}

export default function BattleMatchupPage({
  params,
}: {
  params: { matchup: string };
}) {
  const matchup = decodeURIComponent(params.matchup);
  const [fetchState, setFetchState] = useState<"pending" | "ok" | "error">("pending");
  const [battle, setBattle] = useState<BattleResultType | null>(null);
  const [errorInfo, setErrorInfo] = useState<ApiError | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setFetchState("pending");
    setRevealed(false);
    setBattle(null);
    setErrorInfo(null);

    fetch(`/api/battle/${encodeURIComponent(matchup)}`)
      .then(async (res) => {
        const body = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setErrorInfo(body as ApiError);
          setFetchState("error");
          return;
        }
        setBattle(body.battle as BattleResultType);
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
  }, [matchup]);

  const onLoaderFinished = useCallback(() => setRevealed(true), []);

  const showLoader = !revealed;
  const showError = revealed && fetchState === "error";
  const showResult = revealed && fetchState === "ok" && battle;

  return (
    <div className="noise flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {showLoader && (
          <div className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
            <p className="mb-8 text-center font-mono text-sm text-dim">
              Battling <span className="text-signal-green">{matchup.replace("-vs-", " vs ")}</span>
              &hellip;
            </p>
            <AnalysisLoader
              username={matchup}
              ready={fetchState !== "pending"}
              failed={fetchState === "error"}
              onFinished={onLoaderFinished}
            />
          </div>
        )}

        {showError && errorInfo && (
          <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
            <p className="mb-4 text-5xl">⚔️</p>
            <h1 className="text-balance font-mono text-2xl font-bold text-foreground sm:text-3xl">
              {errorInfo.message}
            </h1>
            {errorInfo.submessage && (
              <p className="mt-3 text-balance text-muted">{errorInfo.submessage}</p>
            )}
            <Link href="/battle" className="btn-primary mt-8">
              TRY ANOTHER MATCHUP
            </Link>
          </div>
        )}

        {showResult && battle && (
          <div className="px-5 py-12 sm:py-16">
            <BattleResult battle={battle} />
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

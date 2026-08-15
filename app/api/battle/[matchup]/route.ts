import { NextRequest, NextResponse } from "next/server";
import {
  fetchGithubProfile,
  isValidGithubUsername,
  GithubNotFoundError,
  GithubRateLimitError,
  GithubNetworkError,
} from "@/lib/github";
import { generateAnalysis } from "@/lib/report-generator";
import { computeBattle } from "@/lib/battle";

export const runtime = "nodejs";

function parseMatchup(matchup: string): [string, string] | null {
  const decoded = decodeURIComponent(matchup);
  const idx = decoded.indexOf("-vs-");
  if (idx === -1) return null;
  const a = decoded.slice(0, idx);
  const b = decoded.slice(idx + 4);
  if (!a || !b) return null;
  return [a, b];
}

export async function GET(
  req: NextRequest,
  { params }: { params: { matchup: string } }
) {
  const parsed = parseMatchup(params.matchup ?? "");

  if (!parsed) {
    return NextResponse.json(
      {
        error: "INVALID_MATCHUP",
        message: "That's not a battle. That's just a typo.",
        submessage: "Use the format username-vs-username.",
      },
      { status: 400 }
    );
  }

  const [userA, userB] = parsed;

  if (!isValidGithubUsername(userA) || !isValidGithubUsername(userB)) {
    return NextResponse.json(
      {
        error: "INVALID_USERNAME",
        message: "One of these usernames isn't real. Suspicious.",
      },
      { status: 400 }
    );
  }

  try {
    const [bundleA, bundleB] = await Promise.all([
      fetchGithubProfile(userA),
      fetchGithubProfile(userB),
    ]);

    const analysisA = generateAnalysis(bundleA);
    const analysisB = generateAnalysis(bundleB);
    const battle = computeBattle(analysisA, analysisB);

    return NextResponse.json({ ok: true, battle, a: analysisA, b: analysisB });
  } catch (err) {
    if (err instanceof GithubNotFoundError) {
      return NextResponse.json(
        {
          error: "NOT_FOUND",
          message: "One of these developers couldn't be found.",
          submessage: "Maybe they finally escaped GitHub.",
        },
        { status: 404 }
      );
    }
    if (err instanceof GithubRateLimitError) {
      return NextResponse.json(
        {
          error: "RATE_LIMITED",
          message: "GitHub is tired.",
          submessage: "Even GitHub needs a coffee break. Try again shortly.",
          resetAt: err.resetAt?.toISOString() ?? null,
        },
        { status: 429 }
      );
    }
    if (err instanceof GithubNetworkError) {
      return NextResponse.json(
        {
          error: "NETWORK_ERROR",
          message: "The internet has entered production.",
          submessage: "GitHub isn't talking to us right now.",
        },
        { status: 502 }
      );
    }
    return NextResponse.json(
      {
        error: "UNKNOWN",
        message: "The battle was interrupted by forces beyond DEVIL's control.",
      },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import {
  fetchGithubProfile,
  isValidGithubUsername,
  GithubNotFoundError,
  GithubRateLimitError,
  GithubNetworkError,
} from "@/lib/github";
import { generateAnalysis } from "@/lib/report-generator";

export const runtime = "nodejs";

const RESERVED_USERNAMES: Record<string, string> = {
  admin: "Nice try. This isn't your server room.",
  root: "Access denied. Sudo won't save you here.",
  test: "This is not a drill. Or is it?",
  developer: "Bold. Generic. We respect it.",
};

export async function GET(
  req: NextRequest,
  { params }: { params: { username: string } }
) {
  const usernameRaw = decodeURIComponent(params.username ?? "").trim();

  if (!usernameRaw || !isValidGithubUsername(usernameRaw)) {
    return NextResponse.json(
      {
        error: "INVALID_USERNAME",
        message: "That's not a GitHub username. That's a keyboard accident.",
      },
      { status: 400 }
    );
  }

  const easterEgg = RESERVED_USERNAMES[usernameRaw.toLowerCase()] ?? null;

  try {
    const bundle = await fetchGithubProfile(usernameRaw);
    const analysis = generateAnalysis(bundle);

    const runtimeEasterEggs: string[] = [];
    if (easterEgg) runtimeEasterEggs.push(easterEgg);
    if (
      analysis.profile.raw.recentPushEvents === 0 &&
      analysis.profile.raw.repoCount <= 2
    ) {
      runtimeEasterEggs.push(
        "Your GitHub is so quiet we thought it was archived."
      );
    }
    if (analysis.profile.metrics.githubActivity >= 95) {
      runtimeEasterEggs.push("Please touch grass.");
    }

    return NextResponse.json({
      ok: true,
      easterEggs: runtimeEasterEggs,
      analysis,
    });
  } catch (err) {
    if (err instanceof GithubNotFoundError) {
      return NextResponse.json(
        {
          error: "NOT_FOUND",
          message: "404: Developer not found.",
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
          submessage: "GitHub isn't talking to us. Honestly, we respect the boundary.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        error: "UNKNOWN",
        message: "Something broke in a way we didn't anticipate.",
        submessage: "Very on-brand, honestly.",
      },
      { status: 500 }
    );
  }
}

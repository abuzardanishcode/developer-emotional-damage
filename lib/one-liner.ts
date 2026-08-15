import type { DeveloperProfile } from "./scoring";
import { seededPick } from "./prng";
import { ONE_LINERS, type OneLinerContext } from "@/data/one-liners";

function fill(template: string, ctx: Record<string, number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    key in ctx ? String(ctx[key]) : `{${key}}`
  );
}

export function computeOneLiner(profile: DeveloperProfile): string {
  const { raw, languages, seed } = profile;

  const ctx: OneLinerContext = {
    repoCount: raw.repoCount,
    finishedCount: Math.max(0, raw.ownRepoCount - raw.staleRepoCount),
    staleCount: raw.staleRepoCount,
    langCount: languages.length,
    daysSinceCommit: raw.mostActiveRepo
      ? Math.floor(
          (Date.now() - new Date(raw.mostActiveRepo.pushed_at).getTime()) /
            (1000 * 60 * 60 * 24)
        )
      : 999,
    activeCount: raw.reposUpdatedLast30,
  };

  const applicable = ONE_LINERS.filter((t) => t.when(ctx));
  const pool = applicable.length > 0 ? applicable : ONE_LINERS;
  const chosen = seededPick(pool, seed, "one-liner");

  return fill(chosen.template, ctx as unknown as Record<string, number>);
}

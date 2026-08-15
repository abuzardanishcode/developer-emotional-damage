import type { DeveloperProfile } from "./scoring";

export interface DeveloperAgeResult {
  age: number;
  label: string;
}

const LEGACY_LANGUAGES = new Set([
  "PHP",
  "Java",
  "C",
  "C++",
  "Perl",
  "Visual Basic",
  "COBOL",
  "Fortran",
  "ASP",
  "Objective-C",
]);

function bandLabel(age: number, hasLegacyLanguage: boolean): string {
  if (age < 25) return "Junior energy detected.";
  if (age < 41) return "Stable developer.";
  if (age < 59) return "You've seen things.";
  if (age < 81) return "Legacy survivor.";
  return hasLegacyLanguage
    ? "Please stop maintaining PHP 5."
    : "You predate JavaScript frameworks. All of them.";
}

export function computeDeveloperAge(profile: DeveloperProfile): DeveloperAgeResult {
  const { raw, languages, seed } = profile;
  const hasLegacy = languages.some((l) => LEGACY_LANGUAGES.has(l.language));

  const jitter = ((seed % 1000) / 1000 - 0.5) * 6;
  const raw_age =
    16 +
    raw.accountAgeYears * 2.4 +
    raw.veryStaleRepoCount * 1.8 +
    Math.min(raw.ownRepoCount, 40) * 0.35 +
    (hasLegacy ? 6 : 0) +
    jitter;

  const age = Math.max(16, Math.min(99, Math.round(raw_age)));

  return { age, label: bandLabel(age, hasLegacy) };
}

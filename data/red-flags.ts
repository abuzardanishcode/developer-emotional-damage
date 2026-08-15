export const SUSPICIOUS_REPO_NAMES = [
  "new-project",
  "newproject",
  "untitled",
  "untitled-1",
  "test",
  "test-repo",
  "testing",
  "myproject",
  "my-project",
  "temp",
  "sandbox",
  "playground",
  "asdf",
  "project",
];

export interface RedFlagLevelEntry {
  emoji: string;
  label: string;
  line: string;
}

export const RED_FLAG_LEVELS: RedFlagLevelEntry[] = [
  { emoji: "🚩", label: "MILD", line: "Barely a red flag. More of a pale pink flag." },
  { emoji: "🚩🚩", label: "NOTABLE", line: "A recruiter would raise an eyebrow. Just one." },
  { emoji: "🚩🚩🚩", label: "SEVERE", line: "HR should probably know about this." },
  { emoji: "🚨🚨🚨", label: "EXTREME", line: "HR SHOULD PROBABLY KNOW ABOUT THIS." },
];

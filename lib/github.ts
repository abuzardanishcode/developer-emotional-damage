const GITHUB_API = "https://api.github.com";

export class GithubNotFoundError extends Error {
  constructor(username: string) {
    super(`GitHub user "${username}" not found`);
    this.name = "GithubNotFoundError";
  }
}

export class GithubRateLimitError extends Error {
  resetAt?: Date;
  constructor(resetAt?: Date) {
    super("GitHub API rate limit exceeded");
    this.name = "GithubRateLimitError";
    this.resetAt = resetAt;
  }
}

export class GithubNetworkError extends Error {
  constructor(cause?: unknown) {
    super("Network error while contacting GitHub");
    this.name = "GithubNetworkError";
    if (cause instanceof Error) this.cause = cause;
  }
}

export interface GithubUser {
  login: string;
  id: number;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  html_url: string;
  public_repos: number;
  public_gists: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  language: string | null;
  size: number;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  has_readme?: boolean;
}

export interface GithubEvent {
  type: string;
  created_at: string;
  payload?: {
    commits?: { sha: string; message: string }[];
  };
}

export interface CommitSample {
  message: string;
  createdAt: string;
}

/** Pulls commit messages out of already-fetched PushEvents — no extra requests. */
export function extractCommitSamples(events: GithubEvent[]): CommitSample[] {
  const samples: CommitSample[] = [];
  for (const event of events) {
    if (event.type !== "PushEvent") continue;
    const commits = event.payload?.commits ?? [];
    for (const c of commits) {
      if (c.message) samples.push({ message: c.message, createdAt: event.created_at });
    }
  }
  return samples;
}

export interface GithubProfileBundle {
  user: GithubUser;
  repos: GithubRepo[];
  events: GithubEvent[];
  fetchedAt: string;
}

function authHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "devil-dashboard",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function githubFetch(path: string): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(`${GITHUB_API}${path}`, {
      headers: authHeaders(),
      next: { revalidate: 1800 },
    });
  } catch (err) {
    throw new GithubNetworkError(err);
  }

  if (res.status === 403 || res.status === 429) {
    const remaining = res.headers.get("x-ratelimit-remaining");
    if (remaining === "0") {
      const resetHeader = res.headers.get("x-ratelimit-reset");
      const resetAt = resetHeader
        ? new Date(Number(resetHeader) * 1000)
        : undefined;
      throw new GithubRateLimitError(resetAt);
    }
  }

  return res;
}

const USERNAME_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/;

export function isValidGithubUsername(username: string): boolean {
  return USERNAME_PATTERN.test(username.trim());
}

export async function fetchGithubProfile(
  usernameRaw: string
): Promise<GithubProfileBundle> {
  const username = usernameRaw.trim();

  if (!isValidGithubUsername(username)) {
    throw new GithubNotFoundError(username);
  }

  const userRes = await githubFetch(`/users/${encodeURIComponent(username)}`);

  if (userRes.status === 404) {
    throw new GithubNotFoundError(username);
  }
  if (!userRes.ok) {
    throw new GithubNetworkError(
      new Error(`GitHub responded with ${userRes.status}`)
    );
  }

  const user: GithubUser = await userRes.json();

  const [reposRes, eventsRes] = await Promise.all([
    githubFetch(
      `/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed&type=owner`
    ),
    githubFetch(
      `/users/${encodeURIComponent(username)}/events/public?per_page=100`
    ),
  ]);

  const repos: GithubRepo[] = reposRes.ok ? await reposRes.json() : [];
  const events: GithubEvent[] = eventsRes.ok ? await eventsRes.json() : [];

  return {
    user,
    repos: Array.isArray(repos) ? repos : [],
    events: Array.isArray(events) ? events : [],
    fetchedAt: new Date().toISOString(),
  };
}

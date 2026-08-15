import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://devil.dev";
  return [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/analyze`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/battle`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/red-flags`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/dating`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/graveyard`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/leaderboard`, changeFrequency: "daily", priority: 0.6 },
    { url: `${base}/about`, changeFrequency: "monthly", priority: 0.4 },
  ];
}

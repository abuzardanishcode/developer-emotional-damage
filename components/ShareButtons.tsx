"use client";

import { useState, type RefObject } from "react";

export default function ShareButtons({
  cardRef,
  username,
}: {
  cardRef: RefObject<HTMLDivElement>;
  username: string;
}) {
  const [copyLabel, setCopyLabel] = useState("COPY LINK");
  const [downloadLabel, setDownloadLabel] = useState("DOWNLOAD CARD");
  const [shareLabel, setShareLabel] = useState("SHARE");

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/analyze/${username}`
      : `https://devil.dev/analyze/${username}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopyLabel("COPIED ✓");
    } catch {
      setCopyLabel("COPY FAILED");
    }
    setTimeout(() => setCopyLabel("COPY LINK"), 1800);
  }

  async function handleDownload() {
    if (!cardRef.current) return;
    setDownloadLabel("RENDERING…");
    try {
      const { toPng } = await import("html-to-image");
      const dataUrl = await toPng(cardRef.current, {
        pixelRatio: 3,
        cacheBust: true,
      });
      const link = document.createElement("a");
      link.download = `devil-report-${username}.png`;
      link.href = dataUrl;
      link.click();
      setDownloadLabel("DOWNLOADED ✓");
    } catch {
      setDownloadLabel("FAILED — TRY AGAIN");
    }
    setTimeout(() => setDownloadLabel("DOWNLOAD CARD"), 2000);
  }

  async function handleShare() {
    const shareData = {
      title: "DEVIL — Developer Emotional Damage Report",
      text: `I just found out how emotionally damaged I am as a developer. Check your own on DEVIL.`,
      url: shareUrl,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        /* user cancelled */
      }
      return;
    }
    await handleCopy();
    setShareLabel("LINK COPIED ✓");
    setTimeout(() => setShareLabel("SHARE"), 1800);
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button onClick={handleCopy} className="btn-secondary flex-1">
        {copyLabel}
      </button>
      <button onClick={handleDownload} className="btn-secondary flex-1">
        {downloadLabel}
      </button>
      <button onClick={handleShare} className="btn-primary flex-1">
        {shareLabel} 💀
      </button>
    </div>
  );
}

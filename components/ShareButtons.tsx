"use client";

import { useState } from "react";
import { renderReportCardCanvas, canvasToBlob } from "@/lib/canvas-report";
import type { AnalysisResult } from "@/lib/report-generator";

export default function ShareButtons({
  result,
  username,
}: {
  result: AnalysisResult;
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
    setDownloadLabel("RENDERING…");
    try {
      const canvas = await renderReportCardCanvas(result);
      const blob = await canvasToBlob(canvas);
      if (!blob) throw new Error("no blob");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = `devil-report-${username}.png`;
      link.href = url;
      link.click();
      URL.revokeObjectURL(url);
      setDownloadLabel("DOWNLOADED ✓");
    } catch {
      setDownloadLabel("FAILED — TRY AGAIN");
    }
    setTimeout(() => setDownloadLabel("DOWNLOAD CARD"), 2000);
  }

  async function handleShare() {
    setShareLabel("PREPARING…");
    const shareData: ShareData = {
      title: "DEVIL — Developer Emotional Damage Report",
      text: "I just found out how emotionally damaged I am as a developer. Check your own on DEVIL.",
      url: shareUrl,
    };

    try {
      const canvas = await renderReportCardCanvas(result);
      const blob = await canvasToBlob(canvas);
      if (blob) {
        const file = new File([blob], `devil-report-${username}.png`, {
          type: "image/png",
        });
        if (navigator.canShare?.({ files: [file] })) {
          shareData.files = [file];
        }
      }
    } catch {
      /* fall back to link-only share below */
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setShareLabel("SHARE");
        return;
      } catch {
        setShareLabel("SHARE");
        return;
      }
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

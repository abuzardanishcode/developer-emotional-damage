"use client";

import { useState } from "react";
import { canvasToBlob } from "@/lib/canvas-kit";

export default function ShareButtons({
  renderCanvas,
  filename,
  shareTitle,
  shareText,
  shareUrl,
}: {
  renderCanvas: () => Promise<HTMLCanvasElement>;
  filename: string;
  shareTitle: string;
  shareText: string;
  shareUrl?: string;
}) {
  const [copyLabel, setCopyLabel] = useState("COPY LINK");
  const [downloadLabel, setDownloadLabel] = useState("DOWNLOAD CARD");
  const [shareLabel, setShareLabel] = useState("SHARE");

  const resolvedUrl =
    shareUrl ??
    (typeof window !== "undefined" ? window.location.href : "https://devil.dev");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setCopyLabel("COPIED ✓");
    } catch {
      setCopyLabel("COPY FAILED");
    }
    setTimeout(() => setCopyLabel("COPY LINK"), 1800);
  }

  async function handleDownload() {
    setDownloadLabel("RENDERING…");
    try {
      const canvas = await renderCanvas();
      const blob = await canvasToBlob(canvas);
      if (!blob) throw new Error("no blob");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = filename;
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
      title: shareTitle,
      text: shareText,
      url: resolvedUrl,
    };

    try {
      const canvas = await renderCanvas();
      const blob = await canvasToBlob(canvas);
      if (blob) {
        const file = new File([blob], filename, { type: "image/png" });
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
      } catch {
        /* user cancelled */
      }
      setShareLabel("SHARE");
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

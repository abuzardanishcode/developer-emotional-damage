// Shared Canvas 2D drawing primitives for every shareable DEVIL card.
//
// Cards used to be captured from live DOM via html-to-image (DOM -> SVG
// foreignObject -> canvas). That pipeline reproducibly rendered content
// squashed into roughly the left half of the frame — independent of page
// position, aspect-ratio, flexbox, or DPI, none of which fixed it in
// isolation. Drawing straight onto a <canvas> sidesteps DOM/SVG
// serialization entirely, so every card (report, red flags, dating,
// battle) is built with these primitives instead.

export const CARD_W = 380;
export const CARD_H = 676;
export const CARD_PAD = 24;

export const COLOR = {
  bgTop: "#0f1f16",
  bgBottom: "#050505",
  border: "#232323",
  foreground: "#f2f2f2",
  muted: "#8a8a8a",
  dim: "#6b6b6b",
  green: "#39ff88",
  red: "#ff4d4d",
  amber: "#ffb84d",
  blue: "#4da3ff",
  track: "#2a2a2a",
  panel: "#0d0d0d",
};

export const FONT = `"JetBrains Mono", "Courier New", monospace`;

export function healthColor(score: number): string {
  if (score >= 70) return COLOR.green;
  if (score >= 40) return COLOR.amber;
  return COLOR.red;
}

export function tierColor(tier: string): string {
  if (tier === "EXTREME" || tier === "HIGH") return COLOR.red;
  if (tier === "MEDIUM") return COLOR.amber;
  return COLOR.green;
}

export function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function setLetterSpacing(ctx: CanvasRenderingContext2D, px: number) {
  const c = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
  if ("letterSpacing" in ctx) c.letterSpacing = `${px}px`;
}

export function drawLabel(
  ctx: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  opts: { align?: CanvasTextAlign; color?: string; size?: number } = {}
) {
  ctx.textBaseline = "top";
  ctx.textAlign = opts.align ?? "left";
  ctx.fillStyle = opts.color ?? COLOR.dim;
  ctx.font = `${opts.size ?? 9}px ${FONT}`;
  setLetterSpacing(ctx, 1);
  ctx.fillText(str.toUpperCase(), x, y);
  setLetterSpacing(ctx, 0);
}

export function drawText(
  ctx: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  opts: {
    align?: CanvasTextAlign;
    color?: string;
    size?: number;
    weight?: string;
    italic?: boolean;
    maxWidth?: number;
  } = {}
) {
  ctx.textBaseline = "top";
  ctx.textAlign = opts.align ?? "left";
  ctx.fillStyle = opts.color ?? COLOR.foreground;
  const style = opts.italic ? "italic " : "";
  ctx.font = `${style}${opts.weight ?? "700"} ${opts.size ?? 14}px ${FONT}`;
  let out = str;
  if (opts.maxWidth) {
    while (ctx.measureText(out).width > opts.maxWidth && out.length > 1) {
      out = out.slice(0, -1);
    }
    if (out !== str) out = out.slice(0, -1) + "…";
  }
  ctx.fillText(out, x, y);
  return ctx.measureText(out).width;
}

export function wrapText(
  ctx: CanvasRenderingContext2D,
  str: string,
  maxWidth: number,
  size: number,
  opts: { italic?: boolean; weight?: string } = {}
): string[] {
  const style = opts.italic ? "italic " : "";
  ctx.font = `${style}${opts.weight ?? "400"} ${size}px ${FONT}`;
  const words = str.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const candidate = line ? `${line} ${w}` : w;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = w;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function drawMiniBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  pct: number,
  color: string
) {
  roundedRectPath(ctx, x, y, w, h, h / 2);
  ctx.fillStyle = COLOR.track;
  ctx.fill();
  const fillW = Math.max(h, (w * Math.min(100, Math.max(0, pct))) / 100);
  roundedRectPath(ctx, x, y, fillW, h, h / 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export async function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function createCardCanvas(scale = 3): {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
} {
  const canvas = document.createElement("canvas");
  canvas.width = CARD_W * scale;
  canvas.height = CARD_H * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);
  return { canvas, ctx };
}

export function drawCardBackground(
  ctx: CanvasRenderingContext2D,
  w = CARD_W,
  h = CARD_H
) {
  roundedRectPath(ctx, 0.5, 0.5, w - 1, h - 1, 12);
  ctx.save();
  ctx.clip();

  const grad = ctx.createRadialGradient(w * 0.2, 0, 0, w * 0.2, 0, h * 0.68);
  grad.addColorStop(0, COLOR.bgTop);
  grad.addColorStop(0.55, COLOR.bgBottom);
  grad.addColorStop(1, COLOR.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= w; gx += 24) {
    ctx.beginPath();
    ctx.moveTo(gx + 0.5, 0);
    ctx.lineTo(gx + 0.5, h);
    ctx.stroke();
  }
  for (let gy = 0; gy <= h; gy += 24) {
    ctx.beginPath();
    ctx.moveTo(0, gy + 0.5);
    ctx.lineTo(w, gy + 0.5);
    ctx.stroke();
  }
  // caller must ctx.restore() when done drawing clipped content
}

export function drawCardBorder(
  ctx: CanvasRenderingContext2D,
  w = CARD_W,
  h = CARD_H
) {
  ctx.strokeStyle = COLOR.border;
  ctx.lineWidth = 1;
  roundedRectPath(ctx, 0.5, 0.5, w - 1, h - 1, 12);
  ctx.stroke();
}

export function drawFooter(
  ctx: CanvasRenderingContext2D,
  username: string,
  w = CARD_W,
  h = CARD_H
) {
  const left = CARD_PAD;
  const right = w - CARD_PAD;
  const footerY = h - CARD_PAD - 12;
  ctx.strokeStyle = COLOR.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(left, footerY - 12);
  ctx.lineTo(right, footerY - 12);
  ctx.stroke();
  drawText(ctx, "devil.dev", left, footerY, {
    size: 9,
    weight: "400",
    color: "#5a5a5a",
  });
  drawText(ctx, `github.com/${username}`, right, footerY, {
    size: 9,
    weight: "400",
    color: "#5a5a5a",
    align: "right",
    maxWidth: 200,
  });
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
}

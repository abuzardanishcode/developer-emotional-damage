import type { AnalysisResult } from "./report-generator";

// The report card export used to go through html-to-image (DOM -> SVG
// foreignObject -> canvas). That pipeline turned out to render this card's
// content squashed into roughly the left half of the frame — a reproducible
// foreignObject layout bug independent of flexbox, aspect-ratio, or DPI,
// none of which fixed it when tried in isolation. Drawing directly onto a
// <canvas> sidesteps DOM/SVG serialization entirely, so it can't recur.

const W = 380;
const H = 676;
const PAD = 24;

const COLOR = {
  bgTop: "#0f1f16",
  bgBottom: "#050505",
  border: "#232323",
  foreground: "#f2f2f2",
  muted: "#8a8a8a",
  dim: "#6b6b6b",
  green: "#39ff88",
  red: "#ff4d4d",
  amber: "#ffb84d",
  track: "#2a2a2a",
  panel: "#0d0d0d",
};

const FONT = `"JetBrains Mono", "Courier New", monospace`;

function healthColor(score: number): string {
  if (score >= 70) return COLOR.green;
  if (score >= 40) return COLOR.amber;
  return COLOR.red;
}

function tierColor(tier: string): string {
  if (tier === "EXTREME" || tier === "HIGH") return COLOR.red;
  if (tier === "MEDIUM") return COLOR.amber;
  return COLOR.green;
}

function roundedRectPath(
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

function label(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  opts: { align?: CanvasTextAlign; color?: string; size?: number } = {}
) {
  ctx.textBaseline = "top";
  ctx.textAlign = opts.align ?? "left";
  ctx.fillStyle = opts.color ?? COLOR.dim;
  ctx.font = `${opts.size ?? 9}px ${FONT}`;
  setLetterSpacing(ctx, 1);
  ctx.fillText(text.toUpperCase(), x, y);
  setLetterSpacing(ctx, 0);
}

function text(
  ctx: CanvasRenderingContext2D,
  str: string,
  x: number,
  y: number,
  opts: {
    align?: CanvasTextAlign;
    color?: string;
    size?: number;
    weight?: string;
    maxWidth?: number;
  } = {}
) {
  ctx.textBaseline = "top";
  ctx.textAlign = opts.align ?? "left";
  ctx.fillStyle = opts.color ?? COLOR.foreground;
  ctx.font = `${opts.weight ?? "700"} ${opts.size ?? 14}px ${FONT}`;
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

function wrapText(
  ctx: CanvasRenderingContext2D,
  str: string,
  maxWidth: number,
  size: number
): string[] {
  ctx.font = `italic 400 ${size}px ${FONT}`;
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

function miniBar(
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

async function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function renderReportCardCanvas(
  result: AnalysisResult
): Promise<HTMLCanvasElement> {
  const { profile, personality, skills, aiDependencyTier, mostRidiculousStat } =
    result;
  const health = profile.metrics.developerHealth;
  const grade = profile.grade;
  const hColor = healthColor(health);

  const scale = 3;
  const canvas = document.createElement("canvas");
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale, scale);

  const avatar = await loadImage(result.avatarUrl);

  // --- background + clip to rounded card ---
  roundedRectPath(ctx, 0.5, 0.5, W - 1, H - 1, 12);
  ctx.save();
  ctx.clip();

  const grad = ctx.createRadialGradient(76, 0, 0, 76, 0, 460);
  grad.addColorStop(0, COLOR.bgTop);
  grad.addColorStop(0.55, COLOR.bgBottom);
  grad.addColorStop(1, COLOR.bgBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = "rgba(255,255,255,0.06)";
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= W; gx += 24) {
    ctx.beginPath();
    ctx.moveTo(gx + 0.5, 0);
    ctx.lineTo(gx + 0.5, H);
    ctx.stroke();
  }
  for (let gy = 0; gy <= H; gy += 24) {
    ctx.beginPath();
    ctx.moveTo(0, gy + 0.5);
    ctx.lineTo(W, gy + 0.5);
    ctx.stroke();
  }

  let y = PAD;
  const left = PAD;
  const right = W - PAD;

  // --- header ---
  text(ctx, "DEVIL", left, y, { size: 18, weight: "800" });
  const devilWidth = ctx.measureText("DEVIL").width;
  text(ctx, "™", left + devilWidth + 2, y + 1, {
    size: 11,
    weight: "800",
    color: COLOR.green,
  });
  label(ctx, "Emotional Damage Report", left, y + 22);
  label(ctx, `${grade}-Grade`, right, y, { align: "right" });
  y += 46;

  // --- avatar + name ---
  const avatarSize = 52;
  if (avatar) {
    roundedRectPath(ctx, left, y, avatarSize, avatarSize, 10);
    ctx.save();
    ctx.clip();
    ctx.drawImage(avatar, left, y, avatarSize, avatarSize);
    ctx.restore();
    ctx.strokeStyle = COLOR.border;
    roundedRectPath(ctx, left, y, avatarSize, avatarSize, 10);
    ctx.stroke();
  } else {
    roundedRectPath(ctx, left, y, avatarSize, avatarSize, 10);
    ctx.fillStyle = COLOR.panel;
    ctx.fill();
  }
  const nameX = left + avatarSize + 12;
  const nameMaxWidth = right - nameX;
  text(ctx, result.name || `@${result.username}`, nameX, y + 6, {
    size: 14,
    weight: "700",
    maxWidth: nameMaxWidth,
  });
  text(ctx, `@${result.username}`, nameX, y + 26, {
    size: 12,
    weight: "400",
    color: COLOR.muted,
    maxWidth: nameMaxWidth,
  });
  y += avatarSize + 24;

  // --- developer health ---
  label(ctx, "Developer Health", W / 2, y, { align: "center" });
  text(ctx, `${health}%`, W / 2, y + 14, {
    size: 44,
    weight: "800",
    color: hColor,
    align: "center",
  });
  y += 90;

  // --- mini stats ---
  const barW = 130;
  const barH = 6;
  const stats: [string, number, string][] = [
    ["AI Dependency", profile.metrics.aiDependency, COLOR.red],
    ["Production Anxiety", profile.metrics.productionAnxiety, COLOR.amber],
    [mostRidiculousStat.label, mostRidiculousStat.value, COLOR.green],
  ];
  for (const [statLabel, value, color] of stats) {
    text(ctx, statLabel, left, y + 2, {
      size: 10,
      weight: "400",
      color: COLOR.muted,
      maxWidth: 150,
    });
    const pctText = `${Math.round(value)}%`;
    const pctWidth = text(ctx, pctText, right, y + 1, {
      size: 10,
      weight: "700",
      align: "right",
    });
    miniBar(ctx, right - pctWidth - 10 - barW, y + 1, barW, barH, value, color);
    y += 24;
  }
  y += 8;

  // --- personality panel ---
  const panelH = 56;
  roundedRectPath(ctx, left, y, right - left, panelH, 8);
  ctx.fillStyle = COLOR.panel;
  ctx.fill();
  ctx.strokeStyle = COLOR.border;
  ctx.lineWidth = 1;
  roundedRectPath(ctx, left, y, right - left, panelH, 8);
  ctx.stroke();
  label(ctx, "Tech Personality", left + 14, y + 12);
  text(ctx, personality.title, left + 14, y + 28, {
    size: 14,
    weight: "800",
    color: COLOR.green,
    maxWidth: right - left - 28,
  });
  y += panelH + 18;

  // --- skills ---
  for (const s of skills.slice(0, 4)) {
    text(ctx, s.label, left, y, {
      size: 10,
      weight: "400",
      color: COLOR.muted,
    });
    text(ctx, s.tier, right, y, { size: 11, weight: "400", align: "right" });
    y += 20;
  }
  text(ctx, "AI Dependency", left, y, {
    size: 10,
    weight: "400",
    color: COLOR.muted,
  });
  text(ctx, aiDependencyTier, right, y, {
    size: 10,
    weight: "800",
    align: "right",
    color: tierColor(aiDependencyTier),
  });
  y += 34;

  // --- final grade + quote ---
  label(ctx, "Final Grade", W / 2, y, { align: "center" });
  text(ctx, grade, W / 2, y + 14, {
    size: 34,
    weight: "800",
    color: hColor,
    align: "center",
  });
  y += 58;

  ctx.textBaseline = "top";
  ctx.textAlign = "center";
  ctx.fillStyle = COLOR.muted;
  const quoteLines = wrapText(ctx, `"${result.gradeComment}"`, 260, 10);
  ctx.font = `italic 400 10px ${FONT}`;
  for (const line of quoteLines) {
    ctx.fillText(line, W / 2, y);
    y += 15;
  }

  ctx.restore(); // end rounded-card clip

  // --- footer (drawn after restore so the border below sits flush) ---
  const footerY = H - PAD - 12;
  ctx.strokeStyle = COLOR.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(left, footerY - 12);
  ctx.lineTo(right, footerY - 12);
  ctx.stroke();
  text(ctx, "devil.dev", left, footerY, {
    size: 9,
    weight: "400",
    color: "#5a5a5a",
  });
  text(ctx, `github.com/${result.username}`, right, footerY, {
    size: 9,
    weight: "400",
    color: "#5a5a5a",
    align: "right",
    maxWidth: 200,
  });

  // --- outer border ---
  ctx.strokeStyle = COLOR.border;
  ctx.lineWidth = 1;
  roundedRectPath(ctx, 0.5, 0.5, W - 1, H - 1, 12);
  ctx.stroke();

  return canvas;
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
}

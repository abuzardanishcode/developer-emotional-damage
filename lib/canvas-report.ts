import type { AnalysisResult } from "./report-generator";
import {
  CARD_PAD,
  CARD_W,
  COLOR,
  createCardCanvas,
  drawCardBackground,
  drawCardBorder,
  drawFooter,
  drawLabel,
  drawMiniBar,
  drawText,
  healthColor,
  loadImage,
  roundedRectPath,
  tierColor,
  wrapText,
} from "./canvas-kit";

export { canvasToBlob } from "./canvas-kit";

export async function renderReportCardCanvas(
  result: AnalysisResult
): Promise<HTMLCanvasElement> {
  const { profile, personality, skills, aiDependencyTier, mostRidiculousStat } =
    result;
  const health = profile.metrics.developerHealth;
  const grade = profile.grade;
  const hColor = healthColor(health);

  const { canvas, ctx } = createCardCanvas();
  const avatar = await loadImage(result.avatarUrl);

  drawCardBackground(ctx);

  let y = CARD_PAD;
  const left = CARD_PAD;
  const right = CARD_W - CARD_PAD;

  // --- header ---
  drawText(ctx, "DEVIL", left, y, { size: 18, weight: "800" });
  const devilWidth = ctx.measureText("DEVIL").width;
  drawText(ctx, "™", left + devilWidth + 2, y + 1, {
    size: 11,
    weight: "800",
    color: COLOR.green,
  });
  drawLabel(ctx, "Emotional Damage Report", left, y + 22);
  drawLabel(ctx, `${grade}-Grade`, right, y, { align: "right" });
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
  drawText(ctx, result.name || `@${result.username}`, nameX, y + 6, {
    size: 14,
    weight: "700",
    maxWidth: nameMaxWidth,
  });
  drawText(ctx, `@${result.username}`, nameX, y + 26, {
    size: 12,
    weight: "400",
    color: COLOR.muted,
    maxWidth: nameMaxWidth,
  });
  y += avatarSize + 24;

  // --- developer health ---
  drawLabel(ctx, "Developer Health", CARD_W / 2, y, { align: "center" });
  drawText(ctx, `${health}%`, CARD_W / 2, y + 14, {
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
    drawText(ctx, statLabel, left, y + 2, {
      size: 10,
      weight: "400",
      color: COLOR.muted,
      maxWidth: 150,
    });
    const pctText = `${Math.round(value)}%`;
    const pctWidth = drawText(ctx, pctText, right, y + 1, {
      size: 10,
      weight: "700",
      align: "right",
    });
    drawMiniBar(ctx, right - pctWidth - 10 - barW, y + 1, barW, barH, value, color);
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
  drawLabel(ctx, "Tech Personality", left + 14, y + 12);
  drawText(ctx, personality.title, left + 14, y + 28, {
    size: 14,
    weight: "800",
    color: COLOR.green,
    maxWidth: right - left - 28,
  });
  y += panelH + 18;

  // --- skills ---
  for (const s of skills.slice(0, 4)) {
    drawText(ctx, s.label, left, y, {
      size: 10,
      weight: "400",
      color: COLOR.muted,
    });
    drawText(ctx, s.tier, right, y, { size: 11, weight: "400", align: "right" });
    y += 20;
  }
  drawText(ctx, "AI Dependency", left, y, {
    size: 10,
    weight: "400",
    color: COLOR.muted,
  });
  drawText(ctx, aiDependencyTier, right, y, {
    size: 10,
    weight: "800",
    align: "right",
    color: tierColor(aiDependencyTier),
  });
  y += 34;

  // --- final grade + quote ---
  drawLabel(ctx, "Final Grade", CARD_W / 2, y, { align: "center" });
  drawText(ctx, grade, CARD_W / 2, y + 14, {
    size: 34,
    weight: "800",
    color: hColor,
    align: "center",
  });
  y += 58;

  const quoteLines = wrapText(ctx, `"${result.gradeComment}"`, 260, 10, {
    italic: true,
  });
  for (const line of quoteLines) {
    drawText(ctx, line, CARD_W / 2, y, {
      size: 10,
      italic: true,
      weight: "400",
      color: COLOR.muted,
      align: "center",
    });
    y += 15;
  }

  ctx.restore(); // end rounded-card clip

  drawFooter(ctx, result.username);
  drawCardBorder(ctx);

  return canvas;
}

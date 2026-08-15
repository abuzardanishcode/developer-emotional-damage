import type { RedFlagsResult } from "./red-flags";
import type { DatingProfileResult } from "./dating-profile";
import type { GraveyardResult } from "./graveyard";
import type { BattleResult } from "./battle";
import {
  CARD_PAD,
  CARD_W,
  COLOR,
  createCardCanvas,
  drawCardBackground,
  drawCardBorder,
  drawFooter,
  drawLabel,
  drawText,
  loadImage,
  roundedRectPath,
  wrapText,
} from "./canvas-kit";

export { canvasToBlob } from "./canvas-kit";

interface CardIdentity {
  username: string;
  name: string | null;
  avatarUrl: string;
}

async function drawHeader(
  ctx: CanvasRenderingContext2D,
  identity: CardIdentity,
  subtitle: string
) {
  const left = CARD_PAD;
  const right = CARD_W - CARD_PAD;
  let y = CARD_PAD;

  drawText(ctx, "DEVIL", left, y, { size: 18, weight: "800" });
  const devilWidth = ctx.measureText("DEVIL").width;
  drawText(ctx, "™", left + devilWidth + 2, y + 1, {
    size: 11,
    weight: "800",
    color: COLOR.green,
  });
  drawLabel(ctx, subtitle, left, y + 22);
  y += 46;

  const avatar = await loadImage(identity.avatarUrl);
  const avatarSize = 48;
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
  drawText(ctx, identity.name || `@${identity.username}`, nameX, y + 4, {
    size: 13,
    weight: "700",
    maxWidth: right - nameX,
  });
  drawText(ctx, `@${identity.username}`, nameX, y + 22, {
    size: 11,
    weight: "400",
    color: COLOR.muted,
    maxWidth: right - nameX,
  });

  return y + avatarSize + 22;
}

export async function renderRedFlagCardCanvas(
  identity: CardIdentity,
  result: RedFlagsResult
): Promise<HTMLCanvasElement> {
  const { canvas, ctx } = createCardCanvas();
  drawCardBackground(ctx);

  const left = CARD_PAD;
  const right = CARD_W - CARD_PAD;
  let y = await drawHeader(ctx, identity, "Red Flag Report");
  y += 8;

  drawLabel(ctx, "Your Developer Red Flags", left, y);
  y += 20;

  const maxY = 560;
  const shown = result.flags.slice(0, 7);
  for (const flag of shown) {
    if (y > maxY) break;
    const lines = wrapText(ctx, flag.text, right - left - 26, 11);
    roundedRectPath(ctx, left, y, right - left, lines.length * 15 + 14, 6);
    ctx.fillStyle = COLOR.panel;
    ctx.fill();
    drawText(ctx, "🚩", left + 8, y + 7, { size: 11 });
    let ly = y + 7;
    for (const line of lines) {
      drawText(ctx, line, left + 26, ly, { size: 11, weight: "400", color: COLOR.foreground });
      ly += 15;
    }
    y += lines.length * 15 + 14 + 8;
  }
  if (result.flags.length > shown.length) {
    drawText(ctx, `+${result.flags.length - shown.length} more`, left, y, {
      size: 10,
      color: COLOR.dim,
      weight: "400",
    });
    y += 20;
  }

  const boxY = 560;
  roundedRectPath(ctx, left, boxY, right - left, 68, 8);
  ctx.strokeStyle = "rgba(255,77,77,0.35)";
  ctx.lineWidth = 1;
  ctx.stroke();
  drawLabel(ctx, "Red Flag Level", CARD_W / 2, boxY + 12, { align: "center" });
  drawText(ctx, `${result.level.emoji} ${result.level.label}`, CARD_W / 2, boxY + 26, {
    size: 16,
    weight: "800",
    color: COLOR.red,
    align: "center",
  });

  ctx.restore();
  drawFooter(ctx, identity.username);
  drawCardBorder(ctx);
  return canvas;
}

export async function renderDatingCardCanvas(
  identity: CardIdentity,
  result: DatingProfileResult
): Promise<HTMLCanvasElement> {
  const { canvas, ctx } = createCardCanvas();
  drawCardBackground(ctx);

  const left = CARD_PAD;
  const right = CARD_W - CARD_PAD;
  let y = CARD_PAD;

  drawText(ctx, "💘 DEVELOPER DATING PROFILE", CARD_W / 2, y, {
    size: 13,
    weight: "800",
    align: "center",
  });
  y += 20;
  drawText(ctx, `@${identity.username}`, CARD_W / 2, y, {
    size: 12,
    weight: "700",
    color: COLOR.green,
    align: "center",
  });
  y += 16;
  drawLabel(ctx, result.role, CARD_W / 2, y, { align: "center" });
  y += 30;

  drawLabel(ctx, "Looking For", left, y);
  y += 14;
  const lookingLines = wrapText(ctx, result.lookingFor, right - left, 11);
  for (const line of lookingLines) {
    drawText(ctx, line, left, y, { size: 11, weight: "400" });
    y += 15;
  }
  y += 12;

  const colW = (right - left - 16) / 2;
  const greenX = left;
  const redX = left + colW + 16;
  drawLabel(ctx, "Green Flags", greenX, y, { color: COLOR.green });
  drawLabel(ctx, "Red Flags", redX, y, { color: COLOR.red });
  y += 16;
  const rows = Math.max(result.greenFlags.length, result.redFlags.length);
  const lineH = 13;
  for (let i = 0; i < rows; i++) {
    const greenLines = result.greenFlags[i]
      ? wrapText(ctx, `✓ ${result.greenFlags[i]}`, colW, 9.5)
      : [];
    const redLines = result.redFlags[i]
      ? wrapText(ctx, `🚩 ${result.redFlags[i]}`, colW, 9.5)
      : [];
    greenLines.forEach((line, li) =>
      drawText(ctx, line, greenX, y + li * lineH, { size: 9.5, weight: "400" })
    );
    redLines.forEach((line, li) =>
      drawText(ctx, line, redX, y + li * lineH, { size: 9.5, weight: "400" })
    );
    y += Math.max(greenLines.length, redLines.length, 1) * lineH + 4;
  }
  y += 12;

  roundedRectPath(ctx, left, y, right - left, 44, 8);
  ctx.fillStyle = COLOR.panel;
  ctx.fill();
  drawLabel(ctx, "Love Language", left + 12, y + 8);
  drawText(ctx, result.loveLanguage, left + 12, y + 22, {
    size: 12,
    weight: "800",
    color: COLOR.green,
  });
  y += 44 + 10;

  roundedRectPath(ctx, left, y, right - left, 44, 8);
  ctx.fillStyle = COLOR.panel;
  ctx.fill();
  drawLabel(ctx, "Biggest Turn-Off", left + 12, y + 8);
  drawText(ctx, result.biggestTurnOff, left + 12, y + 22, {
    size: 11,
    weight: "700",
    color: COLOR.red,
    maxWidth: right - left - 24,
  });
  y += 44 + 14;

  drawLabel(ctx, "Relationship Status", CARD_W / 2, y, { align: "center" });
  y += 15;
  const statusLines = wrapText(ctx, result.relationshipStatusLine, 300, 11, { italic: true });
  for (const line of statusLines) {
    drawText(ctx, line, CARD_W / 2, y, {
      size: 11,
      italic: true,
      weight: "400",
      color: COLOR.muted,
      align: "center",
    });
    y += 15;
  }

  ctx.restore();
  drawFooter(ctx, identity.username);
  drawCardBorder(ctx);
  return canvas;
}

export async function renderBattleCardCanvas(
  battle: BattleResult
): Promise<HTMLCanvasElement> {
  const { canvas, ctx } = createCardCanvas();
  drawCardBackground(ctx);

  const left = CARD_PAD;
  const right = CARD_W - CARD_PAD;
  const mid = CARD_W / 2;
  let y = CARD_PAD;

  drawText(ctx, "DEVIL", CARD_W / 2, y, { size: 16, weight: "800", align: "center" });
  y += 18;
  drawLabel(ctx, "Developer Battle", CARD_W / 2, y, { align: "center" });
  y += 28;

  const [avatarA, avatarB] = await Promise.all([
    loadImage(battle.a.avatarUrl),
    loadImage(battle.b.avatarUrl),
  ]);
  const avatarSize = 44;
  const drawAvatar = (img: HTMLImageElement | null, cx: number) => {
    const x = cx - avatarSize / 2;
    roundedRectPath(ctx, x, y, avatarSize, avatarSize, 10);
    if (img) {
      ctx.save();
      ctx.clip();
      ctx.drawImage(img, x, y, avatarSize, avatarSize);
      ctx.restore();
    } else {
      ctx.fillStyle = COLOR.panel;
      ctx.fill();
    }
    ctx.strokeStyle = COLOR.border;
    roundedRectPath(ctx, x, y, avatarSize, avatarSize, 10);
    ctx.stroke();
  };
  drawAvatar(avatarA, mid - 70);
  drawAvatar(avatarB, mid + 70);
  drawText(ctx, `@${battle.a.username}`, mid - 70, y + avatarSize + 4, {
    size: 10.5,
    weight: "700",
    align: "center",
    color: battle.winner === "a" ? COLOR.green : COLOR.foreground,
    maxWidth: 110,
  });
  drawText(ctx, `@${battle.b.username}`, mid + 70, y + avatarSize + 4, {
    size: 10.5,
    weight: "700",
    align: "center",
    color: battle.winner === "b" ? COLOR.green : COLOR.foreground,
    maxWidth: 110,
  });
  drawText(ctx, "VS", mid, y + avatarSize / 2 - 6, {
    size: 11,
    weight: "800",
    align: "center",
    color: COLOR.dim,
  });
  y += avatarSize + 26;

  for (const row of battle.rows) {
    drawLabel(ctx, row.label, mid, y, { align: "center", size: 8 });
    y += 12;
    drawText(ctx, `${row.aValue}${row.suffix}`, mid - 40, y, {
      size: 13,
      weight: "800",
      align: "right",
      color: row.winner === "a" ? COLOR.green : COLOR.muted,
    });
    drawText(ctx, `${row.bValue}${row.suffix}`, mid + 40, y, {
      size: 13,
      weight: "800",
      align: "left",
      color: row.winner === "b" ? COLOR.green : COLOR.muted,
    });
    y += 22;
  }

  y += 6;
  roundedRectPath(ctx, left, y, right - left, 96, 8);
  ctx.fillStyle = COLOR.panel;
  ctx.fill();
  ctx.strokeStyle = COLOR.border;
  ctx.lineWidth = 1;
  roundedRectPath(ctx, left, y, right - left, 96, 8);
  ctx.stroke();

  drawLabel(ctx, "Winner", CARD_W / 2, y + 10, { align: "center" });
  const winnerName =
    battle.winner === "draw"
      ? "DRAW"
      : `🏆 @${battle.winner === "a" ? battle.a.username : battle.b.username}`;
  drawText(ctx, winnerName, CARD_W / 2, y + 24, {
    size: 16,
    weight: "800",
    color: COLOR.green,
    align: "center",
  });
  const roastLines = wrapText(ctx, `"${battle.winnerLine}"`, right - left - 20, 10, {
    italic: true,
  });
  let ly = y + 50;
  for (const line of roastLines.slice(0, 3)) {
    drawText(ctx, line, CARD_W / 2, ly, {
      size: 10,
      italic: true,
      weight: "400",
      color: COLOR.muted,
      align: "center",
    });
    ly += 14;
  }

  ctx.restore();
  drawCardBorder(ctx);
  return canvas;
}

export async function renderGraveyardCardCanvas(
  identity: CardIdentity,
  graveyard: GraveyardResult
): Promise<HTMLCanvasElement> {
  const { canvas, ctx } = createCardCanvas();
  drawCardBackground(ctx);

  const left = CARD_PAD;
  const right = CARD_W - CARD_PAD;
  let y = await drawHeader(ctx, identity, "Project Graveyard");
  y += 12;

  drawLabel(ctx, "Your Project Graveyard", left, y);
  y += 22;

  const stats: [string, number | string][] = [
    ["Examined", graveyard.examined],
    ["Still Alive", graveyard.alive],
    ["In The Graveyard", graveyard.dead],
    ["Survival Rate", `${graveyard.survivalRate}%`],
  ];
  const statW = (right - left - 24) / 2;
  stats.forEach(([label, value], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = left + col * (statW + 24);
    const sy = y + row * 46;
    roundedRectPath(ctx, x, sy, statW, 38, 6);
    ctx.fillStyle = COLOR.panel;
    ctx.fill();
    drawLabel(ctx, String(label), x + 10, sy + 7);
    drawText(ctx, String(value), x + 10, sy + 18, {
      size: 14,
      weight: "800",
      color: COLOR.green,
    });
  });
  y += 46 * 2 + 10;

  const maxY = 590;
  for (const entry of graveyard.entries.slice(0, 5)) {
    if (y > maxY) break;
    roundedRectPath(ctx, left, y, right - left, 40, 6);
    ctx.fillStyle = COLOR.panel;
    ctx.fill();
    drawText(ctx, `🪦 ${entry.name}`, left + 10, y + 6, {
      size: 11,
      weight: "700",
      maxWidth: right - left - 20,
    });
    drawText(ctx, `${entry.status} · ${entry.daysSinceLastCommit}d ago`, left + 10, y + 21, {
      size: 9,
      weight: "400",
      color: COLOR.red,
    });
    y += 48;
  }

  ctx.restore();
  drawFooter(ctx, identity.username);
  drawCardBorder(ctx);
  return canvas;
}

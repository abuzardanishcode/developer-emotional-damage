import Link from "next/link";
import type { BattleResult as BattleResultType } from "@/lib/battle";
import ShareButtons from "@/components/ShareButtons";
import { renderBattleCardCanvas } from "@/lib/canvas-cards";

export default function BattleResult({ battle }: { battle: BattleResultType }) {
  return (
    <div className="mx-auto max-w-2xl">
      <div className="card overflow-hidden">
        <div className="border-b border-border bg-raised px-6 py-5 text-center">
          <p className="label-tag mb-4">Devil Battle</p>
          <div className="flex items-center justify-center gap-4 sm:gap-8">
            <div className="flex flex-1 flex-col items-center gap-2">
              <img
                src={battle.a.avatarUrl}
                alt={battle.a.username}
                width={56}
                height={56}
                className={`h-14 w-14 rounded-lg border ${
                  battle.winner === "a" ? "border-signal-green" : "border-border"
                }`}
              />
              <p className="truncate font-mono text-sm font-bold text-foreground">
                @{battle.a.username}
              </p>
            </div>
            <p className="font-mono text-xs font-bold text-dim">VS</p>
            <div className="flex flex-1 flex-col items-center gap-2">
              <img
                src={battle.b.avatarUrl}
                alt={battle.b.username}
                width={56}
                height={56}
                className={`h-14 w-14 rounded-lg border ${
                  battle.winner === "b" ? "border-signal-green" : "border-border"
                }`}
              />
              <p className="truncate font-mono text-sm font-bold text-foreground">
                @{battle.b.username}
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-border">
          {battle.rows.map((row) => (
            <div
              key={row.key}
              className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-6 py-3"
            >
              <p
                className={`text-right font-mono text-lg font-extrabold ${
                  row.winner === "a" ? "text-signal-green" : "text-muted"
                }`}
              >
                {row.aValue}
                {row.suffix}
              </p>
              <p className="whitespace-nowrap text-center font-mono text-[10px] uppercase tracking-wide text-dim">
                {row.label}
              </p>
              <p
                className={`text-left font-mono text-lg font-extrabold ${
                  row.winner === "b" ? "text-signal-green" : "text-muted"
                }`}
              >
                {row.bValue}
                {row.suffix}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-border bg-raised px-6 py-8 text-center">
          <p className="label-tag mb-2">Winner</p>
          <p className="font-mono text-2xl font-extrabold text-signal-green sm:text-3xl">
            {battle.winner === "draw"
              ? "DRAW"
              : `🏆 @${battle.winner === "a" ? battle.a.username : battle.b.username}`}
          </p>
          <p className="mt-3 text-balance text-sm text-muted">
            &ldquo;{battle.winnerLine}&rdquo;
          </p>
          <p className="mx-auto mt-4 max-w-md text-balance font-mono text-sm text-foreground">
            {battle.battleRoast}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <ShareButtons
          renderCanvas={() => renderBattleCardCanvas(battle)}
          filename={`devil-battle-${battle.a.username}-vs-${battle.b.username}.png`}
          shareTitle="DEVIL Battle"
          shareText={`@${battle.a.username} vs @${battle.b.username} — DEVIL has decided. Check who won.`}
        />
      </div>

      <div className="mt-8 text-center">
        <Link href="/battle" className="btn-secondary">
          CHALLENGE SOMEONE ELSE
        </Link>
      </div>
    </div>
  );
}

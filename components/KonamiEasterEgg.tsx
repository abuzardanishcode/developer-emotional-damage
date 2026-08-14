"use client";

import { useEffect, useState } from "react";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

export default function KonamiEasterEgg() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    let progress = 0;
    let hideTimer: ReturnType<typeof setTimeout>;

    function onKeyDown(e: KeyboardEvent) {
      if (e.code === SEQUENCE[progress]) {
        progress += 1;
        if (progress === SEQUENCE.length) {
          progress = 0;
          setActive(true);
          clearTimeout(hideTimer);
          hideTimer = setTimeout(() => setActive(false), 3200);
        }
      } else {
        progress = e.code === SEQUENCE[0] ? 1 : 0;
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!active) return null;

  return (
    <div className="fixed inset-x-0 top-6 z-[100] flex justify-center px-4">
      <div className="animate-fade-up card glow-green flex items-center gap-3 border-signal-green/40 bg-void/95 px-5 py-3 shadow-[0_0_40px_rgba(57,255,136,0.25)]">
        <span className="text-xl">🎮</span>
        <div>
          <p className="font-mono text-sm font-bold text-signal-green">
            CHEAT CODE ACTIVATED
          </p>
          <p className="font-mono text-xs text-dim">+100 Developer XP</p>
        </div>
      </div>
    </div>
  );
}

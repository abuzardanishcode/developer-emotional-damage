"use client";

import { useState } from "react";

interface Question {
  prompt: string;
  options: string[];
}

const QUESTIONS: Question[] = [
  {
    prompt: "Could you build this without AI?",
    options: ["Absolutely", "Probably", "Maybe", "Don't ask stupid questions"],
  },
  {
    prompt: "When you get an error, what do you do first?",
    options: [
      "Read the error",
      "Google it",
      "Ask ChatGPT",
      "Ask ChatGPT to explain why ChatGPT's previous answer broke production",
    ],
  },
  {
    prompt: 'How often does your code contain "try this"?',
    options: ["Never", "Sometimes", "Frequently", "I have no idea, AI wrote it"],
  },
  {
    prompt: "How do you review AI-generated code?",
    options: [
      "Line by line, like a professional",
      "Skim it",
      "Ctrl+A, trust, deploy",
      "What's \"review\"?",
    ],
  },
  {
    prompt: "Your last 10 commit messages were mostly written by...",
    options: [
      "Me",
      "Me, tired",
      "Copilot's autocomplete",
      "An AI summarizing what another AI did",
    ],
  },
];

function levelFor(score: number): { emoji: string; label: string } {
  if (score <= 20) return { emoji: "🗿", label: "Independent" };
  if (score <= 40) return { emoji: "🧠", label: "AI Curious" };
  if (score <= 60) return { emoji: "🤝", label: "AI Teammate" };
  if (score <= 80) return { emoji: "🤖", label: "AI Assisted" };
  if (score <= 95) return { emoji: "💀", label: "AI Dependent" };
  return { emoji: "🧠➡️🤖", label: "Human API Client" };
}

export default function AIDependencyTest() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const maxScore = QUESTIONS.length * 3;

  function choose(optionIndex: number) {
    const next = [...answers, optionIndex];
    setAnswers(next);
    if (step + 1 >= QUESTIONS.length) {
      setDone(true);
    } else {
      setStep(step + 1);
    }
  }

  function reset() {
    setAnswers([]);
    setStep(0);
    setDone(false);
  }

  const score = Math.round(
    (answers.reduce((s, a) => s + a, 0) / maxScore) * 100
  );
  const level = levelFor(score);

  return (
    <div className="card p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="label-tag">How Dependent Are You On AI?</p>
        <span className="font-mono text-[10px] text-signal-green">
          For Entertainment Only
        </span>
      </div>

      {!done ? (
        <div>
          <p className="mb-1 font-mono text-[11px] text-dim">
            Question {step + 1} of {QUESTIONS.length}
          </p>
          <p className="mb-4 text-balance font-mono text-base font-bold text-foreground">
            {QUESTIONS[step].prompt}
          </p>
          <div className="space-y-2">
            {QUESTIONS[step].options.map((opt, i) => (
              <button
                key={opt}
                onClick={() => choose(i)}
                className="block w-full rounded-md border border-border bg-raised px-4 py-3 text-left font-mono text-sm text-foreground transition-colors hover:border-signal-green hover:bg-[#111]"
              >
                <span className="mr-2 text-dim">○</span>
                {opt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center">
          <p className="label-tag mb-2">AI Dependency</p>
          <p className="font-mono text-6xl font-extrabold text-signal-red">{score}%</p>
          <p className="mt-3 font-mono text-lg">
            {level.emoji} <span className="text-foreground">{level.label}</span>
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm text-muted">
            At this point you&apos;re not using AI.{" "}
            <span className="font-bold text-foreground">
              You&apos;re outsourcing your thoughts.
            </span>
          </p>
          <button onClick={reset} className="btn-secondary mt-6">
            RETAKE THE TEST
          </button>
        </div>
      )}
    </div>
  );
}

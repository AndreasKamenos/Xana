"use client";

import { useState } from "react";
import type { QuizQuestion } from "./data";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base focus:border-ink focus:outline-none";

export default function JoinFlow({
  questions,
  onDone,
  onCancel,
}: {
  questions: QuizQuestion[];
  onDone: (firstName: string) => void;
  onCancel: () => void;
}) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [error, setError] = useState("");

  const onQuiz = step < questions.length;
  const q = questions[step];

  function next() {
    setPicked(null);
    setStep((s) => s + 1);
  }

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const first = String(data.get("first") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    if (!first || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please add your first name and a valid email.");
      return;
    }
    if (!data.get("store")) {
      setError("Please tick the box so we can keep your stamp card.");
      return;
    }
    onDone(first);
  }

  return (
    <div className="mt-4 rounded-2xl bg-white p-5">
      <div className="flex items-center justify-between text-sm text-mute">
        <span>{onQuiz ? `Question ${step + 1} of ${questions.length}` : "Last step"}</span>
        <button type="button" onClick={onCancel} className="font-semibold text-ink underline underline-offset-2">
          Not now
        </button>
      </div>
      <div className="mt-2 h-1.5 rounded-full bg-paper">
        <div
          className="h-1.5 rounded-full bg-coral transition-all"
          style={{ width: `${((onQuiz ? step : questions.length) / (questions.length + 1)) * 100}%` }}
        />
      </div>

      {onQuiz ? (
        <div className="mt-4">
          <p className="text-lg font-bold">{q.q}</p>
          <div className="mt-3 space-y-2">
            {q.options.map((o, i) => {
              const chosen = picked === i;
              return (
                <button
                  key={o.label}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => setPicked(i)}
                  className={`relative w-full overflow-hidden rounded-xl border px-4 py-3 text-left font-medium ${
                    chosen ? "border-coral" : "border-line"
                  }`}
                >
                  {picked !== null && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 ${chosen ? "bg-coral-tint" : "bg-paper"}`}
                      style={{ width: `${o.pct}%` }}
                    />
                  )}
                  <span className="relative flex justify-between gap-3">
                    <span>{o.label}</span>
                    {picked !== null && <span className="font-semibold">{o.pct}%</span>}
                  </span>
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <>
              <p className="mt-3 text-sm text-mute">That&apos;s how other guests answered.</p>
              <button type="button" onClick={next} className="mt-3 w-full rounded-full bg-ink py-3 font-semibold text-paper">
                Next
              </button>
            </>
          )}
        </div>
      ) : (
        <form onSubmit={submit} className="mt-4 space-y-3">
          <p className="text-lg font-bold">Where should we keep your stamp card?</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="first" className="mb-1 block text-sm font-medium">
                First name
              </label>
              <input id="first" name="first" autoComplete="given-name" className={field} />
            </div>
            <div>
              <label htmlFor="bday" className="mb-1 block text-sm font-medium">
                Birthday <span className="text-mute">(optional)</span>
              </label>
              <input id="bday" name="bday" type="date" className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="email-join" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input id="email-join" name="email" type="email" autoComplete="email" className={field} />
          </div>
          <label className="flex gap-3 text-sm">
            <input type="checkbox" name="store" className="mt-0.5 h-5 w-5 shrink-0 accent-coral" />
            <span>Keep my details so I can collect stamps at Blue Olive Taverna.</span>
          </label>
          <label className="flex gap-3 text-sm">
            <input type="checkbox" name="marketing" className="mt-0.5 h-5 w-5 shrink-0 accent-coral" />
            <span>Send me a birthday treat and news now and then. (Optional, unsubscribe any time.)</span>
          </label>
          {error && (
            <p role="alert" className="text-sm font-medium text-coral">
              {error}
            </p>
          )}
          <button type="submit" className="w-full rounded-full bg-coral py-3.5 font-semibold text-white hover:bg-ink">
            Get my first stamp
          </button>
        </form>
      )}
    </div>
  );
}

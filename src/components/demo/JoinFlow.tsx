"use client";

import { useState } from "react";
import type { QuizQuestion } from "./data";

const field =
  "w-full border-0 border-b border-noir/30 bg-transparent px-0 py-2.5 text-base focus:border-noir focus:outline-none focus:ring-0";
const label = "eyebrow block text-[10px] text-umber";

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
    <div className="mt-8 bg-linen px-5 py-7">
      <div className="flex items-center justify-between">
        <span className="eyebrow text-[10px] text-taupe">
          {onQuiz ? `Question ${step + 1} of ${questions.length}` : "Last step"}
        </span>
        <button type="button" onClick={onCancel} className="text-sm text-umber underline underline-offset-4">
          Not now
        </button>
      </div>
      <div className="mt-3 h-px bg-hair">
        <div
          className="h-px bg-noir transition-all duration-500"
          style={{ width: `${((onQuiz ? step : questions.length) / (questions.length + 1)) * 100}%` }}
        />
      </div>

      {onQuiz ? (
        <div key={step} className="rise mt-6">
          <p className="serif text-[26px] leading-tight">{q.q}</p>
          <div className="mt-5 space-y-2">
            {q.options.map((o, i) => {
              const chosen = picked === i;
              return (
                <button
                  key={o.label}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => setPicked(i)}
                  className={`relative w-full overflow-hidden border px-4 py-3.5 text-left ${
                    chosen ? "border-noir" : "border-hair"
                  }`}
                >
                  {picked !== null && (
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-0 left-0 transition-all duration-700 ${chosen ? "bg-taupe-light/45" : "bg-stone/70"}`}
                      style={{ width: `${o.pct}%` }}
                    />
                  )}
                  <span className="relative flex justify-between gap-3">
                    <span>{o.label}</span>
                    {picked !== null && <span className="text-sm font-medium">{o.pct}%</span>}
                  </span>
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <>
              <p className="mt-4 text-center text-sm text-umber">How other guests answered</p>
              <button type="button" onClick={next} className="eyebrow mt-4 w-full bg-noir py-4 text-[11px] text-linen">
                Next
              </button>
            </>
          )}
        </div>
      ) : (
        <form onSubmit={submit} className="rise mt-6 space-y-5">
          <p className="serif text-[26px] leading-tight">Where should we keep your stamp card?</p>
          <div className="grid grid-cols-2 gap-5">
            <div>
              <label htmlFor="first" className={label}>
                First name
              </label>
              <input id="first" name="first" autoComplete="given-name" className={field} />
            </div>
            <div>
              <label htmlFor="bday" className={label}>
                Birthday
              </label>
              <input id="bday" name="bday" type="date" className={field} />
            </div>
          </div>
          <div>
            <label htmlFor="email-join" className={label}>
              Email
            </label>
            <input id="email-join" name="email" type="email" autoComplete="email" className={field} />
          </div>
          <label className="flex gap-3 text-sm text-umber">
            <input type="checkbox" name="store" className="mt-0.5 h-5 w-5 shrink-0 accent-noir" />
            <span>Keep my details so I can collect stamps at Blue Olive.</span>
          </label>
          <label className="flex gap-3 text-sm text-umber">
            <input type="checkbox" name="marketing" className="mt-0.5 h-5 w-5 shrink-0 accent-noir" />
            <span>Send me a birthday treat and the occasional news. Optional; unsubscribe any time.</span>
          </label>
          {error && (
            <p role="alert" className="text-sm text-[#9b2c1c]">
              {error}
            </p>
          )}
          <button type="submit" className="eyebrow w-full bg-noir py-4 text-[11px] text-linen hover:bg-taupe">
            Collect my first stamp
          </button>
        </form>
      )}
    </div>
  );
}

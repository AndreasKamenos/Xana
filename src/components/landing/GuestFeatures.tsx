"use client";

import { useState } from "react";

type Feature = { key: string; label: string; line: string };

const features: Feature[] = [
  { key: "menu", label: "Menu", line: "Your dishes and prices, updated by you in seconds. No reprinting." },
  { key: "wifi", label: "Wi-Fi", line: "The password, one tap to copy. Your staff stop being asked." },
  { key: "pay", label: "Payment", line: "Card, cash or transfer details, ready to copy at the table." },
  { key: "stamps", label: "Stamp card", line: "A stamp each visit. The fifth earns a reward you choose." },
  { key: "feedback", label: "Feedback", line: "Guests tell you privately, so you can put it right the same night." },
  { key: "reviews", label: "Reviews", line: "Happy guests are one tap from your Google review page." },
];

function Screen({ k }: { k: string }) {
  const row = "flex items-baseline justify-between gap-3 border-b border-white/10 py-2.5";
  switch (k) {
    case "menu":
      return (
        <div>
          <p className="eyebrow text-[10px] text-taupe-light">Mezze</p>
          {[
            ["Grilled halloumi", "7.50"],
            ["Tzatziki & pitta", "5.00"],
            ["Loukaniko", "8.00"],
            ["Taverna salad", "8.50"],
            ["Sea bream", "19.00"],
          ].map(([n, p]) => (
            <div key={n} className={row}>
              <span className="serif text-lg">{n}</span>
              <span className="text-sm text-white/70">€{p}</span>
            </div>
          ))}
        </div>
      );
    case "wifi":
      return (
        <div className="pt-6 text-center">
          <p className="eyebrow text-[10px] text-taupe-light">Network</p>
          <p className="serif mt-1 text-2xl">BlueOlive-Guests</p>
          <p className="eyebrow mt-6 text-[10px] text-taupe-light">Password</p>
          <p className="serif mt-1 text-2xl tracking-widest">kalimera2026</p>
          <p className="eyebrow mx-auto mt-8 w-fit border border-white/30 px-5 py-2.5 text-[10px]">Copy password</p>
        </div>
      );
    case "pay":
      return (
        <div className="space-y-3 pt-2">
          {[
            ["Card", "Ask your server"],
            ["Revolut", "@blueolive"],
            ["Bank transfer", "CY00 0000 0000"],
          ].map(([a, b]) => (
            <div key={a} className="border border-white/15 px-4 py-3">
              <p className="eyebrow text-[10px] text-taupe-light">{a}</p>
              <p className="serif mt-0.5 text-lg">{b}</p>
            </div>
          ))}
        </div>
      );
    case "stamps":
      return (
        <div className="pt-4 text-center">
          <p className="serif text-2xl">Welcome back, Elena</p>
          <div className="mt-6 flex justify-center gap-2.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs ${
                  n <= 3 ? "bg-taupe-light text-noir" : "border border-white/40 text-white/60"
                }`}
              >
                {n}
              </span>
            ))}
          </div>
          <p className="mt-5 text-sm text-white/75">Two more visits to a dessert on us.</p>
        </div>
      );
    case "feedback":
      return (
        <div className="pt-4">
          <p className="serif text-center text-2xl">How was your evening?</p>
          <div className="mt-5 flex justify-center gap-2 text-xl text-taupe-light">
            {"★★★☆☆".split("").map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
          <div className="mt-5 h-20 border border-white/20 p-3 text-xs text-white/60">
            The fish took a while tonight…
          </div>
          <p className="eyebrow mt-3 text-center text-[10px] text-taupe-light">Sent privately to the manager</p>
        </div>
      );
    default:
      return (
        <div className="pt-8 text-center">
          <p className="serif text-2xl">Enjoyed tonight?</p>
          <p className="mt-3 text-sm text-white/75">A few words help a small place like ours more than you know.</p>
          <p className="eyebrow mx-auto mt-8 w-fit bg-taupe-light px-5 py-2.5 text-[10px] text-noir">Leave a Google review</p>
        </div>
      );
  }
}

export default function GuestFeatures() {
  const [active, setActive] = useState(features[0].key);
  const current = features.find((f) => f.key === active)!;

  return (
    <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr]">
      <div className="min-w-0 bg-fog px-6 pb-8 pt-16 sm:px-12 md:py-24">
        <p className="eyebrow text-taupe">For your guests</p>
        <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">What a scan opens</h2>
        <div className="-mx-6 mt-8 flex gap-2 overflow-x-auto px-6 pb-1 md:hidden" role="tablist" aria-label="Guest features">
          {features.map((f) => {
            const on = f.key === active;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => setActive(f.key)}
                className={`eyebrow shrink-0 border px-4 py-2.5 text-[11px] transition-colors ${
                  on ? "border-noir bg-noir text-linen" : "border-noir/25 text-noir"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <ul className="mt-10 hidden border-l border-noir/70 md:block" role="tablist" aria-label="Guest features">
          {features.map((f) => {
            const on = f.key === active;
            return (
              <li key={f.key}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(f.key)}
                  onMouseEnter={() => setActive(f.key)}
                  className={`eyebrow flex w-full items-center gap-4 py-3.5 pl-7 text-left text-sm transition-colors ${
                    on ? "text-taupe" : "text-noir hover:text-taupe"
                  }`}
                >
                  {f.label}
                  <span
                    aria-hidden="true"
                    className={`h-px bg-current transition-all duration-500 ${on ? "w-10" : "w-0"}`}
                  />
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-umber md:mt-8" aria-live="polite">
          {current.line}
        </p>
      </div>
      <div className="flex items-center justify-center bg-gradient-to-b from-fog from-[18%] to-noir to-[18%] px-6 pb-14 md:bg-none md:bg-noir md:py-24">
        <div className="w-[262px] rounded-[38px] border border-white/15 bg-noir-soft p-2.5 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
          <div className="min-h-[470px] rounded-[30px] bg-noir px-6 pb-8 pt-10 text-white">
            <p className="eyebrow text-center text-[10px] text-white/50">Table 7</p>
            <p className="serif mt-1 text-center text-[26px] tracking-[0.18em]">BLUE OLIVE</p>
            <div className="mx-auto my-5 h-px w-10 bg-taupe-light/70" />
            <div key={active} className="rise">
              <Screen k={active} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

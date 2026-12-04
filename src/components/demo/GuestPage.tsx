"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { menu, quiz, restaurant } from "./data";
import JoinFlow from "./JoinFlow";

function useToast() {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    if (!text) return;
    const t = setTimeout(() => setText(null), 2200);
    return () => clearTimeout(t);
  }, [text]);
  return { text, show: setText };
}

async function copy(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

const card = "rounded-3xl border border-line bg-white p-5";

export default function GuestPage() {
  const toast = useToast();
  const [joined, setJoined] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);
  const [stamps, setStamps] = useState(0);
  const [collectedToday, setCollectedToday] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedbackSent, setFeedbackSent] = useState(false);
  const [activeSection, setActiveSection] = useState(menu[0].id);

  const rewardReady = stamps >= restaurant.stampsNeeded;

  function onJoined(firstName: string) {
    setJoined(firstName);
    setJoining(false);
    setStamps(1);
    setCollectedToday(true);
    toast.show("Welcome! Your first stamp is in.");
  }

  async function copyAndTell(value: string, label: string) {
    const ok = await copy(value);
    toast.show(ok ? `${label} copied` : `${label}: ${value}`);
  }

  const tiles = [
    { href: "#menu", title: "Menu", sub: "Food & drinks" },
    { href: "#wifi", title: "Wi-Fi", sub: "Tap to copy" },
    { href: "#stamps", title: "Stamps", sub: joined ? `${Math.min(stamps, 5)} of 5` : "Join free" },
    { href: "#pay", title: "Pay", sub: "Card or transfer" },
    { href: "#feedback", title: "Feedback", sub: "How was it?" },
    { href: "#socials", title: "Follow us", sub: "Instagram & more" },
  ];

  return (
    <div className="min-h-screen bg-paper pb-16">
      <div className="bg-coral px-4 py-2 text-center text-sm font-medium text-white">
        Demo restaurant: nothing you enter is saved.{" "}
        <Link href="/" className="underline underline-offset-2">
          Back to Xana
        </Link>
      </div>

      <div className="mx-auto max-w-md">
        <header className="bg-ink px-5 pb-7 pt-8 text-paper sm:rounded-b-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/70">Table {restaurant.table}</p>
          <h1 className="mt-1 text-3xl font-bold">{restaurant.name}</h1>
          <p className="text-paper/75">{restaurant.tagline}</p>
          {joined && <p className="mt-3 text-sm font-semibold text-coral-bright">Welcome back, {joined}.</p>}
        </header>

        <nav aria-label="Quick links" className="grid grid-cols-3 gap-2.5 px-4 pt-4">
          {tiles.map((t) => (
            <a key={t.href} href={t.href} className="rounded-2xl border border-line bg-white p-3 hover:border-ink">
              <span className="block font-semibold">{t.title}</span>
              <span className="block text-xs text-mute">{t.sub}</span>
            </a>
          ))}
        </nav>

        <div className="space-y-4 px-4 pt-4">
          <section id="stamps" className="scroll-mt-4 rounded-3xl bg-coral-tint p-5">
            <h2 className="text-xl font-bold">The Blue Olive regulars</h2>
            {!joined && !joining && (
              <>
                <p className="mt-1 text-ink-soft">
                  Collect a stamp every visit. Your 5th visit gets {restaurant.reward}. It takes a minute, and there&apos;s a
                  fun 3-question quiz first.
                </p>
                <button
                  type="button"
                  onClick={() => setJoining(true)}
                  className="mt-4 w-full rounded-full bg-coral py-3.5 font-semibold text-white hover:bg-ink"
                >
                  Join and get my first stamp
                </button>
              </>
            )}
            {joining && <JoinFlow questions={quiz} onDone={onJoined} onCancel={() => setJoining(false)} />}
            {joined && (
              <>
                <div className="mt-4 flex justify-between gap-2" aria-label={`${Math.min(stamps, 5)} of 5 stamps collected`}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      className={`grid h-12 w-12 place-items-center rounded-full font-display text-lg font-bold ${
                        n <= stamps
                          ? "bg-coral text-white"
                          : n === 5
                            ? "border-2 border-dashed border-coral text-coral"
                            : "border-2 border-coral/40 text-coral/70"
                      }`}
                    >
                      {n}
                    </span>
                  ))}
                </div>
                {rewardReady ? (
                  <div className="mt-5 rounded-2xl bg-white p-5 text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-mute">Reward unlocked</p>
                    <p className="mt-1 text-xl font-bold">Your dessert is on us</p>
                    <p className="mt-3 font-display text-4xl font-extrabold tracking-[0.2em]">482 917</p>
                    <p className="mt-2 text-sm text-ink-soft">Show this screen to your server. They&apos;ll tap Redeem.</p>
                  </div>
                ) : (
                  <p className="mt-3 text-ink-soft">
                    {restaurant.stampsNeeded - stamps} more {restaurant.stampsNeeded - stamps === 1 ? "visit" : "visits"} to{" "}
                    {restaurant.reward}.
                  </p>
                )}
                <button
                  type="button"
                  disabled={collectedToday}
                  onClick={() => {
                    setStamps((s) => s + 1);
                    setCollectedToday(true);
                    toast.show("Stamp collected");
                  }}
                  className="mt-4 w-full rounded-full bg-ink py-3.5 font-semibold text-paper disabled:bg-ink/40"
                >
                  {collectedToday ? "Today's stamp collected" : "Collect today's stamp"}
                </button>
                {!rewardReady && (
                  <button
                    type="button"
                    onClick={() => {
                      setCollectedToday(false);
                      toast.show("Demo: it's your next visit");
                    }}
                    className="mt-2 w-full py-2 text-sm font-semibold text-coral underline underline-offset-2"
                  >
                    Demo only: skip to my next visit
                  </button>
                )}
              </>
            )}
          </section>

          <section id="menu" className={`scroll-mt-4 ${card}`}>
            <h2 className="text-xl font-bold">Menu</h2>
            <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Menu sections">
              {menu.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSection === s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold ${
                    activeSection === s.id ? "bg-ink text-paper" : "bg-paper text-ink"
                  }`}
                >
                  {s.title}
                </button>
              ))}
            </div>
            <ul className="mt-4 divide-y divide-line">
              {menu
                .find((s) => s.id === activeSection)!
                .items.map((item) => (
                  <li key={item.name} className="flex justify-between gap-4 py-3.5">
                    <div>
                      <p className="font-semibold">
                        {item.name}
                        {item.tag && (
                          <span className="ml-2 rounded-full bg-sea-tint px-2 py-0.5 align-middle text-xs font-semibold text-sea">
                            {item.tag}
                          </span>
                        )}
                      </p>
                      <p className="text-sm text-mute">{item.desc}</p>
                    </div>
                    <p className="shrink-0 font-semibold">{item.price}</p>
                  </li>
                ))}
            </ul>
          </section>

          <section id="wifi" className={`scroll-mt-4 ${card}`}>
            <h2 className="text-xl font-bold">Wi-Fi</h2>
            <dl className="mt-3 space-y-1">
              <div className="flex justify-between gap-3">
                <dt className="text-mute">Network</dt>
                <dd className="font-semibold">{restaurant.wifi.network}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-mute">Password</dt>
                <dd className="font-mono font-semibold">{restaurant.wifi.password}</dd>
              </div>
            </dl>
            <button
              type="button"
              onClick={() => copyAndTell(restaurant.wifi.password, "Password")}
              className="mt-4 w-full rounded-full bg-ink py-3 font-semibold text-paper"
            >
              Copy password
            </button>
          </section>

          <section id="pay" className={`scroll-mt-4 ${card}`}>
            <h2 className="text-xl font-bold">How to pay</h2>
            <p className="mt-1 text-ink-soft">Card, cash, or a transfer at the table. Ask your server for the bill.</p>
            <ul className="mt-4 space-y-2.5">
              <li className="flex items-center justify-between gap-3 rounded-2xl bg-paper p-3.5">
                <span>
                  <span className="block text-sm text-mute">Revolut</span>
                  <span className="font-semibold">@blueolive-demo</span>
                </span>
                <button type="button" onClick={() => copyAndTell("@blueolive-demo", "Revolut tag")} className="rounded-full bg-white px-4 py-2 text-sm font-semibold">
                  Copy
                </button>
              </li>
              <li className="flex items-center justify-between gap-3 rounded-2xl bg-paper p-3.5">
                <span>
                  <span className="block text-sm text-mute">Bank transfer (sample)</span>
                  <span className="font-semibold">CY00 0000 0000 0000</span>
                </span>
                <button type="button" onClick={() => copyAndTell("CY00 0000 0000 0000", "Account number")} className="rounded-full bg-white px-4 py-2 text-sm font-semibold">
                  Copy
                </button>
              </li>
            </ul>
          </section>

          <section id="feedback" className={`scroll-mt-4 ${card}`}>
            <h2 className="text-xl font-bold">How was your visit?</h2>
            {!feedbackSent ? (
              <>
                <div className="mt-3 flex justify-between gap-2" role="radiogroup" aria-label="Rate your visit from 1 to 5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={rating === n}
                      aria-label={`${n} out of 5`}
                      onClick={() => setRating(n)}
                      className={`grid h-12 flex-1 place-items-center rounded-2xl text-2xl ${
                        n <= rating ? "bg-coral text-white" : "bg-paper text-ink/40"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <div className="mt-4 space-y-3">
                    <label htmlFor="private-feedback" className="block font-semibold">
                      {rating <= 3 ? "Sorry about that. What could we do better?" : "Anything we could do even better?"}
                    </label>
                    <textarea
                      id="private-feedback"
                      rows={3}
                      className="w-full rounded-2xl border border-line p-3 focus:border-ink focus:outline-none"
                      placeholder="This goes straight to the manager, privately."
                    />
                    <button
                      type="button"
                      onClick={() => setFeedbackSent(true)}
                      className="w-full rounded-full bg-ink py-3 font-semibold text-paper"
                    >
                      Send to the manager
                    </button>
                    <button
                      type="button"
                      onClick={() => toast.show("Demo: this opens the restaurant's Google review page")}
                      className="w-full rounded-full border border-ink/20 py-3 font-semibold"
                    >
                      Leave a Google review
                    </button>
                  </div>
                )}
              </>
            ) : (
              <p className="mt-2 text-ink-soft">Thank you. The manager will read this tonight.</p>
            )}
          </section>

          <section id="socials" className={`scroll-mt-4 ${card}`}>
            <h2 className="text-xl font-bold">Follow us</h2>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {["Instagram", "Facebook", "WhatsApp"].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => toast.show(`Demo: opens the restaurant's ${s}`)}
                  className="rounded-2xl bg-paper py-3 text-sm font-semibold"
                >
                  {s}
                </button>
              ))}
            </div>
          </section>

          <p className="pt-4 text-center text-sm text-mute">
            Powered by{" "}
            <Link href="/" className="font-semibold text-ink underline underline-offset-2">
              Xana
            </Link>
          </p>
        </div>
      </div>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center px-4">
        {toast.text && <p className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper shadow-lg">{toast.text}</p>}
      </div>
    </div>
  );
}

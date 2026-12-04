"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { menu, quiz, restaurant } from "./data";
import JoinFlow from "./JoinFlow";
import { photos } from "@/components/landing/photos";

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

const icon = "h-6 w-6";
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

const icons: Record<string, React.ReactNode> = {
  menu: (
    <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
      <path {...stroke} d="M6 3v7a2 2 0 0 0 2 2v9M10 3v7a2 2 0 0 1-2 2M8 3v6M16 21V3c2.5 1.5 3 5 3 8h-3" />
    </svg>
  ),
  wifi: (
    <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
      <path {...stroke} d="M3 9a13 13 0 0 1 18 0M6 12.5a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0" />
      <circle cx="12" cy="19" r="0.9" fill="currentColor" />
    </svg>
  ),
  stamps: (
    <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
      <circle {...stroke} cx="12" cy="12" r="8.5" />
      <path {...stroke} d="M8.5 12.2l2.4 2.4 4.6-5" />
    </svg>
  ),
  pay: (
    <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
      <rect {...stroke} x="3" y="6" width="18" height="12" rx="1.5" />
      <path {...stroke} d="M3 10h18M7 14.5h3" />
    </svg>
  ),
  feedback: (
    <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
      <path {...stroke} d="M4 5h16v10H9l-5 4z" />
    </svg>
  ),
  follow: (
    <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
      <rect {...stroke} x="4" y="4" width="16" height="16" rx="4.5" />
      <circle {...stroke} cx="12" cy="12" r="3.6" />
      <circle cx="16.8" cy="7.2" r="0.8" fill="currentColor" />
    </svg>
  ),
};

function SectionTitle({ eyebrow, title, light = false }: { eyebrow: string; title: string; light?: boolean }) {
  return (
    <div className="text-center">
      <p className={`eyebrow text-[11px] ${light ? "text-taupe-light" : "text-taupe"}`}>{eyebrow}</p>
      <h2 className="mt-3 text-4xl">{title}</h2>
      <div className={`mx-auto mt-5 h-px w-10 ${light ? "bg-linen/50" : "bg-noir/50"}`} />
    </div>
  );
}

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
    toast.show("Welcome. Your first stamp is in.");
  }

  async function copyAndTell(value: string, label: string) {
    const ok = await copy(value);
    toast.show(ok ? `${label} copied` : `${label}: ${value}`);
  }

  const tiles = [
    { href: "#menu", key: "menu", title: "Menu" },
    { href: "#wifi", key: "wifi", title: "Wi-Fi" },
    { href: "#stamps", key: "stamps", title: joined ? `${Math.min(stamps, 5)} of 5` : "Stamps" },
    { href: "#pay", key: "pay", title: "Pay" },
    { href: "#feedback", key: "feedback", title: "Feedback" },
    { href: "#follow", key: "follow", title: "Follow" },
  ];

  return (
    <div className="landing min-h-screen">
      <p className="eyebrow bg-noir px-4 py-2.5 text-center text-[10px] text-taupe-light">
        Demo · nothing is saved ·{" "}
        <Link href="/" className="text-linen underline underline-offset-4">
          Back to Xana
        </Link>
      </p>

      {/* Hero with the options over the photo */}
      <header className="relative flex min-h-[calc(100svh-36px)] flex-col overflow-hidden bg-noir text-linen">
        <Image src={photos.room.src} alt="" fill preload sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/50 via-noir/30 to-noir/90" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-5 pb-8 pt-14">
          <div className="rise text-center">
            <p className="eyebrow text-[11px] text-taupe-light">Table {restaurant.table}</p>
            <h1 className="mt-4 text-[54px] leading-none tracking-[0.14em]">BLUE OLIVE</h1>
            <p className="eyebrow mt-3 text-[10px] text-linen/75">Taverna · Paphos</p>
            {joined && <p className="serif mt-5 text-2xl text-linen">Welcome back, {joined}</p>}
          </div>

          <nav aria-label="Quick links" className="rise mt-auto grid grid-cols-3 gap-2.5 pt-12" style={{ animationDelay: "200ms" }}>
            {tiles.map((t) => (
              <a
                key={t.href}
                href={t.href}
                className="flex aspect-square flex-col items-center justify-center gap-3 border border-linen/25 bg-noir/35 text-linen backdrop-blur-md transition-colors hover:bg-linen/15"
              >
                {icons[t.key]}
                <span className="eyebrow text-[10px]">{t.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-md">
        {/* Stamp card */}
        <section id="stamps" className="bg-stone px-6 py-16">
          <SectionTitle eyebrow="The regulars" title="Stamp card" />
          {!joined && !joining && (
            <div className="mt-8 text-center">
              <p className="leading-relaxed text-umber">
                Collect a stamp every visit. Your fifth visit brings {restaurant.reward}. Three quick questions, then you&apos;re in.
              </p>
              <button
                type="button"
                onClick={() => setJoining(true)}
                className="eyebrow mt-8 w-full bg-noir py-4 text-[11px] text-linen hover:bg-taupe"
              >
                Join &amp; collect my first stamp
              </button>
            </div>
          )}
          {joining && <JoinFlow questions={quiz} onDone={onJoined} onCancel={() => setJoining(false)} />}
          {joined && (
            <div className="mt-8">
              <div className="flex justify-center gap-3" aria-label={`${Math.min(stamps, 5)} of 5 stamps collected`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <span
                    key={n}
                    className={`serif grid h-12 w-12 shrink-0 place-items-center rounded-full text-xl ${
                      n <= stamps ? "bg-noir text-linen" : "border border-noir/30 text-noir/50"
                    }`}
                  >
                    {n}
                  </span>
                ))}
              </div>
              {rewardReady ? (
                <div className="mt-8 border border-noir/20 bg-linen px-5 py-7 text-center">
                  <p className="eyebrow text-[10px] text-taupe">Reward unlocked</p>
                  <p className="serif mt-2 text-3xl">Dessert is on us</p>
                  <p className="serif mt-4 text-5xl tracking-[0.2em]">482 917</p>
                  <p className="mt-3 text-sm text-umber">Show this screen to your server. They&apos;ll tap Redeem.</p>
                </div>
              ) : (
                <p className="mt-5 text-center text-umber">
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
                className="eyebrow mt-8 w-full bg-noir py-4 text-[11px] text-linen disabled:bg-noir/35"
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
                  className="mt-4 w-full text-sm text-taupe underline underline-offset-4"
                >
                  Demo only: skip to my next visit
                </button>
              )}
            </div>
          )}
        </section>

        {/* Menu */}
        <section id="menu" className="bg-linen px-6 py-16">
          <SectionTitle eyebrow="Tonight" title="Menu" />
          <div className="-mx-6 mt-8 flex gap-6 overflow-x-auto border-b border-hair px-6" role="tablist" aria-label="Menu sections">
            {menu.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={activeSection === s.id}
                onClick={() => setActiveSection(s.id)}
                className={`eyebrow -mb-px shrink-0 border-b py-3 text-[11px] ${
                  activeSection === s.id ? "border-noir text-noir" : "border-transparent text-umber/70"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
          <ul className="mt-4">
            {menu
              .find((s) => s.id === activeSection)!
              .items.map((item) => (
                <li key={item.name} className="border-b border-hair py-5">
                  <div className="flex items-baseline gap-3">
                    <p className="serif text-[22px]">{item.name}</p>
                    <span className="mb-1 flex-1 border-b border-dotted border-noir/25" aria-hidden="true" />
                    <p className="text-[15px]">{item.price}</p>
                  </div>
                  <p className="mt-1 text-sm text-umber">
                    {item.desc}
                    {item.tag && <span className="eyebrow ml-2 text-[9px] text-taupe">{item.tag}</span>}
                  </p>
                </li>
              ))}
          </ul>
        </section>

        {/* Wi-Fi */}
        <section id="wifi" className="bg-noir px-6 py-16 text-linen">
          <SectionTitle eyebrow="Stay connected" title="Wi-Fi" light />
          <div className="mt-10 text-center">
            <p className="eyebrow text-[10px] text-taupe-light">Network</p>
            <p className="serif mt-1 text-2xl">{restaurant.wifi.network}</p>
            <p className="eyebrow mt-6 text-[10px] text-taupe-light">Password</p>
            <p className="serif mt-1 text-3xl tracking-[0.12em]">{restaurant.wifi.password}</p>
            <button
              type="button"
              onClick={() => copyAndTell(restaurant.wifi.password, "Password")}
              className="eyebrow mt-10 w-full border border-linen/40 py-4 text-[11px] hover:bg-linen hover:text-noir"
            >
              Copy password
            </button>
          </div>
        </section>

        {/* Pay */}
        <section id="pay" className="bg-fog px-6 py-16">
          <SectionTitle eyebrow="When you're ready" title="How to pay" />
          <p className="mt-8 text-center text-umber">Card, cash or transfer. Ask your server for the bill.</p>
          <ul className="mt-8 border-t border-hair">
            {[
              ["Revolut", "@blueolive-demo"],
              ["Bank transfer (sample)", "CY00 0000 0000 0000"],
            ].map(([label, value]) => (
              <li key={label} className="flex items-center justify-between gap-4 border-b border-hair py-5">
                <span>
                  <span className="eyebrow block text-[10px] text-taupe">{label}</span>
                  <span className="serif mt-1 block text-xl">{value}</span>
                </span>
                <button
                  type="button"
                  onClick={() => copyAndTell(value, label)}
                  className="eyebrow border border-noir/30 px-4 py-2.5 text-[10px] hover:bg-noir hover:text-linen"
                >
                  Copy
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Feedback */}
        <section id="feedback" className="bg-linen px-6 py-16">
          <SectionTitle eyebrow="A word with us" title="How was your evening?" />
          {!feedbackSent ? (
            <div className="mt-8">
              <div className="flex justify-center gap-2" role="radiogroup" aria-label="Rate your visit from 1 to 5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    role="radio"
                    aria-checked={rating === n}
                    aria-label={`${n} out of 5`}
                    onClick={() => setRating(n)}
                    className={`h-12 w-12 text-3xl transition-colors ${n <= rating ? "text-taupe" : "text-noir/20"}`}
                  >
                    ★
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <div className="rise mt-6 space-y-4">
                  <label htmlFor="private-feedback" className="eyebrow block text-center text-[10px] text-umber">
                    {rating <= 3 ? "We're sorry. What could we do better?" : "Anything we could do even better?"}
                  </label>
                  <textarea
                    id="private-feedback"
                    rows={3}
                    className="w-full border border-hair bg-white/60 p-4 focus:border-noir focus:outline-none"
                    placeholder="This goes straight to the manager, privately."
                  />
                  <button
                    type="button"
                    onClick={() => setFeedbackSent(true)}
                    className="eyebrow w-full bg-noir py-4 text-[11px] text-linen hover:bg-taupe"
                  >
                    Send to the manager
                  </button>
                  <button
                    type="button"
                    onClick={() => toast.show("Demo: this opens the restaurant's Google review page")}
                    className="eyebrow w-full border border-noir/30 py-4 text-[11px]"
                  >
                    Leave a Google review
                  </button>
                </div>
              )}
            </div>
          ) : (
            <p className="serif mt-8 text-center text-2xl">Thank you. The manager will read this tonight.</p>
          )}
        </section>

        {/* Follow */}
        <section id="follow" className="bg-stone px-6 py-16">
          <SectionTitle eyebrow="Stay in touch" title="Follow us" />
          <div className="mt-8 grid grid-cols-3 gap-2.5">
            {["Instagram", "Facebook", "WhatsApp"].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => toast.show(`Demo: opens the restaurant's ${s}`)}
                className="eyebrow border border-noir/25 py-4 text-[10px] hover:bg-noir hover:text-linen"
              >
                {s}
              </button>
            ))}
          </div>
        </section>

        <footer className="bg-noir px-6 py-10 text-center text-linen">
          <p className="eyebrow text-[10px] text-linen/50">Powered by</p>
          <Link href="/" className="serif mt-2 inline-block text-2xl tracking-[0.32em]">
            XANA
          </Link>
        </footer>
      </main>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4">
        {toast.text && <p className="eyebrow bg-noir px-5 py-3 text-[10px] text-linen shadow-lg">{toast.text}</p>}
      </div>
    </div>
  );
}

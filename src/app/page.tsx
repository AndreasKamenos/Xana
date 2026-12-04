import Image from "next/image";
import Link from "next/link";
import WaitlistForm from "@/components/WaitlistForm";
import DemoQr from "@/components/DemoQr";
import GuestFeatures from "@/components/landing/GuestFeatures";
import RingText from "@/components/landing/RingText";
import Wordmark from "@/components/landing/Wordmark";
import { photos } from "@/components/landing/photos";

const nav = [
  ["The idea", "#idea"],
  ["Features", "#features"],
  ["Pricing", "#pricing"],
  ["Demo", "/demo"],
];

const ownerFeatures = [
  ["Your guest list", "Names, emails and birthdays of every guest who opts in. The list belongs to you."],
  ["Birthday treats", "An invitation goes out a week before each guest's birthday, automatically."],
  ["We miss you", "A warm note, sent when a regular hasn't been back for a while."],
  ["Monthly news", "Your specials and evenings, written and sent for you."],
  ["Proof, every month", "How many guests came back, and roughly what they spent."],
  ["A table quiz", "Optional: a light quiz that shows guests how others answered."],
];

const plans = [
  {
    name: "Free",
    price: "0",
    note: "Always",
    items: ["Menu with photos", "Wi-Fi, payment and socials", "Google review link", "Printable table codes"],
  },
  {
    name: "Plus",
    price: "29",
    note: "Per month",
    items: ["Everything in Free", "Stamp card", "Private feedback", "Your guest list", "Staff redeem screen"],
  },
  {
    name: "Pro",
    price: "59",
    note: "Per month",
    items: [
      "Everything in Plus",
      "Birthday and “we miss you” emails",
      "Monthly newsletter, written for you",
      "Monthly results report",
      "Table quiz",
    ],
    featured: true,
  },
];

const faqs = [
  ["Do guests need an app?", "No. They scan the code with their phone camera and the page opens straight away."],
  ["Do I need a new till?", "No. Xana sits alongside whatever you use today."],
  ["What about GDPR?", "Guests choose whether to join and whether to receive emails, and every email can be unsubscribed from. The list is yours."],
  ["Is there a contract?", "No. Month to month, cancel any time. The free page stays free."],
  ["Who makes the table cards?", "We design them in your style, one code per table. Print them yourself, or we can supply clear table stands."],
];

export default function Home() {
  return (
    <main className="landing">
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-noir text-linen">
        <Image
          src={photos.hero.src}
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-noir/60 via-noir/25 to-noir/80" aria-hidden="true" />

        <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-10">
          <Link href="/" aria-label="Xana home">
            <Wordmark className="text-xl" />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
            {nav.map(([t, h]) => (
              <Link key={t} href={h} className="eyebrow text-[11px] text-linen/85 hover:text-linen">
                {t}
              </Link>
            ))}
          </nav>
          <a href="#join" className="eyebrow border border-linen/50 px-4 py-2.5 text-[11px] hover:bg-linen hover:text-noir">
            Get started
          </a>
        </header>

        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-16 text-center">
          <p className="eyebrow rise text-taupe-light">For restaurants, cafés &amp; bars</p>
          <h1 className="rise mt-6 text-[24vw] leading-[0.85] tracking-[0.08em] sm:text-[150px] md:text-[190px]" style={{ animationDelay: "120ms" }}>
            XANA
          </h1>
          <p className="rise mt-6 max-w-xl text-lg font-light tracking-wide text-linen/90 sm:text-xl" style={{ animationDelay: "260ms" }}>
            Turn first visits into regulars.
          </p>
        </div>

        <div className="relative z-10 bg-noir/95">
          <div className="mx-auto grid max-w-6xl gap-px sm:grid-cols-[1fr_1fr_1fr_auto]">
            {["One code on every table", "No app for your guests", "Set up in an evening"].map((t) => (
              <p key={t} className="eyebrow hidden border-r border-white/10 px-6 py-5 text-center text-[11px] text-linen/70 sm:block">
                {t}
              </p>
            ))}
            <a href="#join" className="eyebrow bg-taupe px-8 py-5 text-center text-[11px] text-linen hover:bg-taupe-light hover:text-noir">
              Get your free page
            </a>
          </div>
        </div>
      </section>

      {/* The idea */}
      <section id="idea" className="scroll-mt-4 bg-stone">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-10 md:grid-cols-2 md:py-32">
          <div className="max-w-md">
            <h2 className="text-5xl sm:text-6xl">The idea</h2>
            <div className="mt-6 h-px w-14 bg-noir/60" />
            <p className="mt-8 text-[17px] leading-relaxed text-umber">
              Most guests visit once and never come back. Not because the evening was bad, but because life moves on.
            </p>
            <p className="mt-5 text-[17px] leading-relaxed text-umber">
              Xana puts one quiet code on every table. Guests scan it for your menu, the Wi-Fi and a stamp card, and join your
              guest list along the way. Then, with a birthday invitation here and a &ldquo;we miss you&rdquo; there, Xana brings
              them back.
            </p>
            <p className="mt-5 text-[17px] leading-relaxed text-umber">
              <span className="serif text-2xl text-noir">ξανά</span> means <em>again</em> in Greek.
            </p>
          </div>
          <div className="relative mx-auto h-[460px] w-full max-w-[440px] sm:h-[520px]">
            <div className="absolute left-0 top-0 h-[58%] w-[56%] overflow-hidden bg-umber">
              <Image src={photos.toast.src} alt={photos.toast.alt} fill sizes="(min-width: 768px) 250px, 55vw" className="object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 h-[64%] w-[58%] overflow-hidden bg-umber">
              <Image src={photos.guests.src} alt={photos.guests.alt} fill sizes="(min-width: 768px) 260px, 58vw" className="object-cover" />
            </div>
            <RingText className="absolute -left-6 bottom-6 h-36 w-36 text-umber sm:-left-10 sm:h-40 sm:w-40" />
          </div>
        </div>
      </section>

      {/* Guest side */}
      <section id="features" className="scroll-mt-4">
        <GuestFeatures />
      </section>

      {/* Owner side */}
      <section className="bg-linen">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-10 md:py-32">
          <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
            <div>
              <p className="eyebrow text-taupe">For you</p>
              <h2 className="mt-4 text-5xl leading-tight sm:text-6xl">Regulars, without the work</h2>
              <div className="relative mt-10 hidden h-[340px] overflow-hidden bg-umber md:block">
                <Image src={photos.table.src} alt={photos.table.alt} fill sizes="400px" className="object-cover" />
              </div>
            </div>
            <ol className="grid gap-x-10 sm:grid-cols-2">
              {ownerFeatures.map(([t, b], i) => (
                <li key={t} className="border-t border-hair py-7">
                  <p className="serif text-3xl text-taupe">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 text-2xl">{t}</h3>
                  <p className="mt-2 leading-relaxed text-umber">{b}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="relative overflow-hidden bg-noir text-linen">
        <Image src={photos.room.src} alt="" fill sizes="100vw" className="object-cover opacity-35" />
        <div className="relative mx-auto max-w-4xl px-5 py-28 text-center sm:px-10 md:py-36">
          <p className="eyebrow text-taupe-light">Proof, not promises</p>
          <p className="serif mt-8 text-3xl leading-snug sm:text-[42px] sm:leading-[1.25]">
            &ldquo;In November, 64 guests joined your list. 19 rewards were used, bringing 47 guests back to your tables.&rdquo;
          </p>
          <p className="mx-auto mt-8 max-w-xl text-linen/75">
            Every reward is confirmed by your staff with one tap, so on the 1st of each month you receive a short report of
            exactly what Xana brought back.
          </p>
          <p className="eyebrow mt-6 text-[10px] text-linen/45">Example report · sample figures</p>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-4 bg-fog">
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-10 md:py-32">
          <div className="text-center">
            <h2 className="text-5xl sm:text-6xl">Pricing</h2>
            <div className="mx-auto mt-6 h-px w-14 bg-noir/60" />
            <p className="mt-6 text-umber">Start free. Upgrade when it pays. No contract, no commission. Prices exclude VAT.</p>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {plans.map((p) => (
              <div
                key={p.name}
                className={`flex flex-col px-8 py-10 ${p.featured ? "bg-noir text-linen" : "border border-hair bg-linen"}`}
              >
                <p className={`eyebrow ${p.featured ? "text-taupe-light" : "text-taupe"}`}>{p.name}</p>
                <p className="serif mt-6 text-7xl">
                  <span className="align-top text-3xl">€</span>
                  {p.price}
                </p>
                <p className={`eyebrow mt-2 text-[10px] ${p.featured ? "text-linen/55" : "text-umber/80"}`}>{p.note}</p>
                <ul className="mt-8 flex-1 space-y-3">
                  {p.items.map((i) => (
                    <li key={i} className={`border-b pb-3 text-[15px] ${p.featured ? "border-white/10 text-linen/85" : "border-hair text-umber"}`}>
                      {i}
                    </li>
                  ))}
                </ul>
                <a
                  href="#join"
                  className={`eyebrow mt-10 py-4 text-center text-[11px] ${
                    p.featured ? "bg-taupe-light text-noir hover:bg-linen" : "bg-noir text-linen hover:bg-taupe"
                  }`}
                >
                  {p.name === "Free" ? "Get your free page" : `Choose ${p.name}`}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo */}
      <section className="bg-linen">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-10 md:grid-cols-2 md:py-32">
          <div className="relative h-[420px] overflow-hidden bg-umber md:h-[520px]">
            <Image src={photos.longTable.src} alt={photos.longTable.alt} fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
          </div>
          <div className="text-center md:text-left">
            <p className="eyebrow text-taupe">Try it yourself</p>
            <h2 className="mt-4 text-5xl leading-tight sm:text-6xl">Sit at our table</h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-umber md:max-w-none">
              Scan the code to open our demo restaurant, just as a guest would. Browse the menu, copy the Wi-Fi, collect a
              stamp and leave a note for the manager.
            </p>
            <div className="mt-10 flex flex-col items-center gap-8 sm:flex-row md:items-end">
              <div className="border border-hair bg-white p-4">
                <DemoQr size={132} />
              </div>
              <Link href="/demo" className="eyebrow border-b border-noir pb-1 text-[12px] hover:text-taupe">
                Or open the demo here
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Join */}
      <section id="join" className="scroll-mt-4 bg-stone">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-10 md:grid-cols-[0.9fr_1.1fr] md:py-32">
          <div>
            <h2 className="text-5xl leading-tight sm:text-6xl">Get your free page</h2>
            <div className="mt-6 h-px w-14 bg-noir/60" />
            <p className="mt-8 max-w-md text-[17px] leading-relaxed text-umber">
              Tell us about your place. We&apos;ll set up your page and table codes with you, in your style. Early restaurants are
              looked after personally by the founders.
            </p>
          </div>
          <WaitlistForm />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-linen">
        <div className="mx-auto max-w-3xl px-5 py-24 sm:px-10">
          <h2 className="text-center text-5xl">Questions</h2>
          <div className="mt-12 border-t border-hair">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-hair py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                  <span className="serif text-2xl">{q}</span>
                  <span className="text-2xl font-light text-taupe transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-4 leading-relaxed text-umber">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-noir text-linen">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-14 text-center sm:px-10 md:flex-row md:justify-between md:text-left">
          <Wordmark className="text-2xl" />
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-7">
            {nav.map(([t, h]) => (
              <Link key={t} href={h} className="eyebrow text-[10px] text-linen/70 hover:text-linen">
                {t}
              </Link>
            ))}
          </nav>
          <p className="text-xs text-linen/50">Made in Cyprus · © 2026 Xana · Photos from Unsplash</p>
        </div>
      </footer>
    </main>
  );
}

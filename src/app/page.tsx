import Link from "next/link";
import WaitlistForm from "@/components/WaitlistForm";
import DemoQr from "@/components/DemoQr";

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight ${light ? "text-paper" : "text-ink"}`}>
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <circle cx="14" cy="14" r="13" fill="#c9431b" />
        <path d="M8.5 15.5a5.5 5.5 0 1 0 1.6-5.4" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M7.4 7.2v4.3h4.3" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      xana
    </span>
  );
}

function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="mt-0.5 shrink-0">
      <circle cx="10" cy="10" r="10" fill="#dcefe8" />
      <path d="M6 10.4l2.6 2.6L14 7.6" fill="none" stroke="#1f6f5c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PhonePreview() {
  return (
    <div className="mx-auto w-[290px] rounded-[44px] border-[10px] border-ink bg-ink shadow-[0_30px_60px_-20px_rgba(20,32,27,0.45)]">
      <div className="overflow-hidden rounded-[34px] bg-paper">
        <div className="bg-ink px-5 pb-5 pt-8 text-paper">
          <p className="text-xs uppercase tracking-[0.18em] text-paper/70">Table 7</p>
          <p className="mt-1 font-display text-2xl font-bold">Blue Olive Taverna</p>
          <p className="text-sm text-paper/75">Welcome! Everything you need is here.</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 p-4">
          {[
            ["Menu", "Food & drinks"],
            ["Wi-Fi", "Tap to copy"],
            ["Pay", "Card or Revolut"],
            ["Feedback", "Tell us privately"],
          ].map(([t, s]) => (
            <div key={t} className="rounded-2xl border border-line bg-white p-3">
              <p className="font-semibold">{t}</p>
              <p className="text-xs text-mute">{s}</p>
            </div>
          ))}
        </div>
        <div className="mx-4 mb-4 rounded-2xl bg-coral-tint p-4">
          <p className="text-sm font-semibold">Your stamp card</p>
          <div className="mt-2 flex gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <span
                key={n}
                className={`grid h-8 w-8 place-items-center rounded-full text-xs font-bold ${
                  n <= 3 ? "bg-coral text-white" : n === 5 ? "border-2 border-dashed border-coral text-coral" : "border-2 border-coral/40 text-coral/60"
                }`}
              >
                {n}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs text-ink-soft">2 more visits to a free dessert</p>
        </div>
      </div>
    </div>
  );
}

const steps = [
  {
    n: "1",
    title: "A code on every table",
    body: "We set up your page and send you printed table cards. It takes one evening, and there's nothing to install.",
  },
  {
    n: "2",
    title: "Guests scan for what they need",
    body: "Your menu, the Wi-Fi password, how to pay, a stamp card. No app to download. They join your guest list to collect stamps.",
  },
  {
    n: "3",
    title: "Xana brings them back",
    body: "Birthday treats, a “we miss you” note after a while away, and your news, sent for you. Each month you see who came back.",
  },
];

const guestFeatures = [
  ["Menu with photos", "Update prices and dishes yourself, any time. No reprinting."],
  ["Wi-Fi in one tap", "The password, ready to copy. Staff stop being asked."],
  ["How to pay", "Card, cash or bank details, ready to copy."],
  ["Stamp card", "Each visit adds a stamp. The fifth one earns a reward you choose."],
  ["Private feedback", "Unhappy guests can tell you directly, so you can fix it the same night."],
  ["Google reviews", "Happy guests are one tap from your review page."],
];

const ownerFeatures = [
  ["Your guest list", "Names, emails and birthdays of guests who opted in. The list is yours."],
  ["Birthday treats", "Sent automatically a week before each guest's birthday."],
  ["“We miss you” emails", "Sent when a regular hasn't been back for a while."],
  ["Monthly news", "Your specials and events, written and sent for you."],
  ["Proof every month", "How many guests came back, and what they were worth to you."],
  ["Fun table quiz", "Optional: a quick quiz that shows how other guests answered."],
];

const plans = [
  {
    name: "Free",
    price: "€0",
    note: "forever",
    blurb: "Your table page, ready tonight.",
    items: ["Menu with photos", "Wi-Fi, payment and socials", "Google review link", "Printable table QR codes"],
    highlight: false,
  },
  {
    name: "Plus",
    price: "€29",
    note: "per month",
    blurb: "Start building your regulars.",
    items: ["Everything in Free", "Stamp card", "Private feedback", "Your guest list", "Staff redeem screen"],
    highlight: false,
  },
  {
    name: "Pro",
    price: "€59",
    note: "per month",
    blurb: "We bring them back for you.",
    items: [
      "Everything in Plus",
      "Birthday and “we miss you” emails",
      "Monthly newsletter, written for you",
      "Monthly results report",
      "Table quiz",
    ],
    highlight: true,
  },
];

const faqs = [
  ["Do guests need to download an app?", "No. They scan the code with their phone camera and the page opens straight away."],
  ["Do I need a new till or card machine?", "No. Xana works next to whatever you use now."],
  ["What about GDPR?", "Guests choose whether to join your list and whether to get emails, and every email has an unsubscribe link. The guest list belongs to you."],
  ["Is there a contract?", "No. Pay month to month and cancel any time. The free page stays free."],
  ["How do the table cards work?", "We design them in your colours with a code for each table. Print them yourself, or we can supply clear table stands."],
];

export default function Home() {
  return (
    <main>
      <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" aria-label="Xana home">
            <Logo />
          </Link>
          <nav className="flex items-center gap-2 sm:gap-4">
            <Link href="/demo" className="rounded-full px-3 py-2 text-sm font-semibold text-ink hover:bg-white">
              See the demo
            </Link>
            <a href="#join" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-paper hover:bg-coral">
              Get started free
            </a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-[1.15fr_1fr] md:pt-20">
        <div>
          <p className="inline-flex rounded-full bg-coral-tint px-3 py-1 text-sm font-semibold text-coral">
            For restaurants, cafés and bars
          </p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
            Turn first visits into <span className="text-coral">regulars.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            One code on every table. Guests get your menu, the Wi-Fi and a stamp card. You get their details,
            private feedback, and automatic emails that bring them back.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#join" className="rounded-full bg-coral px-6 py-3.5 font-semibold text-white hover:bg-ink">
              Get your free page
            </a>
            <Link href="/demo" className="rounded-full border border-ink/20 bg-white px-6 py-3.5 font-semibold hover:border-ink">
              Try it as a guest
            </Link>
          </div>
          <p className="mt-5 text-sm text-mute">No app for guests. No new till. Set up in an evening.</p>
        </div>
        <PhonePreview />
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-2 px-4 py-6 sm:flex-row sm:items-center sm:gap-6 sm:px-6">
          <p className="font-display text-3xl font-bold">ξανά</p>
          <p className="text-ink-soft">
            <span className="font-semibold text-ink">xaná</span> means <em>again</em> in Greek. That&apos;s the whole idea:
            the guest who comes once, coming back again.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="max-w-2xl text-4xl font-bold tracking-tight">Most guests visit once. Here&apos;s how you bring them back.</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="rounded-3xl border border-line bg-white p-7">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-display text-lg font-bold text-paper">{s.n}</span>
              <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-ink py-20 text-paper">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral-bright">For your guests</p>
            <h2 className="mt-3 text-3xl font-bold">A reason to scan, every visit</h2>
            <ul className="mt-8 space-y-5">
              {guestFeatures.map(([t, b]) => (
                <li key={t}>
                  <p className="font-semibold">{t}</p>
                  <p className="text-paper/75">{b}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-coral-bright">For you</p>
            <h2 className="mt-3 text-3xl font-bold">Guests who come back, without the work</h2>
            <ul className="mt-8 space-y-5">
              {ownerFeatures.map(([t, b]) => (
                <li key={t}>
                  <p className="font-semibold">{t}</p>
                  <p className="text-paper/75">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">See what your guests would see</h2>
          <p className="mt-4 text-lg text-ink-soft">
            Scan the code with your phone to open our demo restaurant. Check the menu, copy the Wi-Fi, collect a stamp and
            leave feedback, just like a guest would.
          </p>
          <Link href="/demo" className="mt-6 inline-flex rounded-full bg-ink px-6 py-3.5 font-semibold text-paper hover:bg-coral">
            Open the demo here instead
          </Link>
        </div>
        <div className="mx-auto w-full max-w-sm rounded-3xl border border-line bg-white p-8 text-center shadow-sm">
          <p className="font-display text-2xl font-bold">Blue Olive Taverna</p>
          <p className="text-sm text-mute">Demo restaurant · Table 7</p>
          <div className="mx-auto mt-6 w-fit rounded-2xl border border-line p-4">
            <DemoQr />
          </div>
          <p className="mt-5 font-semibold">Scan for the menu, Wi-Fi and your stamp card</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="max-w-2xl text-4xl font-bold tracking-tight">Proof, not promises</h2>
          <p className="mt-4 max-w-2xl text-lg text-ink-soft">
            Every reward a guest uses is tapped by your staff, so on the 1st of each month you get a short email showing
            exactly what Xana brought back.
          </p>
          <div className="mt-10 max-w-2xl rounded-3xl border border-line bg-paper p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-mute">Example monthly report · sample figures</p>
            <p className="mt-3 text-lg leading-relaxed">
              In November, <strong>64 guests</strong> joined your list. <strong>19 rewards</strong> were used,
              bringing <strong>47 guests</strong> back. At your average spend of €30, that&apos;s about{" "}
              <strong>€1,410</strong>. Your best email was the <strong>birthday treat</strong>.
            </p>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <h2 className="text-4xl font-bold tracking-tight">Start free. Upgrade when it pays.</h2>
        <p className="mt-4 text-lg text-ink-soft">No contract. No commission on your sales. Prices exclude VAT.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-3xl p-7 ${p.highlight ? "bg-ink text-paper" : "border border-line bg-white"}`}
            >
              <p className="font-display text-xl font-bold">{p.name}</p>
              <p className={p.highlight ? "text-paper/75" : "text-mute"}>{p.blurb}</p>
              <p className="mt-6">
                <span className="font-display text-5xl font-extrabold">{p.price}</span>{" "}
                <span className={p.highlight ? "text-paper/75" : "text-mute"}>{p.note}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.items.map((i) => (
                  <li key={i} className="flex gap-2.5">
                    <Check />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#join"
                className={`mt-8 rounded-full px-5 py-3 text-center font-semibold ${
                  p.highlight ? "bg-coral text-white hover:bg-coral-bright" : "bg-ink text-paper hover:bg-coral"
                }`}
              >
                {p.name === "Free" ? "Get your free page" : `Start with ${p.name}`}
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="join" className="scroll-mt-20 bg-coral-tint py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="text-4xl font-bold tracking-tight">Get your free page</h2>
            <p className="mt-4 text-lg text-ink-soft">
              Tell us about your place and we&apos;ll set up your page and table codes with you. Early restaurants get
              hands-on help from the founders.
            </p>
            <ul className="mt-6 space-y-3">
              {["Set up with you, in your colours", "Table cards designed for you", "Free page, no card needed"].map((t) => (
                <li key={t} className="flex gap-2.5">
                  <Check />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-white p-6 sm:p-8">
            <WaitlistForm />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <h2 className="text-4xl font-bold tracking-tight">Questions</h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                {q}
                <span className="text-2xl text-coral transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="bg-ink py-12 text-paper">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Logo light />
          <p className="text-sm text-paper/70">Made in Cyprus. © 2026 Xana.</p>
        </div>
      </footer>
    </main>
  );
}

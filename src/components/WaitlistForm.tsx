"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-mute/70 focus:border-ink focus:outline-none";
const label = "mb-1.5 block text-sm font-medium text-ink";

export default function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, source: "landing" }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setMessage(json.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("done");
    } catch {
      setStatus("error");
      setMessage("No connection. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl bg-sea-tint p-8 text-center">
        <p className="font-display text-2xl font-bold text-ink">You&apos;re on the list.</p>
        <p className="mt-2 text-ink-soft">
          We&apos;ll be in touch within a couple of days to set up your free page.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate={false}>
      <div className="sm:col-span-2">
        <label htmlFor="business_name" className={label}>
          Business name
        </label>
        <input id="business_name" name="business_name" required maxLength={120} className={field} placeholder="e.g. Blue Olive Taverna" />
      </div>
      <div>
        <label htmlFor="contact_name" className={label}>
          Your name
        </label>
        <input id="contact_name" name="contact_name" required maxLength={120} autoComplete="name" className={field} />
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className={field} />
      </div>
      <div>
        <label htmlFor="phone" className={label}>
          Phone <span className="font-normal text-mute">(optional)</span>
        </label>
        <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} placeholder="+357" />
      </div>
      <div>
        <label htmlFor="city" className={label}>
          Town or city
        </label>
        <input id="city" name="city" maxLength={80} className={field} placeholder="e.g. Paphos" />
      </div>
      <div>
        <label htmlFor="business_type" className={label}>
          Type of business
        </label>
        <select id="business_type" name="business_type" className={field} defaultValue="Restaurant">
          <option>Restaurant</option>
          <option>Café</option>
          <option>Bar</option>
          <option>Bakery</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="tables_count" className={label}>
          Number of tables <span className="font-normal text-mute">(roughly)</span>
        </label>
        <input id="tables_count" name="tables_count" type="number" min={0} max={1000} inputMode="numeric" className={field} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-full bg-coral px-6 py-4 text-base font-semibold text-white transition hover:bg-ink disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Get my free page"}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-3 text-sm font-medium text-coral">
            {message}
          </p>
        )}
        <p className="mt-3 text-center text-sm text-mute">
          Free to start. No card needed. We only use your details to contact you about Xana.
        </p>
      </div>
    </form>
  );
}

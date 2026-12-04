"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "done" | "error";

const field =
  "w-full border-0 border-b border-noir/30 bg-transparent px-0 py-2.5 text-base text-noir placeholder:text-noir/40 focus:border-noir focus:outline-none focus:ring-0";
const label = "eyebrow block text-[11px] text-umber";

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
      <div className="py-10 text-center">
        <p className="serif text-4xl">Thank you.</p>
        <p className="mt-3 text-umber">We&apos;ll be in touch within a couple of days to set up your page with you.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="business_name" className={label}>
          Business name
        </label>
        <input id="business_name" name="business_name" required maxLength={120} className={field} />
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
          Phone <span className="normal-case tracking-normal text-umber/70">(optional)</span>
        </label>
        <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={field} />
      </div>
      <div>
        <label htmlFor="city" className={label}>
          Town or city
        </label>
        <input id="city" name="city" maxLength={80} className={field} />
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
          Number of tables
        </label>
        <input id="tables_count" name="tables_count" type="number" min={0} max={1000} inputMode="numeric" className={field} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="pt-2 sm:col-span-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="eyebrow w-full bg-noir px-6 py-4 text-[12px] text-linen transition-colors hover:bg-taupe disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Get my free page"}
        </button>
        {status === "error" && (
          <p role="alert" className="mt-3 text-sm text-[#9b2c1c]">
            {message}
          </p>
        )}
        <p className="mt-4 text-center text-sm text-umber">
          Free to start. No card needed. We only use your details to contact you about Xana.
        </p>
      </div>
    </form>
  );
}

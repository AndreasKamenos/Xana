# Xana

Live: https://xana-jade.vercel.app

One QR code on every restaurant table: menu, Wi-Fi, payment details, a stamp card, private feedback, and (soon) automatic emails that bring guests back.

## Pages

- `/`: landing page for restaurant owners, with the early-access sign-up form
- `/demo`: what a guest sees after scanning a table code (demo restaurant, nothing is saved)
- `/api/waitlist`: saves sign-ups to the `waitlist` table in Supabase

## Running locally

```bash
npm install
npm run dev
```

Create `.env.local` with:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=...
```

## Stack

Next.js, Tailwind CSS, Supabase, Vercel. Fonts are self-hosted from Fontsource (Bricolage Grotesque, DM Sans).

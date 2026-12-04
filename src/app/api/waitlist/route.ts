import { createClient } from "@supabase/supabase-js";

function clean(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const v = value.trim();
  return v ? v.slice(0, max) : null;
}

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) {
    return Response.json({ error: "Sign-ups are not switched on yet." }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 400 });
  }

  // Honeypot field: real people never fill it in.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const business_name = clean(body.business_name, 120);
  const contact_name = clean(body.contact_name, 120);
  const email = clean(body.email, 200);
  if (!business_name || !contact_name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      { error: "Please add your business name, your name and a valid email." },
      { status: 400 },
    );
  }

  const tablesRaw = Number(body.tables_count);
  const tables_count =
    Number.isFinite(tablesRaw) && tablesRaw >= 0 && tablesRaw <= 1000 ? Math.round(tablesRaw) : null;

  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await supabase.from("waitlist").insert({
    business_name,
    contact_name,
    email: email.toLowerCase(),
    phone: clean(body.phone, 40),
    city: clean(body.city, 80),
    business_type: clean(body.business_type, 60),
    tables_count,
    source: clean(body.source, 60),
  });

  if (error) {
    return Response.json({ error: "We couldn't save that. Please try again." }, { status: 500 });
  }
  return Response.json({ ok: true });
}

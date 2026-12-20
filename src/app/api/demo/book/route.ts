import { DATE_RE, DEMO_API_BASE, TIME_RE, json } from "@/lib/demo-api";

const FIELDS = ["date", "time", "firstName", "lastName", "email", "phone", "company"] as const;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return json({ error: "Invalid request." }, 400);
  const data = Object.fromEntries(FIELDS.map((k) => [k, typeof body[k] === "string" ? (body[k] as string).trim().slice(0, 200) : ""]));
  if (!DATE_RE.test(data.date) || !TIME_RE.test(data.time)) return json({ error: "Please select a date and time." }, 400);
  if (!data.firstName || !data.lastName) return json({ error: "Please enter your name." }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return json({ error: "Please enter a valid email address." }, 400);
  try {
    const res = await fetch(`${DEMO_API_BASE}/api/demo/book`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    });
    const out = await res.json().catch(() => ({}));
    return json(out, res.status);
  } catch {
    return json({ error: "Booking failed. Please try again or email info@ez-solutions.co." }, 502);
  }
}

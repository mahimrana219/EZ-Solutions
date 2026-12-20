import type { NextRequest } from "next/server";
import { DATE_RE, DEMO_API_BASE, json } from "@/lib/demo-api";

export async function GET(request: NextRequest) {
  const date = request.nextUrl.searchParams.get("date") ?? "";
  if (!DATE_RE.test(date)) return json({ error: "Please pick a valid date." }, 400);
  try {
    const res = await fetch(`${DEMO_API_BASE}/api/demo/slots?date=${date}`, { cache: "no-store", signal: AbortSignal.timeout(10_000) });
    const data = await res.json().catch(() => ({}));
    return json(data, res.status);
  } catch {
    return json({ error: "Could not load time slots. Please try again." }, 502);
  }
}

/**
 * Demo bookings run on the existing EZ Solutions booking system (the "current portal"): it lists
 * free slots and, on booking, emails both sides a Google Meet link. These routes forward to it.
 * Set DEMO_API_BASE if that system moves (e.g. when ez-solutions.co starts serving this site).
 */
export const DEMO_API_BASE = (process.env.DEMO_API_BASE || "https://ez-solutions.co").replace(/\/$/, "");

export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const TIME_RE = /^\d{2}:\d{2}$/;

export function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

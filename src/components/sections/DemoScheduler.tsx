"use client";

import clsx from "clsx";
import { CalendarCheck, Check, ChevronLeft, ChevronRight, Clock, Loader2, Video } from "lucide-react";
import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";

const TZ = "America/Los_Angeles";
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

type Slot = { time: string; booked: boolean; available: boolean };
type Booked = { date: string; time: string; meetLink: string };

/** Today's date in Los Angeles as YYYY-MM-DD (demos run on LA time). */
function todayLA() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}
const iso = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const isWeekend = (y: number, m: number, d: number) => [0, 6].includes(new Date(y, m, d).getDay());

function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
}
function formatDate(d: string) {
  const [y, m, day] = d.split("-").map(Number);
  return new Date(y, m - 1, day).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
}

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-white px-4 text-sm text-ink placeholder:text-subtle transition-colors focus:border-accent focus:outline-none";

export function DemoScheduler() {
  // Built after mount: "today" must come from the visitor's clock, not the build.
  const [today, setToday] = useState<string | null>(null);
  const [view, setView] = useState<{ y: number; m: number } | null>(null);
  const [date, setDate] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [booked, setBooked] = useState<Booked | null>(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", company: "" });

  useEffect(() => {
    const t = todayLA();
    const [y, m] = t.split("-").map(Number);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client clock is only known after mount
    setToday(t);
    setView({ y, m: m - 1 });
  }, []);

  const loadSlots = useCallback(async (d: string) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/demo/slots?date=${d}`, { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load time slots.");
      setSlots(data.slots ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load time slots.");
      setSlots([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const pick = (d: string) => {
    setDate(d);
    setTime(null);
    void loadSlots(d);
  };

  const cells = useMemo(() => {
    if (!view) return [];
    const first = new Date(view.y, view.m, 1).getDay();
    const days = new Date(view.y, view.m + 1, 0).getDate();
    return [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)] as (number | null)[];
  }, [view]);

  const atCurrentMonth = !!(view && today && iso(view.y, view.m, 1) <= today.slice(0, 8) + "01");
  const free = slots.filter((s) => s.available);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!date || !time) return setError("Please select a date and time.");
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/demo/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, time, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Booking failed.");
      setBooked({ date, time, meetLink: data.meetLink || data.booking?.meetLink || "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Booking failed.");
      void loadSlots(date);
    } finally {
      setSubmitting(false);
    }
  };

  if (booked) {
    return (
      <div className="mx-auto max-w-xl rounded-[1.75rem] border border-line bg-white p-8 text-center shadow-[var(--shadow-card)] md:p-12">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-accent/10 text-accent">
          <Check className="size-7" aria-hidden />
        </span>
        <h2 className="display-md mt-6">Your demo is booked</h2>
        <p className="mt-3 text-muted">
          {formatDate(booked.date)} at {formatTime(booked.time)} (Los Angeles time). We&apos;ve emailed you the details.
        </p>
        {booked.meetLink && (
          <a
            href={booked.meetLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white hover:bg-accent-hover"
          >
            <Video className="size-4" aria-hidden /> Open Google Meet link
          </a>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Step 1: date */}
      <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-accent">STEP 1</p>
        <h2 className="mt-2 font-display text-2xl font-semibold">Select a date</h2>

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            disabled={!view || atCurrentMonth}
            onClick={() => view && setView(view.m === 0 ? { y: view.y - 1, m: 11 } : { y: view.y, m: view.m - 1 })}
            className="grid size-10 place-items-center rounded-full text-ink/70 hover:bg-ink/5 disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <p className="font-display font-semibold" aria-live="polite">
            {view ? new Date(view.y, view.m, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" }) : " "}
          </p>
          <button
            type="button"
            aria-label="Next month"
            disabled={!view}
            onClick={() => view && setView(view.m === 11 ? { y: view.y + 1, m: 0 } : { y: view.y, m: view.m + 1 })}
            className="grid size-10 place-items-center rounded-full text-ink/70 hover:bg-ink/5"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS.map((w) => (
            <span key={w} className="py-2 text-xs font-semibold text-subtle">{w}</span>
          ))}
          {view &&
            today &&
            cells.map((d, i) => {
              if (!d) return <span key={i} />;
              const v = iso(view.y, view.m, d);
              const off = v < today || isWeekend(view.y, view.m, d);
              const on = v === date;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={off}
                  onClick={() => pick(v)}
                  aria-pressed={on}
                  aria-label={formatDate(v)}
                  className={clsx(
                    "mx-auto grid size-11 place-items-center rounded-full text-sm font-medium transition-colors",
                    on ? "bg-accent text-white" : off ? "text-ink/25 line-through" : "text-ink hover:bg-accent/10 hover:text-accent",
                    v === today && !on && "ring-1 ring-accent/40",
                  )}
                >
                  {d}
                </button>
              );
            })}
        </div>
        <p className="mt-5 text-xs text-subtle">Monday to Friday only. Times are shown in Los Angeles time (PT).</p>
      </div>

      {/* Step 2 + 3: time and details */}
      <div className="rounded-[1.75rem] border border-line bg-white p-6 shadow-[var(--shadow-card)] md:p-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-accent">STEP 2</p>
        <h2 className="mt-2 font-display text-2xl font-semibold">What time works best?</h2>

        {!date ? (
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <CalendarCheck className="size-4 text-accent" aria-hidden /> Pick a date on the calendar to see open times.
          </p>
        ) : loading ? (
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <Loader2 className="size-4 animate-spin" aria-hidden /> Loading times for {formatDate(date)}…
          </p>
        ) : (
          <>
            <p className="mt-2 text-sm text-muted">{formatDate(date)}</p>
            {free.length === 0 && !error ? (
              <p className="mt-6 text-sm text-muted">No open times on this day. Please try another date.</p>
            ) : (
              <div className="mt-5 grid grid-cols-3 gap-2">
                {slots.map((s) => (
                  <button
                    key={s.time}
                    type="button"
                    disabled={!s.available}
                    onClick={() => setTime(s.time)}
                    aria-pressed={time === s.time}
                    className={clsx(
                      "flex h-11 items-center justify-center gap-1.5 rounded-xl border text-sm font-medium transition-colors",
                      time === s.time
                        ? "border-accent bg-accent text-white"
                        : s.available
                          ? "border-line text-ink hover:border-accent hover:text-accent"
                          : "border-line text-ink/25 line-through",
                    )}
                  >
                    <Clock className="size-3.5" aria-hidden /> {formatTime(s.time)}
                  </button>
                ))}
              </div>
            )}
          </>
        )}

        {time && (
          <form onSubmit={onSubmit} className="mt-8 border-t border-line pt-6">
            <p className="text-xs font-semibold tracking-[0.2em] text-accent">STEP 3</p>
            <h3 className="mt-2 font-display text-xl font-semibold">Your details</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {(
                [
                  ["firstName", "First name", "text", true, "given-name"],
                  ["lastName", "Last name", "text", true, "family-name"],
                  ["email", "Work email", "email", true, "email"],
                  ["phone", "Phone (optional)", "tel", false, "tel"],
                ] as const
              ).map(([k, label, type, req, ac]) => (
                <label key={k} className="block">
                  <span className="sr-only">{label}</span>
                  <input
                    type={type}
                    required={req}
                    autoComplete={ac}
                    placeholder={label}
                    value={form[k]}
                    onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                    className={inputCls}
                  />
                </label>
              ))}
              <label className="block sm:col-span-2">
                <span className="sr-only">Company</span>
                <input
                  type="text"
                  autoComplete="organization"
                  placeholder="Company (optional)"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className={inputCls}
                />
              </label>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              {submitting ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <CalendarCheck className="size-4" aria-hidden />}
              Book {formatTime(time)} demo
            </button>
            <p className="mt-3 text-xs text-subtle">You and our team will both get a Google Meet link by email.</p>
          </form>
        )}

        {error && (
          <p role="alert" className="mt-5 rounded-xl bg-accent/10 px-4 py-3 text-sm text-accent">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

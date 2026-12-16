const fmt = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** "2026-06-10" → "June 10, 2026" (UTC so server and client agree). */
export const formatDate = (iso: string) => fmt.format(new Date(`${iso}T00:00:00Z`));

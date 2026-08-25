// All dates in the data model are ISO strings ("YYYY-MM-DD" or full ISO datetime).
// "Today" for the demo is fixed so seeded overdue/renewal states never drift.

export const DEMO_TODAY = "2026-08-25";

export function today(): Date {
  return new Date(DEMO_TODAY + "T00:00:00");
}

export function parseDate(iso: string): Date {
  return new Date(iso.length <= 10 ? iso + "T00:00:00" : iso);
}

export function formatDate(iso: string): string {
  return parseDate(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatDateTime(iso: string): string {
  const d = parseDate(iso);
  return (
    d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) +
    " · " +
    d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  );
}

export function daysBetween(fromIso: string, toIso: string): number {
  const from = parseDate(fromIso);
  const to = parseDate(toIso);
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.round((to.getTime() - from.getTime()) / msPerDay);
}

export function daysUntil(iso: string): number {
  return daysBetween(DEMO_TODAY, iso);
}

export function isPast(iso: string): boolean {
  return daysUntil(iso) < 0;
}

import { sessions } from "@/content/site";

/** Current wall-clock time in Dhaka, independent of the visitor's timezone. */
export function dhakaNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const date = new Date(get("year"), get("month") - 1, get("day"));
  return { date, day: date.getDay(), hour: get("hour") % 24, minute: get("minute") };
}

export type ServiceState =
  | { kind: "now"; session: (typeof sessions)[number] }
  | { kind: "soon"; session: (typeof sessions)[number] }
  | { kind: "closed" };

export function serviceState(): ServiceState {
  const { hour, minute } = dhakaNow();
  const h = hour + minute / 60;
  for (const s of sessions) if (h >= s.start && h < s.end) return { kind: "now", session: s };
  const next = sessions.find((s) => h < s.start);
  return next ? { kind: "soon", session: next } : { kind: "closed" };
}

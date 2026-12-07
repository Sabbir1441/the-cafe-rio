import type { Locale } from "@/content/site";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** Format a number in the locale's digits. `group` adds thousands separators (Indian grouping). */
export function num(n: number | string, locale: Locale, group = false): string {
  const s = group ? Number(n).toLocaleString("en-IN") : String(n);
  return locale === "bn" ? s.replace(/\d/g, (d) => BN_DIGITS[+d]) : s;
}

export const taka = (n: number, locale: Locale) => `৳${num(n, locale, true)}`;

export const toLatinDigits = (s: string) => s.replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));

/** Build a localized href. Bangla lives at the root, English under /en. */
export function href(locale: Locale, path = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (locale === "bn") return p;
  return p === "/" ? "/en/" : `/en${p}`;
}

/** Same page in the other language. */
export function switchHref(locale: Locale, pathname: string): string {
  if (locale === "en") return pathname.replace(/^\/en(\/|$)/, "/") || "/";
  return pathname === "/" ? "/en/" : `/en${pathname}`;
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Locale } from "@/content/site";
import { pricePlans, priceByDay, regularPrice } from "@/content/site";
import { getDict } from "@/content/dict";
import { href, num, taka } from "@/lib/i18n";
import { dhakaNow } from "@/lib/time";

function useToday() {
  const [day, setDay] = useState<number | null>(null);
  useEffect(() => setDay(dhakaNow().day), []);
  return day;
}

/** Compact ticket showing today's buffet price. In the hero it drops in, gets stamped, and the price falls from the regular rate. */
export function TodayTicket({ locale, className = "", hero = false }: { locale: Locale; className?: string; hero?: boolean }) {
  const d = getDict(locale);
  const day = useToday();
  const price = day === null ? null : priceByDay[day];
  const numRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!hero || price === null || !numRef.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = numRef.current;
    const o = { v: regularPrice };
    el.textContent = taka(regularPrice, locale);
    const w = window as unknown as { __rioReady?: boolean; __rioTransitioning?: boolean };
    let tw: gsap.core.Tween | undefined;
    const go = () => {
      if (tw) return;
      tw = gsap.to(o, { v: price, duration: 1.4, delay: 1.1, ease: "power3.out", onUpdate: () => { el.textContent = taka(Math.round(o.v), locale); } });
    };
    const on = () => { if (w.__rioReady && !w.__rioTransitioning) go(); };
    on();
    window.addEventListener("rio:ready", on);
    window.addEventListener("rio:pt-done", on);
    const t = setTimeout(go, 3200);
    return () => { window.removeEventListener("rio:ready", on); window.removeEventListener("rio:pt-done", on); clearTimeout(t); tw?.kill(); el.textContent = taka(price, locale); };
  }, [hero, price, locale]);

  return (
    <div className={`${hero ? "ticket-drop" : ""} ${className}`}>
      {hero && (
        <span className={`stamp -right-3 -top-4 h-12 w-12 md:-right-5 md:-top-6 md:h-16 md:w-16 md:text-[15px] ${locale === "bn" ? "text-[14px]" : "text-[10px] tracking-wide"}`}>{d.common.today}</span>
      )}
      <div className="ticket bg-paper text-ink shadow-[0_18px_40px_-18px_rgba(22,17,14,.45)] [--stub:62%]">
        <div className="px-4 pb-2.5 pt-3 md:px-5 md:pt-4">
          <p className="t-label text-stone">{d.home.ticketLabel}</p>
          <p className="mt-1 text-[13px] font-medium md:text-sm">{day === null ? " " : d.days[day]}</p>
          <p ref={numRef} className="t-num mt-1 tabular-nums text-[34px] md:text-[52px]">{price === null ? " " : taka(price, locale)}</p>
        </div>
        <div className="perf mx-3" />
        <div className="flex items-center justify-between gap-3 px-4 py-2 text-[11.5px] text-stone md:px-5 md:py-2.5 md:text-[12px]">
          <span className="hidden md:inline">{d.common.perPerson}</span>
          <span className="line-through">{d.common.regular} {taka(regularPrice, locale)}</span>
        </div>
      </div>
    </div>
  );
}

/** Weekly price tickets with today's highlighted. */
export function PriceTickets({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const day = useToday();
  return (
    <div className="grid gap-2.5 md:grid-cols-3 md:gap-5">
      {pricePlans.map((p, i) => {
        const today = day !== null && p.days.includes(day);
        return (
          <div key={p.id} className="reveal" data-delay={i * 90}>
            <div className={`ticket h-full [--stub:50%] md:[--stub:68%] ${today ? "bg-ink text-paper" : "bg-paper text-ink"}`}>
              {/* Mobile: one compact row. Desktop: tall ticket. */}
              <div className="flex items-center justify-between gap-4 px-5 py-4 md:block md:px-7 md:pb-6 md:pt-7">
                <div>
                  <p className="flex items-center gap-2">
                    <span className="t-h3">{p.name[locale]}</span>
                    {today && <span className="rounded-sm bg-red px-1.5 py-0.5 text-[11px] font-semibold text-white">{d.common.today}</span>}
                  </p>
                  <p className={`mt-0.5 text-[13px] md:mt-1.5 md:text-sm ${today ? "text-paper/60" : "text-stone"}`}>{p.note[locale]}</p>
                </div>
                <div className="text-right md:mt-8 md:text-left">
                  <p className={`text-[12px] line-through md:text-sm ${today ? "text-paper/45" : "text-stone-light"}`}>{taka(regularPrice, locale)}</p>
                  <p className="t-num text-[34px] md:text-[64px]">{taka(p.price, locale)}</p>
                </div>
              </div>
              <div className="hidden md:block">
                <div className="perf mx-4" />
                <div className="flex items-center justify-between px-7 py-4 text-sm">
                  <span className={today ? "text-paper/60" : "text-stone"}>{d.common.perPerson} · NET</span>
                  <Link href={href(locale, "/book/")} className={`font-semibold link-u ${today ? "text-paper" : "text-red"}`}>{d.nav.book}</Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const priceFromLabel = (locale: Locale) => taka(Math.min(...priceByDay), locale);
export const numLocal = num;

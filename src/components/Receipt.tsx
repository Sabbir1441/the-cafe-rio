"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import type { Locale } from "@/content/site";
import { priceByDay, regularPrice } from "@/content/site";
import { menu, totalItems } from "@/content/menu";
import { getDict } from "@/content/dict";
import { num, taka } from "@/lib/i18n";
import { dhakaNow } from "@/lib/time";

type W = Window & { __rioReady?: boolean; __rioTransitioning?: boolean };

/** Runs `cb` once the preloader / page curtain has cleared. */
function onStage(cb: () => void) {
  const w = window as W;
  let done = false;
  const go = () => { if (!done && w.__rioReady && !w.__rioTransitioning) { done = true; cb(); } };
  go();
  window.addEventListener("rio:ready", go);
  window.addEventListener("rio:pt-done", go);
  const t = setTimeout(() => { if (!done) { done = true; cb(); } }, 3200);
  return () => { window.removeEventListener("rio:ready", go); window.removeEventListener("rio:pt-done", go); clearTimeout(t); };
}

/**
 * The hero object: a buffet bill that prints out of a slot. The whole menu
 * scrolls past at ৳0 a line, and the total at the bottom is today's one price.
 */
export default function Receipt({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const bn = locale === "bn";
  const paper = useRef<HTMLDivElement>(null);
  const totalRef = useRef<HTMLSpanElement>(null);
  const [day, setDay] = useState<number | null>(null);
  const [stamp, setStamp] = useState("");

  const items = menu.filter((c) => c.id !== "sauces").flatMap((c) => c.items.slice(0, 6).map((it) => it.name.replace(/\s*\(.*?\)/g, "").split(" / ")[0]));
  const lines = Array.from(new Set(items)).slice(0, 34);

  useEffect(() => {
    const now = dhakaNow();
    setDay(now.day);
    const dd = String(now.date.getDate()).padStart(2, "0");
    const mm = String(now.date.getMonth() + 1).padStart(2, "0");
    const s = `${dd}.${mm}.${now.date.getFullYear()}`;
    setStamp(bn ? num(s, locale) : s);
  }, [bn, locale]);

  useEffect(() => {
    if (day === null || !paper.current) return;
    const price = priceByDay[day];
    const el = paper.current;
    const total = totalRef.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { total.textContent = taka(price, locale); return; }
    gsap.set(el, { yPercent: -101, rotate: 0, force3D: true });
    el.style.willChange = "transform";
    total.textContent = taka(regularPrice, locale);
    let tl: gsap.core.Timeline | undefined;
    const cancel = onStage(() => {
      const o = { v: regularPrice };
      tl = gsap.timeline({ delay: 0.2, onComplete: () => { el.style.willChange = "auto"; } })
        // One continuous feed: the paper slides out of the slot and eases into its tilt.
        .to(el, { yPercent: 0, rotate: -2.5, duration: 2.2, ease: "power2.out", force3D: true })
        // Count the price down once the paper is mostly out, so the text isn't repainting mid-slide.
        .to(o, { v: price, duration: 1.2, ease: "power2.out", onUpdate: () => { total.textContent = taka(Math.round(o.v), locale); } }, 1.3);
    });
    return () => { cancel(); tl?.kill(); };
  }, [day, locale]);

  const price = day === null ? null : priceByDay[day];
  const zero = bn ? "৳০" : "৳0";

  return (
    <div className="relative">
      {/* Printer slot */}
      <div className="relative z-20 mx-auto h-4 w-[92%] rounded-[3px] bg-ink-3 shadow-[inset_0_-3px_0_rgba(0,0,0,.45)] md:h-5">
        <span className="absolute right-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-red md:right-4" />
        <span className="absolute inset-x-6 bottom-[3px] h-[2px] rounded-full bg-black/70" />
      </div>

      {/* Paper */}
      <div className="relative -mt-2 overflow-hidden px-[6%] pb-4 md:pb-8">
        <div ref={paper} className="receipt relative origin-top bg-[#fbf8f2] text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,.7)]">
          <div className="px-4 pb-3 pt-5 text-center md:px-6 md:pt-7">
            <img src="/brand/logo-dark.png" alt="" className="mx-auto h-5 w-auto md:h-7" />
            <p className="mt-2 whitespace-nowrap font-receipt text-[10px] uppercase tracking-[.16em] text-stone md:text-[11px] md:tracking-[.14em]">Unlimited Buffet · Dhaka</p>
            <div className="mt-3 flex justify-between font-receipt text-[10.5px] text-stone md:text-[11.5px]">
              <span>{stamp || " "}</span>
              <span>{day === null ? " " : d.days[day]}</span>
            </div>
          </div>
          <div className="mx-4 border-t border-dashed border-ink/30 md:mx-6" />

          {/* Endless menu roll */}
          <div className="relative mx-4 h-[150px] overflow-hidden md:mx-6 md:h-[clamp(120px,20vh,220px)] [mask-image:linear-gradient(transparent,#000_18%,#000_82%,transparent)]">
            <ul className="receipt-roll py-2 font-receipt text-[11.5px] leading-[1.9] md:text-[13px]">
              {[0, 1].map((copy) =>
                lines.map((l, i) => (
                  <li key={`${copy}-${i}`} className="flex items-baseline gap-1.5" aria-hidden={copy === 1}>
                    <span className="w-5 shrink-0 tabular-nums text-stone-light">{String(i + 1).padStart(2, "0")}</span>
                    <span className="truncate">{l}</span>
                    <span className="min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-ink/35" />
                    <span className="shrink-0 tabular-nums">{zero}</span>
                  </li>
                ))
              )}
            </ul>
          </div>

          <div className="mx-4 border-t border-dashed border-ink/30 md:mx-6" />
          <div className="px-4 py-3 md:px-6 md:py-4">
            <div className="flex justify-between font-receipt text-[11px] text-stone md:text-[12.5px]">
              <span>{bn ? "আইটেম" : "Items"}</span>
              <span>{num(totalItems("uttara"), locale)}+</span>
            </div>
            <div className="flex justify-between font-receipt text-[11px] text-stone md:text-[12.5px]">
              <span>{d.common.regular}</span>
              <span className="line-through">{taka(regularPrice, locale)}</span>
            </div>
            <div className="mt-2 flex items-end justify-between border-t-2 border-ink pt-2">
              <span className="text-[13px] font-semibold md:text-[15px]">{bn ? "মোট, জনপ্রতি" : "Total, per person"}</span>
              <span ref={totalRef} className="t-num text-[34px] tabular-nums md:text-[clamp(36px,5.4vh,50px)]">{price === null ? " " : taka(price, locale)}</span>
            </div>
            <div className="mt-3 h-8 bg-[repeating-linear-gradient(90deg,#16110e_0_2px,transparent_2px_4px,#16110e_4px_5px,transparent_5px_8px,#16110e_8px_11px,transparent_11px_12px)] md:h-10" aria-hidden="true" />
            <p className={`mt-2 text-center text-stone ${bn ? "text-[12px] md:text-[13px]" : "font-receipt text-[10px] uppercase tracking-[.2em] md:text-[11px]"}`}>{bn ? "যত খুশি খান · আবার আসবেন" : "Eat all you like · Come again"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

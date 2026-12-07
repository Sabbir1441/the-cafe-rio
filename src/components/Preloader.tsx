"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import type { Locale } from "@/content/site";

type W = Window & { __rioReady?: boolean; __lenis?: { stop(): void; start(): void } };

const ready = () => {
  (window as W).__rioReady = true;
  window.dispatchEvent(new Event("rio:ready"));
};

/**
 * The front door. Every load of the home page (and the first page of a visit
 * elsewhere) opens on the restaurant's closed doors with an "open" sign
 * swinging on its strings. The welcome comes up, the handles press, and both
 * doors swing inward onto the page, which settles as if you just stepped in.
 * Skipped via html.seen, set by an inline script before paint.
 */
export default function Preloader({ locale }: { locale: Locale }) {
  const root = useRef<HTMLDivElement>(null);
  const bn = locale === "bn";

  useEffect(() => {
    const html = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (html.classList.contains("seen") || reduce || !root.current) { html.classList.add("seen"); ready(); return; }
    try { sessionStorage.setItem("rio-seen", "1"); } catch {}

    const el = root.current;
    const q = gsap.utils.selector(el);
    const w = window as W;
    w.__lenis?.stop();
    const hero = document.querySelector<HTMLElement>("[data-hero-dark]");

    const finish = () => { html.classList.add("seen"); w.__lenis?.start(); if (hero) gsap.set(hero, { clearProps: "transform,transformOrigin" }); };
    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });
    tl.fromTo(q(".pl-sign"), { yPercent: -160, rotate: 14 }, { yPercent: 0, rotate: 0, duration: 1.5, ease: "elastic.out(1, .38)" }, 0.1)
      .from(q(".pl-kicker"), { yPercent: 110, opacity: 0, duration: 0.7 }, 0.35)
      .from(q(".pl-word"), { yPercent: 110, duration: 0.9 }, 0.45)
      .from(q(".pl-sub"), { y: 14, opacity: 0, duration: 0.7 }, 0.7)
      .from(q(".pl-line"), { scaleX: 0, duration: 1, ease: "power2.inOut" }, 0.6)
      // The handles press down, then the doors give.
      .to(q(".pl-copy"), { y: -24, opacity: 0, duration: 0.4, ease: "power3.in" }, 1.6)
      .fromTo(q(".pl-handle"), { opacity: 0, scaleX: 0.4 }, { opacity: 1, scaleX: 1, duration: 0.3, ease: "power2.out" }, 1.75)
      .to(q(".pl-handle"), { rotate: 22, duration: 0.16, ease: "power2.in" }, 1.95)
      .to(q(".pl-handle"), { rotate: 0, duration: 0.4, ease: "back.out(3)" }, 2.11)
      .to(q(".pl-left"), { rotateY: 84, duration: 1.35, ease: "power3.inOut" }, 2.15)
      .to(q(".pl-right"), { rotateY: -84, duration: 1.35, ease: "power3.inOut" }, 2.15)
      .to(q(".pl-shade"), { opacity: 0.85, duration: 1.2, ease: "power2.in" }, 2.2)
      .to(q(".pl-door"), { opacity: 0, duration: 0.35, ease: "power1.in" }, 3.15)
      .add(ready, 2.6);
    if (hero) tl.fromTo(hero, { scale: 1.08, transformOrigin: "50% 30%" }, { scale: 1, duration: 1.7, ease: "power3.out" }, 2.15);

    // Tap anywhere to walk straight in.
    const skip = () => { if (tl.time() < 1.6) tl.time(1.6); tl.timeScale(1.6); };
    el.addEventListener("pointerdown", skip);
    // Hard stop in case timers are throttled (background tab).
    const t = setTimeout(() => tl.progress(1), 6000);
    return () => { clearTimeout(t); el.removeEventListener("pointerdown", skip); tl.kill(); finish(); };
  }, []);

  const Door = ({ side }: { side: "left" | "right" }) => (
    <div className={`pl-door pl-${side} absolute inset-y-0 ${side === "left" ? "left-0 origin-left border-r" : "right-0 origin-right border-l"} w-[calc(50%+1px)] border-black/60 bg-ink [backface-visibility:hidden]`}>
      {/* Frame, glass and kick plate */}
      <div className="absolute inset-3 border border-paper/[.07] md:inset-6" />
      <div className={`absolute top-[9%] bottom-[30%] ${side === "left" ? "left-[14%] right-[12%]" : "left-[12%] right-[14%]"} border border-paper/10 bg-[linear-gradient(115deg,rgba(243,237,227,.05)_0%,rgba(243,237,227,.015)_40%,rgba(243,237,227,.06)_41%,rgba(243,237,227,.015)_55%)]`} />
      <div className={`absolute bottom-[8%] h-[14%] ${side === "left" ? "left-[14%] right-[12%]" : "left-[12%] right-[14%]"} border border-paper/[.07]`} />
      {/* Push handle near the seam */}
      <div className={`absolute top-[47%] ${side === "left" ? "right-3 md:right-6" : "left-3 md:left-6"}`}>
        <div className={`pl-handle h-2 opacity-0 w-12 rounded-full bg-[#b8925a] shadow-[0_2px_0_rgba(0,0,0,.5)] md:w-16 ${side === "left" ? "origin-right" : "origin-left"}`} />
      </div>
      <div className="pl-shade pointer-events-none absolute inset-0 bg-black opacity-0" />
    </div>
  );

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <Door side="left" />
      <Door side="right" />

      <div className="pl-copy absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-paper">
        {/* Hanging sign */}
        <div className="pl-sign relative mb-8 origin-top md:mb-10">
          <svg className="absolute bottom-full left-1/2 h-[46px] w-[120px] -translate-x-1/2 md:h-[60px] md:w-[150px]" viewBox="0 0 150 60" fill="none" aria-hidden="true">
            <path d="M15 60 L75 2 L135 60" stroke="rgba(243,237,227,.35)" strokeWidth="1.2" />
            <circle cx="75" cy="3" r="3" fill="#b8925a" />
          </svg>
          <div className="flex items-center gap-2.5 rounded-[4px] bg-paper px-4 py-2.5 text-ink shadow-[0_18px_30px_-12px_rgba(0,0,0,.7)] md:gap-3 md:px-5 md:py-3">
            <img src="/brand/logo-mark.png" alt="" className="h-7 w-auto md:h-8" />
            <span className="h-6 w-px bg-ink/15" />
            <span className={`font-semibold text-red ${bn ? "text-[17px] md:text-[19px]" : "text-[13px] uppercase tracking-[.2em] md:text-sm"}`}>{bn ? "খোলা আছে" : "Open"}</span>
          </div>
        </div>

        <div className="overflow-hidden">
          <p className={`pl-kicker text-paper/55 ${bn ? "text-[14px] md:text-[15px]" : "text-[11px] uppercase tracking-[.24em] md:text-xs"}`}>{bn ? "দ্য ক্যাফে রিও" : "The Cafe Rio"}</p>
        </div>
        <div className="overflow-hidden pb-1">
          <h2 className="pl-word t-hero mt-1 leading-[1.05]">{bn ? "স্বাগতম" : "Welcome"}</h2>
        </div>
        <div className="pl-line mt-4 h-px w-24 origin-center bg-red md:w-32" />
        <p className="pl-sub mt-4 text-[15px] text-paper/70 md:text-[17px]">{bn ? "ভেতরে আসুন, আপনার টেবিল তৈরি" : "Come in, your table is ready"}</p>
      </div>
    </div>
  );
}

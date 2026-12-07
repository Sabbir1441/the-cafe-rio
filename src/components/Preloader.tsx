"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type W = Window & { __rioReady?: boolean };

const ready = () => {
  (window as W).__rioReady = true;
  window.dispatchEvent(new Event("rio:ready"));
};

/**
 * First visit in a session: ink panel with the Rio mark, a red underlay,
 * both lift away to reveal the page. Later visits skip it (html.seen,
 * set by an inline script before paint, so there is no flash).
 */
export default function Preloader({ words }: { words: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (html.classList.contains("seen") || reduce || !root.current) { ready(); return; }
    try { sessionStorage.setItem("rio-seen", "1"); } catch {}

    const el = root.current;
    const q = gsap.utils.selector(el);
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();

    const tl = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => { html.classList.add("seen"); lenis?.start(); },
    });
    tl.from(q(".pl-mark"), { yPercent: 120, rotate: -25, duration: 1 })
      .from(q(".pl-word"), { yPercent: 110, duration: 0.8, stagger: 0.08 }, 0.2)
      .fromTo(q(".pl-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.15)
      .to(q(".pl-inner"), { yPercent: -40, opacity: 0, duration: 0.6, ease: "power3.in" }, 1.25)
      .to(q(".pl-ink"), { yPercent: -100, duration: 0.95, ease: "expo.inOut" }, 1.4)
      .to(q(".pl-red"), { yPercent: -100, duration: 0.95, ease: "expo.inOut" }, 1.52)
      .add(ready, 1.85);
    // Hard stop in case timers are throttled (background tab).
    const t = setTimeout(() => { tl.progress(1); }, 4500);
    return () => { clearTimeout(t); tl.kill(); };
  }, []);

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="pl-red bg-red" />
      <div className="pl-ink flex items-center justify-center bg-ink text-paper">
        <div className="pl-inner flex flex-col items-center">
          <div className="overflow-hidden">
            <img src="/brand/logo-mark.png" alt="" className="pl-mark h-16 w-auto md:h-20" />
          </div>
          <div className="mt-5 flex gap-3 overflow-hidden text-[13px] text-paper/60 md:text-sm">
            {words.map((w, i) => (
              <span key={i} className="pl-word inline-block">{w}</span>
            ))}
          </div>
          <div className="mt-4 h-px w-40 bg-paper/15">
            <div className="pl-bar h-full origin-left bg-red" />
          </div>
        </div>
      </div>
    </div>
  );
}

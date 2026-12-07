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
 * Two beats. First the logo with a loading bar. Then the restaurant's front
 * doors: walnut double doors in a lit doorway, the Rio mark on each glass.
 * They swing inward, warm light spills out, and the view walks through the
 * doorway onto the page. Plays on every home load and on the first page of a
 * visit elsewhere (html.seen is set by an inline script before paint).
 */
export default function Preloader({ locale }: { locale: Locale }) {
  const root = useRef<HTMLDivElement>(null);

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

    // How far the camera must push for the doorway to fill the screen.
    const op = q(".pl-opening")[0] as HTMLElement;
    const r = op.getBoundingClientRect();
    const push = Math.max(innerWidth / r.width, innerHeight / r.height) * 1.25;

    const finish = () => { html.classList.add("seen"); w.__lenis?.start(); if (hero) gsap.set(hero, { clearProps: "transform,transformOrigin" }); };
    const tl = gsap.timeline({ onComplete: finish });

    // Beat 1: logo and loading bar.
    tl.from(q(".pl-logo"), { yPercent: 40, opacity: 0, duration: 0.8, ease: "expo.out" }, 0.1)
      .fromTo(q(".pl-bar"), { scaleX: 0 }, { scaleX: 1, duration: 1.15, ease: "power2.inOut" }, 0.25)
      .to(q(".pl-intro"), { opacity: 0, duration: 0.5, ease: "power2.inOut" }, 1.5)
      // Beat 2: standing at the door. A glint crosses the glass, a small step forward.
      .fromTo(q(".pl-glint"), { xPercent: -160 }, { xPercent: 260, duration: 1.1, ease: "power2.inOut" }, 1.75)
      .to(q(".pl-scene"), { scale: 1.05, duration: 0.9, ease: "power1.inOut" }, 1.8)
      // The doors swing in.
      .to(q(".pl-left"), { rotateY: 96, duration: 1.6, ease: "power2.inOut" }, 2.45)
      .to(q(".pl-right"), { rotateY: -96, duration: 1.6, ease: "power2.inOut" }, 2.45)
      .to(q(".pl-shade"), { opacity: 0.75, duration: 1.4, ease: "power1.in" }, 2.5)
      .fromTo(q(".pl-light"), { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power2.out" }, 2.6)
      .to(q(".pl-light"), { opacity: 0, duration: 0.9, ease: "power2.in" }, 3.5)
      // Walk through.
      .to(q(".pl-scene"), { scale: push, duration: 1.45, ease: "power3.in" }, 2.85)
      .to(q(".pl-scene"), { opacity: 0, duration: 0.3, ease: "none" }, 4.0)
      .add(ready, 3.6);
    if (hero) tl.fromTo(hero, { scale: 1.12, transformOrigin: "50% 40%" }, { scale: 1, duration: 1.5, ease: "power3.out" }, 3.55);

    // Tap anywhere to walk straight in.
    const skip = () => { if (tl.time() < 2.4) tl.time(2.4); tl.timeScale(1.8); };
    el.addEventListener("pointerdown", skip);
    // Hard stop in case timers are throttled (background tab).
    const t = setTimeout(() => tl.progress(1), 7500);
    return () => { clearTimeout(t); el.removeEventListener("pointerdown", skip); tl.kill(); finish(); };
  }, []);

  const Door = ({ side }: { side: "left" | "right" }) => (
    <div className={`pl-door pl-${side}`}>
      <div className="pl-panel pl-glass">
        <img src="/brand/logo-mark.png" alt="" className="pl-emblem" />
        <span className="pl-glint" />
      </div>
      <div className="pl-panel pl-low" />
      <span className="pl-pull" />
      <span className="pl-edge" />
      <span className="pl-shade" />
    </div>
  );

  return (
    <div ref={root} className="preloader" aria-hidden="true" data-locale={locale}>
      {/* Beat 2: the doorway (sits under the intro) */}
      <div className="pl-scene">
        <div className="pl-light" />
        <div className="pl-wall" />
        <div className="pl-floor" />
        <div className="pl-mat" />
        <div className="pl-frame" />
        <div className="pl-opening">
          <Door side="left" />
          <Door side="right" />
        </div>
      </div>

      {/* Beat 1: logo loader */}
      <div className="pl-intro absolute inset-0 flex flex-col items-center justify-center bg-ink">
        <img src="/brand/logo-light.png" alt="" className="pl-logo h-auto w-[190px] md:w-[260px]" />
        <div className="mt-7 h-px w-[150px] overflow-hidden bg-paper/15 md:w-[200px]">
          <div className="pl-bar h-full origin-left bg-red" />
        </div>
      </div>
    </div>
  );
}

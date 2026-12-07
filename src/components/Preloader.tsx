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
      .to(q(".pl-intro"), { opacity: 0, duration: 0.6, ease: "sine.inOut" }, 1.45)
      // Beat 2: a glint crosses the glass while we stand at the door.
      .fromTo(q(".pl-glint"), { xPercent: -160 }, { xPercent: 260, duration: 1.2, ease: "sine.inOut" }, 1.7)
      // One unbroken walk: starts as a slow step, ends passing through the doorway.
      .to(q(".pl-scene"), { scale: push, duration: 2.7, ease: "power3.in" }, 1.75)
      // The doors swing in while we approach.
      .to(q(".pl-left"), { rotateY: 92, duration: 1.9, ease: "sine.inOut" }, 2.35)
      .to(q(".pl-right"), { rotateY: -92, duration: 1.9, ease: "sine.inOut" }, 2.35)
      .to(q(".pl-shade"), { opacity: 0.7, duration: 1.7, ease: "sine.in" }, 2.45)
      .fromTo(q(".pl-light"), { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "sine.out" }, 2.6)
      .to(q(".pl-light"), { opacity: 0, duration: 0.8, ease: "sine.in" }, 3.6)
      .to(q(".pl-scene"), { opacity: 0, duration: 0.35, ease: "sine.in" }, 4.15)
      .add(ready, 3.85);
    if (hero) tl.fromTo(hero, { scale: 1.06, transformOrigin: "50% 40%" }, { scale: 1, duration: 1.3, ease: "sine.out" }, 3.9);

    // Tap anywhere to walk straight in.
    const skip = () => { if (tl.time() < 1.75) tl.time(1.75); tl.timeScale(1.7); };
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

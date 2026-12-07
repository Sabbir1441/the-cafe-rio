"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type W = Window & { __lenis?: Lenis; __rioReady?: boolean; __rioTransitioning?: boolean };

const BN = "০১২৩৪৫৬৭৮৯";
const toLatin = (s: string) => s.replace(/[০-৯]/g, (c) => String(BN.indexOf(c)));
const toBn = (s: string) => s.replace(/\d/g, (c) => BN[+c]);

/** Resolves once the preloader / page curtain is out of the way. */
function whenReady(cb: () => void) {
  const w = window as W;
  if (w.__rioReady && !w.__rioTransitioning) { cb(); return () => {}; }
  let done = false;
  const go = () => { if (done) return; done = true; cb(); };
  const on = () => { if (w.__rioReady && !w.__rioTransitioning) go(); };
  window.addEventListener("rio:ready", on);
  window.addEventListener("rio:pt-done", on);
  const t = setTimeout(go, 3200); // never leave the page waiting
  return () => { window.removeEventListener("rio:ready", on); window.removeEventListener("rio:pt-done", on); clearTimeout(t); };
}

/**
 * Site-wide motion:
 *  - Lenis smooth scroll driven by the GSAP ticker, synced with ScrollTrigger
 *  - .reveal / .reveal-img / .split get .is-in on entering the viewport (data-delay in ms)
 *  - [data-parallax="10"]  image drifts ±10% while its frame scrolls by
 *  - [data-zoom]           image settles from 1.15 to 1 while scrolling in
 *  - [data-count]          number counts up once (keeps prefix/suffix, Bangla digits)
 *  - .btn / [data-magnetic] lean toward the pointer
 *  - [data-hover-img="/x.webp"] shows a floating preview that follows the cursor
 *  - .progress            header scroll-progress line
 */
export default function Motion() {
  const pathname = usePathname();
  const previewRef = useRef<HTMLDivElement>(null);
  const reduce = useRef(false);

  // Smooth scroll, once.
  useEffect(() => {
    reduce.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce.current) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, autoRaf: false });
    (window as W).__lenis = lenis;
    const bar = () => document.querySelector<HTMLElement>(".progress");
    lenis.on("scroll", (l: Lenis) => {
      ScrollTrigger.update();
      const b = bar();
      if (b) b.style.transform = `scaleX(${l.progress || 0})`;
    });
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); delete (window as W).__lenis; };
  }, []);

  // Cursor preview + magnetic buttons, via delegation so they survive navigation.
  useEffect(() => {
    if (reduce.current || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const outer = previewRef.current!;
    const box = outer.firstElementChild as HTMLElement;
    const img = box.querySelector("img")!;
    const px = gsap.quickTo(outer, "x", { duration: 0.6, ease: "power3" });
    const py = gsap.quickTo(outer, "y", { duration: 0.6, ease: "power3" });
    let mag: HTMLElement | null = null;
    let mx: gsap.QuickToFunc | null = null;
    let my: gsap.QuickToFunc | null = null;

    const move = (e: PointerEvent) => {
      px(e.clientX + 24);
      py(e.clientY - 150);
      const target = e.target as HTMLElement;
      const m = target.closest<HTMLElement>(".btn, [data-magnetic]");
      if (m !== mag) {
        if (mag) gsap.to(mag, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, .45)" });
        mag = m;
        if (m) { mx = gsap.quickTo(m, "x", { duration: 0.4, ease: "power3" }); my = gsap.quickTo(m, "y", { duration: 0.4, ease: "power3" }); }
      }
      if (mag && mx && my) {
        const r = mag.getBoundingClientRect();
        mx((e.clientX - (r.left + r.width / 2)) * 0.25);
        my((e.clientY - (r.top + r.height / 2)) * 0.35);
      }
      const h = target.closest<HTMLElement>("[data-hover-img]");
      if (h && window.innerWidth >= 1024) {
        const src = h.dataset.hoverImg!;
        if (!img.src.endsWith(src)) img.src = src;
        box.classList.add("on");
      } else box.classList.remove("on");
    };
    const leave = () => box.classList.remove("on");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => { window.removeEventListener("pointermove", move); document.removeEventListener("pointerleave", leave); };
  }, []);

  // Per page: reveals, parallax, counters.
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    let ctx: gsap.Context | null = null;
    let safety: ReturnType<typeof setTimeout> | undefined;
    const allHidden = () => document.querySelectorAll<HTMLElement>(".reveal:not(.is-in), .reveal-img:not(.is-in), .split:not(.is-in)");

    const start = () => {
      document.querySelectorAll(".hero-anim").forEach((el) => el.classList.add("is-ready"));
      if (reduce.current) { allHidden().forEach((el) => el.classList.add("is-in")); return; }

      // A .reveal-img starts fully clipped (clip-path inset 100%), which Chrome's
      // IntersectionObserver treats as an empty box that never intersects, so
      // those are watched through their parent instead.
      const watch = new Map<Element, HTMLElement[]>();
      allHidden().forEach((el) => {
        const t = el.classList.contains("reveal-img") && el.parentElement ? el.parentElement : el;
        watch.set(t, [...(watch.get(t) || []), el]);
      });
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            for (const el of watch.get(e.target) || []) {
              const d = Number(el.dataset.delay || 0);
              d ? setTimeout(() => el.classList.add("is-in"), d) : el.classList.add("is-in");
            }
            io!.unobserve(e.target);
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.01 }
      );
      watch.forEach((_, t) => io!.observe(t));
      // Safety net: anything already on screen (or scrolled past) that is still hidden gets shown.
      safety = setTimeout(() => allHidden().forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add("is-in"); }), 2500);

      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amt = Number(el.dataset.parallax || 10);
          el.style.scale = String(1 + (amt * 2.4) / 100);
          gsap.fromTo(el, { yPercent: -amt }, {
            yPercent: amt, ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-zoom]").forEach((el) => {
          gsap.fromTo(el, { scale: 1.18 }, {
            scale: 1, ease: "none",
            scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "center center", scrub: true },
          });
        });
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const raw = el.textContent || "";
          const bn = /[০-৯]/.test(raw);
          const m = toLatin(raw).match(/^(\D*?)([\d,]+)(.*)$/s);
          if (!m) return;
          const [, pre, n, post] = m;
          const target = Number(n.replace(/,/g, ""));
          const from = Number(el.dataset.from || 0);
          const fmt = (v: number) => { const s = `${pre}${Math.round(v)}${post}`; return bn ? toBn(s) : s; };
          el.textContent = fmt(from);
          const o = { v: from };
          ScrollTrigger.create({
            trigger: el, start: "top bottom", once: true,
            onEnter: () => gsap.to(o, { v: target, duration: 1.6, ease: "power3.out", onUpdate: () => { el.textContent = fmt(o.v); } }),
          });
        });
      });

      // Images change layout as they load; keep trigger positions honest.
      const imgs = Array.from(document.images).filter((i) => !i.complete);
      let pending = imgs.length;
      imgs.forEach((i) => i.addEventListener("load", () => { if (--pending === 0) ScrollTrigger.refresh(); }, { once: true }));
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const cancel = whenReady(start);
    return () => {
      cancel();
      io?.disconnect();
      ctx?.revert();
      clearTimeout(safety);
    };
  }, [pathname]);

  return (
    <div ref={previewRef} className="pointer-events-none fixed left-0 top-0 z-[70] hidden lg:block" aria-hidden="true">
      <div className="hover-preview"><img alt="" /></div>
    </div>
  );
}

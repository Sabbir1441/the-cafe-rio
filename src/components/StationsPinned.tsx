"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/content/site";
import { stations } from "@/content/site";
import { num } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

/**
 * Stations on dark. Phones: swipeable snap strip. Desktop (>=1024px): the
 * section pins and vertical scroll walks the cards sideways, each photo
 * easing out of a zoom as it passes the middle.
 */
export default function StationsPinned({ locale, children }: { locale: Locale; children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const tr = track.current!;
      const dist = () => tr.scrollWidth - tr.clientWidth;
      const tween = gsap.to(tr, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (s) => { if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`; },
        },
      });
      tr.querySelectorAll<HTMLElement>("img").forEach((img) => {
        gsap.fromTo(img, { scale: 1.25 }, {
          scale: 1, ease: "none",
          scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "center center", scrub: true },
        });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    // Outer div stays owned by React; GSAP's pin-spacer wraps the inner section.
    <div>
    <section ref={section} className="on-dark overflow-hidden bg-ink py-12 text-paper md:py-24 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16">
      <div className="wrap">
        {children}
        <div ref={track} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 md:-mx-8 md:gap-4 md:px-8 lg:snap-none lg:overflow-visible">
          {stations.map((s, i) => (
            <figure key={s.id} className="reveal w-[42vw] max-w-[300px] shrink-0 snap-start sm:w-[30vw] lg:w-[21vw] lg:max-w-[340px]" data-delay={Math.min(i, 4) * 70}>
              <div className="aspect-[4/5] overflow-hidden bg-ink-2">
                <img src={`/images/stations/${s.img}.webp`} alt={s.name[locale]} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-2.5 flex items-baseline gap-2">
                <span className="text-[12px] tabular-nums text-paper/40">{num(String(i + 1).padStart(2, "0"), locale)}</span>
                <span className="text-[15px] font-medium md:text-[17px]">{s.name[locale]}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-8 hidden h-px bg-paper/15 lg:block">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-red" />
        </div>
      </div>
    </section>
    </div>
  );
}

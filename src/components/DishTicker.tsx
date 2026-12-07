"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Two big rows of real dish names drifting in opposite directions.
 * Scrolling pushes them faster (and flips them when scrolling up), then they
 * ease back to cruising speed.
 */
export default function DishTicker({ rows, dark = false }: { rows: string[][]; dark?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const tracks = Array.from(root.current.querySelectorAll<HTMLElement>(".ticker"));
    const tweens = tracks.map((t, i) =>
      gsap.fromTo(t, { xPercent: i % 2 ? -50 : 0 }, { xPercent: i % 2 ? 0 : -50, duration: 38 + i * 6, ease: "none", repeat: -1 })
    );
    let dir = 1;
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const v = self.getVelocity();
        if (Math.abs(v) < 5) return;
        dir = v < 0 ? -1 : 1;
        const boost = gsap.utils.clamp(1, 7, 1 + Math.abs(v) / 350);
        tweens.forEach((tw) => {
          gsap.killTweensOf(tw, "timeScale");
          gsap.timeline()
            .to(tw, { timeScale: boost * dir, duration: 0.25, ease: "power2.out" })
            .to(tw, { timeScale: dir, duration: 1.4, ease: "power2.out" });
        });
      },
    });
    return () => { st.kill(); tweens.forEach((t) => t.kill()); };
  }, []);

  return (
    <div ref={root} className={`overflow-hidden py-4 md:py-6 ${dark ? "bg-ink text-paper" : ""}`} aria-hidden="true">
      {rows.map((row, r) => (
        <div key={r} className={r ? "mt-1 md:mt-2" : ""}>
          <div className="ticker">
            {[0, 1].map((copy) => (
              <span key={copy}>
                {row.map((name) => (
                  <span key={name} className="inline-flex items-center">
                    <span className={`px-3 font-[family-name:var(--font-archivo)] text-[34px] font-extrabold uppercase leading-[1.05] tracking-[-0.01em] [font-variation-settings:'wdth'_70] md:px-5 md:text-[clamp(40px,min(4.6vw,7.5vh),68px)] ${r % 2 ? `text-transparent [-webkit-text-stroke-width:1px] md:[-webkit-text-stroke-width:1.5px] ${dark ? "[-webkit-text-stroke-color:var(--color-paper)]" : "[-webkit-text-stroke-color:var(--color-ink)]"}` : ""}`}>
                      {name}
                    </span>
                    <img src="/brand/logo-mark.png" alt="" className="h-6 w-auto shrink-0 md:h-9" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

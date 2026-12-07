"use client";

import { useRef } from "react";
import type { Locale } from "@/content/site";
import { stations } from "@/content/site";
import { num } from "@/lib/i18n";
import { ArrowRight } from "./Icons";

export default function StationStrip({ locale }: { locale: Locale }) {
  const ref = useRef<HTMLDivElement>(null);
  const by = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("figure");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 16) * 2, behavior: "smooth" });
  };
  return (
    <div className="relative">
      <div ref={ref} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 md:-mx-8 md:gap-4 md:px-8" data-lenis-prevent-wheel>
        {stations.map((s, i) => (
          <figure key={s.id} className="w-[42vw] max-w-[300px] shrink-0 snap-start sm:w-[30vw] lg:w-[22vw]">
            <div className="aspect-[4/5] overflow-hidden bg-ink-2">
              <img src={`/images/stations/${s.img}.webp`} alt={s.name[locale]} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.04]" />
            </div>
            <figcaption className="mt-2.5 flex items-baseline gap-2">
              <span className="text-[12px] tabular-nums text-paper/40">{num(String(i + 1).padStart(2, "0"), locale)}</span>
              <span className="text-[15px] font-medium md:text-[17px]">{s.name[locale]}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-6 hidden justify-end gap-2 md:flex">
        <button onClick={() => by(-1)} aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-sm border border-paper/25 hover:border-paper"><ArrowRight className="rotate-180" /></button>
        <button onClick={() => by(1)} aria-label="Next" className="grid h-11 w-11 place-items-center rounded-sm border border-paper/25 hover:border-paper"><ArrowRight /></button>
      </div>
    </div>
  );
}

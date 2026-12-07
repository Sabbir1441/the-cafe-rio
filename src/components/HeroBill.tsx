"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Locale } from "@/content/site";
import { getDict } from "@/content/dict";
import { href } from "@/lib/i18n";
import { Split, Roll } from "./ui";
import { ArrowRight } from "./Icons";
import RotatingDish from "./RotatingDish";
import Receipt from "./Receipt";
import { Seal } from "./HeroArt";

gsap.registerPlugin(ScrollTrigger);

export default function HeroBill({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.home;
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !root.current) return;
    const el = root.current;
    const q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      const st = { trigger: el, start: "top top", end: "bottom top", scrub: true };
      // Lifting the bill on phones opens a dark gap under it, so desktop only.
      if (innerWidth >= 768) gsap.to(q(".bill-col"), { yPercent: -6, ease: "none", scrollTrigger: st });
      gsap.to(q(".bill-seal"), { yPercent: 40, rotate: 60, ease: "none", scrollTrigger: st });
      gsap.to(q(".hero-copy"), { yPercent: -12, opacity: 0.2, ease: "none", scrollTrigger: st });
    }, el);
    return () => ctx.revert();
  }, []);

  const dishes = ["Mutton Kacchi", "Beef Rezala", "BBQ Crab", "Chicken Grill", "Tandoori Kabab", "Rupchanda Fry", "Fuchka", "Momo", "Jalebi", "Gulab Jamun", "Panna Cotta", "Pad Thai"];

  return (
    <section ref={root} className="hero-anim on-dark relative -mt-14 overflow-hidden bg-ink text-paper md:-mt-[68px]" data-hero-dark>
      {/* Editorial column rules */}
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        <div className="wrap grid h-full grid-cols-12">
          {Array.from({ length: 12 }, (_, i) => <span key={i} className="h-full border-l border-paper/[.05] last:border-r" />)}
        </div>
      </div>

      <div className="wrap relative grid gap-6 pb-0 pt-[76px] md:grid-cols-12 md:gap-8 md:pt-[124px] lg:pt-[140px]">
        {/* Copy */}
        <div className="hero-copy md:col-span-7 md:pb-12 lg:pb-14">
          <p className="t-label reveal text-paper/55">{t.eyebrow}</p>
          <h1 className="t-hero mt-2 md:mt-5">
            {t.title.map((l, i) => (
              <span key={i} className={`block ${i === 1 ? "text-red" : ""}`}>
                <Split text={l} offset={i * 3} delay={300 + i * 120} />
              </span>
            ))}
          </h1>
          <p className="reveal mt-4 hidden max-w-xl text-[18px] leading-relaxed text-paper/70 md:block" data-delay="650">{t.lead}</p>
          <div className="reveal mt-3 md:mt-6 [&_.text-ink]:text-paper [&_.text-stone]:text-paper/50" data-delay="750">
            <RotatingDish label={locale === "bn" ? "আজ বুফেতে" : "On the buffet"} dishes={dishes} />
          </div>
          <div className="reveal mt-4 flex gap-2 md:mt-8 md:gap-3" data-delay="850">
            <Link href={href(locale, "/book/")} className="btn btn-red flex-1 sm:flex-none"><Roll>{t.ctaBook}</Roll><ArrowRight size={16} className="arrow" /></Link>
            <Link href={href(locale, "/menu/")} className="btn btn-line flex-1 border-paper/35 sm:flex-none"><Roll>{t.ctaMenu}</Roll></Link>
          </div>

          {/* Facts (desktop) */}
          <dl className="mt-10 hidden grid-cols-4 border-t border-paper/15 md:grid lg:mt-12">
            {t.facts.map((f, i) => (
              <div key={i} className="reveal border-paper/15 pt-4 pr-4 [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-5" data-delay={950 + i * 80}>
                <dt className="t-num text-[26px] lg:text-[32px]">{i === 1 || i === 3 ? <span data-count>{f.k}</span> : f.k}</dt>
                <dd className="mt-1 text-[13px] text-paper/50">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The bill */}
        <div className="relative md:col-span-5 md:self-end md:pt-4">
          <Seal locale={locale} className="bill-seal absolute -left-3 -top-3 z-30 h-[108px] w-[108px] md:-left-16 md:top-10 md:h-[170px] md:w-[170px] lg:-left-20 lg:h-[190px] lg:w-[190px]" />
          <div className="bill-col relative mx-auto max-w-[300px] md:max-w-[400px]">
            <Receipt locale={locale} />
          </div>
        </div>
      </div>
    </section>
  );
}

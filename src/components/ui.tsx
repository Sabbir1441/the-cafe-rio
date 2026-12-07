import Link from "next/link";
import type React from "react";
import type { ReactNode } from "react";
import { ArrowRight } from "./Icons";

/**
 * Word-split headline. Each word rises out of its own mask when the element
 * enters the viewport (Motion adds .is-in). Splits on spaces only, never
 * letters, so Bangla conjuncts are never broken.
 */
export function Split({ text, className = "", delay = 0, offset = 0 }: { text: string; className?: string; delay?: number; offset?: number }) {
  const parts = text.split(/(\s+)/);
  let n = offset;
  return (
    <span className={`split ${className}`} style={delay ? ({ "--d": `${delay}ms` } as React.CSSProperties) : undefined}>
      {parts.map((p, i) =>
        /^\s+$/.test(p) || !p ? p : (
          <span key={i} className="sw"><span style={{ "--i": n++ } as React.CSSProperties}>{p}</span></span>
        )
      )}
    </span>
  );
}

/** Button label that rolls to a copy of itself on hover. */
export function Roll({ children }: { children: ReactNode }) {
  return <span className="roll"><span>{children}</span></span>;
}

const asSplit = (t: ReactNode) => (typeof t === "string" ? <Split text={t} /> : t);

export function SectionHead({ label, title, lead, action, dark = false }: { label?: string; title: ReactNode; lead?: ReactNode; action?: { href: string; label: string }; dark?: boolean }) {
  return (
    <div className="mb-7 grid gap-4 md:mb-12 md:grid-cols-12 md:items-end md:gap-8">
      <div className="md:col-span-7">
        {label && <p className={`t-label reveal mb-3 ${dark ? "text-paper/50" : "text-stone"}`}>{label}</p>}
        <h2 className={`t-h2 ${typeof title === "string" ? "" : "reveal"}`}>{asSplit(title)}</h2>
      </div>
      {(lead || action) && (
        <div className="md:col-span-5">
          {lead && <p className={`reveal text-[15px] md:text-base ${dark ? "text-paper/65" : "text-stone"}`} data-delay="150">{lead}</p>}
          {action && (
            <Link href={action.href} className="group mt-3 inline-flex items-center gap-2 text-[15px] font-semibold">
              <Roll>{action.label}</Roll>
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * Inner-page hero: dark editorial band under a transparent header, word-split
 * title, and an optional animated object (`art`) on the right.
 */
export function PageHero({ title, lead, label, children, art }: { title: string; lead: string; label?: string; children?: ReactNode; art?: ReactNode }) {
  return (
    <section className="hero-anim on-dark relative -mt-14 overflow-hidden bg-ink text-paper md:-mt-[68px]" data-hero-dark>
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden="true">
        <div className="wrap grid h-full grid-cols-12">
          {Array.from({ length: 12 }, (_, i) => <span key={i} className="h-full border-l border-paper/[.05] last:border-r" />)}
        </div>
      </div>
      <div className={`wrap relative grid gap-7 pb-9 pt-[84px] md:grid-cols-12 md:items-center md:gap-10 md:pt-[128px] ${art ? "md:pb-16" : "md:pb-20"}`}>
        <div className={art ? "md:col-span-6 lg:col-span-7" : "md:col-span-9"}>
          {label && <p className="t-label reveal mb-3 text-paper/50">{label}</p>}
          <h1 className="t-h1"><Split text={title} /></h1>
          <p className="reveal mt-3 max-w-xl text-[15px] leading-relaxed text-paper/65 md:mt-5 md:text-[18px]" data-delay="250">{lead}</p>
          {children && <div className="reveal" data-delay="350">{children}</div>}
        </div>
        {art && <div className="relative min-w-0 md:col-span-6 lg:col-span-5">{art}</div>}
      </div>
    </section>
  );
}

export function Photo({ src, alt, className = "", imgClass = "", priority = false, parallax, zoom }: { src: string; alt: string; className?: string; imgClass?: string; priority?: boolean; parallax?: number; zoom?: boolean }) {
  return (
    <div className={`overflow-hidden bg-paper-2 ${priority ? "" : "reveal-img"} ${className}`}>
      <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} decoding="async" data-parallax={parallax} data-zoom={zoom ? "" : undefined} className={`h-full w-full object-cover ${imgClass}`} />
    </div>
  );
}

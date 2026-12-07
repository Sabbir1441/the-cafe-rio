"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/content/site";
import { site, openBranches } from "@/content/site";
import { getDict } from "@/content/dict";
import { href, switchHref } from "@/lib/i18n";
import LiveStatus from "./LiveStatus";
import { Close, Phone } from "./Icons";
import { Roll } from "./ui";

export default function Nav({ locale }: { locale: Locale }) {
  const t = getDict(locale).nav;
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/" || pathname === "/en/" || pathname === "/en";
  const [dark, setDark] = useState(isHome);

  const links = [
    { href: href(locale, "/menu/"), label: t.menu },
    { href: href(locale, "/offers/"), label: t.offers },
    { href: href(locale, "/events/"), label: t.events },
    { href: href(locale, "/about/"), label: t.about },
    { href: href(locale, "/contact/"), label: t.contact },
  ];

  // Over the home hero the header turns transparent with light type.
  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 8);
      const h = document.querySelector("[data-hero-dark]");
      setDark(!!h && h.getBoundingClientRect().bottom > 72);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const l = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (l) open ? l.stop() : l.start();
  }, [open]);

  const isActive = (h: string) => pathname.startsWith(h) && h !== "/" && h !== "/en/";

  return (
    <>
      {/* Utility strip */}
      <div className="bg-ink text-paper/80">
        <div className="wrap flex h-8 items-center justify-between text-[12.5px] md:text-[13px]">
          <LiveStatus locale={locale} />
          <a href={`tel:${site.hotline.tel}`} className="hidden items-center gap-1.5 hover:text-paper sm:inline-flex">
            <Phone size={13} /> {site.hotline.label[locale]}
          </a>
        </div>
      </div>

      <header className={`sticky top-0 z-50 border-b transition-[background-color,border-color,color] duration-500 ${dark ? (scrolled ? "border-paper/10 bg-ink/95 text-paper backdrop-blur-md" : "border-transparent bg-transparent text-paper") : `bg-paper/95 backdrop-blur-md ${scrolled ? "border-line" : "border-transparent"}`}`}>
        <div className="wrap flex h-14 items-center gap-6 md:h-[68px]">
          <Link href={href(locale, "/")} className="shrink-0" aria-label="The Cafe Rio">
            <span className="relative block">
              <img src="/brand/logo-dark.png" alt="The Cafe Rio" width={1600} height={411} className={`h-7 w-auto transition-opacity duration-500 md:h-9 ${dark ? "opacity-0" : ""}`} />
              <img src="/brand/logo-light.png" alt="" aria-hidden="true" className={`absolute inset-0 h-7 w-auto transition-opacity duration-500 md:h-9 ${dark ? "" : "opacity-0"}`} />
            </span>
          </Link>

          <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`relative rounded-sm px-3 py-2 text-[15px] transition-colors hover:text-red ${isActive(l.href) ? "text-red" : ""}`}>
                <Roll>{l.label}</Roll>
                <span className={`absolute inset-x-3 bottom-1 h-px origin-left bg-red transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${isActive(l.href) ? "scale-x-100" : "scale-x-0"}`} />
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-2">
            <Link href={switchHref(locale, pathname)} aria-label={t.langLabel} title={t.langLabel} className={`grid h-9 min-w-9 place-items-center rounded-sm border px-2 text-[13px] font-semibold transition-colors ${dark ? "border-paper/35 hover:border-paper" : "border-line hover:border-ink"}`}>
              {t.lang}
            </Link>
            <Link href={href(locale, "/book/")} className="btn btn-red btn-sm hidden sm:inline-flex"><Roll>{t.book}</Roll></Link>
            <button onClick={() => setOpen(true)} className={`grid h-9 w-9 place-items-center rounded-sm border transition-colors lg:hidden ${dark ? "border-paper/35" : "border-line"}`} aria-label={t.open} aria-expanded={open}>
              <span className="flex w-4 flex-col gap-[5px]"><span className="h-[1.5px] bg-current" /><span className="h-[1.5px] bg-current" /></span>
            </button>
          </div>
        </div>
        <div className="progress" aria-hidden="true" />
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-ink/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`} onClick={() => setOpen(false)} />
        <div className={`absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col bg-paper transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex h-14 items-center justify-between border-b border-line px-4">
            <img src="/brand/logo-dark.png" alt="" className="h-6 w-auto" />
            <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center" aria-label={t.close}><Close size={20} /></button>
          </div>
          <nav className="flex flex-col px-4 py-3">
            {[{ href: href(locale, "/"), label: t.home }, ...links, { href: href(locale, "/faq/"), label: t.faq }].map((l, i) => (
              <Link key={l.href} href={l.href} className={`t-h3 flex items-baseline gap-3 border-b border-line py-3 transition-[transform,opacity] duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`} style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}>
                <span className="text-[12px] font-normal tabular-nums text-stone">{String(i + 1).padStart(2, "0")}</span>{l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-3 border-t border-line p-4 text-sm">
            {openBranches.map((b) => (
              <a key={b.id} href={`tel:${b.phones[0].tel}`} className="flex items-center justify-between">
                <span className="text-stone">{b.name[locale]}</span>
                <span className="inline-flex items-center gap-1.5 font-medium"><Phone size={14} />{b.phones[0][locale]}</span>
              </a>
            ))}
            <Link href={href(locale, "/book/")} className="btn btn-red mt-2 w-full">{t.book}</Link>
          </div>
        </div>
      </div>
    </>
  );
}

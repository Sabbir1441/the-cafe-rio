"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/content/site";
import { site } from "@/content/site";
import { getDict } from "@/content/dict";
import { href } from "@/lib/i18n";
import { Phone } from "./Icons";

/** Sticky booking bar on phones, appears after the first screen. */
export default function MobileBar({ locale }: { locale: Locale }) {
  const t = getDict(locale).nav;
  const pathname = usePathname() || "";
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  if (pathname.includes("/book")) return null;
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 p-2.5 pb-[max(10px,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-500 lg:hidden ${show ? "translate-y-0" : "translate-y-full"}`}>
      <div className="flex gap-2">
        <a href={`tel:${site.hotline.tel}`} className="btn btn-line btn-sm h-11 px-4" aria-label="Call"><Phone size={17} /></a>
        <Link href={href(locale, "/book/")} className="btn btn-red btn-sm h-11 flex-1"><span className="roll"><span>{t.book}</span></span></Link>
      </div>
    </div>
  );
}

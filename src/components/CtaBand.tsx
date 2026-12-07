import Link from "next/link";
import type { Locale } from "@/content/site";
import { site } from "@/content/site";
import { getDict } from "@/content/dict";
import { href } from "@/lib/i18n";
import { ArrowRight, Phone } from "./Icons";
import { Split, Roll } from "./ui";

/** Closing band for inner pages: book / call, plus a link to the next page in the flow. */
export default function CtaBand({ locale, next }: { locale: Locale; next?: { path: string; label: string } }) {
  const d = getDict(locale);
  return (
    <section className="on-dark bg-ink text-paper">
      <div className="wrap grid gap-6 py-10 md:grid-cols-12 md:items-end md:gap-10 md:py-16">
        <div className="md:col-span-7">
          <h2 className="t-h2"><Split text={d.cta.title} /></h2>
          <p className="reveal mt-2 text-[15px] text-paper/65">{d.cta.text}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href={href(locale, "/book/")} className="btn btn-red"><Roll>{d.nav.book}</Roll><ArrowRight size={16} className="arrow" /></Link>
            <a href={`tel:${site.hotline.tel}`} className="btn btn-line"><Phone size={16} /><Roll>{site.hotline.label[locale]}</Roll></a>
          </div>
        </div>
        {next && (
          <Link href={href(locale, next.path)} className="group border-t border-paper/15 pt-4 md:col-span-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <span className="t-label text-paper/45">{d.cta.next}</span>
            <span className="mt-1 flex items-center justify-between gap-4">
              <span className="t-h2 !text-[26px] md:!text-[40px]"><Roll>{next.label}</Roll></span>
              <ArrowRight size={26} className="transition-transform group-hover:translate-x-1.5" />
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}

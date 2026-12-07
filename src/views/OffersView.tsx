import Link from "next/link";
import type { Locale } from "@/content/site";
import { CardFan } from "@/components/HeroArt";
import { bankOffers, kidsPolicy } from "@/content/site";
import { getDict } from "@/content/dict";
import { href, num } from "@/lib/i18n";
import { PageHero, Split, Roll } from "@/components/ui";
import { PriceTickets } from "@/components/Prices";
import { ArrowRight } from "@/components/Icons";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";

export default function OffersView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.offersPage;
  const H = ({ n, children }: { n: number; children: React.ReactNode }) => (
    <div className="mb-5 flex items-baseline gap-3 border-b border-ink pb-2 md:mb-8">
      <span className="text-[12px] tabular-nums text-stone">{num(String(n).padStart(2, "0"), locale)}</span>
      <h2 className="t-h2 !text-[24px] md:!text-[36px]">{typeof children === "string" ? <Split text={children} /> : children}</h2>
    </div>
  );

  return (
    <>
      <PageHero title={t.title} lead={t.lead} art={<CardFan locale={locale} />} />

      <section className="bg-paper-2 py-10 md:py-16">
        <div className="wrap">
          <H n={1}>{t.weekly}</H>
          <PriceTickets locale={locale} />
          <p className="mt-4 text-[13px] text-stone">{d.home.pricesLead}</p>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="wrap">
          <H n={2}>{t.bank}</H>
          <p className="-mt-2 mb-6 text-[14px] text-stone md:text-[15px]">{t.bankNote}</p>
          <div className="grid gap-3 md:grid-cols-12 md:gap-5">
            {/* BOGO */}
            <div className="reveal bg-ink p-5 text-paper md:col-span-7 md:p-8">
              <p className="t-num text-[44px] text-red md:text-[72px]">1+1</p>
              <h3 className="t-h3 mt-2">{t.bogoTitle}</h3>
              <p className="mt-1.5 text-[14px] text-paper/65">{t.bogoText}</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {bankOffers.bogo.map((b) => (
                  <div key={b.bank.en} className="border-t border-paper/15 pt-3">
                    <p className="font-semibold">{b.bank[locale]}</p>
                    <p className="mt-1.5 flex flex-wrap gap-1.5">
                      {b.bins.map((x) => <code key={x} className="rounded-sm bg-paper/10 px-1.5 py-0.5 font-mono text-[12.5px] text-paper/85">{x}</code>)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            {/* 15% */}
            <div className="reveal border border-line p-5 md:col-span-5 md:p-8" data-delay="80">
              <p className="t-num text-[44px] md:text-[72px]">{num(15, locale)}%</p>
              <h3 className="t-h3 mt-2">{t.flatTitle}</h3>
              <p className="mt-1.5 text-[14px] text-stone">{t.flatText} {bankOffers.flat15Clubs[locale]}{locale === "bn" ? "।" : "."}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {bankOffers.flat15.map((b) => <li key={b} className="rounded-sm border border-line px-2 py-1 text-[13px]">{b}</li>)}
              </ul>
            </div>
            {/* Walton */}
            <div className="reveal border border-line p-5 md:col-span-6 md:p-8">
              <h3 className="t-h3">{t.waltonTitle}</h3>
              <dl className="mt-4 grid grid-cols-2 gap-4">
                {t.walton.map((w) => (
                  <div key={w.k}>
                    <dt className="t-num text-[36px] md:text-[52px]">{w.k}</dt>
                    <dd className="mt-1 text-[13.5px] text-stone">{w.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {/* Kids */}
            <div className="reveal border border-line p-5 md:col-span-6 md:p-8" data-delay="80">
              <h3 className="t-h3">{t.kids}</h3>
              <dl className="mt-4 grid grid-cols-3 gap-4">
                {kidsPolicy.map((k) => (
                  <div key={k.age.en}>
                    <dt className="t-num text-[28px] md:text-[44px]">{k.price[locale]}</dt>
                    <dd className="mt-1 text-[13.5px] text-stone">{k.age[locale]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-red py-10 text-white md:py-16">
        <div className="wrap grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <p className="t-label text-white/70">{num(3, locale)} · {d.home.campaignEyebrow}</p>
            <h2 className="t-h2 mt-2"><Split text={t.campaign} /></h2>
          </div>
          <ol className="grid gap-px bg-white/20 md:col-span-7 md:grid-cols-3">
            {t.campaignSteps.map((s, i) => (
              <li key={i} className="bg-red py-3 md:px-5 md:py-2">
                <span className="t-num text-[30px] text-white/50">{num(i + 1, locale)}</span>
                <p className="mt-1 text-[14.5px]">{s}</p>
              </li>
            ))}
          </ol>
          <div className="md:col-span-12">
            <Link href={href(locale, "/book/?slot=lunch")} className="btn bg-white text-red hover:bg-paper"><Roll>{d.home.campaignCta}</Roll><ArrowRight size={16} className="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="wrap max-w-3xl">
          <H n={4}>{t.terms}</H>
          <ol className="list-decimal space-y-2.5 pl-5 text-[14.5px] text-stone marker:text-ink md:text-[15.5px]">
            {t.termsList.map((x) => <li key={x}>{x}</li>)}
          </ol>
          <div className="mt-10 md:mt-14">
            <H n={5}>{d.nav.faq}</H>
            <Faq locale={locale} only={["offers"]} showGroupTitles={false} />
          </div>
        </div>
      </section>
      <CtaBand locale={locale} next={{ path: "/events/", label: d.nav.events }} />
    </>
  );
}

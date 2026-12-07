import Link from "next/link";
import type { Locale } from "@/content/site";
import { branches, kidsPolicy, partners } from "@/content/site";
import { menu } from "@/content/menu";
import { getDict } from "@/content/dict";
import { href, num } from "@/lib/i18n";
import { SectionHead, Photo, Split, Roll } from "@/components/ui";
import HeroBill from "@/components/HeroBill";
import DishTicker from "@/components/DishTicker";
import StationsPinned from "@/components/StationsPinned";
import { PriceTickets } from "@/components/Prices";
import BranchCard from "@/components/BranchCard";
import { ArrowRight } from "@/components/Icons";

export default function Home({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.home;
  const previewCats = ["main", "live", "dessert", "salad", "vorta"];
  const tickerRows = [
    ["Mutton Kacchi", "Beef Rezala", "Pakki Biryani", "BBQ Crab", "Tandoori Kabab", "Duck Buna"],
    ["Fuchka", "Momo", "Jalebi", "Dosa", "Waffle", "Gulab Jamun", "Panna Cotta"],
  ];
  const eventImg: Record<string, string> = { birthday: "/images/stations/icecream.webp", wedding: "/images/hero/buffet-sm.webp", corporate: "/images/hero/tandoori-sm.webp", anniversary: "/images/stations/livesong.webp" };

  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <HeroBill locale={locale} />

      {/* ---------------- Kinetic dish names ---------------- */}
      <DishTicker rows={tickerRows} />

      {/* ---------------- Menu preview ---------------- */}
      <section className="pb-12 pt-6 md:pb-24 md:pt-12">
        <div className="wrap">
          <SectionHead label={d.nav.menu} title={t.menuTitle} lead={t.menuLead} action={{ href: href(locale, "/menu/"), label: d.common.seeMenu }} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-5 md:gap-x-8">
            {previewCats.map((id, i) => {
              const c = menu.find((m) => m.id === id)!;
              return (
                <div key={id} className="reveal border-t border-ink pt-3" data-delay={i * 70}>
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-[15px] font-semibold md:text-[17px]">{c.title[locale]}</h3>
                    <span className="text-[12px] text-stone">{num(c.items.length, locale)}</span>
                  </div>
                  <ul className="mt-2 space-y-1 text-[13.5px] leading-snug text-stone md:text-[14.5px]">
                    {c.items.slice(0, 5).map((it, k) => <li key={it.name} className={k > 2 ? "hidden md:list-item" : ""}>{it.name.split(" / ")[0]}</li>)}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Stations ---------------- */}
      <StationsPinned locale={locale}>
        <SectionHead dark label={locale === "bn" ? "স্টেশন" : "Stations"} title={t.stationsTitle} lead={t.stationsLead} />
      </StationsPinned>

      {/* ---------------- Prices ---------------- */}
      <section className="bg-paper-2 py-12 md:py-24">
        <div className="wrap">
          <SectionHead label={d.nav.offers} title={t.pricesTitle} lead={t.pricesLead} action={{ href: href(locale, "/offers/"), label: locale === "bn" ? "ব্যাংক অফার দেখুন" : "See bank offers" }} />
          <PriceTickets locale={locale} />
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] md:mt-8 md:text-[15px]">
            <span className="font-semibold">{t.kidsTitle}</span>
            {kidsPolicy.map((k) => (
              <span key={k.age.en} className="text-stone">{k.age[locale]}: <span className="font-medium text-ink">{k.price[locale]}</span></span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Campaign ---------------- */}
      <section className="bg-red text-white">
        <div className="wrap grid gap-5 py-10 md:grid-cols-12 md:items-center md:gap-10 md:py-16">
          <div className="md:col-span-7">
            <p className="t-label reveal text-white/70">{t.campaignEyebrow}</p>
            <h2 className="mt-2 font-[family-name:var(--font-archivo)] text-[34px] font-extrabold uppercase leading-[0.95] tracking-[-0.01em] [font-variation-settings:'wdth'_70] md:text-[72px]">
              <span className="block"><Split text="Dine lunch," /></span>
              <span className="block"><Split text="win iPhone 18 Pro Max" offset={2} /></span>
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="reveal text-[15px] text-white/85 md:text-base">{t.campaignText}</p>
            <Link href={href(locale, "/book/?slot=lunch")} className="btn mt-5 bg-white text-red hover:bg-paper"><Roll>{t.campaignCta}</Roll><ArrowRight size={16} className="arrow" /></Link>
          </div>
        </div>
      </section>

      {/* ---------------- Events ---------------- */}
      <section className="py-12 md:py-24">
        <div className="wrap grid gap-8 md:grid-cols-12 md:items-start md:gap-10">
          <div className="md:sticky md:top-28 md:col-span-5">
            <SectionHead label={d.nav.events} title={t.eventsTitle} />
            <Photo src="/images/stations/livesong.webp" alt={locale === "bn" ? "লাইভ গান" : "Live music"} className="hidden aspect-[4/3] md:block" parallax={8} />
          </div>
          <div className="md:col-span-7">
            <ul>
              {d.eventsPage.list.map((e, i) => (
                <li key={e.id} className="reveal border-t border-line py-4 last:border-b md:py-6" data-delay={i * 70} data-hover-img={eventImg[e.id]}>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="t-h3">{e.title}</h3>
                    <span className="shrink-0 text-[12.5px] font-semibold text-red md:text-sm">{e.perk}</span>
                  </div>
                  <p className="mt-1.5 text-[14px] text-stone md:text-[15px]">{e.text}</p>
                </li>
              ))}
            </ul>
            <Link href={href(locale, "/events/")} className="btn btn-ink mt-6"><Roll>{d.eventsPage.cta}</Roll><ArrowRight size={16} className="arrow" /></Link>
          </div>
        </div>
      </section>

      {/* ---------------- Branches ---------------- */}
      <section className="border-t border-line py-12 md:py-24">
        <div className="wrap">
          <SectionHead label={d.nav.contact} title={t.branchesTitle} />
          <div className="grid gap-3 md:grid-cols-3 md:gap-5">
            {branches.map((b) => <BranchCard key={b.id} b={b} locale={locale} />)}
          </div>
        </div>
      </section>

      {/* ---------------- Partners ---------------- */}
      <section className="border-t border-line py-10 md:py-16">
        <div className="wrap">
          <p className="t-label mb-5 text-stone">{t.partnersTitle}</p>
          <div className="grid grid-cols-4 gap-2 md:grid-cols-6 md:gap-3 lg:grid-cols-12">
            {partners.map((p, i) => (
              <div key={p} className="reveal grid aspect-[7/6] place-items-center bg-white p-1.5" data-delay={i * 40}>
                <img src={`/images/partners/${p}.webp`} alt="" loading="lazy" className="max-h-full w-auto mix-blend-multiply grayscale transition hover:grayscale-0" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Final CTA ---------------- */}
      <section className="on-dark relative overflow-hidden bg-ink text-paper">
        <img src="/images/hero/buffet.webp" alt="" loading="lazy" data-parallax="12" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="wrap relative py-14 md:py-28">
          <h2 className="t-h1 max-w-3xl"><Split text={t.finalTitle} /></h2>
          <p className="reveal mt-3 max-w-md text-[15px] text-paper/70 md:text-base">{t.finalLead}</p>
          <div className="mt-6 flex flex-wrap gap-2 md:gap-3">
            <Link href={href(locale, "/book/")} className="btn btn-red"><Roll>{d.nav.book}</Roll><ArrowRight size={16} className="arrow" /></Link>
            <Link href={href(locale, "/contact/")} className="btn btn-line"><Roll>{d.nav.contact}</Roll></Link>
          </div>
        </div>
      </section>
    </>
  );
}

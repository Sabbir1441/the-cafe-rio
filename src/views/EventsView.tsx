import Link from "next/link";
import type { Locale } from "@/content/site";
import { InviteCard } from "@/components/HeroArt";
import { site } from "@/content/site";
import { getDict } from "@/content/dict";
import { href, num } from "@/lib/i18n";
import { PageHero, Photo, Split, Roll } from "@/components/ui";
import { ArrowRight, Phone } from "@/components/Icons";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";

const typeIndex: Record<string, number> = { birthday: 1, wedding: 6, corporate: 5, anniversary: 2 };
const photos: Record<string, string> = { birthday: "icecream", wedding: "buffet", corporate: "coffee", anniversary: "mocktail" };

export default function EventsView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.eventsPage;
  return (
    <>
      <PageHero title={t.title} lead={t.lead} art={<div className="pb-6 pr-4"><InviteCard locale={locale} /></div>}>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={href(locale, "/book/?type=1")} className="btn btn-red"><Roll>{t.cta}</Roll><ArrowRight size={16} className="arrow" /></Link>
          <a href={`tel:${site.hotline.tel}`} className="btn btn-line"><Phone size={16} /><Roll>{site.hotline.label[locale]}</Roll></a>
        </div>
      </PageHero>

      <section className="py-8 md:py-16">
        <div className="wrap grid gap-3 sm:grid-cols-2 md:gap-5">
          {t.list.map((e, i) => (
            <article key={e.id} className="reveal grid grid-cols-[110px_1fr] gap-4 border border-line bg-paper p-3 sm:grid-cols-1 sm:p-0" data-delay={(i % 2) * 80}>
              <Photo src={`/images/stations/${photos[e.id]}${i % 2 ? "" : "-wide"}.webp`} alt="" className="aspect-square sm:aspect-[16/9]" zoom />
              <div className="sm:p-6">
                <p className="text-[12.5px] font-semibold text-red">{e.perk}</p>
                <h2 className="t-h3 mt-1">{e.title}</h2>
                <p className="mt-1.5 text-[13.5px] text-stone md:text-[15px]">{e.text}</p>
                <Link href={href(locale, `/book/?type=${typeIndex[e.id]}`)} className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold">
                  <span className="link-u">{d.nav.book}</span><ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="on-dark bg-ink py-10 text-paper md:py-16">
        <div className="wrap">
          <h2 className="t-h2"><Split text={t.how} /></h2>
          <ol className="mt-6 grid gap-px bg-paper/15 md:mt-10 md:grid-cols-3">
            {t.steps.map((s, i) => (
              <li key={i} className="reveal bg-ink py-4 md:px-6 md:py-2 md:first:pl-0" data-delay={i * 100}>
                <span className="t-num text-[40px] text-red md:text-[56px]">{num(i + 1, locale)}</span>
                <p className="mt-2 max-w-xs text-[15px] text-paper/80">{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-10 md:py-16">
        <div className="wrap grid gap-6 md:grid-cols-12 md:gap-12">
          <h2 className="t-h2 md:col-span-4"><Split text={d.nav.faq} /></h2>
          <div className="md:col-span-8"><Faq locale={locale} only={["events"]} showGroupTitles={false} /></div>
        </div>
      </section>
      <CtaBand locale={locale} next={{ path: "/about/", label: d.nav.about }} />
    </>
  );
}

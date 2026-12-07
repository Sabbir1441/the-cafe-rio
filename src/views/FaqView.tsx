import type { Locale } from "@/content/site";
import { ChatCycle } from "@/components/HeroArt";
import { openBranches } from "@/content/site";
import { getDict } from "@/content/dict";
import { PageHero } from "@/components/ui";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import { Phone } from "@/components/Icons";

export default function FaqView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.faqPage;
  return (
    <>
      <PageHero title={t.title} lead={t.lead} art={<ChatCycle locale={locale} />} />
      <section className="py-8 md:py-16">
        <div className="wrap grid gap-8 md:grid-cols-12 md:gap-12">
          {/* Jump links */}
          <aside className="min-w-0 md:col-span-3">
            <nav className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 md:sticky md:top-28 md:mx-0 md:flex-col md:gap-0 md:px-0" data-lenis-prevent-wheel>
              {t.groups.map((g) => (
                <a key={g.id} href={`#${g.id}`} className="shrink-0 rounded-sm border border-line px-3 py-1.5 text-[13.5px] hover:border-ink md:rounded-none md:border-0 md:border-b md:px-0 md:py-2.5 md:text-[15px] md:hover:text-red">
                  {g.title}
                </a>
              ))}
            </nav>
          </aside>
          <div className="min-w-0 md:col-span-9 lg:col-span-8">
            <Faq locale={locale} />
            <div className="mt-10 border border-line p-5 md:p-7">
              <h2 className="t-h3">{t.stillTitle}</h2>
              <p className="mt-1 text-[14.5px] text-stone">{t.stillText}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {openBranches.map((b) => (
                  <a key={b.id} href={`tel:${b.phones[0].tel}`} className="btn btn-line btn-sm"><Phone size={14} />{b.name[locale]} · {b.phones[0][locale]}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} next={{ path: "/contact/", label: d.nav.contact }} />
    </>
  );
}

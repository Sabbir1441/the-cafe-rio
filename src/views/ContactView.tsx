import type { Locale } from "@/content/site";
import { ServiceClock } from "@/components/HeroArt";
import { site, branches, sessions } from "@/content/site";
import { getDict } from "@/content/dict";
import { PageHero } from "@/components/ui";
import BranchCard from "@/components/BranchCard";
import LiveStatus from "@/components/LiveStatus";
import { Facebook, Instagram } from "@/components/Icons";
import CtaBand from "@/components/CtaBand";

export default function ContactView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.contactPage;
  return (
    <>
      <PageHero title={t.title} lead={t.lead} art={<ServiceClock locale={locale} />} />

      <section className="py-8 md:py-14">
        <div className="wrap grid gap-3 md:grid-cols-3 md:gap-5">
          {branches.map((b) => <BranchCard key={b.id} b={b} locale={locale} showMap />)}
        </div>
      </section>

      <section className="border-t border-line py-8 md:py-14">
        <div className="wrap grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4 md:gap-8">
          <div>
            <h2 className="t-label text-stone">{t.hours}</h2>
            <p className="mt-2 text-[14px] text-stone">{t.everyday}</p>
            <ul className="mt-1 space-y-1 text-[15px]">
              {sessions.map((s) => <li key={s.id}><span className="font-semibold">{s.label[locale]}</span> {s.time[locale]}</li>)}
            </ul>
            <LiveStatus locale={locale} className="mt-2 text-[13px] text-stone" />
          </div>
          <div>
            <h2 className="t-label text-stone">{t.hotline}</h2>
            <a href={`tel:${site.hotline.tel}`} className="t-num mt-2 block text-[24px] hover:text-red md:text-[30px]">{site.hotline.label[locale]}</a>
            <h2 className="t-label mt-5 text-stone">{t.email}</h2>
            <a href={`mailto:${site.email}`} className="mt-1 block break-all text-[15px] link-u">{site.email}</a>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h2 className="t-label text-stone">{t.head}</h2>
            <p className="mt-2 text-[15px]">{site.headOffice[locale]}</p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h2 className="t-label text-stone">{t.follow}</h2>
            <div className="mt-2 flex flex-col gap-2 text-[15px]">
              <a href={site.social.facebook} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-red"><Facebook /> facebook.com/thecaferio <span className="text-stone">· {site.followers[locale]}</span></a>
              <a href={site.social.instagram} target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-red"><Instagram /> @thecaferio</a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} next={{ path: "/faq/", label: d.nav.faq }} />
    </>
  );
}

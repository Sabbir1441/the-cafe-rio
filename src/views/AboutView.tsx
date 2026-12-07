import type { Locale } from "@/content/site";
import { AboutArt } from "@/components/HeroArt";
import { branches, stations } from "@/content/site";
import { getDict } from "@/content/dict";
import { PageHero, Photo, SectionHead, Split } from "@/components/ui";
import BranchCard from "@/components/BranchCard";
import CtaBand from "@/components/CtaBand";

export default function AboutView({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.aboutPage;
  const gallery = stations.filter((s) => ["fuchka", "paan", "coffee", "juice"].includes(s.id));
  return (
    <>
      <PageHero title={t.title} lead={t.lead} art={<AboutArt locale={locale} />} />

      {/* Intro + big photo */}
      <section className="py-10 md:py-20">
        <div className="wrap grid gap-6 md:grid-cols-12 md:gap-12">
          <Photo src="/images/stations/buffet-wide.webp" alt={locale === "bn" ? "বুফে টেবিল" : "Buffet table"} className="aspect-[16/10] md:col-span-7" parallax={8} />
          <div className="md:col-span-5">
            <h2 className="t-h2"><Split text={t.introTitle} /></h2>
            {t.intro.map((p, i) => <p key={i} className="mt-4 text-[15px] text-stone md:text-[16.5px]">{p}</p>)}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="border-y border-line bg-paper-2">
        <div className="wrap py-8 md:py-14">
          <p className="t-label mb-4 text-stone">{t.numbersTitle}</p>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4">
            {t.numbers.map((n, i) => (
              <div key={n.v} className="reveal border-t border-ink pt-3" data-delay={i * 80}>
                <dt className="t-num text-[44px] md:text-[72px]"><span data-count>{n.k}</span></dt>
                <dd className="mt-1 text-[13.5px] text-stone md:text-[15px]">{n.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section className="py-10 md:py-20">
        <div className="wrap">
          <SectionHead title={t.valuesTitle} />
          <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {t.values.map((v, i) => (
              <div key={v.t} className="reveal bg-paper py-5 sm:p-6 sm:first:pl-0" data-delay={i * 70}>
                <h3 className="t-h3">{v.t}</h3>
                <p className="mt-2 text-[14.5px] text-stone">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo row */}
      <section className="pb-10 md:pb-20">
        <div className="wrap grid grid-cols-2 gap-1.5 md:grid-cols-4 md:gap-3">
          {gallery.map((s) => (
            <figure key={s.id}>
              <Photo src={`/images/stations/${s.img}.webp`} alt={s.name[locale]} className="aspect-[4/5]" zoom />
              <figcaption className="mt-2 text-[13px] text-stone">{s.name[locale]}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Branches */}
      <section className="border-t border-line py-10 md:py-20">
        <div className="wrap">
          <SectionHead title={t.branchesTitle} />
          <div className="grid gap-3 md:grid-cols-3 md:gap-5">
            {branches.map((b) => <BranchCard key={b.id} b={b} locale={locale} />)}
          </div>
        </div>
      </section>

      <CtaBand locale={locale} next={{ path: "/menu/", label: d.nav.menu }} />
    </>
  );
}

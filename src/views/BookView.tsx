import type { Locale } from "@/content/site";
import { ReservedTent } from "@/components/HeroArt";
import { getDict } from "@/content/dict";
import { PageHero, Split } from "@/components/ui";
import BookingWizard from "@/components/BookingWizard";
import Faq from "@/components/Faq";

export default function BookView({ locale }: { locale: Locale }) {
  const t = getDict(locale).bookPage;
  return (
    <>
      <PageHero title={t.title} lead={t.lead} art={<div className="hidden md:block"><ReservedTent locale={locale} /></div>} />
      <section className="py-8 md:py-14">
        <div className="wrap">
          <BookingWizard locale={locale} />
        </div>
      </section>
      <section className="border-t border-line py-10 md:py-16">
        <div className="wrap grid gap-6 md:grid-cols-12 md:gap-12">
          <h2 className="t-h2 md:col-span-4"><Split text={getDict(locale).nav.faq} /></h2>
          <div className="md:col-span-8"><Faq locale={locale} only={["booking"]} showGroupTitles={false} /></div>
        </div>
      </section>
    </>
  );
}

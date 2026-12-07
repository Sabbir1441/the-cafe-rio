import type { Locale } from "@/content/site";
import { FlapBoard } from "@/components/HeroArt";
import { getDict } from "@/content/dict";
import { PageHero } from "@/components/ui";
import MenuBrowser from "@/components/MenuBrowser";
import CtaBand from "@/components/CtaBand";

export default function MenuView({ locale }: { locale: Locale }) {
  const t = getDict(locale).menuPage;
  return (
    <>
      <PageHero title={t.title} lead={t.lead} art={<FlapBoard locale={locale} />} />
      <MenuBrowser locale={locale} />
      <CtaBand locale={locale} next={{ path: "/offers/", label: getDict(locale).nav.offers }} />
    </>
  );
}

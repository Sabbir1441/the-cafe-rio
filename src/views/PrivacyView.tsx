import type { Locale } from "@/content/site";
import { getDict } from "@/content/dict";
import { PageHero } from "@/components/ui";

export default function PrivacyView({ locale }: { locale: Locale }) {
  const t = getDict(locale).privacyPage;
  return (
    <>
      <PageHero title={t.title} lead={t.lead}>
        <p className="mt-3 text-[13px] text-paper/45">{t.updated}</p>
      </PageHero>
      <section className="py-8 md:py-16">
        <div className="wrap max-w-3xl">
          <ol className="space-y-6 md:space-y-8">
            {t.sections.map((s, i) => (
              <li key={s.t} className="reveal grid grid-cols-[28px_1fr] gap-3 border-t border-line pt-4">
                <span className="text-[13px] tabular-nums text-stone">{i + 1}.</span>
                <div>
                  <h2 className="t-h3">{s.t}</h2>
                  <p className="mt-1.5 text-[15px] text-stone md:text-base">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

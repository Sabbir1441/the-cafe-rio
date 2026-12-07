import type { Locale } from "@/content/site";
import { getDict } from "@/content/dict";
import { Plus } from "./Icons";

/** Accordion on native <details>: accessible and works without JS. `only` limits to some groups. */
export default function Faq({ locale, only, showGroupTitles = true }: { locale: Locale; only?: string[]; showGroupTitles?: boolean }) {
  const groups = getDict(locale).faqPage.groups.filter((g) => !only || only.includes(g.id));
  return (
    <div className="space-y-8 md:space-y-12">
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="scroll-mt-28">
          {showGroupTitles && <h2 className="t-label mb-2 text-stone">{g.title}</h2>}
          <div className="border-t border-ink">
            {g.items.map((it) => (
              <details key={it.q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-3.5 text-[15.5px] font-medium md:py-4 md:text-[17px] [&::-webkit-details-marker]:hidden">
                  {it.q}
                  <Plus size={18} className="mt-1 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="-mt-1 max-w-2xl pb-4 text-[14.5px] text-stone md:text-[15.5px]">{it.a}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

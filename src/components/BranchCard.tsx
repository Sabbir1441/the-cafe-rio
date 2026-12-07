import type { Branch, Locale } from "@/content/site";
import { getDict } from "@/content/dict";
import { ArrowUpRight, Phone } from "./Icons";

export default function BranchCard({ b, locale, showMap = false }: { b: Branch; locale: Locale; showMap?: boolean }) {
  const d = getDict(locale).common;
  const soon = b.status === "soon";
  return (
    <article className={`reveal flex flex-col border border-line ${soon ? "bg-paper-2/60" : "bg-paper"}`}>
      {showMap && !soon && (
        <iframe src={b.embed} title={`${b.name.en} map`} loading="lazy" className="aspect-[16/10] w-full border-0 grayscale-[.4]" referrerPolicy="no-referrer-when-downgrade" />
      )}
      <div className="flex flex-1 flex-col p-4 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="t-h2 !text-[26px] md:!text-[34px]">{b.name[locale]}</h3>
            <p className="text-[13px] text-stone">{b.area[locale]}</p>
          </div>
          <span className={`mt-1 inline-flex items-center gap-1.5 rounded-sm px-2 py-1 text-[11.5px] font-semibold ${soon ? "bg-paper-3 text-stone" : "bg-green/10 text-green"}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${soon ? "bg-stone" : "bg-green"}`} />
            {soon ? d.soon : d.open}
          </span>
        </div>
        <p className="mt-3 flex-1 text-[14px] leading-relaxed md:text-[15px]">{b.address[locale]}</p>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
          {b.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="btn btn-line btn-sm"><Phone size={14} /><span className="roll"><span>{p[locale]}</span></span></a>
          ))}
          {!soon && (
            <a href={b.maps} target="_blank" rel="noopener" className="btn btn-sm text-red hover:bg-red/5">{d.directions}<ArrowUpRight size={14} /></a>
          )}
        </div>
      </div>
    </article>
  );
}

"use client";

import { useMemo, useState } from "react";
import type { BranchId, Locale } from "@/content/site";
import { openBranches } from "@/content/site";
import { itemsFor, totalItems } from "@/content/menu";
import { getDict } from "@/content/dict";
import { num } from "@/lib/i18n";
import { Close, Search } from "./Icons";

export default function MenuBrowser({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.menuPage;
  const [branch, setBranch] = useState<BranchId>("uttara");
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const [zoom, setZoom] = useState(false);

  const cats = useMemo(() => itemsFor(branch), [branch]);
  const query = q.trim().toLowerCase();
  const shown = cats
    .filter((c) => cat === "all" || c.id === cat)
    .map((c) => ({ ...c, items: query ? c.items.filter((it) => it.name.toLowerCase().includes(query)) : c.items }))
    .filter((c) => c.items.length);

  return (
    <>
      {/* Controls */}
      <div className="sticky top-14 z-30 border-b border-line bg-paper/95 backdrop-blur-md md:top-[68px]">
        <div className="wrap flex flex-col gap-2.5 py-3 md:flex-row md:items-center md:gap-4">
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-sm border border-line p-0.5" role="tablist" aria-label={t.branch}>
              {openBranches.map((b) => (
                <button key={b.id} role="tab" aria-selected={branch === b.id} onClick={() => setBranch(b.id)} className={`h-8 rounded-[2px] px-3.5 text-sm font-medium transition-colors ${branch === b.id ? "bg-ink text-paper" : "hover:bg-paper-2"}`}>
                  {b.name[locale]}
                </button>
              ))}
            </div>
            <span className="text-[13px] text-stone">{num(totalItems(branch), locale)}+ {d.common.items}</span>
          </div>
          <label className="relative md:ml-auto md:w-72">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.search} className="h-9 w-full rounded-sm border border-line bg-paper pl-9 pr-8 text-sm outline-none placeholder:text-stone-light focus:border-ink" />
            {q && <button onClick={() => setQ("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-stone" aria-label="Clear"><Close size={15} /></button>}
          </label>
        </div>
        <div className="wrap no-scrollbar flex gap-1.5 overflow-x-auto pb-3" data-lenis-prevent-wheel>
          {[{ id: "all", title: { bn: t.all, en: t.all } }, ...cats].map((c) => (
            <button key={c.id} onClick={() => setCat(c.id)} className={`h-8 shrink-0 rounded-sm border px-3 text-[13px] transition-colors ${cat === c.id ? "border-red bg-red text-white" : "border-line hover:border-ink"}`}>
              {c.title[locale]}
            </button>
          ))}
        </div>
      </div>

      <div className="wrap grid gap-10 py-8 md:grid-cols-12 md:py-14">
        {/* Items */}
        <div className="md:col-span-8 lg:col-span-9">
          {shown.length === 0 && <p className="py-10 text-stone">{t.noResult}</p>}
          <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
            {shown.map((c) => (
              <section key={c.id} className="mb-6 break-inside-avoid md:mb-7">
                <div className="flex items-baseline justify-between border-b-2 border-ink pb-1.5">
                  <h2 className="text-[17px] font-semibold md:text-lg">{c.title[locale]}</h2>
                  <span className="text-[12px] text-stone">{num(c.items.length, locale)}</span>
                </div>
                <ul className="grid grid-cols-2 gap-x-4 sm:block sm:divide-y sm:divide-line">
                  {c.items.map((it) => (
                    <li key={it.name} className="flex items-baseline justify-between gap-2 border-b border-line py-1.5 text-[13px] leading-snug sm:border-0 sm:py-2 sm:text-[14.5px]">
                      <span>{it.name}</span>
                      {it.tag === "sunday" && <span className="shrink-0 text-[11px] font-semibold text-red">{t.sunday}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-stone">{t.note}</p>
        </div>

        {/* Printed menu */}
        <aside className="md:col-span-4 lg:col-span-3">
          <div className="md:sticky md:top-48">
            <p className="t-label mb-3 text-stone">{t.printed}</p>
            <button onClick={() => setZoom(true)} className="group block w-full text-left">
              <span className="block max-h-[180px] overflow-hidden border border-line md:max-h-none">
                <img src={`/images/menu/${branch}-thumb.webp`} alt={`${t.printed}: ${branch}`} className="w-full transition-opacity group-hover:opacity-90" loading="lazy" />
              </span>
              <span className="mt-2 inline-block text-sm font-semibold link-u">{t.open}</span>
            </button>
          </div>
        </aside>
      </div>

      {zoom && (
        <div className="fixed inset-0 z-[70] overflow-auto bg-ink/90 p-3 md:p-10" onClick={() => setZoom(false)} data-lenis-prevent>
          <button className="fixed right-4 top-4 grid h-10 w-10 place-items-center rounded-sm bg-paper text-ink" aria-label="Close"><Close /></button>
          <img src={`/images/menu/${branch}.webp`} alt={t.printed} className="mx-auto w-full max-w-3xl" />
        </div>
      )}
    </>
  );
}

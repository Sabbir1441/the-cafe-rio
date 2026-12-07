"use client";

import { useEffect, useMemo, useState } from "react";
import type { BranchId, Locale } from "@/content/site";
import { openBranches, priceByDay, sessions, site } from "@/content/site";
import { getDict } from "@/content/dict";
import { num, taka, toLatinDigits } from "@/lib/i18n";
import { dhakaNow } from "@/lib/time";
import { ArrowRight, Check, Copy, Minus, Phone, Plus, WhatsApp } from "./Icons";

type Slot = "lunch" | "dinner";

export default function BookingWizard({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.bookPage;

  const [step, setStep] = useState(0);
  const [type, setType] = useState(0);
  const [guests, setGuests] = useState(2);
  const [branch, setBranch] = useState<BranchId>("uttara");
  const [dayIdx, setDayIdx] = useState(0);
  const [slot, setSlot] = useState<Slot>("lunch");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [err, setErr] = useState<{ name?: string; phone?: string }>({});
  const [ref, setRef] = useState("");
  const [copied, setCopied] = useState(false);
  const [base, setBase] = useState<Date | null>(null);

  useEffect(() => {
    setBase(dhakaNow().date);
    const p = new URLSearchParams(window.location.search);
    if (p.get("slot") === "dinner" || p.get("slot") === "lunch") setSlot(p.get("slot") as Slot);
    const ty = Number(p.get("type"));
    if (ty >= 0 && ty < t.types.length) setType(ty);
  }, [t.types.length]);

  const days = useMemo(() => {
    if (!base) return [];
    return Array.from({ length: 21 }, (_, i) => { const x = new Date(base); x.setDate(x.getDate() + i); return x; });
  }, [base]);

  const date = days[dayIdx];
  const price = date ? priceByDay[date.getDay()] : priceByDay[0];
  const total = price * guests;
  const lunchPromo = date ? date.getDay() <= 4 : true;
  const branchObj = openBranches.find((b) => b.id === branch)!;
  const sess = sessions.find((s) => s.id === slot)!;
  const dateLabel = date ? `${d.days[date.getDay()]}, ${num(date.getDate(), locale)} ${d.months[date.getMonth()]}` : "";

  const rows: [string, string][] = [
    [t.labels.type, t.types[type]],
    [t.labels.guests, `${num(guests, locale)} ${t.guestsUnit}`],
    [t.labels.branch, branchObj.name[locale]],
    [t.labels.date, dateLabel],
    [t.labels.slot, `${sess.label[locale]}, ${sess.time[locale]}`],
  ];

  function submit() {
    const e: typeof err = {};
    const ph = toLatinDigits(phone).replace(/[\s-]/g, "");
    if (name.trim().length < 2) e.name = t.errName;
    if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(ph)) e.phone = t.errPhone;
    setErr(e);
    if (Object.keys(e).length) return;
    setRef("RIO-" + Math.random().toString(36).slice(2, 6).toUpperCase());
    setStep(4);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const summaryText = () =>
    [`The Cafe Rio booking ${ref}`, `${t.labels.name}: ${name}`, `${t.labels.phone}: ${phone}`, ...rows.map(([k, v]) => `${k}: ${v}`), `${t.labels.total}: ${taka(total, locale)}`, note && `Note: ${note}`]
      .filter(Boolean)
      .join("\n");

  const next = () => (step < 3 ? setStep(step + 1) : submit());
  const chip = (on: boolean) => `h-10 rounded-sm border px-3.5 text-[14.5px] transition-colors ${on ? "border-ink bg-ink text-paper" : "border-line bg-paper hover:border-ink"}`;

  /* ---------------- Done ---------------- */
  if (step === 4) {
    return (
      <div className="mx-auto max-w-lg">
        <div className="ticket bg-ink text-paper [--stub:76%]">
          <div className="p-5 md:p-7">
            <div className="flex items-center justify-between">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-green text-white"><Check size={20} /></span>
              <span className="font-mono text-sm text-paper/60">{ref}</span>
            </div>
            <h2 className="t-h2 mt-4">{t.doneTitle}</h2>
            <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-[14.5px]">
              <dt className="text-paper/50">{t.labels.name}</dt><dd>{name}</dd>
              <dt className="text-paper/50">{t.labels.phone}</dt><dd>{num(toLatinDigits(phone), locale)}</dd>
              {rows.flatMap(([k, v]) => [<dt key={k + "k"} className="text-paper/50">{k}</dt>, <dd key={k + "v"}>{v}</dd>])}
            </dl>
          </div>
          <div className="perf mx-4" />
          <div className="flex items-center justify-between p-5 md:px-7">
            <span className="text-[13px] text-paper/55">{t.labels.total}</span>
            <span className="t-num text-[32px]">{taka(total, locale)}</span>
          </div>
        </div>
        <p className="mt-5 text-[15px] text-stone">{t.doneText}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {branchObj.phones.map((p, i) => (
            <a key={p.tel} href={`tel:${p.tel}`} className={`btn ${i ? "btn-line" : "btn-red"}`}><Phone size={16} />{p[locale]}</a>
          ))}
          {site.whatsapp && (
            <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(summaryText())}`} target="_blank" rel="noopener" className="btn btn-line"><WhatsApp size={16} />{t.sendWa}</a>
          )}
          <button
            onClick={async () => { try { await navigator.clipboard.writeText(summaryText()); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {} }}
            className="btn btn-line"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? t.copied : t.copy}
          </button>
        </div>
        <button onClick={() => { setStep(0); setName(""); setPhone(""); setNote(""); }} className="mt-6 text-sm text-stone underline underline-offset-4">{t.again}</button>
      </div>
    );
  }

  /* ---------------- Steps ---------------- */
  return (
    <div className="grid gap-6 md:grid-cols-12 md:gap-10">
      <div className="min-w-0 md:col-span-7 lg:col-span-8">
        {/* progress */}
        <ol className="mb-6 grid grid-cols-4 gap-1.5">
          {t.steps.map((s, i) => (
            <li key={s}>
              <button onClick={() => i < step && setStep(i)} disabled={i > step} className="block w-full text-left">
                <span className={`block h-[3px] transition-colors ${i <= step ? "bg-red" : "bg-line"}`} />
                <span className={`mt-1.5 block truncate text-[12px] md:text-[13px] ${i === step ? "font-semibold" : "text-stone"}`}>{s}</span>
              </button>
            </li>
          ))}
        </ol>

        <div key={step} className="min-h-[300px] animate-[fade_.45s_cubic-bezier(.16,1,.3,1)]">
          {step === 0 && (
            <fieldset>
              <legend className="t-h3 mb-4">{t.typeQ}</legend>
              <div className="flex flex-wrap gap-2">
                {t.types.map((x, i) => <button key={x} type="button" onClick={() => setType(i)} className={chip(type === i)}>{x}</button>)}
              </div>
            </fieldset>
          )}

          {step === 1 && (
            <>
              <fieldset>
                <legend className="t-h3 mb-4">{t.guestsQ}</legend>
                <div className="flex items-center gap-4">
                  <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} className="grid h-11 w-11 place-items-center rounded-sm border border-line hover:border-ink" aria-label="−"><Minus /></button>
                  <output className="t-num w-20 text-center text-[52px]">{num(guests, locale)}</output>
                  <button type="button" onClick={() => setGuests(Math.min(500, guests + 1))} className="grid h-11 w-11 place-items-center rounded-sm border border-line hover:border-ink" aria-label="+"><Plus /></button>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {[2, 4, 6, 10, 15, 25, 50].map((g) => <button key={g} type="button" onClick={() => setGuests(g)} className={`${chip(guests === g)} h-8 px-3 text-[13px]`}>{num(g, locale)}</button>)}
                </div>
              </fieldset>
              <fieldset className="mt-8">
                <legend className="t-h3 mb-4">{t.branchQ}</legend>
                <div className="grid grid-cols-2 gap-2">
                  {openBranches.map((b) => (
                    <button key={b.id} type="button" onClick={() => setBranch(b.id)} className={`rounded-sm border p-3 text-left transition-colors ${branch === b.id ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}>
                      <span className="block font-semibold">{b.name[locale]}</span>
                      <span className={`block text-[12.5px] ${branch === b.id ? "text-paper/60" : "text-stone"}`}>{b.area[locale]}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            </>
          )}

          {step === 2 && (
            <>
              <fieldset>
                <legend className="t-h3 mb-4">{t.dateQ}</legend>
                <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-7 md:px-0" data-lenis-prevent-wheel>
                  {days.map((x, i) => (
                    <button key={i} type="button" onClick={() => setDayIdx(i)} className={`flex w-[64px] shrink-0 flex-col items-center rounded-sm border py-2 transition-colors md:w-auto ${dayIdx === i ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}>
                      <span className={`text-[11.5px] ${dayIdx === i ? "text-paper/60" : "text-stone"}`}>{i === 0 ? t.todayW : i === 1 ? t.tomorrow : d.daysShort[x.getDay()]}</span>
                      <span className="t-num text-[22px]">{num(x.getDate(), locale)}</span>
                      <span className={`text-[11px] ${dayIdx === i ? "text-paper/70" : "text-red"}`}>{taka(priceByDay[x.getDay()], locale)}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="mt-8">
                <legend className="t-h3 mb-4">{t.slotQ}</legend>
                <div className="grid grid-cols-2 gap-2">
                  {sessions.map((s) => (
                    <button key={s.id} type="button" onClick={() => setSlot(s.id)} className={`rounded-sm border p-3 text-left transition-colors ${slot === s.id ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"}`}>
                      <span className="block font-semibold">{s.label[locale]}</span>
                      <span className={`block text-[12.5px] ${slot === s.id ? "text-paper/60" : "text-stone"}`}>{s.time[locale]}</span>
                      {s.id === "lunch" && lunchPromo && <span className={`mt-1.5 block text-[11.5px] font-medium ${slot === s.id ? "text-paper" : "text-red"}`}>{t.lunchPromo}</span>}
                    </button>
                  ))}
                </div>
              </fieldset>
            </>
          )}

          {step === 3 && (
            <fieldset className="space-y-3">
              <legend className="t-h3 mb-4">{t.infoQ}</legend>
              <Field label={t.name} value={name} onChange={setName} error={err.name} autoComplete="name" />
              <Field label={t.phone} value={phone} onChange={setPhone} error={err.phone} autoComplete="tel" inputMode="tel" />
              <Field label={t.note} value={note} onChange={setNote} textarea />
            </fieldset>
          )}
        </div>

        {/* Mobile estimate */}
        <div className="mt-6 flex items-center justify-between border-y border-line py-3 md:hidden">
          <div>
            <p className="text-[12px] text-stone">{t.estimate}</p>
            <p className="text-[12.5px] text-stone">{t.estimateHint(taka(price, locale), num(guests, locale))}</p>
          </div>
          <p className="t-num text-[28px]">{taka(total, locale)}</p>
        </div>

        <div className="mt-5 flex gap-2">
          {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="btn btn-line">{t.back}</button>}
          <button type="button" onClick={next} className="btn btn-red flex-1 sm:flex-none">{step === 3 ? t.submit : t.next}<ArrowRight size={16} className="arrow" /></button>
        </div>
      </div>

      {/* Desktop live ticket */}
      <aside className="hidden md:col-span-5 md:block lg:col-span-4">
        <div className="ticket sticky top-28 bg-ink text-paper [--stub:72%]">
          <div className="p-6">
            <p className="t-label text-paper/50">The Cafe Rio</p>
            <dl className="mt-4 space-y-2.5 text-[14.5px]">
              {rows.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-paper/10 pb-2.5">
                  <dt className="text-paper/50">{k}</dt><dd className="text-right">{v || "—"}</dd>
                </div>
              ))}
            </dl>
            {type === 1 && guests >= 15 && <p className="mt-3 text-[13px] text-red">{t.cake}</p>}
          </div>
          <div className="perf mx-4" />
          <div className="p-6">
            <p className="text-[12px] text-paper/50">{t.estimate} · {t.estimateHint(taka(price, locale), num(guests, locale))}</p>
            <p className="t-num mt-1 text-[48px]">{taka(total, locale)}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function Field({ label, value, onChange, error, textarea, ...rest }: { label: string; value: string; onChange: (v: string) => void; error?: string; textarea?: boolean } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">) {
  const cls = `w-full rounded-sm border bg-paper px-3.5 pb-2 pt-6 text-[15.5px] outline-none transition-colors focus:border-ink ${error ? "border-red" : "border-line"}`;
  return (
    <label className="relative block">
      <span className="pointer-events-none absolute left-3.5 top-2 text-[12px] text-stone">{label}</span>
      {textarea ? (
        <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} className={cls} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className={`${cls} h-14`} {...rest} />
      )}
      {error && <span className="mt-1 block text-[13px] text-red" role="alert">{error}</span>}
    </label>
  );
}

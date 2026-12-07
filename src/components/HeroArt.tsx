"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import type { Locale } from "@/content/site";
import { bankOffers, branches, sessions } from "@/content/site";
import { itemsFor } from "@/content/menu";
import { getDict } from "@/content/dict";
import { num } from "@/lib/i18n";
import { dhakaNow } from "@/lib/time";

const reduced = () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Fires once the preloader / page curtain is out of the way. */
function useOnStage() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const w = window as Window & { __rioReady?: boolean; __rioTransitioning?: boolean };
    const go = () => { if (w.__rioReady && !w.__rioTransitioning) setOn(true); };
    go();
    window.addEventListener("rio:ready", go);
    window.addEventListener("rio:pt-done", go);
    const t = setTimeout(() => setOn(true), 3200);
    return () => { window.removeEventListener("rio:ready", go); window.removeEventListener("rio:pt-done", go); clearTimeout(t); };
  }, []);
  return on;
}

/** Leans an element toward the pointer in 3D (desktop only). */
function Tilt({ children, className = "", max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced() || !matchMedia("(hover: hover) and (pointer: fine)").matches || !ref.current) return;
    const el = ref.current;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.9, ease: "power3" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.9, ease: "power3" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < 0) return;
      ry(gsap.utils.clamp(-1, 1, (e.clientX - (r.left + r.width / 2)) / (innerWidth / 2)) * max);
      rx(gsap.utils.clamp(-1, 1, (e.clientY - (r.top + r.height / 2)) / (innerHeight / 2)) * -max);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [max]);
  return (
    <div className={`[perspective:1000px] ${className}`}>
      <div ref={ref} className="[transform-style:preserve-3d]">{children}</div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Seal: circular type ring around the Rio mark                        */
/* ------------------------------------------------------------------ */
export function Seal({ locale, className = "", text }: { locale: Locale; className?: string; text?: string }) {
  const ring = text ?? (locale === "bn" ? "THE CAFE RIO · আনলিমিটেড বুফে · উত্তরা · মিরপুর · " : "THE CAFE RIO · UNLIMITED BUFFET · UTTARA · MIRPUR · ");
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 200 200" className="seal h-full w-full">
        <defs><path id="seal-path" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
        <text className="fill-paper/70 text-[13.5px] font-semibold uppercase tracking-[.22em]" style={{ fontFamily: "var(--font-archivo), var(--font-anek)" }}>
          <textPath href="#seal-path" textLength="510">{ring}</textPath>
        </text>
      </svg>
      <img src="/brand/logo-mark.png" alt="" className="absolute left-1/2 top-1/2 w-[52%] -translate-x-1/2 -translate-y-1/2" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Menu: split-flap board of categories and item counts                */
/* ------------------------------------------------------------------ */
const FLAP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const COLS = 16;

function rowText(name: string, count: number) {
  const n = String(count).padStart(2, "0");
  const label = name.toUpperCase().slice(0, COLS - 4);
  return (label.padEnd(COLS - 3, " ") + " " + n).slice(0, COLS);
}

export function FlapBoard({ locale }: { locale: Locale }) {
  const on = useOnStage();
  const cats = itemsFor("uttara").filter((c) => c.id !== "sauces");
  const rows = cats.map((c) => rowText(c.title.en, c.items.reduce((m, it) => m + it.name.split(" / ").length, 0)));
  const per = 5;
  const [page, setPage] = useState(0);
  const target = Array.from({ length: per }, (_, i) => rows[(page * per + i) % rows.length]);
  const [shown, setShown] = useState<string[]>(() => target.map(() => " ".repeat(COLS)));

  // Every few seconds the board flips to the next set of categories.
  useEffect(() => {
    if (!on || reduced()) return;
    const id = setInterval(() => { if (!document.hidden) setPage((p) => p + 1); }, 5200);
    return () => clearInterval(id);
  }, [on]);

  // Scramble each cell through random letters, settling left to right.
  useEffect(() => {
    if (!on) return;
    if (reduced()) { setShown(target); return; }
    let tick = 0;
    const id = setInterval(() => {
      tick++;
      setShown(target.map((row, r) => row.split("").map((ch, c) => {
        const settle = 4 + c + r * 2;
        if (tick >= settle || ch === " ") return ch;
        return FLAP[(tick * 7 + c * 13 + r * 5) % FLAP.length];
      }).join("")));
      if (tick > COLS + per * 2 + 6) clearInterval(id);
    }, 45);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, page]);

  const total = cats.reduce((n, c) => n + c.items.reduce((m, it) => m + it.name.split(" / ").length, 0), 0);
  return (
    <div className="rounded-[4px] bg-[#0d0a08] p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)] ring-1 ring-paper/10 md:p-4">
      <div className="mb-2 flex items-center justify-between font-receipt text-[10px] uppercase tracking-[.18em] text-paper/45 md:text-[11px]">
        <span>Today · Buffet</span>
        <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-red" />{total}+ items</span>
      </div>
      <div className="grid gap-[3px]" aria-label={cats.map((c) => c.title[locale]).join(", ")}>
        {shown.map((row, r) => (
          <div key={r} className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}>
            {row.split("").map((ch, c) => (
              <span key={c} className={`flap relative grid aspect-[3/4] place-items-center rounded-[2px] bg-[#1e1814] font-receipt text-[clamp(9px,2.6vw,17px)] font-bold leading-none ${c >= COLS - 2 ? "text-red" : "text-paper"}`}>
                {ch.trim() ? ch : ""}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between font-receipt text-[10px] uppercase tracking-[.18em] text-paper/35 md:text-[11px]">
        <span>Category</span>
        <span>Items</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Offers: fanned deck of offer cards                                  */
/* ------------------------------------------------------------------ */
export function CardFan({ locale }: { locale: Locale }) {
  const bn = locale === "bn";
  const root = useRef<HTMLDivElement>(null);
  const on = useOnStage();
  const cards = [
    { k: bn ? "১+১" : "1+1", t: bankOffers.bogo[0].bank[locale], s: bn ? "একটা কিনলে একটা ফ্রি" : "Buy one, get one", cls: "bg-paper text-ink" },
    { k: bn ? "১+১" : "1+1", t: bankOffers.bogo[1].bank[locale], s: bn ? "একটা কিনলে একটা ফ্রি" : "Buy one, get one", cls: "bg-red text-white" },
    { k: bn ? "১৫%" : "15%", t: bankOffers.flat15.slice(0, 4).join(" · "), s: bn ? `আরও ${num(bankOffers.flat15.length - 4, locale)}টা ব্যাংক` : `+${bankOffers.flat15.length - 4} more banks`, cls: "bg-[#2a221d] text-paper ring-1 ring-paper/15" },
    { k: bn ? "১৫%" : "15%", t: bn ? "অরেঞ্জ ক্লাব · রবি এলিট" : "Orange Club · Robi Elite", s: bn ? "মেম্বারদের জন্য" : "For members", cls: "bg-paper-3 text-ink" },
  ];
  const spread = [-16, -5, 6, 17];

  useEffect(() => {
    if (!on || !root.current) return;
    const els = Array.from(root.current.querySelectorAll<HTMLElement>(".fan-card"));
    const gap = innerWidth < 768 ? 22 : 34;
    if (reduced()) { els.forEach((el, i) => gsap.set(el, { rotate: spread[i], x: (i - 1.5) * gap })); return; }
    const tl = gsap.timeline({ delay: 0.3 });
    tl.from(els, { y: 160, opacity: 0, rotate: 0, duration: 0.9, ease: "expo.out", stagger: 0.08 })
      .to(els, { rotate: (i) => spread[i], x: (i) => (i - 1.5) * gap, duration: 1, ease: "elastic.out(1, .7)", stagger: 0.05 }, "-=0.4");
    return () => { tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);

  return (
    <div ref={root} className="relative mx-auto h-[210px] w-full max-w-[420px] md:h-[300px]">
      {cards.map((c, i) => (
        <div
          key={i}
          className={`fan-card group absolute bottom-0 left-1/2 -ml-[78px] h-[180px] w-[156px] origin-[50%_120%] cursor-default rounded-[8px] p-3.5 shadow-[0_24px_40px_-20px_rgba(0,0,0,.7)] transition-[translate] duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-6 md:-ml-[100px] md:h-[250px] md:w-[200px] md:p-5 ${c.cls}`}
          style={{ zIndex: cards.length - i }}
        >
          <div className="flex items-center justify-between">
            <span className="h-5 w-7 rounded-[3px] bg-[linear-gradient(135deg,#d9c38a,#b39552)] md:h-6 md:w-9" aria-hidden="true" />
            <span className="font-receipt text-[9px] uppercase tracking-[.18em] opacity-60 md:text-[10px]">Offer</span>
          </div>
          <p className="t-num mt-4 text-[44px] md:mt-6 md:text-[64px]">{c.k}</p>
          <p className="mt-1 line-clamp-2 text-[12px] font-semibold leading-snug md:text-[14px]">{c.t}</p>
          <p className="mt-0.5 text-[11px] opacity-65 md:text-[12.5px]">{c.s}</p>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Events: invitation card with a cycling occasion and a wax stamp     */
/* ------------------------------------------------------------------ */
export function InviteCard({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const bn = locale === "bn";
  const list = d.eventsPage.list;
  const [i, setI] = useState(0);
  const on = useOnStage();
  useEffect(() => {
    if (!on || reduced()) return;
    const id = setInterval(() => { if (!document.hidden) setI((v) => (v + 1) % list.length); }, 2600);
    return () => clearInterval(id);
  }, [on, list.length]);
  const prev = (i - 1 + list.length) % list.length;
  return (
    <Tilt className="mx-auto w-full max-w-[300px] md:max-w-[380px]" max={9}>
      <div className={`invite relative bg-[#fbf8f2] p-2 text-ink shadow-[0_40px_70px_-30px_rgba(0,0,0,.8)] transition-[opacity,translate] duration-1000 ease-[cubic-bezier(.16,1,.3,1)] ${on ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
        <div className="border border-ink/25 p-1">
          <div className="border border-ink/60 px-5 pb-6 pt-5 text-center md:px-8 md:pb-9 md:pt-8">
            <p className="font-receipt text-[10px] uppercase tracking-[.3em] text-stone md:text-[11px]">The Cafe Rio</p>
            <p className="mt-3 text-[13px] text-stone md:text-[15px]">{bn ? "আপনাকে সাদর আমন্ত্রণ" : "You are invited to"}</p>
            <p className="rotor t-h2 mt-1 w-full !text-[28px] text-red md:!text-[38px] [&>span]:whitespace-normal">
              {list.map((e, k) => <span key={e.id} className={k === i ? "on" : k === prev ? "off" : ""} aria-hidden={k !== i}>{e.title}</span>)}
            </p>
            <div className="mx-auto mt-4 h-px w-16 bg-ink/30" />
            <p className="mt-4 text-[12.5px] leading-relaxed text-stone md:text-[14px]">{list[i].perk}</p>
            <div className="mt-5 hidden grid-cols-3 border-y border-ink/15 py-2.5 md:grid text-[11px] md:text-[12.5px]">
              <span><b className="block text-[15px] md:text-[18px]">{num(15, locale)}–{num(300, locale)}+</b>{bn ? "অতিথি" : "guests"}</span>
              <span className="border-x border-ink/15"><b className="block text-[15px] md:text-[18px]">{num(2, locale)}</b>{bn ? "ব্রাঞ্চ" : "branches"}</span>
              <span><b className="block text-[15px] md:text-[18px]">{bn ? "০ ৳" : "৳0"}</b>{bn ? "হল ভাড়া*" : "hall rent*"}</span>
            </div>
            <p className="mt-3 font-receipt text-[10px] uppercase tracking-[.2em] text-stone">R.S.V.P · 01992 800 900</p>
          </div>
        </div>
        {/* Wax stamp */}
        <span className={`absolute -bottom-6 -right-5 grid h-20 w-20 place-items-center rounded-full bg-red shadow-[0_8px_18px_-6px_rgba(0,0,0,.6),inset_0_-4px_8px_rgba(0,0,0,.25)] transition-[opacity,scale,rotate] duration-500 [transition-timing-function:cubic-bezier(.5,0,.75,0)] md:h-24 md:w-24 ${on ? "scale-100 rotate-[-12deg] opacity-100 delay-700" : "scale-[2.4] rotate-[-40deg] opacity-0"}`}>
          <img src="/brand/logo-mark.png" alt="" className="h-12 w-12 opacity-90 md:h-14 md:w-14" />
        </span>
      </div>
    </Tilt>
  );
}

/* ------------------------------------------------------------------ */
/* Book: RESERVED table tent with live date and a flipping table no.   */
/* ------------------------------------------------------------------ */
export function ReservedTent({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const bn = locale === "bn";
  const on = useOnStage();
  const [day, setDay] = useState<number | null>(null);
  const [table, setTable] = useState(4);
  useEffect(() => setDay(dhakaNow().day), []);
  useEffect(() => {
    if (!on || reduced()) return;
    const id = setInterval(() => { if (!document.hidden) setTable((t) => (t % 24) + 3); }, 2200);
    return () => clearInterval(id);
  }, [on]);
  return (
    <Tilt className="mx-auto w-full max-w-[360px]" max={12}>
      <div className={`transition-[opacity,translate,rotate] duration-1000 ease-[cubic-bezier(.16,1,.3,1)] ${on ? "translate-y-0 rotate-0 opacity-100" : "-translate-y-16 -rotate-6 opacity-0"}`}>
        {/* Top fold */}
        <div className="mx-[6%] h-3 rounded-t-[3px] bg-[#e7e0d4] md:h-4" />
        <div className="relative bg-[#fbf8f2] px-5 pb-6 pt-5 text-center text-ink shadow-[0_40px_60px_-30px_rgba(0,0,0,.85)] md:px-8 md:pb-8 md:pt-7">
          <div className="flex items-center justify-between font-receipt text-[10px] uppercase tracking-[.2em] text-stone md:text-[11px]">
            <span>The Cafe Rio</span>
            <span key={table} className="flap inline-block rounded-[2px] bg-ink px-1.5 py-0.5 text-paper">{bn ? "টেবিল" : "Table"} {num(String(table).padStart(2, "0"), locale)}</span>
          </div>
          <p className="mt-5 font-[family-name:var(--font-archivo)] text-[46px] font-extrabold uppercase leading-none tracking-[.04em] [font-variation-settings:'wdth'_75] md:text-[64px]">Reserved</p>
          <p className="mt-2 text-[13px] text-stone md:text-[15px]">{bn ? "আপনার জন্য রাখা আছে" : "Kept for you"}</p>
          <div className="mt-5 grid grid-cols-2 border-t border-dashed border-ink/30 pt-3 text-left text-[12px] md:text-[13.5px]">
            <span className="text-stone">{bn ? "আজ" : "Today"}<b className="block text-[15px] text-ink md:text-[17px]">{day === null ? " " : d.days[day]}</b></span>
            <span className="text-right text-stone">{bn ? "সময়" : "Time"}<b className="block text-[15px] text-ink md:text-[17px]">{bn ? "রাত ৮:০০" : "8:00 PM"}</b></span>
          </div>
        </div>
        <div className="mx-[3%] h-2 bg-[#d8cfc0] [clip-path:polygon(0_0,100%_0,96%_100%,4%_100%)]" />
      </div>
    </Tilt>
  );
}

/* ------------------------------------------------------------------ */
/* Contact: live Dhaka clock with lunch and dinner arcs                */
/* ------------------------------------------------------------------ */
function arc(fromH: number, toH: number, r: number) {
  const a = (h: number) => ((h % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  const p = (h: number) => [100 + r * Math.cos(a(h)), 100 + r * Math.sin(a(h))];
  const [x1, y1] = p(fromH);
  const [x2, y2] = p(toH);
  const large = (toH - fromH) % 12 > 6 ? 1 : 0;
  return `M${x1},${y1} A${r},${r} 0 ${large} 1 ${x2},${y2}`;
}

export function ServiceClock({ locale }: { locale: Locale }) {
  const bn = locale === "bn";
  const [t, setT] = useState<{ h: number; m: number; s: number } | null>(null);
  useEffect(() => {
    const tick = () => {
      const now = dhakaNow();
      setT({ h: now.hour, m: now.minute, s: new Date().getSeconds() });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const hourDeg = t ? ((t.h % 12) + t.m / 60) * 30 : 0;
  const minDeg = t ? (t.m + t.s / 60) * 6 : 0;
  const secDeg = t ? t.s * 6 : 0;
  const nowH = t ? t.h + t.m / 60 : -1;
  const live = sessions.find((s) => nowH >= s.start && nowH < s.end);
  const open = branches.filter((b) => b.status === "open").length;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[240px] md:max-w-[340px]">
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <circle cx="100" cy="100" r="96" className="fill-[#0d0a08] stroke-paper/15" strokeWidth="1" />
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1="100" y1={i % 5 ? 10 : 8} x2="100" y2={i % 5 ? 13 : 17} transform={`rotate(${i * 6} 100 100)`} className={i % 5 ? "stroke-paper/20" : "stroke-paper/60"} strokeWidth={i % 5 ? 0.8 : 1.6} />
        ))}
        {sessions.map((s) => (
          <path key={s.id} d={arc(s.start, s.end, 78)} fill="none" strokeWidth="7" strokeLinecap="round" className={live?.id === s.id ? "stroke-red" : "stroke-paper/25"} />
        ))}
        {sessions.map((s) => {
          const mid = ((((s.start + s.end) / 2) % 12) / 12) * Math.PI * 2 - Math.PI / 2;
          return (
            <text key={s.id} x={100 + 62 * Math.cos(mid)} y={100 + 62 * Math.sin(mid) + 3} textAnchor="middle" className={`text-[8.5px] font-semibold ${live?.id === s.id ? "fill-red" : "fill-paper/55"}`} style={{ fontFamily: "var(--font-anek)" }}>
              {s.label[locale]}
            </text>
          );
        })}
        <g style={{ transform: `rotate(${hourDeg}deg)`, transformOrigin: "100px 100px", transition: "transform .6s cubic-bezier(.16,1,.3,1)" }}>
          <line x1="100" y1="104" x2="100" y2="55" className="stroke-paper" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g style={{ transform: `rotate(${minDeg}deg)`, transformOrigin: "100px 100px" }}>
          <line x1="100" y1="106" x2="100" y2="30" className="stroke-paper" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <g style={{ transform: `rotate(${secDeg}deg)`, transformOrigin: "100px 100px", transition: secDeg === 0 ? "none" : "transform .35s cubic-bezier(.4,2.2,.6,1)" }}>
          <line x1="100" y1="115" x2="100" y2="22" className="stroke-red" strokeWidth="1" />
          <circle cx="100" cy="100" r="3.2" className="fill-red" />
        </g>
      </svg>
      <div className="pointer-events-none absolute inset-x-0 bottom-[22%] text-center">
        <p className="font-receipt text-[9px] uppercase tracking-[.22em] text-paper/45 md:text-[10px]">Dhaka</p>
        <p className={`mt-0.5 text-[11px] font-semibold md:text-[13px] ${live ? "text-red" : "text-paper/70"}`}>
          {live ? (bn ? `${live.label.bn} চলছে · ${num(open, locale)} ব্রাঞ্চে` : `${live.label.en} on · ${open} branches`) : bn ? "এখন বন্ধ" : "Closed now"}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ: questions and answers arriving like a chat                     */
/* ------------------------------------------------------------------ */
export function ChatCycle({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const qa = d.faqPage.groups.flatMap((g) => g.items).slice(0, 8);
  const on = useOnStage();
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState(0); // 0 question, 1 typing, 2 answer
  useEffect(() => {
    if (!on) return;
    if (reduced()) { setPhase(2); return; }
    setPhase(0);
    const a = setTimeout(() => setPhase(1), 900);
    const b = setTimeout(() => setPhase(2), 1900);
    const c = setTimeout(() => setI((v) => (v + 1) % qa.length), 6200);
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(c); };
  }, [on, i, qa.length]);
  const item = qa[i];
  const short = item.a.length > 120 ? item.a.slice(0, item.a.lastIndexOf(" ", 118)) + " …" : item.a;
  return (
    <div className="mx-auto flex h-[220px] w-full max-w-[400px] flex-col justify-end gap-2.5 md:h-[300px]" aria-live="off">
      <div key={`q${i}`} className={`chat-in ml-auto max-w-[85%] rounded-[14px] rounded-br-[3px] bg-paper px-4 py-2.5 text-[14px] font-medium text-ink md:text-[16px] ${on ? "" : "opacity-0"}`}>{item.q}</div>
      <div className="flex items-end gap-2">
        <img src="/brand/logo-mark.png" alt="" className={`h-8 w-8 shrink-0 transition-opacity ${phase > 0 ? "opacity-100" : "opacity-0"}`} />
        {phase === 1 && (
          <div className="chat-in flex gap-1 rounded-[14px] rounded-bl-[3px] bg-ink-3 px-4 py-3.5">
            {[0, 1, 2].map((k) => <span key={k} className="typing h-1.5 w-1.5 rounded-full bg-paper/70" style={{ animationDelay: `${k * 0.15}s` }} />)}
          </div>
        )}
        {phase === 2 && <div key={`a${i}`} className="chat-in max-w-[85%] rounded-[14px] rounded-bl-[3px] bg-ink-3 px-4 py-2.5 text-[13.5px] leading-relaxed text-paper/85 md:text-[15px]">{short}</div>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* About: seal with big counters orbiting                              */
/* ------------------------------------------------------------------ */
export function AboutArt({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const nums = d.aboutPage.numbers.slice(0, 3);
  return (
    <div className="relative mx-auto h-[230px] w-full max-w-[400px] md:h-[340px]">
      <Seal locale={locale} className="absolute left-1/2 top-1/2 h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 md:h-[250px] md:w-[250px]" />
      {nums.map((n, k) => (
        <div key={n.v} className={`reveal absolute rounded-[4px] bg-paper px-3 py-2 text-ink shadow-[0_18px_30px_-16px_rgba(0,0,0,.8)] md:px-4 md:py-3 ${["left-0 top-2", "right-0 top-[38%]", "bottom-0 left-[12%]"][k]}`} data-delay={600 + k * 150}>
          <p className="t-num text-[24px] md:text-[34px]"><span data-count>{n.k}</span></p>
          <p className="text-[11px] text-stone md:text-[12.5px]">{n.v}</p>
        </div>
      ))}
    </div>
  );
}


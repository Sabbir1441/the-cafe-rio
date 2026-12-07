"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/content/site";
import { getDict } from "@/content/dict";
import { serviceState, type ServiceState } from "@/lib/time";

/** "Lunch is on until 4 PM" style status, computed in Dhaka time on the client. */
export default function LiveStatus({ locale, className = "" }: { locale: Locale; className?: string }) {
  const t = getDict(locale).status;
  const [s, setS] = useState<ServiceState | null>(null);

  useEffect(() => {
    const tick = () => setS(serviceState());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!s) return <span className={className}>&nbsp;</span>;

  let text: string;
  const live = s.kind === "now";
  if (s.kind === "now") {
    const end = s.session.id === "lunch" ? (locale === "bn" ? "বিকাল ৪টা" : "4 PM") : locale === "bn" ? "রাত ১০টা" : "10 PM";
    text = `${s.session.id === "lunch" ? t.lunchNow : t.dinnerNow}, ${t.until(end)}`;
  } else if (s.kind === "soon") {
    text = s.session.id === "lunch" ? t.lunchSoon : t.dinnerSoon;
  } else text = t.closed;

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex h-2 w-2">
        {live && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green opacity-60" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${live ? "bg-green" : "bg-stone-light"}`} />
      </span>
      {text}
      {live && s.session.id === "dinner" && (
        <span className="hidden items-center gap-1.5 text-paper/60 sm:inline-flex">
          <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
          {locale === "bn" ? "লাইভ গান চলছে" : "Live music on"}
        </span>
      )}
    </span>
  );
}

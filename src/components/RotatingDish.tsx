"use client";

import { useEffect, useState } from "react";

/** "Today on the buffet: <dish>" — real menu names roll past one by one. */
export default function RotatingDish({ label, dishes }: { label: string; dishes: string[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!document.hidden) setI((c) => (c + 1) % dishes.length); }, 2100);
    return () => clearInterval(id);
  }, [dishes.length]);
  const prev = (i - 1 + dishes.length) % dishes.length;
  return (
    <p className="flex items-baseline gap-2 text-[14px] md:text-[16px]">
      <span className="shrink-0 text-stone">{label}</span>
      <span className="rotor font-semibold text-ink" aria-live="off">
        {dishes.map((d, k) => (
          <span key={d} className={k === i ? "on" : k === prev ? "off" : ""} aria-hidden={k !== i}>{d}</span>
        ))}
      </span>
    </p>
  );
}

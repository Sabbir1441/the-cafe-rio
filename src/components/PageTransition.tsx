"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";

type W = Window & { __rioTransitioning?: boolean; __lenis?: { scrollTo(v: number, o?: object): void; stop(): void; start(): void } };

/**
 * Red + ink curtain between pages. Intercepts internal link clicks in the
 * capture phase (before next/link), covers the screen, navigates, then lifts
 * once the new route has rendered. Links that cross the bn/en trees do a
 * full load; the curtain is restored on the other side via sessionStorage.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);

  const reveal = () => {
    const w = window as W;
    const el = root.current;
    if (!el) return;
    const [red, ink] = Array.from(el.children) as HTMLElement[];
    gsap.timeline({
      onComplete: () => document.documentElement.classList.remove("pt-in"),
    })
      .set([red, ink], { transformOrigin: "50% 0%", scaleY: 1 })
      .to(ink, { scaleY: 0, duration: 0.7, ease: "expo.inOut" }, 0.05)
      .to(red, { scaleY: 0, duration: 0.7, ease: "expo.inOut" }, 0.15)
      .add(() => { w.__rioTransitioning = false; window.dispatchEvent(new Event("rio:pt-done")); }, 0.35);
  };

  // Arrived through a cross-language full load: curtain is drawn by CSS, lift it.
  useEffect(() => {
    if (document.documentElement.classList.contains("pt-in")) {
      (window as W).__rioTransitioning = true;
      try { sessionStorage.removeItem("rio-pt"); } catch {}
      requestAnimationFrame(reveal);
    }
  }, []);

  // Route rendered: jump to top under the curtain, then lift it.
  useEffect(() => {
    if (!pending.current) return;
    pending.current = null;
    const w = window as W;
    w.__lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    w.__lenis?.start();
    requestAnimationFrame(() => requestAnimationFrame(reveal));
  }, [pathname]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tree = (p: string) => (p === "/en" || p.startsWith("/en/") ? "en" : "bn");

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // same page (hash or query): let it be
      if (/\.\w+$/.test(url.pathname)) return; // files

      e.preventDefault();
      e.stopPropagation();
      const w = window as W;
      if (w.__rioTransitioning) return;
      w.__rioTransitioning = true;
      w.__lenis?.stop();

      const crossTree = tree(url.pathname) !== tree(location.pathname);
      const el = root.current!;
      const [red, ink] = Array.from(el.children) as HTMLElement[];
      gsap.timeline({
        onComplete: () => {
          const dest = url.pathname + url.search + url.hash;
          if (crossTree) {
            try { sessionStorage.setItem("rio-pt", "1"); } catch {}
            location.href = dest;
          } else {
            pending.current = dest;
            router.push(dest, { scroll: false });
          }
        },
      })
        .set([red, ink], { transformOrigin: "50% 100%", scaleY: 0 })
        .to(red, { scaleY: 1, duration: 0.55, ease: "expo.inOut" }, 0)
        .to(ink, { scaleY: 1, duration: 0.55, ease: "expo.inOut" }, 0.08);
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router]);

  // Prefetch on hover so the curtain never waits long.
  useEffect(() => {
    const on = (e: PointerEvent) => {
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a) return;
      const url = new URL(a.href, location.href);
      if (url.origin === location.origin && url.pathname !== location.pathname) router.prefetch(url.pathname);
    };
    window.addEventListener("pointerover", on, { passive: true });
    return () => window.removeEventListener("pointerover", on);
  }, [router]);

  return (
    <div ref={root} className="pt" aria-hidden="true">
      <div className="bg-red" />
      <div className="bg-ink" />
    </div>
  );
}

import Link from "next/link";
import type { Locale } from "@/content/site";
import { site, branches } from "@/content/site";
import { getDict } from "@/content/dict";
import { href, num } from "@/lib/i18n";
import { Facebook, Instagram, Phone } from "./Icons";

export default function Footer({ locale }: { locale: Locale }) {
  const d = getDict(locale);
  const t = d.footer;
  const pages = [
    { href: href(locale, "/menu/"), label: d.nav.menu },
    { href: href(locale, "/offers/"), label: d.nav.offers },
    { href: href(locale, "/events/"), label: d.nav.events },
    { href: href(locale, "/book/"), label: d.nav.book },
    { href: href(locale, "/about/"), label: d.nav.about },
    { href: href(locale, "/faq/"), label: d.nav.faq },
    { href: href(locale, "/contact/"), label: d.nav.contact },
  ];
  return (
    <footer className="on-dark bg-ink pb-24 text-paper lg:pb-0">
      <div className="overflow-hidden border-b border-paper/10">
        <a href={`tel:${site.hotline.tel}`} className="wrap group flex items-end justify-between gap-4 py-8 md:py-14">
          <span className="min-w-0">
            <span className="t-label block text-paper/45">{locale === "bn" ? "বুকিং আর যেকোনো প্রশ্নে" : "Bookings and questions"}</span>
            <span className="t-h1 mt-2 block !text-[clamp(30px,7vw,96px)]"><span className="roll"><span className="[text-shadow:0_1.25em_var(--color-red)]">{site.hotline.label[locale]}</span></span></span>
          </span>
          <span className="mb-2 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-paper/25 transition-colors duration-500 group-hover:border-red group-hover:bg-red md:h-20 md:w-20"><Phone size={22} /></span>
        </a>
      </div>
      <div className="wrap grid gap-10 py-14 md:grid-cols-12 md:py-20">
        <div className="md:col-span-4">
          <img src="/brand/logo-light.png" alt="The Cafe Rio" className="h-9 w-auto md:h-10" />
          <p className="mt-4 max-w-xs text-sm text-paper/60">{t.tagline}</p>
          <div className="mt-5 flex gap-2">
            <a href={site.social.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-sm border border-paper/20 hover:border-paper"><Facebook /></a>
            <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-sm border border-paper/20 hover:border-paper"><Instagram /></a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-3">
          <div>
            <h3 className="t-label text-paper/45">{t.explore}</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {pages.map((p) => <li key={p.href}><Link className="link-u" href={p.href}>{p.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="t-label text-paper/45">{t.visit}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {branches.map((b) => (
                <li key={b.id}>
                  <span className="block">{b.name[locale]}{b.status === "soon" && <span className="text-paper/45"> · {d.common.soon}</span>}</span>
                  {b.status === "open" && <a href={`tel:${b.phones[0].tel}`} className="text-paper/60 hover:text-paper">{b.phones[0][locale]}</a>}
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h3 className="t-label text-paper/45">{t.contact}</h3>
            <ul className="mt-4 space-y-2 text-sm text-paper/80">
              <li><a className="link-u" href={`tel:${site.hotline.tel}`}>{site.hotline.label[locale]}</a></li>
              <li><a className="link-u break-all" href={`mailto:${site.email}`}>{site.email}</a></li>
              <li className="text-paper/55">{site.headOffice[locale]}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="wrap flex flex-col gap-1 py-5 text-xs text-paper/45 sm:flex-row sm:justify-between">
          <span>© {num(2026, locale)} The Cafe Rio. {t.rights}</span>
          <Link href={href(locale, "/privacy/")} className="link-u">{d.nav.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}

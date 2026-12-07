import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import type { Locale } from "@/content/site";
import { site, openBranches, regularPrice } from "@/content/site";
import { getDict } from "@/content/dict";
import { anek, archivo } from "@/lib/fonts";
import Nav from "./Nav";
import Footer from "./Footer";
import Motion from "./Motion";
import MobileBar from "./MobileBar";
import Preloader from "./Preloader";
import PageTransition from "./PageTransition";
import "../app/globals.css";

export const viewport: Viewport = { themeColor: "#f3ede3", width: "device-width", initialScale: 1 };

/** Page metadata with hreflang alternates. `path` is the locale-free path, e.g. "/menu/". */
export function pageMeta(locale: Locale, path: string, title?: string, description?: string): Metadata {
  const d = getDict(locale).meta;
  const bnPath = path;
  const enPath = path === "/" ? "/en/" : `/en${path}`;
  const fullTitle = title ? `${title} | The Cafe Rio` : d.title;
  return {
    metadataBase: new URL(site.url),
    title: fullTitle,
    description: description ?? d.description,
    alternates: { canonical: locale === "bn" ? bnPath : enPath, languages: { bn: bnPath, en: enPath, "x-default": bnPath } },
    openGraph: {
      title: fullTitle,
      description: description ?? d.description,
      url: locale === "bn" ? bnPath : enPath,
      siteName: "The Cafe Rio",
      locale: locale === "bn" ? "bn_BD" : "en_US",
      type: "website",
      images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
    icons: { icon: "/brand/favicon.png", apple: "/brand/favicon.png" },
  };
}

function jsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": openBranches.map((b) => ({
      "@type": "Restaurant",
      "@id": `${site.url}/#${b.id}`,
      name: `The Cafe Rio ${b.name.en}`,
      url: site.url,
      image: `${site.url}/og.jpg`,
      servesCuisine: ["Bangladeshi", "Buffet", "Indian", "Thai", "Chinese"],
      priceRange: `৳${regularPrice}`,
      telephone: `+88${b.phones[0].tel}`,
      address: { "@type": "PostalAddress", streetAddress: b.address.en, addressLocality: "Dhaka", addressCountry: "BD" },
      openingHoursSpecification: [
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "13:00", closes: "16:00" },
        { "@type": "OpeningHoursSpecification", dayOfWeek: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "19:00", closes: "22:00" },
      ],
      acceptsReservations: true,
      sameAs: [site.social.facebook, site.social.instagram],
      inLanguage: locale,
    })),
  };
}

export default function Shell({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale} className={`${anek.variable} ${archivo.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "(function(d){d.classList.add('js');try{if(sessionStorage.getItem('rio-seen'))d.classList.add('seen');if(sessionStorage.getItem('rio-pt'))d.classList.add('pt-in')}catch(e){}})(document.documentElement)" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale)) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
          {locale === "bn" ? "মূল কনটেন্টে যান" : "Skip to content"}
        </a>
        <Nav locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <MobileBar locale={locale} />
        <Motion />
        <PageTransition />
        <Preloader words={locale === "bn" ? ["উত্তরা", "·", "মিরপুর", "·", "বসুন্ধরা"] : ["Uttara", "·", "Mirpur", "·", "Bashundhara"]} />
      </body>
    </html>
  );
}

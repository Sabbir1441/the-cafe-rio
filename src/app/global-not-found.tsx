import type { Metadata } from "next";
import { anek, archivo } from "@/lib/fonts";
import { getDict } from "@/content/dict";
import "./globals.css";

export const metadata: Metadata = { title: "404 | The Cafe Rio", robots: { index: false } };

export default function GlobalNotFound() {
  const bn = getDict("bn").notFound;
  const en = getDict("en").notFound;
  return (
    <html lang="bn" className={`${anek.variable} ${archivo.variable}`}>
      <body>
        <main className="wrap flex min-h-svh flex-col justify-center py-16">
          <a href="/" aria-label="The Cafe Rio"><img src="/brand/logo-dark.png" alt="The Cafe Rio" className="h-8 w-auto" /></a>
          <p className="t-num mt-10 text-[96px] text-red md:text-[180px]">404</p>
          <h1 className="t-h1 mt-2">{bn.title}</h1>
          <p className="t-lead mt-3 max-w-md">{bn.text}</p>
          <p lang="en" className="mt-1 text-[14px] text-stone">{en.title}. {en.text}</p>
          <div className="mt-7 flex flex-wrap gap-2">
            <a href="/" className="btn btn-red">{bn.home}</a>
            <a href="/en/" className="btn btn-line">{en.home}</a>
          </div>
        </main>
      </body>
    </html>
  );
}

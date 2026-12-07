import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

const paths = ["/", "/menu/", "/offers/", "/events/", "/book/", "/about/", "/faq/", "/contact/", "/privacy/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "weekly",
    priority: p === "/" ? 1 : 0.8,
    alternates: { languages: { bn: `${site.url}${p}`, en: `${site.url}/en${p === "/" ? "/" : p}` } },
  }));
}

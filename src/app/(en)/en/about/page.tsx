import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import AboutView from "@/views/AboutView";

const d = getDict("en").aboutPage;
export const metadata: Metadata = pageMeta("en", "/about/", d.title, d.lead);

export default function Page() {
  return <AboutView locale="en" />;
}

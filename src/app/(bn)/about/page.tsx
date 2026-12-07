import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import AboutView from "@/views/AboutView";

const d = getDict("bn").aboutPage;
export const metadata: Metadata = pageMeta("bn", "/about/", d.title, d.lead);

export default function Page() {
  return <AboutView locale="bn" />;
}

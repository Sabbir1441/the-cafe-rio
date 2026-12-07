import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import FaqView from "@/views/FaqView";

const d = getDict("en").faqPage;
export const metadata: Metadata = pageMeta("en", "/faq/", d.title, d.lead);

export default function Page() {
  return <FaqView locale="en" />;
}

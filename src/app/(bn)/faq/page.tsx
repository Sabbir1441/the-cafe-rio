import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import FaqView from "@/views/FaqView";

const d = getDict("bn").faqPage;
export const metadata: Metadata = pageMeta("bn", "/faq/", d.title, d.lead);

export default function Page() {
  return <FaqView locale="bn" />;
}

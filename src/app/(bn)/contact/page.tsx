import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import ContactView from "@/views/ContactView";

const d = getDict("bn").contactPage;
export const metadata: Metadata = pageMeta("bn", "/contact/", d.title, d.lead);

export default function Page() {
  return <ContactView locale="bn" />;
}

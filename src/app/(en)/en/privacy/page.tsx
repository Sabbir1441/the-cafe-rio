import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import PrivacyView from "@/views/PrivacyView";

const d = getDict("en").privacyPage;
export const metadata: Metadata = pageMeta("en", "/privacy/", d.title, d.lead);

export default function Page() {
  return <PrivacyView locale="en" />;
}

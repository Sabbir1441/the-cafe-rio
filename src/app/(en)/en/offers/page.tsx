import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import OffersView from "@/views/OffersView";

const d = getDict("en").offersPage;
export const metadata: Metadata = pageMeta("en", "/offers/", d.title, d.lead);

export default function Page() {
  return <OffersView locale="en" />;
}

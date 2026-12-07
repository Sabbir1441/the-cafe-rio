import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import OffersView from "@/views/OffersView";

const d = getDict("bn").offersPage;
export const metadata: Metadata = pageMeta("bn", "/offers/", d.title, d.lead);

export default function Page() {
  return <OffersView locale="bn" />;
}

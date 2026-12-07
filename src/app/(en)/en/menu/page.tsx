import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import MenuView from "@/views/MenuView";

const d = getDict("en").menuPage;
export const metadata: Metadata = pageMeta("en", "/menu/", d.title, d.lead);

export default function Page() {
  return <MenuView locale="en" />;
}

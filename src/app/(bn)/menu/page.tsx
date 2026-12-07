import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import MenuView from "@/views/MenuView";

const d = getDict("bn").menuPage;
export const metadata: Metadata = pageMeta("bn", "/menu/", d.title, d.lead);

export default function Page() {
  return <MenuView locale="bn" />;
}

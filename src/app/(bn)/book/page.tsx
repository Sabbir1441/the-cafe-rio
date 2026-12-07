import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import BookView from "@/views/BookView";

const d = getDict("bn").bookPage;
export const metadata: Metadata = pageMeta("bn", "/book/", d.title, d.lead);

export default function Page() {
  return <BookView locale="bn" />;
}

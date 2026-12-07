import type { Metadata } from "next";
import { getDict } from "@/content/dict";
import { pageMeta } from "@/components/Shell";
import EventsView from "@/views/EventsView";

const d = getDict("en").eventsPage;
export const metadata: Metadata = pageMeta("en", "/events/", d.title, d.lead);

export default function Page() {
  return <EventsView locale="en" />;
}

import type { Metadata } from "next";
import { pageMeta } from "@/components/Shell";
import Home from "@/views/Home";

export const metadata: Metadata = pageMeta("bn", "/");

export default function Page() {
  return <Home locale="bn" />;
}

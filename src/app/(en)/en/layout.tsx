import type { ReactNode } from "react";
import Shell, { pageMeta } from "@/components/Shell";
export { viewport } from "@/components/Shell";

export const metadata = pageMeta("en", "/");

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell locale="en">{children}</Shell>;
}

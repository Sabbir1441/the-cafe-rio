import type { ReactNode } from "react";
import Shell, { pageMeta } from "@/components/Shell";
export { viewport } from "@/components/Shell";

export const metadata = pageMeta("bn", "/");

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell locale="bn">{children}</Shell>;
}

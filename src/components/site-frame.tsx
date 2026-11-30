import type { ReactNode } from "react";
import { CookieNotice } from "@/components/cookie-notice";
import { SiteHeader } from "@/components/site-header";

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div id="top" className="relative min-h-screen bg-[#071522] text-[#f5f7f5]">
      <SiteHeader />
      <main>{children}</main>
      <CookieNotice />
    </div>
  );
}

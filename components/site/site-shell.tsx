"use client";

import type { ReactNode } from "react";
import { SiteNav } from "./navbar";
import { ChatWidget } from "./chat-widget";
import { Footer } from "./footer";

export function SiteShell({ children, active = "/" }: { children: ReactNode; active?: string }) {
  return (
    <div className="site">
      <SiteNav active={active} />
      <main>{children}</main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

"use client";

import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";

/** Says which language the page is written in, also in the HTML the server sends. */
export default function Main({ children }: { children: ReactNode }) {
  return <main lang={useLang().lang}>{children}</main>;
}

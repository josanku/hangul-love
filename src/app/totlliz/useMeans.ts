"use client";

import { useLang } from "@/lib/i18n";

/** What a Korean sample means, in the visitor's language. Visitors reading in Korean get it in English. */
export function useMeans() {
  const { ko, tt } = useLang();
  return (en: string) => (en ? (ko ? en : tt("", en)) : "");
}

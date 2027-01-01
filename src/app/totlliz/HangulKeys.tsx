"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useLang } from "@/lib/i18n";

type Keys = (field: HTMLTextAreaElement, host: HTMLElement, name: string) => HTMLButtonElement;
const keys = () => (window as Window & { hangulKeys?: Keys }).hangulKeys;

/** The tool's on-screen Hangul keyboard for a text box of this page. Hidden for Korean readers. */
export default function HangulKeys({ field }: { field: RefObject<HTMLTextAreaElement | null> }) {
  const { ko, tt } = useLang();
  const host = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement | null>(null);
  const name = tt("한글 자판", "Hangul keyboard");

  useEffect(() => {
    if (button.current) { button.current.textContent = name; return; }
    if (ko) return;
    const put = () => {
      if (button.current || !field.current || !host.current) return;
      button.current = keys()?.(field.current, host.current, name) ?? null;
      button.current?.classList.add("btn", "btn-ghost");
    };
    if (keys()) return put();
    const s = document.createElement("script");
    s.src = "/totlliz/keys.js";
    s.onload = put;
    document.head.append(s);
    return () => { s.onload = null; };
  }, [ko, name, field]);

  return <div ref={host} hidden={ko} />;
}

"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { toStage, toolReady, type Look, type Theme } from "./themes";
import Looks from "./Looks";
import NameField from "./NameField";
import ThemePage from "./ThemePage";

/** Many ready-made greetings at once, each in its own font. `?n=7` in the address opens the seventh in the tool. */
export default function GreetingPage({ id, list, title, lead, children }: { id: Theme; list: (Look & { en: string })[]; title: string; lead: string; children?: ReactNode }) {
  const { ko, tt } = useLang();
  const [to, setTo] = useState("");
  const [at, setAt] = useState<number | null>(0);
  const who = to.trim();
  const looks = list.map(({ text, font, lay, col, oh, ink, same }) => ({ text: who ? `${who}\n${text}` : text, font, lay, col, oh, ink, same }));

  useEffect(() => {
    const n = Number(new URLSearchParams(location.search).get("n"));
    if (!Number.isInteger(n) || n < 1 || n > list.length) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAt(n - 1);
    toolReady().then(() => setTimeout(() => toStage("instant"), 1200));
  }, [list]);

  return (
    <ThemePage id={id} title={title} lead={lead}>
      <div style={{ marginBottom: 14 }}>
        <NameField label={tt("받는 사람(선택)", "To (optional)")} value={to} placeholder={tt("엄마", "Emma")} onChange={setTo} />
      </div>
      <Looks small looks={looks} notes={list.map((l) => (ko ? "" : `${tt("", l.en)} · `) + (l.font ?? "Monoton"))} chosen={at} onChoose={setAt} />
      {children}
    </ThemePage>
  );
}

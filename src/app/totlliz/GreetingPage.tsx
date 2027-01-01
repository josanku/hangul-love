"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { frame, tool, toStage, toolReady, type Look, type Theme } from "./themes";
import HangulKeys from "./HangulKeys";
import Looks from "./Looks";
import { meaningOf } from "./meaning";
import NameField from "./NameField";
import ThemePage from "./ThemePage";
import { field } from "./ui";
import { useMeans } from "./useMeans";

/** Many ready-made greetings at once, each in its own font. `?n=7` in the address opens the seventh in the tool. */
export default function GreetingPage({ id, list, title, lead, children, compose }: { id: Theme; list: (Look & { en: string })[]; title: string; lead: string; children?: ReactNode; /** Shows a box for the visitor's own words and a button that sends the result. */ compose?: boolean }) {
  const { tt } = useLang();
  const means = useMeans();
  const [to, setTo] = useState("");
  const [at, setAt] = useState<number | null>(0);
  const [own, setOwn] = useState("");
  const box = useRef<HTMLTextAreaElement>(null);
  const who = to.trim(), mine = own.trim() && (who ? `${who}\n${own.trim()}` : own.trim());
  const ready = list.map(({ text, font, lay, col, oh, tri, sq, ink, same }) => ({ text: who ? `${who}\n${text}` : text, font, lay, col, oh, tri, sq, ink, same }));
  // The visitor's own words come first, drawn like the greeting chosen last
  const style = ready[(at ?? 0) < 0 ? 0 : at ?? 0];
  const looks = mine ? [{ ...style, text: mine }, ...ready] : ready;
  const shift = mine ? 1 : 0;

  const send = async () => {
    await new Promise((r) => setTimeout(r, 350)); // words typed just now reach the tool first
    if (mine) tool()?.open(JSON.parse(JSON.stringify(looks[0])), 0, 0, true); // without the empty fields
    frame()?.contentDocument?.getElementById("sns")?.click();
  };

  const film = () => {
    tool()?.arm();
    window.postMessage({ totlliz: "film", looks: [looks[mine ? 0 : at ?? 0]] }, location.origin);
  };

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
      {compose && (
        <div style={{ display: "grid", gap: 10, maxWidth: 560, marginBottom: 18 }}>
          <label>{tt("하고 싶은 말", "Your words")}<textarea ref={box} value={own} onChange={(e) => { setOwn(e.target.value); setAt(e.target.value.trim() ? -1 : 0); }} rows={2} maxLength={60} placeholder={tt("새해에도 함께해요", "새해에도 함께해요 (in Hangul)")} style={{ ...field, display: "block", width: "100%", marginTop: 6, resize: "vertical" }} /></label>
          <HangulKeys field={box} />
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <button type="button" className="btn btn-primary" onClick={send}>{tt("인사 보내기", "Send the greeting")}</button>
            <button type="button" className="btn btn-ghost" onClick={film}>{tt("동영상 만들기", "Make a video")}</button>
            <button type="button" className="btn btn-ghost" onClick={() => toStage()}>{tt("모양 바꾸기", "Change the look")}</button>
          </div>
          <p style={{ margin: 0, fontSize: "0.92rem", color: "var(--ink-soft)" }}>{tt("쓰지 않으면 아래에서 고른 인사를 보냅니다.", "Leave it empty to send the greeting chosen below.")}</p>
        </div>
      )}
      <Looks small looks={looks} means={[...(mine ? [means(meaningOf(mine))] : []), ...list.map((l) => means(l.en))]} notes={[...(mine ? [tt("내가 쓴 말", "My words")] : []), ...list.map((l) => l.font ?? "Monoton")]} chosen={mine && (at ?? 0) < 0 ? 0 : at === null ? null : at + shift} onChoose={(i) => setAt(i - shift)} />
      {children}
    </ThemePage>
  );
}

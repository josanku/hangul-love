"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import { createIme, DOT1, DOT2, type Ime } from "../../ime/engine";
import { LINES, WORDS, type Example } from "../../ime/examples";
import { Board, VOWELS, coarseQuery } from "../../ime/View";
import "../../ime/ime.css";
import Looks from "../Looks";
import ThemePage from "../ThemePage";
import { STYLES, tool, toolReady, toStage, type Look } from "../themes";
import { h2, pill } from "../ui";

const PILED = /[\u111e-\u112a\u112d-\u113b\u11b0-\u11b6\u11cc]/, LOST = /[\u1140\u112b\u114c\u1159\u11f0\u11d9\u11eb]/;
const piled = WORDS.filter((w) => PILED.test(w.text)).sort((a, b) => Number(b.mean === "gap") - Number(a.mean === "gap")), lost = WORDS.filter((w) => !PILED.test(w.text) && LOST.test(w.text));
const KINDS: { id: string; ko: string; en: string; list: Example[] }[] = [
  { id: "piled", ko: "낱자가 겹친 글자", en: "Stacked letters", list: piled },
  { id: "lost", ko: "사라진 낱자가 든 낱말", en: "Words with lost letters", list: lost },
  { id: "dot", ko: "하늘아(ㆍ)가 든 낱말", en: "Words with ㆍ", list: WORDS.filter((w) => !piled.includes(w) && !lost.includes(w)) },
  { id: "lines", ko: "옛 글월", en: "Old lines", list: LINES },
];
const DRESS = [STYLES[5], STYLES[1], { ...STYLES[5], font: "Abril", col: 4 }, { ...STYLES[5], font: "Limelight", col: 7 }];

/** Breaks a line of old text at its spaces, so that the letters stay large. */
const fold = (s: string) => {
  const out = [""], size = (x: string) => (x.match(/[가-힣]|[\u1100-\u115f][\u1160-\u11a7]/g) ?? []).length;
  for (const w of s.split(" ")) { const i = out.length - 1; if (out[i] && size(out[i]) + size(w) > 6) out.push(w); else out[i] += (out[i] && " ") + w; }
  return out.join("\n");
};
const LETTERS = ["ㆍ", "ㅿ", "ㆁ", "ㆆ", "ㅸ", "ㅱ"];

export default function View() {
  const { tt } = useLang();
  const [kind, setKind] = useState("piled"), [at, setAt] = useState<[string, number] | null>(["piled", 0]);
  const [shots, setShots] = useState<Record<string, string>>({});
  const ta = useRef<HTMLTextAreaElement>(null), mir = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), ime = useRef<Ime | null>(null), sent = useRef("");
  const k = KINDS.find((x) => x.id === kind)!;
  const looks = k.list.map((e, i): Look => ({ text: fold(e.text), ...DRESS[i % DRESS.length] }));

  /** Passes what is in the box to the tool above. */
  const sync = () => {
    const s = ta.current!.value;
    if (s === sent.current) return;
    sent.current = s;
    setAt(null);
    if (s.trim()) tool()?.write(s);
  };
  useEffect(() => {
    const e = (ime.current = createIme(ta.current!, mir.current!, bar.current!));
    e.setOld(true);
    return () => e.destroy();
  }, []);
  useEffect(() => {
    let live = true;
    toolReady().then(async (t) => { for (const c of LETTERS) { const src = await t?.draw({ text: c, ...STYLES[5] }, 600).catch(() => ""); if (live && src) setShots((s) => ({ ...s, [c]: src })); } });
    return () => { live = false; };
  }, []);

  const hit = (c: string) => {
    const e = ime.current;
    if (!e) return;
    if (c === "1" || c === "2") e.tone(c === "1" ? DOT1 : DOT2);
    else if (c === "3") e.done();
    else if (c === "4") e.back();
    else if (VOWELS.includes(c)) e.vow(c);
    else e.con(c);
    e.caret(); sync();
  };
  const keep = { onPointerDown: (e: React.PointerEvent) => e.preventDefault(), onMouseDown: (e: React.MouseEvent) => e.preventDefault() };
  const run = (f: (e: Ime) => void) => { if (ime.current) { f(ime.current); ime.current.caret(); sync(); } };

  return (
    <ThemePage id="old" title={tt("영문으로 옛한글 쓰기", "Old Hangul in English letters")}
      lead={tt("지금은 쓰지 않는 낱자와 여러 낱자가 겹친 옛글자도 영문 글자로 씁니다. 그림 아래에 본디 글자와 뜻을 적었습니다.", "Letters no longer in use, and old letters stacked two or three deep, written with English capitals. The real letters and their meaning are under each picture.")}>
      <div role="group" aria-label={tt("보기 고르기", "Choose samples")} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14 }}>
        {KINDS.map((x) => <button key={x.id} type="button" aria-pressed={x.id === kind} className={`btn ${x.id === kind ? "btn-primary" : "btn-ghost"}`} style={pill} onClick={() => setKind(x.id)}>{tt(x.ko, x.en)}</button>)}
      </div>
      <Looks key={kind} small nameFont="WJJeongeum, sans-serif" looks={looks} names={k.list.map((e) => e.text)} means={k.list.map((e) => tt(e.now, e.mean))} notes={k.list.map((e) => tt(...e.src))} chosen={at?.[0] === kind ? at[1] : null} onChoose={(i) => setAt([kind, i])} />

      <section className="ime" style={{ marginTop: 36 }}>
        <h2 style={h2}>{tt("옛한글 직접 쳐 보기", "Type old Hangul")}</h2>
        <p style={{ margin: "0 0 12px" }}>{tt("낱자를 누르거나 컴퓨터 자판으로 치면 맨 위 그림이 바로 바뀝니다. Shift+ㅏ는 ㆍ, Shift+ㅅ을 두 번 누르면 ㅿ입니다.", "Tap the letters or use your keyboard, and the picture at the top follows. Shift+K gives ㆍ; Shift+T twice gives ㅿ.")} <Link href="/ime" style={{ textDecoration: "underline" }}>{tt("글쇠 모두 보기", "All keys")}</Link></p>
        <div className="ime-pad">
          <div className="ime-edit">
            <div className="ime-box" style={{ "--f": "WJJeongeum" } as React.CSSProperties}>
              <textarea ref={ta} lang="ko" aria-label={tt("옛한글 쓰는 곳", "Old Hangul writing area")} spellCheck={false} autoComplete="off" autoCapitalize="off" onKeyUp={sync} onInput={sync}
                onFocus={(e) => { if (matchMedia(coarseQuery).matches) e.target.inputMode = "none"; }} />
              <div ref={mir} className="ime-mir" aria-hidden="true" /><div ref={bar} className="ime-bar" aria-hidden="true" hidden />
            </div>
            <button type="button" className="all" style={{ marginTop: 10, minHeight: 52, fontWeight: 700 }} onClick={() => toStage()}>{tt("그림 보기", "See the picture")}</button>
          </div>
          <div className="ime-board">
            <Board which="a" onKey={hit} />
            <div className="ime-row">
              <button type="button" {...keep} onClick={() => run((e) => e.type(" "))}>{tt("빈칸", "Space")}</button>
              <button type="button" {...keep} onClick={() => run((e) => e.type("\n"))}>{tt("줄 바꿈", "New line")}</button>
              <button type="button" {...keep} onClick={() => run((e) => e.clear())}>{tt("모두 지우기", "Clear all")}</button>
            </div>
          </div>
        </div>
      </section>

      <section style={{ marginTop: 36 }}>
        <h2 style={h2}>{tt("옛 낱자는 이렇게 씁니다", "How the old letters are made")}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(130px, calc((100% - 16px) / 3)), 1fr))", gap: 8 }}>
          {LETTERS.map((c) => (
            <figure key={c} style={{ margin: 0, border: "1px solid var(--line)", borderRadius: 12, overflow: "hidden", textAlign: "center" }}>
              <span style={{ display: "block", aspectRatio: "1", background: "#fff" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {shots[c] && <img src={shots[c]} alt="" width={600} height={600} style={{ display: "block", width: "100%", height: "auto" }} />}
              </span>
              <figcaption style={{ fontFamily: "WJJeongeum, sans-serif", fontSize: 30, lineHeight: 1.5 }}>{c}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </ThemePage>
  );
}

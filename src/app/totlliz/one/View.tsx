"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import Rights from "../Rights";
import Stage from "../Stage";
import SubNav from "../SubNav";
import { hit, tool, toolReady, toStage, type Sample } from "../themes";
import { field, pill } from "../ui";

const N = 25, TRY = ["꽃", "별", "봄", "멋", "힘", "흥"];

/** 25 looks that differ from one another: every one has its own font. */
function mix(made: () => Sample): Sample[] {
  const out: Sample[] = [], seen = new Set<string>();
  for (let i = 0; i < 600 && out.length < N; i++) {
    const s = made();
    if (seen.has(s.f)) continue;
    seen.add(s.f);
    out.push(s);
  }
  return out;
}

/** One letter (or a short word) in 25 looks at once. Shuffle for 25 more, tap one to work on it, or keep them all as one picture. */
export default function View() {
  const { tt } = useLang();
  const [typed, setTyped] = useState("");
  const [word, setWord] = useState(TRY[0]);
  const [list, setList] = useState<Sample[]>([]);
  const [shots, setShots] = useState<Record<number, string>>({});
  const [at, setAt] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const top = useRef<HTMLElement>(null);

  const shuffle = () => { const t = tool(); if (t) { setShots({}); setAt(null); setList(mix(t.kit().made)); } };
  useEffect(() => {
    let live = true;
    toolReady().then((t) => { if (!live) return; if (t) setList(mix(t.kit().made)); else setFailed(true); });
    return () => { live = false; };
  }, []);
  useEffect(() => {
    const w = typed.trim();
    if (!w) return;
    const id = setTimeout(() => setWord(w), 350);
    return () => clearTimeout(id);
  }, [typed]);
  useEffect(() => {
    let live = true;
    (async () => {
      for (let i = 0; i < list.length; i++) {
        const src = await tool()?.snap(list[i], word).catch(() => "");
        if (!live) return;
        setShots((s) => ({ ...s, [i]: src ?? "" }));
        await new Promise((r) => setTimeout(r));
      }
    })();
    return () => { live = false; };
  }, [list, word]);

  const ready = list.length > 0 && list.every((_, i) => shots[i]);
  const save = async () => {
    const c = document.createElement("canvas"), x = c.getContext("2d"), S = 432;
    c.width = c.height = S * 5;
    if (!x) return;
    await Promise.all(list.map(async (_, i) => { const m = new Image(); m.src = shots[i]; await m.decode(); x.drawImage(m, (i % 5) * S, Math.floor(i / 5) * S, S, S); }));
    c.toBlob((b) => {
      if (!b) return;
      const a = document.createElement("a"), u = URL.createObjectURL(b);
      a.href = u; a.download = `토틀리즈한글-${word}-25.png`; a.click();
      setTimeout(() => URL.revokeObjectURL(u), 60_000);
    }, "image/png");
    hit("save");
  };

  return (
    <>
      <SubNav here="one" />
      <section ref={top} className="container" style={{ paddingTop: 18, paddingBottom: 30 }}>
        <h1 className="serif" style={{ fontSize: "clamp(1.7rem, 5vw, 2.3rem)", fontWeight: 800, lineHeight: 1.25, margin: "0 0 6px", wordBreak: "keep-all" }}>{tt("한 글자, 여러 모습", "One letter, many looks")}</h1>
        <p style={{ margin: "0 0 16px", maxWidth: 680, color: "var(--ink-soft)", wordBreak: "keep-all" }}>{tt("글자 하나를 넣으면 스물다섯 가지로 나옵니다. 섞을 때마다 새로 나옵니다.", "Type one Korean letter and see it 25 ways. Every shuffle brings 25 new ones.")}</p>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 14 }}>
          <input value={typed} maxLength={6} placeholder={word} aria-label={tt("글자 넣기", "Your letter")} onChange={(e) => setTyped(e.target.value)} style={{ ...field, width: 150, fontSize: 28, fontWeight: 700, textAlign: "center" }} />
          <button type="button" className="btn btn-primary" onClick={shuffle} disabled={!list.length}>{tt("다시 섞기", "Shuffle")}</button>
          <button type="button" className="btn btn-ghost" onClick={save} disabled={!ready}>{tt("한 장으로 저장", "Save as one picture")}</button>
        </div>
        <div role="group" aria-label={tt("글자 보기", "Examples")} style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
          {TRY.map((w) => <button key={w} type="button" className="btn btn-ghost" style={pill} aria-pressed={w === word} onClick={() => { setTyped(""); setWord(w); }}>{w}</button>)}
        </div>
        {failed && <p role="status">{tt("그림을 그리지 못했습니다. 화면을 새로 열어 주세요.", "The pictures could not be drawn. Please reload the page.")}</p>}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(190px, calc((100% - 16px) / 3)), 1fr))", gap: 8 }}>
          {Array.from({ length: N }, (_, i) => (
            <button key={i} type="button" aria-pressed={i === at} aria-label={`${word} ${list[i]?.f ?? ""}`} disabled={!shots[i]}
              onClick={() => { tool()?.wear(list[i], word); setAt(i); hit("promo"); toStage(); }}
              style={{ padding: 0, aspectRatio: "1", border: "1px solid", borderColor: i === at ? "var(--ink)" : "var(--line)", borderRadius: 12, overflow: "hidden", background: "#fff", cursor: "pointer" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {shots[i] && <img src={shots[i]} alt="" width={360} height={360} style={{ display: "block", width: "100%", height: "100%" }} />}
            </button>
          ))}
        </div>
        <p style={{ margin: "12px 0 0", color: "var(--ink-soft)" }}>{tt("마음에 드는 것을 누르면 아래 도구에 담깁니다. 거기서 고치고 저장하고 보낼 수 있습니다.", "Tap one you like to open it in the tool below, where you can change it, save it and send it.")}</p>
      </section>
      <Stage />
      <Rights />
    </>
  );
}

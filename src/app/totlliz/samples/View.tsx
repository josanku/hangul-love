"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/lib/i18n";
import Pills from "../Pills";
import Rights from "../Rights";
import Stage from "../Stage";
import SubNav from "../SubNav";
import { hit, tool, toolReady, toStage, type Sample } from "../themes";
import { field } from "../ui";
import { KINDS, listOf, type Kind } from "./lists";

const STEP = 24, WORDS = ["사랑해요\n위홈", "위홈"];

/** The two texts take turns, but pictures for ㅅ and ㅁ need the longer one. */
const say = (words: string[], s: Sample, i: number) => {
  if (s.mf !== 3) return words[s.tri || s.sq ? 0 : i % words.length];
  const w = words[0].replace(/\s+/g, " "); // word by word: say it again and again, so that the fonts can be compared
  return w.includes(" ") ? [w, w].join("\n") : [w, w, w].join("\n");
};

/** "I love you, Wehome" in every font, color and style. Pictures are drawn by the tool above as the visitor scrolls. */
export default function View() {
  const { tt } = useLang();
  const [kind, setKind] = useState<Kind>("all");
  const [list, setList] = useState<Sample[]>([]);
  const [count, setCount] = useState(STEP);
  const [mine, setMine] = useState("");
  const [words, setWords] = useState(WORDS);
  const [shots, setShots] = useState<Record<number, string>>({});
  const [at, setAt] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const end = useRef<HTMLDivElement>(null);

  useEffect(() => { hit("page_samples"); }, []);
  useEffect(() => {
    let live = true;
    toolReady().then((t) => {
      if (!live) return;
      if (!t) return setFailed(true);
      setList(listOf(kind, t.kit())); setShots({}); setCount(STEP); setAt(null);
    });
    return () => { live = false; };
  }, [kind]);
  useEffect(() => { // the address in the menu ends with #list, and the tool above keeps growing while it loads
    if (location.hash !== "#list") return;
    const stop = new AbortController(), ids: number[] = [];
    for (const e of ["wheel", "touchstart", "keydown", "mousedown"]) window.addEventListener(e, () => stop.abort(), { signal: stop.signal, passive: true });
    toolReady().then(() => [100, 500, 1000, 1800].forEach((ms) => ids.push(window.setTimeout(() => { if (!stop.signal.aborted) document.getElementById("list")?.scrollIntoView({ behavior: "instant" }); }, ms))));
    return () => { stop.abort(); ids.forEach(clearTimeout); };
  }, []);
  useEffect(() => {
    const id = setTimeout(() => { const w = mine.trim(); setWords((was) => { const now = w ? [w] : WORDS; return now.join() === was.join() ? was : now; }); }, 400);
    return () => clearTimeout(id);
  }, [mine]);

  const shown = list.slice(0, count), text = (i: number) => say(words, list[i], i);
  const drawn = useRef<{ list: unknown; words: unknown; n: number }>({ list: null, words: null, n: 0 });
  useEffect(() => {
    let live = true;
    (async () => {
      const t = tool();
      if (!t) return;
      if (drawn.current.list !== list || drawn.current.words !== words) drawn.current = { list, words, n: 0 };
      const d = drawn.current;
      while (live && d.n < Math.min(count, list.length)) {
        const i = d.n, src = await t.snap(list[i], say(words, list[i], i)).catch(() => "");
        if (!live) return;
        d.n = i + 1;
        setShots((s) => ({ ...s, [i]: src }));
        await new Promise((r) => setTimeout(r));
      }
    })();
    return () => { live = false; };
  }, [list, count, words]);

  useEffect(() => {
    if (!end.current || !list.length) return;
    const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) setCount((c) => Math.min(c + STEP, list.length)); }, { rootMargin: "600px" });
    o.observe(end.current);
    return () => o.disconnect();
  }, [list, count]);

  return (
    <>
      <SubNav here="samples" />
      <Stage />
      <section id="list" className="container" style={{ scrollMarginTop: 60, paddingTop: 26, paddingBottom: 24 }}>
        <h1 className="serif" style={{ fontSize: "clamp(1.7rem, 5vw, 2.3rem)", fontWeight: 800, lineHeight: 1.25, margin: "0 0 6px", wordBreak: "keep-all" }}>{tt("글꼴과 모양 보기", "Fonts and styles")}</h1>
        <p style={{ margin: "0 0 16px", maxWidth: 680, color: "var(--ink-soft)" }}>{tt("‘사랑해요 위홈’을 온갖 글꼴과 색, 모양으로 써 보았습니다. 마음에 드는 것을 누르면 위 도구에 담기고, 글을 바꿔 쓸 수 있습니다.", "“I love you, Wehome” (사랑해요 위홈) in all kinds of fonts, colors and styles. Tap one to open it in the tool above, then change the words.")}</p>
        <Pills label={tt("견본 종류", "Kind of sample")} items={KINDS.map((k) => tt(k.ko, k.en))} at={KINDS.findIndex((k) => k.id === kind)} onPick={(i) => setKind(KINDS[i].id)} />
        <label style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <span style={{ fontWeight: 700 }}>{tt("다른 말로 보기", "See it with other words")}</span>
          <input value={mine} maxLength={20} placeholder={tt("예: 고마워요", "e.g. 고마워요")} onChange={(e) => { setMine(e.target.value); }} style={{ ...field, width: 240, maxWidth: "100%" }} />
        </label>
        {failed && <p role="status">{tt("견본을 그리지 못했습니다. 화면을 새로 열어 주세요.", "The samples could not be drawn. Please reload the page.")}</p>}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(190px, calc((100% - 10px) / 2)), 1fr))", gap: 10 }}>
          {shown.map((s, i) => (
            <button key={i} type="button" aria-pressed={i === at} aria-label={`${text(i).replace("\n", " ")}, ${s.mf === 3 ? tt("낱말마다 다른 글꼴", "A new font for every word") : s.mf ? tt("글꼴 섞기", "Mixed fonts") : s.f}`}
              onClick={() => { tool()?.wear(s, text(i)); setAt(i); hit("promo"); toStage(); }}
              style={{ padding: 0, border: "1px solid", borderColor: i === at ? "var(--ink)" : "var(--line)", borderRadius: 12, overflow: "hidden", background: "var(--paper)", color: "var(--ink-soft)", cursor: "pointer", font: "inherit", fontSize: "0.8rem", textAlign: "left" }}>
              <span style={{ display: "block", aspectRatio: "1", background: "#fff" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {shots[i] && <img src={shots[i]} alt="" width={360} height={360} style={{ display: "block", width: "100%", height: "auto" }} />}
              </span>
              <span style={{ display: "block", padding: "5px 9px" }}>{s.mf === 3 ? tt("낱말마다 다른 글꼴", "A new font for every word") : s.mf ? tt("글꼴 섞기", "Mixed fonts") : s.f}</span>
            </button>
          ))}
        </div>
        <div ref={end} style={{ height: 1 }} />
      </section>
      <Rights />
    </>
  );
}

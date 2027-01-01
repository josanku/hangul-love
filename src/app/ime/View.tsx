"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLang } from "@/lib/i18n";
import { createIme, rareKey, SAMPLE, DOT1, DOT2, type Ime } from "./engine";
import { LINES, WORDS, type Example } from "./examples";
import "./ime.css";

const FONTS = [
  { f: "WJGodum", ko: "고듬", en: "Godum" }, { f: "WJJeongeum", ko: "정음", en: "Jeongeum" },
  { f: "NanumMyeongjoYet", ko: "나눔명조", en: "Nanum Myeongjo" }, { f: "NanumBarunYet", ko: "나눔고딕", en: "Nanum Gothic" },
  { f: "NotoSerifOld", ko: "본명조", en: "Noto Serif" }, { f: "NotoSansOld", ko: "본고딕", en: "Noto Sans" },
];
// 1 한 점, 2 두 점, 3 다음 글자, 4 지우기, . 빈 자리
const BOARD = {
  a: ["ㅇㅅㅁㅂㅍㆁㅱ", "ㅎㅈㄴㄷㅌㆆㅸ", "ㆍㅊㄱㅋㄹㅿㆄ", "ㅣㅏㅓㅑㅕ12", "ㅡㅗㅜㅛㅠ34"],
  b: ["ㅇㆁㆆㅎ.12", "ㅿㅅㅈㅊ.34", "ㅁㅱㅂㅸㅍㆄ.", "ㄴㄷㅌㄹ.ㄱㅋ", "ㆍㅣㅡ....", "ㅗㅏㅜㅓ...", "ㅛㅑㅠㅕ..."],
};
const RARE = [
  { ko: "치두음", en: "Front", set: "\u113c\u113d\u114e\u114f\u1154" },
  { ko: "정치음", en: "Back", set: "\u113e\u113f\u1150\u1151\u1155" },
  { ko: "그 밖", en: "Others", set: "ㆅㆀㅥ\u111b" },
];
export const VOWELS = "ㆍㅣㅡㅏㅓㅑㅕㅗㅜㅛㅠ";
const tint = (c: string) => ("ㅇㅎㆁㆆㆍㆅㆀ".includes(c) ? "o" : "ㅅㅈㅊㅿㅣㅏㅓㅑㅕ".includes(c) ? "v" : "c");

export const coarseQuery = "(pointer: coarse)";
const watchCoarse = (f: () => void) => { const m = matchMedia(coarseQuery); m.addEventListener("change", f); return () => m.removeEventListener("change", f); };
const useCoarse = () => useSyncExternalStore(watchCoarse, () => matchMedia(coarseQuery).matches, () => false);

/** 누르는 동안 글 쓰는 곳의 깜빡이가 사라지지 않게 함 */
const keep = { onPointerDown: (e: React.PointerEvent) => e.preventDefault(), onMouseDown: (e: React.MouseEvent) => e.preventDefault() };

export function Board({ which, onKey }: { which: "a" | "b"; onKey: (c: string) => void }) {
  const { tt } = useLang();
  const say: Record<string, string> = { 1: tt("방점 한 점", "One tone dot"), 2: tt("방점 두 점", "Two tone dots") };
  const word: Record<string, string> = { 1: tt("한 점", "1 dot"), 2: tt("두 점", "2 dots"), 3: tt("다음 글자", "Next letter"), 4: tt("지우기", "Delete") };
  return (
    <div className="ime-k">
      {BOARD[which].flatMap((row, y) => [...row].map((c, x) => c !== "." && (
        <button key={which + c} type="button" {...keep} style={{ gridArea: `${y + 1}/${x + 1}` }} aria-label={say[c]} onClick={() => onKey(c)}
          className={say[c] ? "tone" : word[c] ? "t" : tint(c) + ("ㆁㆆㅿㅱㅸㆄㆍ".includes(c) ? " old" : "")}>
          {say[c] ? <><i />{c === "2" && <i />}<small>{word[c]}</small></> : word[c] ?? c}
        </button>)))}
    </div>
  );
}

export default function View() {
  const { tt } = useLang();
  const ta = useRef<HTMLTextAreaElement>(null), mir = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null), ime = useRef<Ime | null>(null);
  const coarse = useCoarse();
  const [chosen, setChosen] = useState<boolean | null>(null), old = chosen ?? !coarse; // 옛한글 자판: 컴퓨터에서는 처음부터 켜 둠
  const [font, setFont] = useState(FONTS[0].f), [which, setWhich] = useState<"a" | "b">("a");
  const [picked, setPicked] = useState(false), [ex, setEx] = useState<Example | null>(null);
  const [note, setNote] = useState<{ at: "all" | "part" | "tone"; ok?: boolean; why?: "empty" | "pick" } | null>(null);

  useEffect(() => {
    const el = ta.current!, e = (ime.current = createIme(el, mir.current!, bar.current!));
    el.setSelectionRange(el.value.length, el.value.length);
    if (!matchMedia(coarseQuery).matches) el.focus({ preventScroll: true });
    const sel = () => setPicked(el.selectionStart !== el.selectionEnd);
    document.addEventListener("selectionchange", sel); el.addEventListener("select", sel); el.addEventListener("input", sel);
    return () => { document.removeEventListener("selectionchange", sel); el.removeEventListener("select", sel); el.removeEventListener("input", sel); e.destroy(); };
  }, []);
  useEffect(() => { ime.current?.setOld(old); }, [old]);
  useEffect(() => { document.fonts.load(`40px ${font}`, "가\u110b\u119e").then(() => ime.current?.caret(), () => {}); }, [font]);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(null), 2800); return () => clearTimeout(t); }, [note]);

  const run = (f: (e: Ime) => void) => { if (ime.current) { f(ime.current); ime.current.caret(); } };
  const hit = (c: string) => run((e) => {
    if (c === "1" || c === "2") { if (!e.tone(c === "1" ? DOT1 : DOT2)) setNote({ at: "tone" }); }
    else if (c === "3") e.done();
    else if (c === "4") e.back();
    else if (VOWELS.includes(c)) e.vow(c);
    else e.con(c);
  });

  async function copy(at: "all" | "part") {
    const el = ta.current!, r = at === "part" ? ime.current?.pick() : ([0, el.value.length] as [number, number]);
    if (!r || r[0] === r[1]) { setNote({ at, why: at === "part" ? "pick" : "empty" }); return; }
    const s = el.selectionStart, e = el.selectionEnd;
    let ok = false;
    try { await navigator.clipboard.writeText(el.value.slice(...r)); ok = true; }
    catch { const ro = el.readOnly; el.readOnly = false; el.focus({ preventScroll: true }); el.setSelectionRange(...r); ok = document.execCommand("copy"); el.readOnly = ro; if (ok) el.setSelectionRange(s, e); }
    setNote({ at, ok });
  }
  const copyLabel = (at: "all" | "part", label: string) =>
    note?.at !== at ? label
      : note.ok ? tt("복사했습니다", "Copied")
      : note.why === "pick" ? tt("글자를 먼저 고르세요", "Select some text first")
      : note.why === "empty" ? tt("쓴 글이 없습니다", "Nothing to copy yet")
      : tt("길게 눌러 복사해 주세요", "Press and hold to copy");
  const example = (list: Example[]) => {
    let e: Example; do e = list[Math.floor(Math.random() * list.length)]; while (e === ex);
    setEx(e); ime.current?.example(e.text);
    if (!coarse) ta.current?.focus({ preventScroll: true });
  };

  const keys: [React.ReactNode, string, string, string][] = [
    ["ㆍ", "ㅏ", "K", tt("하늘아", "Haneul-a")],
    ["ㅆ", "ㅅ", "T", tt("쌍시옷", "Double siot")],
    ["ㅿ", "ㅅㅅ", "T T", tt("반시옷, 두 번", "Bansiot, twice")],
    ["ㆆ", "ㅇ", "D", tt("여린히읗", "Light hieut")],
    ["ㆁ", "ㅇㅇ", "D D", tt("옛이응, 두 번", "Old ieung, twice")],
    [<i key="1" className="d1" />, ".", "", tt("방점 한 점", "One tone dot")],
    [<i key="2" className="d2" />, ";", "", tt("방점 두 점", "Two tone dots")],
  ];

  return (
    <div className="ime">
      <div className="container" style={{ padding: "28px 20px 0" }}>
        <div className="ime-top">
          <div>
            <h1>{tt("한글 입력기", "Hangul Keyboard")}</h1>
            <p>{tt("오늘 한글과 옛한글을 모두 칠 수 있습니다. 여기서 써서 복사해 붙이세요.", "Type today's Hangul and old Hangul here. Then copy and paste it anywhere.")}</p>
          </div>
          <div className="ime-four" aria-hidden="true"><span className="o">{"\u110b\u119e"}</span><span className="v">시</span><span className="c">{"\u111d\u1173"}</span><span>{"말\u302f"}</span></div>
        </div>

        <div className="ime-pad">
          <div className="ime-edit">
            <div className="ime-fonts" role="group" aria-label={tt("글꼴", "Font")}>
              {FONTS.map((x) => <button key={x.f} type="button" aria-pressed={font === x.f} onClick={() => setFont(x.f)}>{tt(x.ko, x.en)}</button>)}
            </div>
            <div className="ime-box" style={{ "--f": font } as React.CSSProperties}>
              <textarea ref={ta} defaultValue={SAMPLE} lang="ko" aria-label={tt("글 쓰는 곳", "Writing area")} spellCheck={false} autoComplete="off" autoCapitalize="off" />
              <div ref={mir} className="ime-mir" aria-hidden="true" /><div ref={bar} className="ime-bar" aria-hidden="true" hidden />
            </div>
            <div className="ime-copy">
              <button type="button" {...keep} aria-disabled={!picked} className="part" onClick={() => copy("part")}>{copyLabel("part", tt("선택 복사", "Copy selection"))}</button>
              <button type="button" {...keep} className="all" onClick={() => copy("all")}>{copyLabel("all", tt("전체 복사", "Copy all"))}</button>
            </div>
            <div className="ime-ex">
              <button type="button" {...keep} onClick={() => example(WORDS)}>{tt("옛 낱말 넣기", "Add an old word")}</button>
              <button type="button" {...keep} onClick={() => example(LINES)}>{tt("옛 글월 넣기", "Add an old line")}</button>
              <span role="status">{ex ? `${tt(ex.now, ex.mean)} · ${tt(...ex.src)}` : ""}</span>
            </div>
          </div>

          <div className="ime-board">
            <Board which={which} onKey={hit} />
            <div className="ime-row">
              <button type="button" {...keep} onClick={() => run((e) => e.type(" "))}>{tt("빈칸", "Space")}</button>
              <button type="button" {...keep} onClick={() => run((e) => e.type("\n"))}>{tt("줄 바꿈", "New line")}</button>
              <button type="button" {...keep} onClick={() => run((e) => e.clear())}>{tt("모두 지우기", "Clear all")}</button>
            </div>
            <p className="ime-say" role="status">{note?.at === "tone" ? tt("먼저 글자를 쓴 다음 방점을 누르세요.", "Write a letter first, then press a tone dot.") : ""}</p>
            <div className="ime-rare" role="group" aria-label={tt("드문 낱자", "Rare letters")}>
              {RARE.map((g) => (
                <div key={g.ko}><small>{tt(g.ko, g.en)}</small>
                  {[...g.set].map((c) => <button key={c} type="button" {...keep} className={g.ko === "그 밖" ? tint(c) : "v"} aria-label={tt(g.ko, g.en) + " " + c}
                    onClick={() => run((e) => e.con(rareKey(c), g.ko !== "그 밖"))}>{c < "\u1200" ? c + "\u1160" : c}</button>)}
                </div>))}
            </div>
            <div className="ime-tabs" role="group" aria-label={tt("글판 차례", "Board layout")}>
              <button type="button" {...keep} aria-pressed={which === "a"} onClick={() => setWhich("a")}>{tt("5×5 닿홀표 차례", "5×5 table")}</button>
              <button type="button" {...keep} aria-pressed={which === "b"} onClick={() => setWhich("b")}>{tt("ㅇㅎ ㅅㅈㅊ 차례", "ㅇㅎ ㅅㅈㅊ order")}</button>
            </div>
          </div>
        </div>

        <section className="ime-help">
          <h2>{tt("컴퓨터 자판으로 치기", "Typing with a computer keyboard")}</h2>
          <p>{tt("오늘 쓰는 두벌식 그대로입니다. 옛 글자는 Shift를 함께 누릅니다.", "It is the standard Korean two-set layout. Hold Shift for the old letters.")}</p>
          <button type="button" className="ime-sw" {...keep} aria-pressed={old} onClick={() => { setChosen(!old); ta.current?.focus({ preventScroll: true }); }}>
            {old ? tt("옛한글 자판 켜짐", "Hangul typing is on") : tt("옛한글 자판 꺼짐", "Hangul typing is off")}
          </button>
          <span className="ime-swnote">{tt("켜 두면 컴퓨터가 영문 상태여도 한글이 나옵니다. 영문을 쓰려면 끄세요.", "While it is on, your keys write Hangul even on an English keyboard. Turn it off to write in English.")}</span>
          <div className="ime-keys">
            {keys.map(([g, k, q, name], i) => (
              <div key={i}><b>{g}</b><span><kbd>Shift</kbd> + {[...k].map((c, j) => <kbd key={j}>{c}</kbd>)}</span><strong>{name}</strong>{q && <small>{tt("영문 자판의 {q}", "{q} on an English keyboard", { q })}</small>}</div>
            ))}
            <div><b className="a">→</b><span><kbd>→</kbd></span><strong>{tt("다음 글자로", "Next letter")}</strong><small>{tt("지금 글자를 끝냅니다", "Finishes the current letter")}</small></div>
          </div>
          <ul>
            <li>{tt("ㅸ ㅱ ㆄ은 ㅂ, ㅁ, ㅍ 다음에 ㅇ을 칩니다. 낱말 가운데에서는 앞 글자를 →로 끝내고 칩니다.", "For ㅸ ㅱ ㆄ, type ㅂ, ㅁ or ㅍ and then ㅇ. In the middle of a word, press → first to finish the letter before it.")}</li>
            <li>{tt("방점은 글자를 다 친 바로 뒤에 누릅니다. 한 번 더 누르면 지워집니다.", "Press a tone dot right after the letter. Press it again to remove it.")}</li>
            <li>{tt("핸드폰에서는 위 글판의 낱자를 차례대로 누르고 '전체 복사'를 누릅니다.", "On a phone, tap the letters on the board in order and then tap “Copy all”.")}</li>
            <li>{tt("옛한글을 모르는 앱이나 글꼴에서는 낱자가 흩어져 보일 수 있습니다.", "In apps or fonts that do not know old Hangul, the letters may look scattered.")}</li>
          </ul>
          <div className="ime-try">
            {([["\u110b\u119e", "ㅇ, Shift+ㅏ"], ["\u1112\u119e\u11ab", "ㅎ, Shift+ㅏ, ㄴ"], ["\u1106\u119e\u1140\u119e\u11b7", "ㅁ, Shift+ㅏ, Shift+ㅅㅅ, Shift+ㅏ, ㅁ"], ["셔\u112b\u1173\u11af", "ㅅ, ㅕ, →, ㅂ, ㅇ, ㅡ, ㄹ"], ["\u1103\u1172\u11f0", "ㄷ, ㅠ, Shift+ㅇㅇ"], ["말\u302f", "ㅁ, ㅏ, ㄹ, Shift+;"]] as const).map(([w, h]) => <div key={w}><b lang="ko">{w}</b>{h}</div>)}
          </div>
          <p className="ime-credit">{tt("하늘ㆍ 글판과 위홈 정음 고듬글꼴, 위홈 정음글꼴은 조산구가 만들었습니다. 나눔명조·나눔바른고딕 옛한글은 네이버, 본명조와 본고딕은 구글과 어도비의 글꼴이며 SIL 오픈 폰트 사용권을 따릅니다.", "The Haneul-a keyboard, Wehome Jeongeum Godum and Wehome Jeongeum are by Josanku. Nanum fonts are by NAVER, Noto fonts by Google and Adobe, under the SIL Open Font License.")} <a href="/ime/LICENSES.txt" target="_blank" rel="noopener">{tt("사용권 보기", "See the licences")}</a></p>
        </section>
      </div>
    </div>
  );
}

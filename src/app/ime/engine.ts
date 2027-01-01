// 하늘ㆍ 글판의 글쇠. 글쇠는 사용자가 정한 것이니 바꾸기 전에 먼저 묻습니다.
// 오늘 글자는 완성형, 옛 글자는 첫가끝(U+1100 묶음)으로 넣습니다.
import JAMO from "./jamo.json";

const TL: Record<string, string> = JAMO.L, TV: Record<string, string> = JAMO.V, TT: Record<string, string> = JAMO.T;
export const SAMPLE = "나랏말\u110a\u119e미 듀\u11f0귁에 달아".replace("듀\u11f0", "\u1103\u1172\u11f0");
export const DOT1 = "\u302e", DOT2 = "\u302f";

const VC: Record<string, string> = { ㅏㅣ: "ㅐ", ㅑㅣ: "ㅒ", ㅓㅣ: "ㅔ", ㅕㅣ: "ㅖ", ㅗㅏ: "ㅘ", ㅗㅏㅣ: "ㅙ", ㅗㅣ: "ㅚ", ㅜㅓ: "ㅝ", ㅜㅓㅣ: "ㅞ", ㅜㅣ: "ㅟ", ㅡㅣ: "ㅢ" };
const DC: Record<string, string> = { ㄱ: "ㄲ", ㄷ: "ㄸ", ㅂ: "ㅃ", ㅅ: "ㅆ", ㅈ: "ㅉ" };
const LONE: Record<string, string> = { ㅇㅇ: "ㆀ", ㅎㅎ: "ㆅ", ㄴㄴ: "ㅥ" };
const LIGHT: Record<string, string> = { ㅂ: "ㅸ", ㅁ: "ㅱ", ㅍ: "ㆄ", ㄹ: "\u111b" };
const LEAD = "(?:[가-힣]|[\u1100-\u115f\ua960-\ua97c][\u1160-\u11a7\ud7b0-\ud7c6]+)[\u11a8-\u11ff\ud7cb-\ud7fb]*[\u302e\u302f]?";
const SYL = new RegExp(LEAD + "$"), FWD = new RegExp("^" + LEAD), DOT_END = /[\u302e\u302f]$/;

// 두벌식 자판: Shift+ㅏ ㆍ, Shift+ㅅ ㅆ(두 번 ㅿ), Shift+ㅇ ㆆ(두 번 ㆁ), 방점 Shift+. Shift+;
const KC: Record<string, string> = { KeyQ: "ㅂ", KeyW: "ㅈ", KeyE: "ㄷ", KeyR: "ㄱ", KeyT: "ㅅ", KeyA: "ㅁ", KeyS: "ㄴ", KeyD: "ㅇ", KeyF: "ㄹ", KeyG: "ㅎ", KeyZ: "ㅋ", KeyX: "ㅌ", KeyC: "ㅊ", KeyV: "ㅍ" };
const KV: Record<string, string> = { KeyY: "ㅛ", KeyU: "ㅕ", KeyI: "ㅑ", KeyO: "ㅏㅣ", KeyP: "ㅓㅣ", KeyH: "ㅗ", KeyJ: "ㅓ", KeyK: "ㅏ", KeyL: "ㅣ", KeyB: "ㅠ", KeyN: "ㅜ", KeyM: "ㅡ" };
const SC: Record<string, string> = { KeyQ: "ㅂㅂ", KeyW: "ㅈㅈ", KeyE: "ㄷㄷ", KeyR: "ㄱㄱ" };
const SV: Record<string, string> = { KeyK: "ㆍ", KeyO: "ㅑㅣ", KeyP: "ㅕㅣ" };
const TWICE: Record<string, [string, string]> = { KeyT: ["ㅅㅅ", "ㅿ"], KeyD: ["ㆆ", "ㆁ"] };

/** 드문 낱자(치두음, 정치음, ㆅㆀㅥᄛ)를 누르는 데 쓰는 이름 */
export const rareKey = (c: string) => Object.keys(TL).find((k) => LONE[k] === c || TL[k] === c) ?? c;

export type Ime = ReturnType<typeof createIme>;

/** ta: 글 쓰는 곳, mir: 줄 나눔을 재는 숨은 칸, bar: 읽기 전용일 때 보이는 깜빡이 */
export function createIme(ta: HTMLTextAreaElement, mir: HTMLElement, bar: HTMLElement) {
  let L = "", V = "", T = "", dbl = false, at = ta.value.length, len = 0; // 지금 모으는 글자와 그 자리
  let fresh = ta.value === SAMPLE, old = false, tw = "", ins: { a: number; b: number; v: string } | null = null;

  const reset = () => { L = V = T = ""; len = 0; dbl = false; };
  const wipe = () => { if (fresh) { fresh = false; ta.value = ""; at = len = 0; ta.setSelectionRange(0, 0); } };
  const now = () => {
    if (L && V) { const s = TL[L] + TV[V] + (T ? TT[T] : ""), n = s.normalize("NFC"); return n.length === 1 ? n : s; }
    if (!L) return VC[V] || V;
    if (dbl && LONE[L]) return LONE[L];
    if (/[\u113c-\u1155]/.test(L)) return TL[L] + "\u1160";
    return dbl ? L.slice(0, -2) + DC[L.slice(-1)] : L.replace("\u111b", "ㄹㅇ");
  };
  const put = (s: string) => { ta.value = ta.value.slice(0, at) + s + ta.value.slice(at + len); len = s.length; ta.setSelectionRange(at + len, at + len); };
  const begin = () => {
    if (len) return;
    if (ta.selectionStart !== ta.selectionEnd) { at = ta.selectionStart; len = ta.selectionEnd - at; put(""); }
    at = ta.selectionStart; len = 0;
  };
  const done = () => { at += len; reset(); };

  function con(c: string, single = false) {
    wipe(); begin();
    const g = !V && c === "ㅇ" && LIGHT[L.slice(-1)];
    if (g && TL[L.slice(0, -1) + g]) L = L.slice(0, -1) + g;
    else if (!V) { if (TL[L + c]) L += c; else { done(); L = c; } }
    else if (L && TT[T + c]) T += c;
    else { done(); L = c; }
    dbl = c.length > 1; put(now());
    if (single) dbl = false;
  }
  function vow(v: string) {
    wipe(); begin();
    if (T) { const n = dbl ? 2 : 1, c = T.slice(-n); T = T.slice(0, -n); put(now()); done(); L = c; V = v; }
    else if (TV[V + v]) V += v;
    else { done(); V = v; }
    put(now());
  }
  /** 방점. 앞에 글자가 없으면 false */
  function tone(m: string) {
    begin();
    const e = at + len, b = ta.value.slice(0, e);
    if (!SYL.test(b)) return false;
    const nb = (DOT_END.test(b) ? b.slice(0, -1) : b) + (b.endsWith(m) ? "" : m);
    ta.value = nb + ta.value.slice(e); fresh = false; reset(); at = nb.length; ta.setSelectionRange(at, at);
    return true;
  }
  function back() {
    dbl = false; fresh = false;
    if (len) { if (T) T = T.slice(0, -1); else if (V) V = V.slice(0, -1); else L = L.slice(0, -1); put(now()); if (!len) reset(); return; }
    const s = ta.selectionStart, e = ta.selectionEnd, b = ta.value.slice(0, s);
    let n = s;
    if (s === e) { const k = b.match(SYL); n = k ? (DOT_END.test(k[0]) ? s - 1 : s - k[0].length) : s - 1; }
    n = Math.max(0, n); ta.value = ta.value.slice(0, n) + ta.value.slice(e); reset(); at = n; ta.setSelectionRange(n, n);
  }
  function type(s: string) { wipe(); begin(); done(); put(s); done(); }
  function twice(k: string) {
    const [a, b] = TWICE[k];
    if (tw !== k || !len) { con(a); tw = k; return; }
    tw = ""; dbl = false;
    if (T) { const r = T.slice(0, -a.length); if (TT[r + b]) T = r + b; else { T = r; put(now()); done(); L = b; } }
    else { const r = L.slice(0, -a.length); if (TL[r + b]) L = r + b; else { L = r; put(now()); done(); L = b; } }
    put(now());
  }

  const prev = (i: number) => { const k = ta.value.slice(0, i).match(SYL); return Math.max(0, i - (k ? k[0].length : 1)); };
  const next = (i: number) => { const k = ta.value.slice(i).match(FWD); return Math.min(ta.value.length, i + (k ? k[0].length : 1)); };
  const xy = (i: number): [number, number, number] => {
    mir.style.width = ta.clientWidth + "px"; mir.textContent = ta.value.slice(0, i);
    const m = document.createElement("span"); m.textContent = "\u200b"; mir.append(m);
    return [m.offsetLeft, m.offsetTop, m.offsetHeight];
  };
  function caret() {
    const on = old && document.activeElement === ta && ta.selectionStart === ta.selectionEnd;
    bar.hidden = !on; if (!on) return;
    const [x, y, h] = xy(ta.selectionEnd), lo = y + h - ta.clientHeight + 10;
    if (ta.scrollTop < lo) ta.scrollTop = lo;
    if (ta.scrollTop > y - 10) ta.scrollTop = Math.max(0, y - 10);
    bar.style.cssText = `left:${ta.offsetLeft + ta.clientLeft + x}px;top:${ta.offsetTop + ta.clientTop + y - ta.scrollTop}px;height:${h}px;animation:none`;
    void bar.offsetWidth; bar.style.animation = "";
  }
  function go(k: string) {
    if (len && k === "ArrowRight") { done(); return; }
    reset();
    const v = ta.value;
    let i = k === "ArrowLeft" || k === "ArrowUp" ? ta.selectionStart : ta.selectionEnd;
    if (ta.selectionStart !== ta.selectionEnd && /Left|Right/.test(k)) { /* 고른 자리의 끝으로 */ }
    else if (k === "ArrowLeft") i = prev(i);
    else if (k === "ArrowRight") i = next(i);
    else if (k === "Home") i = i ? v.lastIndexOf("\n", i - 1) + 1 : 0;
    else if (k === "End") { const e = v.indexOf("\n", i); i = e < 0 ? v.length : e; }
    else {
      const up = k === "ArrowUp", [x, y] = xy(i);
      let j = i, ly: number | null = null, b = i, bd = 1e9;
      while (up ? j > 0 : j < v.length) {
        j = up ? prev(j) : next(j);
        const [a, c] = xy(j);
        if (c === y) continue;
        if (ly === null) ly = c;
        if (c !== ly) break;
        const d = Math.abs(a - x); if (d < bd) { bd = d; b = j; }
      }
      i = b;
    }
    at = i; ta.setSelectionRange(i, i);
  }

  const onKey = (e: KeyboardEvent) => {
    if (!old || e.ctrlKey || e.metaKey || e.altKey) return;
    const c = e.code, s = e.shiftKey;
    let hit = true;
    if (e.key !== "Shift" && !(s && tw === c)) tw = "";
    if (s && SV[c]) vow(SV[c]);
    else if (KV[c]) vow(KV[c]);
    else if (s && TWICE[c]) twice(c);
    else if (s && SC[c]) con(SC[c]);
    else if (KC[c]) con(KC[c]);
    else if (s && c === "Period") { if (!tone(DOT1)) type(">"); }
    else if (s && c === "Semicolon") { if (!tone(DOT2)) type(":"); }
    else if (c === "Backspace") back();
    else if (c === "Enter" || c === "NumpadEnter") type("\n");
    else if (c === "Space") type(" ");
    else if (/^(Arrow|Home|End)/.test(e.key) && !s) go(e.key);
    else if (e.key.length === 1) type(e.key);
    else hit = false;
    if (hit) { e.preventDefault(); caret(); }
    else if (/^(Arrow|Home|End)/.test(e.key)) reset();
  };
  const onPaste = (e: ClipboardEvent) => {
    const t = e.clipboardData?.getData("text/plain");
    if (old && t) { e.preventDefault(); type(t.replace(/\r\n?/g, "\n")); caret(); }
  };
  const onInput = () => { fresh = false; reset(); };
  const later = () => { setTimeout(caret); };
  const LATER = ["focus", "blur", "scroll", "pointerup", "keyup", "select"] as const;
  ta.addEventListener("keydown", onKey); ta.addEventListener("paste", onPaste); ta.addEventListener("input", onInput); ta.addEventListener("pointerdown", reset);
  for (const ev of LATER) ta.addEventListener(ev, later);
  document.addEventListener("selectionchange", caret);
  const ro = new ResizeObserver(caret); ro.observe(ta);

  return {
    con, vow, tone, back, type, done, caret,
    clear() { ta.value = ""; fresh = false; reset(); at = 0; caret(); },
    setOld(v: boolean) { old = v; reset(); ta.readOnly = v; caret(); },
    /** 고른 자리를 온 글자(낱자 묶음과 방점)까지 넓혀서 돌려줌 */
    pick(): [number, number] | null {
      const a = ta.selectionStart, b = ta.selectionEnd;
      if (a === b) return null;
      let x = a, y = b;
      for (let i = 0; i < ta.value.length;) { const n = next(i); if (i <= a && a < n) x = i; if (i < b && b <= n) y = n; i = n; }
      return [x, y];
    },
    /** 예시 넣기. 이어서 누르면 앞 예시를 바꿈 */
    example(t: string) {
      if (ins && ins.v === ta.value) { ta.value = ta.value.slice(0, ins.a) + ta.value.slice(ins.b); reset(); at = ins.a; ta.setSelectionRange(at, at); fresh = false; }
      else { wipe(); begin(); done(); }
      const a = at, p = ta.value.slice(0, a), q = ta.value.slice(a);
      put((p && !/\s$/.test(p) ? " " : "") + t + (q && !/^\s/.test(q) ? " " : "")); done();
      ins = { a, b: at, v: ta.value }; ta.scrollTop = ta.scrollHeight; caret();
    },
    destroy() {
      ta.removeEventListener("keydown", onKey); ta.removeEventListener("paste", onPaste); ta.removeEventListener("input", onInput); ta.removeEventListener("pointerdown", reset);
      for (const ev of LATER) ta.removeEventListener(ev, later);
      document.removeEventListener("selectionchange", caret); ro.disconnect();
    },
  };
}

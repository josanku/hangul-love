"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";

const SKY = "#3b82f6", PERSON = "#00994d", EARTH = "#e5202b"; // circle, triangle and square colors of the book
const h2 = { fontSize: "clamp(1.35rem, 4vw, 1.8rem)", fontWeight: 800, lineHeight: 1.3, margin: "0 0 8px", wordBreak: "keep-all" } as const;
const soft = { margin: "0 0 16px", maxWidth: 680, color: "var(--ink-soft)", wordBreak: "keep-all" } as const;
const mark = { width: 84, height: 84, display: "block" } as const;

// Roman letters as printed in the book (AhSiMeu chart)
const LETTERS: [color: string, list: [hangul: string, roman: string][]][][] = [
  [[SKY, [["ㅇ", "-ng"], ["ㅎ", "h"]]], [PERSON, [["ㅅ", "s"], ["ㅈ", "j"], ["ㅊ", "ch"]]], [EARTH, [["ㅁ", "m"], ["ㅂ", "b"], ["ㅍ", "p"], ["ㄴ", "n"], ["ㄷ", "d"], ["ㅌ", "t"], ["ㄹ", "r/l"], ["ㄱ", "g"], ["ㅋ", "k"]]]],
  [[SKY, [["ㆍ", "[ʌ]"]]], [PERSON, [["ㅣ", "i"], ["ㅏ", "a"], ["ㅓ", "eo"], ["ㅑ", "ya"], ["ㅕ", "yeo"]]], [EARTH, [["ㅡ", "eu"], ["ㅗ", "o"], ["ㅜ", "u"], ["ㅛ", "yo"], ["ㅠ", "yu"]]]],
];

function Film({ name, label }: { name: string; label: string }) {
  return (
    <video controls playsInline preload="none" poster={`/59/${name}.jpg`} src={`/59/${name}.mp4`} aria-label={label}
      onPlay={(e) => document.querySelectorAll("video").forEach((v) => { if (v !== e.currentTarget) v.pause(); })}
      style={{ display: "block", width: "100%", minWidth: 0, aspectRatio: "16 / 9", borderRadius: 14, border: "1px solid var(--line)", background: "#fff" }} />
  );
}

/** Two 59-second films: how the vowels are built, then reading a first word. */
export default function View() {
  const { tt } = useLang();
  const upright = <path d="M34 8v68" stroke={PERSON} strokeWidth="7" />;
  const steps = [
    { art: <circle cx="42" cy="42" r="11" fill={SKY} />, r: "[ʌ]", t: ["ㆍ", tt("하늘", "Sky")], d: tt("옛글자 하늘아(arae-a)입니다.", "A letter from old Hangul, called arae-a.") },
    { art: <>{upright}<circle cx="52" cy="42" r="9" fill={SKY} /></>, r: "i", t: ["ㅣ", tt("사람", "Person")], d: tt("점이 오른쪽이면 ㅏ(a), 왼쪽이면 ㅓ(eo).", "Dot on the right: ㅏ(a). Dot on the left: ㅓ(eo).") },
    { art: <><path d="M8 52h68" stroke={EARTH} strokeWidth="7" /><circle cx="42" cy="34" r="9" fill={SKY} /></>, r: "eu", t: ["ㅡ", tt("땅", "Earth")], d: tt("점이 위면 ㅗ(o), 아래면 ㅜ(u).", "Dot above: ㅗ(o). Dot below: ㅜ(u).") },
    { art: <>{upright}<circle cx="52" cy="30" r="9" fill={SKY} /><circle cx="52" cy="54" r="9" fill={SKY} /></>, r: "", t: ["ㆍㆍ", tt("점이 둘이면", "Two dots")], d: tt("ㅑ(ya), ㅕ(yeo), ㅛ(yo), ㅠ(yu)가 됩니다.", "They make ㅑ(ya), ㅕ(yeo), ㅛ(yo) and ㅠ(yu).") },
  ];
  return (
    <div className="container" style={{ maxWidth: 960, paddingTop: 32, paddingBottom: 24 }}>
      <h1 className="serif" style={{ fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 800, lineHeight: 1.15, margin: "0 0 10px" }}>{tt("59초 한글", "Hangul in 59 seconds")}</h1>
      <p style={soft}>{tt("점 하나가 자리를 옮기면 다른 글자가 됩니다. 소리 없는 영상이니 눈으로 짝을 찾아보세요.", "Move one dot and the vowel changes. This film is silent: watch for the pairs.")}</p>
      <Film name="vowels59" label={tt("59초 한글, 홀소리의 짝 (소리 없음, 영어 자막)", "Hangul in 59 seconds: pairs of vowels (silent, English captions)")} />

      <section style={{ marginTop: 44 }}>
        <h2 className="serif" style={h2}>{tt("점 하나와 선 두 개로 홀소리를 만듭니다", "One dot and two lines make the vowels")}</h2>
        <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(min(200px, calc(50% - 7px)), 1fr))", marginTop: 16 }}>
          {steps.map((s) => (
            <div key={s.t[0]} className="card" style={{ padding: 18 }}>
              <svg viewBox="0 0 84 84" aria-hidden="true" style={mark}>{s.art}</svg>
              <div style={{ fontWeight: 700, margin: "8px 0 4px" }}><span className="jamo">{s.t[0]}</span> {s.r && <bdi lang="en" style={{ color: "var(--accent)" }}>{s.r} </bdi>}{s.t[1]}</div>
              <div style={{ color: "var(--ink-soft)", fontSize: "0.95rem", wordBreak: "keep-all" }}>{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginTop: 48 }}>
        <h2 className="serif" style={h2}>{tt("낱자와 영문자", "The letters in Roman letters")}</h2>
        <p style={soft}>{tt("하늘의 ㅇ과 ㆍ, 사람의 ㅅ과 ㅣ, 땅의 ㅁ과 ㅡ를 모으면 ᄋᆞ시므(AhSiMeu)입니다.", "Sky gives ㅇ and ㆍ, person ㅅ and ㅣ, earth ㅁ and ㅡ. Together they read ᄋᆞ시므, AhSiMeu.")}</p>
        {LETTERS.map((row, k) => (
          <ul key={k} dir="ltr" style={{ listStyle: "none", margin: "0 0 10px", padding: 0, display: "grid", gap: 8, gridTemplateColumns: "repeat(auto-fill, minmax(58px, 1fr))" }}>
            {row.flatMap(([color, list]) => list.map(([h, r]) => (
              <li key={h} className="card" style={{ padding: "8px 4px", textAlign: "center" }}>
                <span className="jamo" style={{ display: "block", fontSize: "1.8rem", lineHeight: 1.3, color }}>{h}</span>
                <span lang="en" style={{ fontSize: "0.95rem" }}>{r}</span>
              </li>
            )))}
          </ul>
        ))}
      </section>

      <section style={{ marginTop: 48 }}>
        <h2 className="serif" style={h2}>{tt("이제 ‘미소’(miso)를 읽어 보세요", "Now read your first word: 미소(miso)")}</h2>
        <p style={soft}>{tt("ㅁ(m), ㅅ(s), ㅣ(i), ㅗ(o) 네 글자로 첫 낱말을 읽습니다. 이 영상은 소리가 나옵니다.", "Four letters are enough: ㅁ(m), ㅅ(s), ㅣ(i) and ㅗ(o). This film has sound.")}</p>
        <Film name="miso59" label={tt("59초 한글, 미소 읽기 (영어 자막, 소리 있음)", "Hangul in 59 seconds: reading 미소 (English captions, with sound)")} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 20 }}>
          <Link href="/learn" className="btn btn-primary">{tt("자모 조합기로 글자 쌓기", "Build syllables yourself")}</Link>
          <Link href="/totlliz/words" className="btn btn-ghost">{tt("인기 한국 단어 쓰기", "Popular Korean words")}</Link>
        </div>
      </section>
      <p style={{ margin: "36px 0 0", color: "var(--ink-soft)", fontSize: "0.9rem" }}>『한글정음』 조산구 · @josanku</p>
    </div>
  );
}

"use client";

import { useState } from "react";
import Community from "@/components/Community";
import { useLang } from "@/lib/i18n";

/**
 * Onsul (AI and superintelligence) and Hansul (AI for everyone), Korean names proposed by Jo SanKu and Wehome.
 * Meanings come from hansul.wehome.me and its picture, the release of 2026-12-15 and the 온슬 word list, where 온슬이 replaced 슬기일꾼 and 온슬 replaced 슬기샘.
 */

// One sentence, word by word: what people say now, the Korean word, and the endings that follow each.
const LINE: (string | [string, string])[] = [
  ["모두의 AI는", "한슬은"], " 누구나 쓰는 ", ["인공지능", "온슬"], "입니다. ", ["AI 비서", "슬기비서"], "에게 ", ["프롬프트를", "슬기말을"], " 쓰면 ",
  ["LLM이", "큰말슬기가"], " ", ["학습 데이터로", "슬기밥으로"], " 배운 대로 답하고, ", ["AI 에이전트는", "온슬이는"], " 예약까지 해 줍니다.",
];
const ALL = LINE.flatMap((x, i) => (typeof x === "string" ? [] : [i]));

const WORDS: [word: string, sound: string, now: string, ko: string, en: string][] = [
  ["온슬", "onsul", "인공지능, 슈퍼지능", "온 세상의 슬기", "Artificial intelligence and superintelligence: the wisdom of the whole world"],
  ["온슬이", "onsuri", "AI 에이전트", "할 일을 스스로 고르고 해내는 온슬", "AI agent: an Onsul that decides and acts on its own"],
  ["한슬", "hansul", "모두의 AI", "모두를 위한 크고 밝은 슬기", "AI for everyone: a great, bright wisdom for all"],
  ["슬기비서", "seulgibiseo", "AI 비서", "곁에서 일을 돕는 슬기", "AI assistant: wisdom that helps at your side"],
  ["슬기말", "seulgimal", "프롬프트", "슬기에게 건네는 말", "Prompt: the words you give to an AI"],
  ["큰말슬기", "keunmalseulgi", "LLM", "큰 말을 익힌 슬기", "Large language model: wisdom that has learned language on a great scale"],
  ["슬기밥", "seulgibap", "학습 데이터", "슬기가 먹고 자라는 밥", "Training data: the rice that wisdom eats to grow"],
  ["우리슬기", "uriseulgi", "소버린 AI", "우리 손으로 만들어 스스로 서는 슬기", "Sovereign AI: wisdom made by our own hands"],
  ["슬기손발", "seulgisonbal", "피지컬 AI", "사람의 손발을 대신하는 슬기", "Physical AI: wisdom that works as hands and feet"],
];

export default function View() {
  const { tt, lang } = useLang();
  const ko = lang === "ko";
  const [on, setOn] = useState<number[]>([]);
  const full = on.length === ALL.length;
  const h2 = { fontSize: "1.5rem", fontWeight: 800, margin: "48px 0 8px", color: "var(--accent)", wordBreak: "keep-all" } as const;
  const p = { fontSize: "1.1rem", lineHeight: 1.8, maxWidth: 680, margin: "0 0 12px", wordBreak: "keep-all" } as const;
  const soft = { ...p, fontSize: "1rem", color: "var(--ink-soft)" } as const;

  return (
    <div className="container" style={{ maxWidth: 900, paddingTop: 40, paddingBottom: 24 }}>
      <h1 style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(min(280px, 100%), 1fr))", margin: "0 0 24px" }}>
        {([["온슬", "ONSUL", "인공지능과 슈퍼지능", "온 세상의 슬기", "AI and superintelligence", "the wisdom of the whole world"],
          ["한슬", "HANSUL", "모두의 AI, 한국형 온슬", "크고 밝은 슬기", "AI for everyone, the Korean Onsul", "a great, bright wisdom"]] as const).map(([w, latin, k1, k2, e1, e2]) => (
          <span key={w} style={{ display: "block", borderTop: "2px solid var(--ink)", paddingTop: 12, wordBreak: "keep-all" }}>
            <span lang="ko" className="serif" style={{ display: "block", fontSize: "clamp(5.5rem, 27vw, 8.5rem)", fontWeight: 800, lineHeight: 1.15 }}>{w}</span>
            <span style={{ display: "block", color: "var(--ink-soft)", fontSize: "1rem", fontWeight: 400, letterSpacing: "0.2em" }}>{latin}</span>
            <span style={{ display: "block", fontSize: "1.3rem", fontWeight: 800, marginTop: 8 }}>{tt(k2, e2)}</span>
            <span style={{ display: "block", fontSize: "1.05rem", fontWeight: 400 }}>{tt(k1, e1)}</span>
          </span>
        ))}
      </h1>
      <p style={p}>{tt("온슬은 ‘온 세상’의 ‘온’과 ‘슬기’의 ‘슬’을 더한 말입니다. 인공지능을 넘어 슈퍼지능까지, 영어를 빌리지 않고 우리말로 부르려고 조산구가 지었습니다.", "Onsul joins on, “the whole world”, with seul from seulgi, “wisdom”. Jo SanKu coined it so that AI, and the superintelligence to come, can be called by a Korean name.")}</p>
      <p style={p}>{tt("그 온슬을 누구나 누리자는 이름이 한슬입니다. 한국의 말은 한국말, 한국의 글자는 한글, 한국의 슬기는 한슬입니다.", "Hansul is the name for an Onsul that everyone can enjoy. Korea's language is Hangukmal, its letters are Hangul, and its wisdom is Hansul.")}</p>

      <h2 className="serif" style={h2}>{tt("우리말로 다듬어 보세요", "Turn it into native Korean")}</h2>
      <p style={soft}>{tt("밑줄 친 말을 누르면 우리말로 바뀝니다.", "Tap an underlined word and it changes into a native Korean one.")}</p>
      <div className="card" style={{ padding: "22px 20px" }}>
        <p lang="ko" aria-live="polite" className="serif" style={{ fontSize: "clamp(1.25rem, 5vw, 1.6rem)", lineHeight: 2.1, margin: 0, wordBreak: "keep-all" }}>
          {LINE.map((x, i) => typeof x === "string" ? <span key={i}>{x}</span> : (
            <button key={i} type="button" aria-pressed={on.includes(i)} onClick={() => setOn(on.includes(i) ? on.filter((n) => n !== i) : [...on, i])}
              style={{ font: "inherit", padding: "0 2px", border: 0, borderBottom: `3px solid ${on.includes(i) ? "var(--red)" : "var(--line)"}`, background: "none", color: on.includes(i) ? "var(--red)" : "inherit", fontWeight: on.includes(i) ? 800 : 400, cursor: "pointer" }}>{x[on.includes(i) ? 1 : 0]}</button>
          ))}
        </p>
        {!ko && <p style={{ ...soft, margin: "14px 0 0" }}>{tt("", "AI for everyone is artificial intelligence that anyone can use. Give your AI assistant a prompt, and an LLM answers from its training data while an AI agent even makes the booking.")}</p>}
        <button type="button" className="btn btn-primary" style={{ marginTop: 18 }} onClick={() => setOn(full ? [] : ALL)}>{full ? tt("처음 글 보기", "Show the first version") : tt("모두 우리말로", "Change every word")}</button>
      </div>

      <h2 className="serif" style={h2}>{tt("다듬은 낱말", "The new words")}</h2>
      <p style={soft}>{tt("‘슬기’ 하나로 여러 낱말을 짓습니다.", "One word, seulgi (wisdom), builds them all.")}</p>
      <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))" }}>
        {WORDS.map(([word, sound, now, k, e]) => (
          <div key={word} className="card" style={{ padding: "16px 18px", wordBreak: "keep-all" }}>
            <span lang="ko" style={{ display: "block", color: "var(--ink-soft)", fontSize: "0.9rem" }}>{now}</span>
            <strong lang="ko" className="serif" style={{ fontSize: "1.6rem" }}>{word}</strong>
            {!ko && <span style={{ marginInlineStart: 8, color: "var(--ink-soft)", fontSize: "0.9rem" }}>{sound}</span>}
            <span style={{ display: "block", marginTop: 4, lineHeight: 1.6 }}>{tt(k, e)}</span>
          </div>
        ))}
      </div>

      <h2 className="serif" style={h2}>{tt("한글이 글을 열었듯이", "As Hangul opened writing to all")}</h2>
      <p style={p}>{tt("세종은 누구나 쉽게 익혀 쓰는 글자를 만들었습니다. 온슬과 한슬에는 누구나 크고 밝은 슬기를 누리기를 바라는 마음을 담았습니다.", "King Sejong made letters that anyone could learn with ease. Onsul and Hansul carry the wish that everyone may enjoy a great, bright wisdom.")}</p>

      <h2 className="serif" style={h2}>{tt("이름은 함께 정해요", "Help choose the name")}</h2>
      <p style={p}>{tt("온슬과 한슬은 나라에서 정한 말이 아니라 2026년 12월에 내놓은 제안입니다. 더 고운 이름이 떠오르면 들려주세요.", "Onsul and Hansul are not official names. They were proposed in December 2026. If you think of a more beautiful one, tell us.")}</p>
      <a href="https://hansul.wehome.me" target="_blank" rel="noopener" className="btn btn-primary">{tt("찬성과 의견 보내기", "Send your opinion")}</a>

      <Community title={tt("온슬과 한슬", "Onsul and Hansul")} />
    </div>
  );
}

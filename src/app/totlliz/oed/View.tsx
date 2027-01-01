"use client";

import { useLang } from "@/lib/i18n";
import { OedFilms } from "../Films";
import { h2 } from "../ui";
import WordsPage from "../WordsPage";
import { OED } from "./words";

export default function View() {
  const { tt } = useLang();
  return (
    <WordsPage id="oed" groups={OED} title={tt("옥스퍼드 사전에 오른 한국말", "Korean words in the Oxford English Dictionary")}
      lead={tt("영어가 된 한국말 {n}가지입니다. 단어를 고르면 영문 글자로 쓴 한글이 됩니다.", "{n} Korean words that became English. Pick one and write it in Hangul, with English letters.", { n: OED.reduce((a, x) => a + x.words.length, 0) })}>
      <p style={{ margin: "12px 0 0", fontSize: "0.9rem", color: "var(--ink-soft)" }}>
        {tt("옥스퍼드 영어사전(OED)이 2021년 9월, 2024년 12월, 2025년 12월에 새로 올린 말입니다. 김치는 1976년에 올랐습니다. 이 화면은 옥스퍼드대 출판부와 관계가 없습니다.", "Added to the Oxford English Dictionary in September 2021, December 2024 and December 2025. Kimchi entered in 1976. This page is not affiliated with Oxford University Press.")}
      </p>
      <section style={{ marginTop: 30 }}>
        <h2 style={h2}>{tt("영상으로 보는 옥스퍼드 사전 속 한국말", "Korean words in the Oxford dictionary on film")}</h2>
        <OedFilms />
      </section>
    </WordsPage>
  );
}

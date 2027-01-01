"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import Popular from "../Popular";
import WordsPage from "../WordsPage";
import { WORDS } from "./words";

export default function View() {
  const { tt } = useLang();
  return (
    <WordsPage id="words" groups={WORDS} title={tt("인기 한국 단어 쓰기", "Popular Korean words")}
      lead={tt("한국 드라마와 노래에서 자주 듣는 말과 고운 우리말을 영문 글자로 써 보세요.", "Words you hear in Korean dramas and songs, and some of the loveliest. Write them in Hangul, with English letters.")}>
      <p style={{ margin: "14px 0 0" }}><Link href="/totlliz/oed" className="btn btn-ghost">{tt("옥스퍼드 사전에 오른 한국말 보기", "See Korean words in the Oxford dictionary")}</Link></p>
      <Popular quiet />
    </WordsPage>
  );
}

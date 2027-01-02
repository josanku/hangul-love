"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { IntroFilm, OnlyFilm } from "../Films";
import FullFrame from "../FullFrame";
import Rights from "../Rights";
import SubNav from "../SubNav";
import { h2 } from "../ui";

/** `ko` and `en` are rendered on the server. With only one of them, that one is shown whatever the visitor's language. */
export default function AboutView({ ko, en }: { ko?: ReactNode; en: ReactNode }) {
  const { lang, tt } = useLang();
  return (
    <>
      <SubNav here="about" />
      <div className="container" style={{ maxWidth: 1000, paddingTop: 8, paddingBottom: 24 }}><IntroFilm /></div>
      <FullFrame src="/totlliz/intro.html" title={tt("토틀리즈 한글 소개", "About TOTL LIZ")} minHeight={2400} />
      <section className="container" style={{ maxWidth: 1000, paddingTop: 32, paddingBottom: 8 }}>
        <h2 style={h2}>{tt("세상에 하나뿐인 글자", "A letter like no other")}</h2>
        <p style={{ margin: "0 0 14px", maxWidth: 720, wordBreak: "keep-all" }}>{tt("보통 글꼴은 누가 써도 똑같습니다. 토틀리즈는 영문 글꼴을 바꾸고, 반듯하게 놓거나 삐뚤빼뚤 놓고, 해와 꽃과 선물 상자를 글자로 씁니다. 그래서 같은 말도 쓰는 사람마다 다른 글자가 됩니다.", "Most typefaces look the same whoever uses them. In TOTL LIZ you change the English font, set the letters straight or let them dance, and turn a sun, a flower or a gift box into a letter. The same word comes out different for everyone.")}</p>
        <OnlyFilm />
        <p style={{ margin: "16px 0 0" }}><Link href="/totlliz/one" className="btn btn-primary">{tt("글자 하나를 여러 모습으로 보기", "See one letter in many looks")}</Link></p>
      </section>
      {ko && lang === "ko" ? ko : en}
      <section className="container" style={{ maxWidth: 1000, paddingTop: 8, paddingBottom: 32 }}>
        <h2 style={h2}>{tt("다른 문자로 한글 써 보기", "Hangul in other scripts")}</h2>
        <p style={{ margin: "0 0 14px", wordBreak: "keep-all" }}>{tt("세계 여러 문자의 모양을 빌려 한글을 씁니다. 소리가 아니라 모양만 빌립니다.", "Hangul drawn with the letters of the world's scripts. Only the shapes are borrowed, not the sounds.")}</p>
        <Link href="/totlliz/scripts" className="btn btn-ghost">{tt("다른 문자 모두 보기", "All scripts")}</Link>
      </section>
      <Rights />
    </>
  );
}

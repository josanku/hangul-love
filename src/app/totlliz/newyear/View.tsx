"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { NewYearFilms } from "../Films";
import GreetingPage from "../GreetingPage";
import { h2 } from "../ui";
import { NEW_YEAR } from "../greetings";
import { toStage } from "../themes";

export default function View() {
  const { tt } = useLang();
  return (
    <GreetingPage compose id="newyear" list={NEW_YEAR} title={tt("토틀리즈 한글로 새해 인사 전하세요", "Send New Year wishes in TOTL LIZ Hangul")}
      lead={tt("하고 싶은 말을 쓰거나 {n}가지 인사에서 고르세요. 영문 글자로 만든 한글 그림이 되고, 바로 보낼 수 있습니다.", "Write your own words or pick one of {n} greetings. They become Hangul made of English letters, ready to send.", { n: NEW_YEAR.length })}>
      <p style={{ margin: "14px 0 0" }}>
        <Link href="/totlliz/newyear/pictures" className="btn btn-ghost">{tt("완성된 그림 내려받기", "Download finished pictures")}</Link>
      </p>
      <section style={{ marginTop: 30 }}>
        <h2 style={h2}>{tt("영상으로 보는 새해 인사", "New Year wishes on film")}</h2>
        <NewYearFilms />
        <p className="serif" style={{ margin: "20px 0 10px", fontSize: "1.4rem", fontWeight: 800, wordBreak: "keep-all" }}>{tt("여러분도 만들어 보세요.", "Now make your own.")}</p>
        <button type="button" className="btn btn-primary" onClick={() => toStage()}>{tt("내 새해 인사 만들기", "Make my greeting")}</button>
      </section>
    </GreetingPage>
  );
}

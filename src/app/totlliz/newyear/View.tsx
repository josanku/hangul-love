"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import Films from "../Films";
import GreetingPage from "../GreetingPage";
import { NEW_YEAR } from "../greetings";

export default function View() {
  const { tt } = useLang();
  return (
    <GreetingPage id="newyear" list={NEW_YEAR} title={tt("영문으로 한글 새해 인사 쓰기", "New Year greetings in Hangul")}
      lead={tt("마음에 드는 말과 글꼴을 고르세요. 영문 글꼴 30가지로 썼습니다. 아래 글자판에서 말과 모양을 바꿔 보낼 수 있습니다.", "30 greetings in 30 English fonts. Pick one, change it below, and send it.")}>
      <p style={{ margin: "14px 0 0" }}>
        <Link href="/totlliz/newyear/pictures" className="btn btn-ghost">{tt("완성된 그림 내려받기", "Download finished pictures")}</Link>
      </p>
      <div style={{ marginTop: 18 }}><Films only={3} /></div>
    </GreetingPage>
  );
}

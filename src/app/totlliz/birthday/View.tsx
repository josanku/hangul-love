"use client";

import { useLang } from "@/lib/i18n";
import GreetingPage from "../GreetingPage";
import { BIRTHDAY } from "../greetings";

export default function View() {
  const { tt } = useLang();
  return (
    <GreetingPage id="birthday" list={BIRTHDAY} title={tt("영문으로 한글 생일 축하 쓰기", "Birthday greetings in Hangul")}
      lead={tt("생일에 가장 많이 주고받는 말을 모았습니다. 이름을 넣고 고르면 바로 보낼 수 있습니다.", "The birthday wishes Koreans send most. Add a name, pick one, and send it.")} />
  );
}

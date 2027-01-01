import type { Metadata } from "next";
import View from "./View";

const title = "한글 입력기 · Hangul Keyboard", description = "오늘 한글과 옛한글을 웹에서 바로 치고 복사합니다. 하늘아(ㆍ), ㅿ ㆁ ㆆ ㅸ, 방점까지 됩니다. 옛한글 글꼴 여섯 가지. Type today's Hangul and old Hangul in your browser, then copy it.";

export const metadata: Metadata = {
  title, description,
  keywords: ["한글 입력기", "옛한글 입력기", "옛한글 자판", "아래아", "하늘아", "방점", "old Hangul keyboard"],
  alternates: { canonical: "/ime" },
  openGraph: { title, description, url: "/ime" },
};

export default function Page() {
  return <View />;
}

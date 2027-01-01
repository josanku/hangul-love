import type { Metadata } from "next";

// No canonical here: the chapters below would inherit it.
export const metadata: Metadata = {
  title: { default: "한글정음과 HANGUL, The Cosmic Philosophy", template: "%s · Hangul Love" },
  description: "훈민정음 해례본을 오늘의 말로 풀어 쓴 책 『한글정음』(한국어)과 『HANGUL, The Cosmic Philosophy』(영어)를 무료로 읽습니다.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

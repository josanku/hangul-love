import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "한글.love 소개 · About",
  description: "한글.love는 한글을 세계와 나누는 곳입니다. 『한글정음』과 『HANGUL, The Cosmic Philosophy』를 무료로 엽니다. 만든 이는 한글 아티스트 조산구입니다.",
  alternates: { canonical: "/about" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

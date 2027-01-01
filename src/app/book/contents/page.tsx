import type { Metadata } from "next";
import ContentsIndex from "./ContentsIndex";

export const metadata: Metadata = {
  title: "한글정음 전체 차례 · HANGUL full contents",
  description: "『한글정음』과 『HANGUL, The Cosmic Philosophy』의 본문과 부록을 작은 제목, 표, 그림까지 모두 담은 차례. 누르면 그 쪽이 열립니다.",
  alternates: { canonical: "/book/contents" },
};

export default function ContentsPage() {
  return <ContentsIndex />;
}

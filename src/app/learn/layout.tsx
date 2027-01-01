import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "한글 59초 만에 배우기, ᄋᆞ시므(AhSiMeu) · Learn Hangul",
  description: "하늘(ㆍ), 사람(ㅣ), 땅(ㅡ) 세 점으로 한글의 원리를 배웁니다. Learn the logic of Hangul from three marks: sky, person and earth.",
  alternates: { canonical: "/learn" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

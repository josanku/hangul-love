import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "한글아트 · Hangul Art",
  description: "한글 낱자로 그리는 생성 예술을 봅니다. Generative art drawn with the letters of Hangul.",
  alternates: { canonical: "/art" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "내 한글이름 · My Hangul Name",
  description: "어느 나라 이름이든 소리 나는 대로 한글로 바꿔 줍니다. Write your name in Hangul by its sound.",
  alternates: { canonical: "/name" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

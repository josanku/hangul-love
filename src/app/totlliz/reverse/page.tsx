import type { Metadata } from "next";
import Experiment from "../Experiment";

const title = "거꾸로 토틀리즈: 한글 낱자로 영어 쓰기";
const description = "한글 닿소리와 홀소리를 돌리고, 뒤집고, 쌓아서 영문 대문자를 씁니다. English written in Hangul letters, turned, flipped and stacked.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/totlliz/reverse" },
  openGraph: { title, description, url: "/totlliz/reverse", images: [{ url: "/totlliz/og-reverse.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/totlliz/og-reverse.jpg"] },
};

export default function ReversePage() {
  return <Experiment id="reverse" />;
}

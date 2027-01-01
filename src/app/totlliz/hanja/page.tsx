import type { Metadata } from "next";
import Experiment from "../Experiment";

const title = "토틀리즈 한자: 한자의 획을 영문 대문자로 쓰기";
const description = "한자의 획을 영문 대문자로 쓰는 실험작입니다. An experiment: the strokes of Chinese characters, written with English capital letters.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/totlliz/hanja" },
  openGraph: { title, description, url: "/totlliz/hanja", images: [{ url: "/totlliz/og-hanja.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/totlliz/og-hanja.jpg"] },
};

export default function HanjaPage() {
  return <Experiment id="hanja" />;
}

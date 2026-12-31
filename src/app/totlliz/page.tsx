import type { Metadata } from "next";
import TotllizView from "./TotllizView";

const description =
  "한글을 치면 영문 대문자를 돌리고 쌓아 한글로 써 주는 토틀리즈 한글(TOTL LIZ). 직접 써 보고 소개도 읽어 보세요.";

export const metadata: Metadata = {
  title: "토틀리즈 한글 TOTL LIZ",
  description,
  alternates: { canonical: "/totlliz" },
  openGraph: { title: "토틀리즈 한글 TOTL LIZ", description, url: "/totlliz" },
};

export default function TotllizPage() {
  return <TotllizView />;
}

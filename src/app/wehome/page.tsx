import type { Metadata } from "next";
import View from "./View";

const title = "위홈과 한글", description = "한글.love는 공유숙박 플랫폼 위홈의 사회적 가치 창출(SVC) 프로젝트입니다. 한글정음, 마이한글네임, 한글아트, 토틀리즈 한글, 광화문 디지털 현판, 한슬을 소개합니다.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/wehome" },
  openGraph: { title, description, url: "/wehome", images: [{ url: "/wehome/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/wehome/og.jpg"] },
};

export default function Page() {
  return <View />;
}

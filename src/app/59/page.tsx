import type { Metadata } from "next";
import View from "./View";

const title = "59초 한글 · Hangul in 59 seconds", description = "59초 영상 두 편으로 만나는 한글. 점 하나와 선 두 개로 홀소리의 짝을 찾고, 미소를 읽어 봅니다. Two 59-second films on how Hangul works.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/59" },
  openGraph: { title, description, url: "/59", images: [{ url: "/59/miso59.jpg", width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", images: ["/59/miso59.jpg"] },
};

export default function Page() {
  return <View />;
}

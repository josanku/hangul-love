import type { Metadata } from "next";
import View from "./View";

const title = "조산구 풀체 한글 써보기 · JoSanKu Pulche", description = "조산구 풀어쓰기 새 한글. 한글을 치면 이어 쓴 손글씨로 풀어 써 줍니다. JoSanKu New Linear Hangul: type Hangul and see it written out in one flowing line.";

export const metadata: Metadata = {
  title, description,
  keywords: ["조산구 풀체", "한글 풀어쓰기", "한글 손글씨", "linear Hangul", "Hangul handwriting"],
  alternates: { canonical: "/pulche" },
  openGraph: { title, description, url: "/pulche", images: [{ url: "/pulche/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/pulche/og.jpg"] },
};

export default function Page() {
  return <View />;
}

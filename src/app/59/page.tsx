import type { Metadata } from "next";
import View from "./View";

const title = "59초 한글 · Hangul in 59 seconds", description = "동그라미, 세모, 네모에서 시작해 한글 낱자를 모두 익히고 글자를 읽습니다. 5×5 한글표와 한눈표. Learn to read Hangul from a circle, a triangle and a square.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/59" },
  openGraph: { title, description, url: "/59", images: [{ url: "/59/miso59.jpg", width: 1280, height: 720 }] },
  twitter: { card: "summary_large_image", images: ["/59/miso59.jpg"] },
};

export default function Page() {
  return <View />;
}

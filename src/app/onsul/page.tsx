import type { Metadata } from "next";
import View from "./View";

const title = "온슬과 한슬, 인공지능을 부르는 우리말", description = "온슬은 온 세상의 슬기, 인공지능과 슈퍼지능을 부르는 우리말입니다. 한슬은 모두의 AI입니다. 어려운 AI 말을 고운 우리말로 다듬어 보세요.";
const images = [{ url: "/onsul/og.jpg", width: 1200, height: 630 }];

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/onsul" },
  openGraph: { title, description, url: "/onsul", images },
  twitter: { card: "summary_large_image", images: ["/onsul/og.jpg"] },
};

export default function Page() {
  return <View />;
}

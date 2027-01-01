import type { Metadata } from "next";
import AboutView from "./AboutView";

const title = "59초 한글 소개 · About Hangul in 59 seconds", description = "한글은 배우는 것이 아니라 깨우치는 것. 59초에 홀소리와 닿소리를 파악하고 59분 안에 읽는 것을 목표로 하는 프로그램입니다. See the letters in 59 seconds, aim to read within 59 minutes.";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/59/about" },
  openGraph: { title, description, url: "/59/about", images: [{ url: "/59/shapes-en-wide.jpg", width: 1920, height: 1080 }] },
  twitter: { card: "summary_large_image", images: ["/59/shapes-en-wide.jpg"] },
};

export default function Page() {
  return <AboutView />;
}

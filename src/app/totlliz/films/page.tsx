import type { Metadata } from "next";
import FilmsView from "./FilmsView";

const title = "토틀리즈 영상 · 토틀리즈 한글", description = "영어 대문자로 지은 한글, 토틀리즈를 쇼츠와 긴 영상으로 보고 공유하세요.", image = "/totlliz/film/og-learn.jpg";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/totlliz/films" },
  openGraph: { title, description, url: "/totlliz/films", images: [{ url: image, width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: [image] },
};

export default function Page() {
  return <FilmsView />;
}

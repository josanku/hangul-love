import type { Metadata } from "next";
import GalleryView from "./GalleryView";

const description = "토틀리즈 한글로 만든 글자를 모두 함께 보고 의견을 나누는 곳입니다.";

export const metadata: Metadata = {
  title: "모두의 글자 · 토틀리즈 한글",
  description,
  alternates: { canonical: "/totlliz/gallery" },
  openGraph: { title: "모두의 글자 · 토틀리즈 한글", description, url: "/totlliz/gallery" },
};

export default function GalleryPage() {
  return <GalleryView />;
}

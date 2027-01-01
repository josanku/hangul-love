import type { Metadata } from "next";
import AboutView from "./AboutView";
import Story from "./Story";
import { ALTERNATES } from "./facts";

const description = "영문 대문자를 돌리고, 눕히고, 쌓아서 만든 한글 글꼴, 토틀리즈 한글(TOTL LIZ)이 어떻게 만들어졌는지 소개합니다.";

export const metadata: Metadata = {
  title: "토틀리즈 한글 소개",
  description,
  alternates: { canonical: "/totlliz/about", languages: ALTERNATES },
  openGraph: { title: "토틀리즈 한글 소개", description, url: "/totlliz/about", images: [{ url: "/totlliz/og-about.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", images: ["/totlliz/og-about.jpg"] },
};

export default function AboutPage() {
  return <AboutView ko={<Story lang="ko" />} en={<Story lang="en" />} />;
}

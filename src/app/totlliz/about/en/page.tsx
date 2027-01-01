import type { Metadata } from "next";
import AboutView from "../AboutView";
import Story from "../Story";
import { ALTERNATES } from "../facts";

const title = "What is TOTL LIZ? Hangul written with English letters";
const description = "TOTL LIZ writes Korean Hangul by turning and stacking English capital letters. See which letter becomes which, with examples, answers and a free web tool.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/totlliz/about/en", languages: ALTERNATES },
  openGraph: { title, description, url: "/totlliz/about/en", locale: "en_US", images: [{ url: "/totlliz/og-about.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title, description, images: ["/totlliz/og-about.jpg"] },
};

export default function AboutPageEn() {
  return <AboutView en={<Story lang="en" />} />;
}

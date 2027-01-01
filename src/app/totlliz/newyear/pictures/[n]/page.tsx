import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NEW_YEAR } from "../../../greetings";
import One from "./One";

type Props = { params: Promise<{ n: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => NEW_YEAR.map((_, i) => ({ n: String(i + 1) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n } = await params, l = NEW_YEAR[+n - 1];
  if (!l) return {};
  const title = `${l.text.replace(/\s+/g, " ").trim()} · 토틀리즈 한글`, description = "영문 글자만으로 쓴 한글 새해 인사. 내려받거나 내 말로 바꿔 보내세요.";
  const url = `/totlliz/newyear/pictures/${n}`, image = `/totlliz/cards/newyear-${n.padStart(2, "0")}.jpg`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [{ url: image, width: 1080, height: 1080 }] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function Page({ params }: Props) {
  const n = +(await params).n;
  if (!NEW_YEAR[n - 1]) notFound();
  return <One n={n} />;
}

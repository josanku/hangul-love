import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getPost } from "@/lib/totlliz";
import PostPage from "./PostPage";

export const dynamic = "force-dynamic";

const load = cache(getPost);
type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await load((await params).id);
  if (!p) return { title: "토틀리즈 한글" };
  const title = `${p.text.replace(/\s+/g, " ").trim().slice(0, 60)} · 토틀리즈 한글`;
  const description = p.note || `${p.name} 님이 영문 대문자로 쓴 한글입니다. 의견을 남기고 이어서 만들어 보세요.`;
  const url = `/totlliz/p/${p.id}`;
  const images = [{ url: `${url}/image.jpg`, width: 1200, height: 630, alt: p.text }];
  return {
    title: { absolute: title },
    description,
    robots: { index: false },
    alternates: { canonical: url },
    openGraph: { title, description, url, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Page({ params }: Props) {
  const p = await load((await params).id);
  if (!p) notFound();
  return <PostPage id={p.id} s={p.s} text={p.text} name={p.name} note={p.note} ts={p.ts} />;
}

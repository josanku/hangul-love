import { notFound } from "next/navigation";
import PageData from "@/components/PageData";
import { CHAPTERS, getChapterMeta } from "@/lib/book";
import { meta } from "@/lib/seo";
import Chapter from "./Chapter";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => CHAPTERS.map((c) => ({ slug: c.slug }));
export const generateMetadata = async ({ params }: Props) => meta(`/book/${(await params).slug}`);

export default async function Page({ params }: Props) {
  const ch = getChapterMeta((await params).slug);
  if (!ch) notFound();
  return <><PageData path={`/book/${ch.slug}`} /><Chapter ch={ch} /></>;
}

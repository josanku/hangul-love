import { notFound } from "next/navigation";
import PageData from "@/components/PageData";
import { PARTS, partOf } from "@/lib/jeongeum";
import { meta } from "@/lib/seo";
import PartView from "./PartView";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PARTS.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => meta(`/jeongeum/${(await params).slug}`);

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!partOf(slug)) notFound();
  return <><PageData path={`/jeongeum/${slug}`} /><PartView slug={slug} /></>;
}

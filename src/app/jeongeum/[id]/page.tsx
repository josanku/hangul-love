import { notFound } from "next/navigation";
import PageData from "@/components/PageData";
import { PARTS } from "@/lib/jeongeum";
import { meta } from "@/lib/seo";
import Part from "../Part";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PARTS.map((p) => ({ id: p.id }));
export const generateMetadata = async ({ params }: Props) => meta(`/jeongeum/${(await params).id}`);

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!PARTS.some((p) => p.id === id)) notFound();
  return <><PageData path={`/jeongeum/${id}`} /><Part id={id} /></>;
}

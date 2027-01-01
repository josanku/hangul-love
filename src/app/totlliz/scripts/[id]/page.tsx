import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Experiment from "../../Experiment";
import { SCRIPTS } from "../list";

const own = SCRIPTS.filter((s) => s.href === `/totlliz/scripts/${s.id}`);

export const dynamicParams = false;
export const generateStaticParams = () => own.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params, s = own.find((x) => x.id === id);
  if (!s) return {};
  const title = `다른 문자로 쓰는 한글: ${s.name[0]} · Hangul in ${s.name[1]}`, description = `${s.about[0]} ${s.about[1]}`, image = `/totlliz/scripts/og-${id}.jpg`;
  return {
    title,
    description,
    alternates: { canonical: s.href },
    openGraph: { title, description, url: s.href, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!own.some((s) => s.id === id)) notFound();
  return <Experiment id={id} />;
}

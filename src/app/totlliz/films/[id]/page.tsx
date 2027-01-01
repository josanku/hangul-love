import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FILMS } from "@/lib/films";
import OneFilm from "./OneFilm";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => FILMS.map((f) => ({ id: f.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params, f = FILMS.find((x) => x.id === id);
  if (!f) return {};
  const title = `${f.title[0]} · ${f.title[1]}`, description = `${f.about[0]} ${f.about[1]}`, url = `/totlliz/films/${id}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      title, description, url, type: "video.other",
      images: [{ url: f.og, width: 1200, height: 630, alt: f.title[0] }],
      videos: [{ url: `https://hangul.love/totlliz/film/${f.file}.mp4`, type: "video/mp4", width: f.tall ? 1080 : 1920, height: f.tall ? 1920 : 1080 }],
    },
    twitter: { card: "summary_large_image", images: [f.og] },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!FILMS.some((x) => x.id === id)) notFound();
  return <OneFilm id={id} />;
}

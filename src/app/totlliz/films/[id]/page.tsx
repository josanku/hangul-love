import { notFound } from "next/navigation";
import PageData from "@/components/PageData";
import { FILMS } from "@/lib/films";
import { meta } from "@/lib/seo";
import OneFilm from "./OneFilm";

type Props = { params: Promise<{ id: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => FILMS.map((f) => ({ id: f.id }));
export const generateMetadata = async ({ params }: Props) => meta(`/totlliz/films/${(await params).id}`);

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!FILMS.some((x) => x.id === id)) notFound();
  return <><PageData path={`/totlliz/films/${id}`} /><OneFilm id={id} /></>;
}

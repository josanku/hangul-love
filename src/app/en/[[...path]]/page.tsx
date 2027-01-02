import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import PageData from "@/components/PageData";
import { getChapterMeta } from "@/lib/book";
import { meta, PAGES } from "@/lib/seo";
import Home from "@/app/Home";
import Chapter from "@/app/book/[slug]/Chapter";
import Experiment from "@/app/totlliz/Experiment";
import OneFilm from "@/app/totlliz/films/[id]/OneFilm";
import Vabout from "@/app/about/View";
import Vart from "@/app/art/View";
import Vlearn from "@/app/learn/View";
import Vname from "@/app/name/View";
import Vsearch from "@/app/search/View";
import Vbook from "@/app/book/View";
import Vjeongeum from "@/app/jeongeum/View";
import JPart from "@/app/jeongeum/Part";
import Vbook_jeoma from "@/app/book/jeoma/View";
import Vbook_contents from "@/app/book/contents/ContentsIndex";
import V59_films from "@/app/59/films/View";
import V59_about from "@/app/59/about/AboutView";
import Vime from "@/app/ime/View";
import Vwehome from "@/app/wehome/View";
import Vonsul from "@/app/onsul/View";
import Vpropose from "@/app/propose/View";
import Vtotlliz from "@/app/totlliz/TotllizView";
import Vtotlliz_newyear from "@/app/totlliz/newyear/View";
import Vtotlliz_newyear_pictures from "@/app/totlliz/newyear/pictures/View";
import Vtotlliz_birthday from "@/app/totlliz/birthday/View";
import Vtotlliz_oed from "@/app/totlliz/oed/View";
import Vtotlliz_name from "@/app/totlliz/name/View";
import Vtotlliz_idol from "@/app/totlliz/idol/View";
import Vtotlliz_words from "@/app/totlliz/words/View";
import Vtotlliz_old from "@/app/totlliz/old/View";
import Vtotlliz_one from "@/app/totlliz/one/View";
import Vtotlliz_samples from "@/app/totlliz/samples/View";
import Vtotlliz_scripts from "@/app/totlliz/scripts/View";
import Vtotlliz_gallery from "@/app/totlliz/gallery/GalleryView";
import Vtotlliz_films from "@/app/totlliz/films/FilmsView";

// The same pages in English from the first byte, for readers and search engines that do not run scripts.
const VIEWS: Record<string, ComponentType> = {
  "/": Home,
  "/about": Vabout,
  "/art": Vart,
  "/learn": Vlearn,
  "/name": Vname,
  "/search": Vsearch,
  "/book": Vbook,
  "/jeongeum": Vjeongeum,
  "/book/jeoma": Vbook_jeoma,
  "/book/contents": Vbook_contents,
  "/59/films": V59_films,
  "/59/about": V59_about,
  "/ime": Vime,
  "/wehome": Vwehome,
  "/onsul": Vonsul,
  "/propose": Vpropose,
  "/totlliz": Vtotlliz,
  "/totlliz/newyear": Vtotlliz_newyear,
  "/totlliz/newyear/pictures": Vtotlliz_newyear_pictures,
  "/totlliz/birthday": Vtotlliz_birthday,
  "/totlliz/oed": Vtotlliz_oed,
  "/totlliz/name": Vtotlliz_name,
  "/totlliz/idol": Vtotlliz_idol,
  "/totlliz/words": Vtotlliz_words,
  "/totlliz/old": Vtotlliz_old,
  "/totlliz/one": Vtotlliz_one,
  "/totlliz/samples": Vtotlliz_samples,
  "/totlliz/scripts": Vtotlliz_scripts,
  "/totlliz/gallery": Vtotlliz_gallery,
  "/totlliz/films": Vtotlliz_films,
};

type Props = { params: Promise<{ path?: string[] }> };
const pathOf = async ({ params }: Props) => `/${((await params).path ?? []).join("/")}`;
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(PAGES).map((p) => ({ path: p.split("/").filter(Boolean) }));
export const generateMetadata = async (props: Props) => meta(await pathOf(props), "en");

function Body({ path }: { path: string }) {
  const View = VIEWS[path], id = path.split("/").pop()!;
  if (View) return <View />;
  if (path.startsWith("/jeongeum/")) return <JPart id={id} />;
  if (path.startsWith("/totlliz/films/")) return <OneFilm id={id} />;
  if (path.startsWith("/totlliz/")) return <Experiment id={id} />;
  const ch = getChapterMeta(id);
  return ch ? <Chapter ch={ch} /> : notFound();
}

export default async function Page(props: Props) {
  const path = await pathOf(props);
  if (!PAGES[path]) notFound();
  return <><PageData path={path} lang="en" /><Body path={path} /></>;
}

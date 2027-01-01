import type { MetadataRoute } from "next";
import { BOOK_TOTAL, type Lang, pageSrc } from "@/lib/bookPages";
import { NEW_YEAR } from "./totlliz/greetings";
import { at, PAGES } from "@/lib/seo";

const BASE = "https://hangul.love";

export default function sitemap(): MetadataRoute.Sitemap {
  // Every page in Korean and in English, each naming the other.
  const pages: MetadataRoute.Sitemap = Object.keys(PAGES).flatMap((p) => (["ko", "en"] as const).map((l) => ({
    url: BASE + at(p, l).replace(/^\/$/, ""),
    changeFrequency: p.startsWith("/book/") || p.startsWith("/totlliz/films/") ? ("monthly" as const) : ("weekly" as const),
    priority: p === "/" ? 1 : p.startsWith("/book/") || p.startsWith("/totlliz/films/") ? 0.6 : 0.7,
    alternates: { languages: { ko: BASE + p.replace(/^\/$/, ""), en: BASE + at(p, "en") } },
  })));
  // The 59 Hangul front page is a pair of plain files (public/59).
  const front = { languages: { ko: `${BASE}/59/ko`, en: `${BASE}/59` } };
  for (const url of Object.values(front.languages)) pages.push({ url, changeFrequency: "weekly", priority: 0.9, alternates: front });
  const about = { languages: { ko: `${BASE}/totlliz/about`, en: `${BASE}/totlliz/about/en` } };
  for (const url of Object.values(about.languages)) pages.push({ url, changeFrequency: "weekly", priority: 0.7, alternates: about });

  const readPages: MetadataRoute.Sitemap = [];
  (["ko", "en"] as Lang[]).forEach((lang) => {
    for (let n = 1; n <= BOOK_TOTAL[lang]; n++) {
      readPages.push({
        url: `${BASE}/read/${lang}/${n}`,
        images: [BASE + pageSrc(lang, n)],
        changeFrequency: "yearly",
        priority: 0.5,
      });
    }
  });

  const cards = NEW_YEAR.map((_, i) => ({ url: `${BASE}/totlliz/newyear/pictures/${i + 1}`, changeFrequency: "yearly" as const, priority: 0.4 }));


  return [...pages, ...cards, ...readPages];
}

import type { MetadataRoute } from "next";
import { BOOK_TOTAL, type Lang, pageSrc } from "@/lib/bookPages";
import { NEW_YEAR } from "./totlliz/greetings";
import { FILMS } from "@/lib/films";
import { SCRIPTS } from "./totlliz/scripts/list";
import { CHAPTERS } from "@/lib/chapters";

const BASE = "https://hangul.love";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/book", "/book/contents", "/book/jeoma", "/learn", "/59", "/59/about", "/ime", "/art", "/totlliz", "/totlliz/newyear", "/totlliz/newyear/pictures", "/totlliz/birthday", "/totlliz/oed", "/totlliz/name", "/totlliz/idol", "/totlliz/words", "/totlliz/old", "/totlliz/samples", "/totlliz/scripts", ...SCRIPTS.map((s) => s.href), "/totlliz/gallery", "/totlliz/films", "/totlliz/about", "/totlliz/about/en", "/name", "/wehome", "/onsul", "/propose", "/search", "/about"].map((p) => ({
    url: `${BASE}${p}`,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));

  const chapterPages = CHAPTERS.map((c) => ({
    url: `${BASE}/book/${c.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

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

  const films = FILMS.map((f) => ({ url: `${BASE}/totlliz/films/${f.id}`, changeFrequency: "yearly" as const, priority: 0.5 }));

  return [...staticPages, ...films, ...cards, ...chapterPages, ...readPages];
}

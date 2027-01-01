import { CHAPTERS, renderEn, renderKo, type Chapter as C } from "@/lib/book";
import ChapterReader from "./ChapterReader";

/** One chapter with its neighbours, for the Korean and the English address. */
export default function Chapter({ ch }: { ch: C }) {
  const idx = CHAPTERS.findIndex((c) => c.slug === ch.slug);
  const prev = idx > 0 ? CHAPTERS[idx - 1] : null;
  const next = idx < CHAPTERS.length - 1 ? CHAPTERS[idx + 1] : null;

  return (
    <ChapterReader
      slug={ch.slug}
      koTitle={ch.koTitle}
      enTitle={ch.enTitle}
      koHtml={renderKo(ch)}
      enHtml={renderEn(ch)}
      prev={prev ? { slug: prev.slug, koTitle: prev.koTitle, enTitle: prev.enTitle } : null}
      next={next ? { slug: next.slug, koTitle: next.koTitle, enTitle: next.enTitle } : null}
    />
  );
}

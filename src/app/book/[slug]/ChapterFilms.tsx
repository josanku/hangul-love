"use client";

import Link from "next/link";
import ShareFilm from "@/components/ShareFilm";
import { useLang } from "@/lib/i18n";
import { BOOK_FILMS } from "@/lib/bookFilms";

/** The chapter's films (wide + vertical short), with the key points written below. */
export default function ChapterFilms({ slug }: { slug: string }) {
  const { ko, tt } = useLang();
  const films = BOOK_FILMS[slug];
  if (!films) return null;
  const l = ko ? "ko" : "en";

  return (
    <div id="film" style={{ scrollMarginTop: 80 }}>
      {films.map((f) => {
        const title = tt(f.title[0], f.title[1]);
        const page = ko ? f.page[0] : f.page[1];
        return (
          <section key={f.key} style={{ marginBottom: 40 }}>
            <h2 className="serif" style={{ fontSize: "1.25rem", fontWeight: 800, margin: "0 0 12px", wordBreak: "keep-all" }}>{title}</h2>
            <div className="book-films">
              {(["h", "v"] as const).map((o) => (
                <figure key={o} className={`book-film-${o}`}>
                  <video key={l} controls playsInline preload="none"
                    poster={`/book-films/${f.key}_${l}_${o}.jpg`} src={`/book-films/${f.key}_${l}_${o}.mp4`}
                    aria-label={`${title} · ${o === "h" ? tt("가로 영상", "Full film") : tt("쇼츠", "Short")}`}
                    onPlay={(e) => document.querySelectorAll("video").forEach((v) => { if (v !== e.currentTarget) v.pause(); })} />
                  <figcaption>{o === "h" ? tt("가로 영상", "Full film") : tt("쇼츠", "Short")}</figcaption>
                  <div style={{ marginTop: 6 }}><ShareFilm path={`/book/${slug}`} title={title} src={`/book-films/${f.key}_${l}_${o}.mp4`} tail={`${ko ? "『한글정음』" : "HANGUL, The Cosmic Philosophy"}\n#한글정음 #한글 #hangul`} /></div>
                </figure>
              ))}
            </div>
            <ul style={{ listStyle: "disc", margin: "14px 0 0", paddingInlineStart: "1.2em", lineHeight: 1.75, wordBreak: "keep-all" }}>
              {f.points.map((p) => <li key={p[0]}>{tt(p[0], p[1])}</li>)}
            </ul>
            <p style={{ margin: "8px 0 0", fontSize: "0.9rem" }}>
              <Link style={{ color: "var(--accent)" }} href={`/book/read/${l}?page=${page}`}>{tt(`책 ${page}쪽부터 보기`, `Read from page ${page} of the book`)}</Link>
            </p>
          </section>
        );
      })}
    </div>
  );
}

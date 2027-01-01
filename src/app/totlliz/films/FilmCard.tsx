"use client";

import Link from "next/link";
import ShareFilm from "@/components/ShareFilm";
import { clock, type Film } from "@/lib/films";
import { useLang } from "@/lib/i18n";

/** A film with its name, length and share button. The film is fetched only when it is played. */
export default function FilmCard({ film, large = false }: { film: Film; large?: boolean }) {
  const { tt } = useLang();
  const title = tt(...film.title), src = `/totlliz/film/${film.file}.mp4`;
  return (
    <figure style={{ margin: large ? "0 auto" : 0, minWidth: 0, maxWidth: large && film.tall ? 400 : undefined }}>
      <video controls playsInline preload="none" poster={src.replace(".mp4", ".jpg")} src={src} aria-label={title}
        onPlay={(e) => document.querySelectorAll("video").forEach((v) => { if (v !== e.currentTarget) v.pause(); })}
        style={{ display: "block", width: "100%", aspectRatio: film.tall ? "9 / 16" : "16 / 9", borderRadius: 14, border: "1px solid var(--line)", background: "#fff" }} />
      <figcaption style={{ marginTop: 8, wordBreak: "keep-all" }}>
        {!large && <Link href={`/totlliz/films/${film.id}`} style={{ fontWeight: 700 }}>{title}</Link>}
        <span style={{ color: "var(--ink-soft)", fontSize: "0.88rem" }}>{!large && " · "}{clock(film.sec)}</span>
        <div style={{ marginTop: 6 }}><ShareFilm path={`/totlliz/films/${film.id}`} title={title} src={src} /></div>
      </figcaption>
    </figure>
  );
}

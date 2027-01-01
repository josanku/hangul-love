"use client";

import Link from "next/link";
import { FILMS } from "@/lib/films";
import { useLang } from "@/lib/i18n";
import SubNav from "../../SubNav";
import FilmCard from "../FilmCard";

/** The page a shared film link opens: the film first, then ways to go on. */
export default function OneFilm({ id }: { id: string }) {
  const { tt } = useLang();
  const film = FILMS.find((x) => x.id === id)!;
  return (
    <>
      <SubNav here="films" />
      <div className="container" style={{ maxWidth: 900, paddingTop: 12, paddingBottom: 48 }}>
        <h1 className="serif" style={{ fontSize: "clamp(1.5rem, 4.6vw, 2.1rem)", fontWeight: 800, lineHeight: 1.3, margin: "0 0 6px", wordBreak: "keep-all" }}>{tt(...film.title)}</h1>
        <p style={{ margin: "0 0 16px", color: "var(--ink-soft)", wordBreak: "keep-all" }}>{tt(...film.about)}</p>
        <FilmCard film={film} large />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 24 }}>
          <Link href="/totlliz" className="btn btn-primary">{tt("나도 써 보기", "Write your own")}</Link>
          <Link href="/totlliz/films" className="btn btn-ghost">{tt("영상 모두 보기", "All films")}</Link>
        </div>
      </div>
    </>
  );
}

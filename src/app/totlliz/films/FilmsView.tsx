"use client";

import { FILMS } from "@/lib/films";
import { useLang } from "@/lib/i18n";
import SubNav from "../SubNav";
import FilmCard from "./FilmCard";

const h1 = { fontSize: "clamp(1.7rem, 5vw, 2.4rem)", fontWeight: 800, lineHeight: 1.25, margin: "0 0 8px", wordBreak: "keep-all" } as const;
const h2 = { fontSize: "1.4rem", fontWeight: 800, margin: "36px 0 14px" } as const;

export default function FilmsView() {
  const { tt } = useLang();
  return (
    <>
      <SubNav here="films" />
      <div className="container" style={{ paddingTop: 12, paddingBottom: 48 }}>
        <h1 className="serif" style={h1}>{tt("토틀리즈 영상", "TOTL LIZ films")}</h1>
        <p style={{ margin: 0, maxWidth: 680, color: "var(--ink-soft)", wordBreak: "keep-all" }}>{tt("마음에 드는 영상을 골라 보고, 공유하기를 눌러 보내세요. 링크로도, 영상 파일로도 보낼 수 있습니다.", "Pick a film and press Share. You can send a link or the film itself.")}</p>
        <h2 className="serif" style={h2}>{tt("쇼츠", "Shorts")}</h2>
        <div style={{ display: "grid", gap: "26px 16px", gridTemplateColumns: "repeat(auto-fill, minmax(min(200px, 45%), 1fr))" }}>{FILMS.filter((x) => x.tall).map((x) => <FilmCard key={x.id} film={x} />)}</div>
        <h2 className="serif" style={h2}>{tt("긴 영상과 가로 영상", "Longer and wide films")}</h2>
        <div style={{ display: "grid", gap: "26px 16px", gridTemplateColumns: "repeat(auto-fill, minmax(min(340px, 100%), 1fr))" }}>{FILMS.filter((x) => !x.tall).map((x) => <FilmCard key={x.id} film={x} />)}</div>
      </div>
    </>
  );
}

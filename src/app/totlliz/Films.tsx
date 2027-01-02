"use client";

import Link from "next/link";
import ShareFilm from "@/components/ShareFilm";
import { FILMS, filmOf } from "@/lib/films";
import { useLang } from "@/lib/i18n";
import FilmCard from "./films/FilmCard";

/** Under a film: its own share button, sending the address of that film. */
function Share({ file }: { file: string }) {
  const { tt } = useLang();
  const f = filmOf(file);
  return f ? <div style={{ marginTop: 8 }}><ShareFilm path={`/totlliz/films/${f.id}`} title={tt(...f.title)} src={`/totlliz/film/${file}.mp4`} /></div> : null;
}

const pauseOthers = (me: HTMLVideoElement) => document.querySelectorAll("video").forEach((v) => { if (v !== me) v.pause(); });

/** The one-minute introduction, landscape. */
export function IntroFilm() {
  const { tt } = useLang();
  return (
    <><video controls playsInline preload="none" poster="/totlliz/film/intro.jpg" src="/totlliz/film/intro.mp4" aria-label={tt("토틀리즈 한글 소개 영상", "A film about TOTL LIZ")}
      onPlay={(e) => pauseOthers(e.currentTarget)}
      style={{ display: "block", width: "100%", aspectRatio: "16 / 9", borderRadius: 14, border: "1px solid var(--line)", background: "#fff" }} /><Share file="intro" /></>
  );
}

/** Why no two are alike, 50 seconds, in the visitor's language. */
export function OnlyFilm() {
  const { ko, tt } = useLang();
  const file = ko ? "only-ko" : "only-en";
  return (
    <><video key={file} controls playsInline preload="none" poster={`/totlliz/film/${file}.jpg`} src={`/totlliz/film/${file}.mp4`} aria-label={tt("세상에 하나뿐인 글자", "A letter like no other")}
      onPlay={(e) => pauseOthers(e.currentTarget)}
      style={{ ...film, aspectRatio: "16 / 9" }} /><Share file={file} /></>
  );
}

const film = { display: "block", width: "100%", borderRadius: 14, border: "1px solid var(--line)", background: "#fff" } as const;

/** One film in two shapes: tall for phones and wide for computers. */
function Pair({ name, tall, wide }: { name: string; tall: string; wide: string }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start", maxWidth: 900 }}>
      {(["tall", "wide"] as const).map((k) => (
        <div key={k} style={{ minWidth: 0, flex: k === "tall" ? "0 1 230px" : "1 1 300px" }}>
        <video controls playsInline preload="none" poster={`/totlliz/film/${name}-${k}.jpg`} src={`/totlliz/film/${name}-${k}.mp4`} onPlay={(e) => pauseOthers(e.currentTarget)}
          aria-label={k === "tall" ? tall : wide}
          style={{ ...film, aspectRatio: k === "tall" ? "9 / 16" : "16 / 9" }} />
        <Share file={`${name}-${k}`} />
        </div>
      ))}
    </div>
  );
}

/** New Year greetings of 2027. */
export function NewYearFilms() {
  const { tt } = useLang();
  return <Pair name="newyear" tall={tt("새해 인사 세로 영상", "New Year film, tall")} wide={tt("새해 인사 가로 영상", "New Year film, wide")} />;
}

/** Korean words of the Oxford English Dictionary. */
export function OedFilms() {
  const { tt } = useLang();
  return <Pair name="oed" tall={tt("옥스퍼드 사전 속 한국말 세로 영상", "Korean words in the Oxford dictionary, tall film")} wide={tt("옥스퍼드 사전 속 한국말 가로 영상", "Korean words in the Oxford dictionary, wide film")} />;
}

const IDOLS = [["bts", "방탄소년단", "BTS"], ["blackpink", "블랙핑크", "BLACKPINK"], ["straykids", "스트레이 키즈", "Stray Kids"], ["newjeans", "뉴진스", "NewJeans"]] as const;
/** New Year wishes from fans. Team names stay as they are in every language. */
export function IdolFilms() {
  const { ko } = useLang();
  return (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(min(180px, 45%), 1fr))", maxWidth: 900 }}>
      {IDOLS.map(([id, hangul, latin]) => (
        <figure key={id} style={{ margin: 0 }}>
          <video controls playsInline preload="none" poster={`/totlliz/film/idol-${id}.jpg`} src={`/totlliz/film/idol-${id}.mp4`} aria-label={ko ? hangul : latin}
            onPlay={(e) => pauseOthers(e.currentTarget)} style={{ ...film, aspectRatio: "9 / 16" }} />
          <figcaption style={{ marginTop: 6, fontWeight: 600 }}>{ko ? hangul : latin}</figcaption>
          <Share file={`idol-${id}`} />
        </figure>
      ))}
    </div>
  );
}

/** The newest shorts on the main page, and the way to the rest. */
export default function Films() {
  const { tt } = useLang();
  return (
    <>
      <div style={{ display: "grid", gap: "20px 16px", gridTemplateColumns: "repeat(auto-fill, minmax(min(200px, 45%), 1fr))", maxWidth: 900 }}>
        {FILMS.filter((f) => f.tall).slice(0, 4).map((f) => <FilmCard key={f.id} film={f} />)}
      </div>
      <Link href="/totlliz/films" className="btn btn-ghost" style={{ marginTop: 18 }}>{tt("영상 모두 보기", "All films")}</Link>
    </>
  );
}

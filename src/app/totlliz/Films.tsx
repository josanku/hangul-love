"use client";

import { useLang } from "@/lib/i18n";

/** Short vertical films. Nothing but the poster is loaded until the visitor presses play. */
const FILMS: { n: 1 | 2 | 3; name: [string, string] }[] = [
  { n: 1, name: ["이 영어, 읽히나요?", "Can you read this English?"] },
  { n: 2, name: ["T 하나를 돌리면", "Turn a single T"] },
  { n: 3, name: ["영어로 쓴 새해 인사", "New Year wishes in English letters"] },
];

const pauseOthers = (me: HTMLVideoElement) => document.querySelectorAll("video").forEach((v) => { if (v !== me) v.pause(); });

/** The one-minute introduction, landscape. */
export function IntroFilm() {
  const { tt } = useLang();
  return (
    <video controls playsInline preload="none" poster="/totlliz/film/intro.jpg" src="/totlliz/film/intro.mp4" aria-label={tt("토틀리즈 한글 소개 영상", "A film about TOTL LIZ")}
      onPlay={(e) => pauseOthers(e.currentTarget)}
      style={{ display: "block", width: "100%", aspectRatio: "16 / 9", borderRadius: 14, border: "1px solid var(--line)", background: "#fff" }} />
  );
}

/** New Year greetings of 2027, tall for phones and wide for computers. */
export function NewYearFilms() {
  const { tt } = useLang();
  const film = { display: "block", width: "100%", borderRadius: 14, border: "1px solid var(--line)", background: "#fff" } as const;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "flex-start", maxWidth: 900 }}>
      {(["tall", "wide"] as const).map((k) => (
        <video key={k} controls playsInline preload="none" poster={`/totlliz/film/newyear-${k}.jpg`} src={`/totlliz/film/newyear-${k}.mp4`} onPlay={(e) => pauseOthers(e.currentTarget)}
          aria-label={k === "tall" ? tt("새해 인사 세로 영상", "New Year film, tall") : tt("새해 인사 가로 영상", "New Year film, wide")}
          style={{ ...film, aspectRatio: k === "tall" ? "9 / 16" : "16 / 9", flex: k === "tall" ? "0 1 230px" : "1 1 300px" }} />
      ))}
    </div>
  );
}

export default function Films() {
  const { tt } = useLang();
  return (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: `repeat(auto-fill, minmax(min(200px, 45%), 1fr))`, maxWidth: 820 }}>
      {FILMS.map((f) => (
        <figure key={f.n} style={{ margin: 0 }}>
          <video controls playsInline preload="none" poster={`/totlliz/film/short${f.n}.jpg`} src={`/totlliz/film/short${f.n}.mp4`} aria-label={tt(...f.name)}
            onPlay={(e) => pauseOthers(e.currentTarget)}
            style={{ display: "block", width: "100%", aspectRatio: "9 / 16", borderRadius: 14, border: "1px solid var(--line)", background: "#fff" }} />
          <figcaption style={{ marginTop: 6, fontWeight: 600, wordBreak: "keep-all" }}>{tt(...f.name)}</figcaption>
        </figure>
      ))}
    </div>
  );
}

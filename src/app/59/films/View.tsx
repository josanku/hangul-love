"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore, type ReactNode } from "react";
import ShareFilm from "@/components/ShareFilm";
import { front59, stay } from "@/lib/enPath";
import { useLang } from "@/lib/i18n";
import Glance from "./Glance";
import { EARTH, Jamo, PERSON, Shape, SKY } from "./letters";

const h2 = { fontSize: "clamp(1.35rem, 4vw, 1.8rem)", fontWeight: 800, lineHeight: 1.3, margin: "0 0 8px", wordBreak: "keep-all" } as const;
const soft = { margin: "0 0 16px", maxWidth: 680, color: "var(--ink-soft)", wordBreak: "keep-all" } as const;
// The drawings keep the book's white page in dark mode too, so its colors stay true.
const sheet = { background: "#fff", color: "#111", border: "1px solid var(--line)", borderRadius: 14, padding: "20px 14px" } as const;
const line = { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "18px clamp(14px, 4vw, 36px)" } as const;

const GROW = ["ㅇㅎ", "ㅅㅈㅊ", "ㅁㅂㅍ", "ㄴㄷㅌㄹ", "ㄱㅋ"];
const MOVE = ["ㆍ", "ㅣㅏㅓㅑㅕ", "ㅡㅗㅜㅛㅠ"];
const FIVE = ["ㅇㅅㅁㅂㅍ", "ㅎㅈㄴㄷㅌ", "ㆍㅊㄱㅋㄹ", "ㅣㅏㅓㅑㅕ", "ㅡㅗㅜㅛㅠ"];
const BLOCKS: [string, string, string][] = [["ㄱㅏ", "가", "ga"], ["ㄱㅗ", "고", "go"], ["ㄱㅏㅇ", "강", "gang"], ["ㅎㅏㄴ", "한", "han"], ["ㄱㅡㄹ", "글", "geul"]];

/** Each shape and the letter it turns into, always three side by side. */
function Turn({ to }: { to: string }) {
  return (
    <div style={{ ...sheet, display: "flex", justifyContent: "center", gap: "clamp(28px, 10vw, 80px)" }}>
      {[...to].map((k, i) => <span key={k} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}><Shape i={i} size={56} /><span aria-hidden="true" style={{ color: "#888", fontSize: "1.3rem", lineHeight: 1 }}>↓</span><Jamo k={k} size={56} /></span>)}
    </div>
  );
}
const Arrow = () => <span aria-hidden="true" style={{ color: "#888", fontSize: "1.3rem" }}>→</span>;

function Part({ id, t, d, children }: { id?: string; t: string; d?: string; children: ReactNode }) {
  return (
    <section id={id} style={{ marginTop: 48, scrollMarginTop: 80 }}>
      <h2 className="serif" style={h2}>{t}</h2>
      {d && <p style={soft}>{d}</p>}
      {children}
    </section>
  );
}

const never = () => () => {};
/** Chosen once, when the page opens: turning the phone must not swap a film that is playing. */
const usePhone = () => useSyncExternalStore(never, () => matchMedia("(max-width: 640px)").matches, () => false);

/** From a film straight to its own test on the 59한글 page. */
function Tests({ read, test }: { read: string; test?: string }) {
  const { lang, tt } = useLang();
  const at = front59(lang), look = { padding: "0.4em 0.9em", fontSize: "0.92rem" } as const;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 12 }}>
      <a href={`${at}#read=${read}`} className="btn btn-ghost" style={look}>{tt("소리 내어 읽기 시험", "Read-aloud test")}</a>
      {test && <a href={`${at}#test=${test}`} className="btn btn-ghost" style={look}>{tt("뜻 맞히기 시험", "Meaning test")}</a>}
    </div>
  );
}

function Film({ name, label, tall = false, at = "", tail }: { name: string; label: string; tall?: boolean; /** Part of the page a shared link opens, such as #songs */ at?: string; tail?: string }) {
  const { tt } = useLang();
  return (
    <div style={{ minWidth: 0 }}>
    <video key={name} controls playsInline preload="none" poster={`/59/${name}.jpg`} src={`/59/${name}.mp4`} aria-label={label}
      onPlay={(e) => document.querySelectorAll("video").forEach((v) => { if (v !== e.currentTarget) v.pause(); })}
      style={{ display: "block", width: "100%", minWidth: 0, aspectRatio: tall ? "9 / 16" : "16 / 9", borderRadius: 14, border: "1px solid var(--line)", background: "#fff" }} />
    <div style={{ marginTop: 8 }}><ShareFilm path={`/59/films${at}`} title={label.replace(/\s*\([^)]*\)$/, "")} src={`/59/${name}.mp4`} tail={tail ?? `${tt("59초 한글", "Hangul in 59 seconds")}\n#59초한글 #한글 #hangul`} /></div>
    </div>
  );
}

/** Words heard in songs, song by song under each artist. The names only say which song it is: no logos, photos, lyrics or offers beside them. */
const SONGS: { artist: [string, string]; songs: { file: string; /** Its name in the tests: #read= and #test= */ test: string; name: [string, string]; year: number; wide: string; tall: string }[] }[] = [
  { artist: ["트레저", "TREASURE"], songs: [{ file: "song-treasure-nallina", test: "nanrina", name: ["난리나", "NALLY-NA"], year: 2026, wide: "2:17", tall: "0:38" }] },
  { artist: ["코르티스", "CORTIS"], songs: [{ file: "song-cortis-redred", test: "redred", name: ["REDRED", "REDRED"], year: 2026, wide: "2:25", tall: "0:40" }] },
];
/** Short phrases heard in a drama or a film (on: where it ran, empty for a film), each with its source on screen. No photos or logos here either. */
const DRAMAS: { file: string; test: string; on: string; name: [string, string]; year: number; wide: string; tall: string }[] = [
  { file: "drama-parasite", test: "parasite", on: "", name: ["기생충", "Parasite"], year: 2019, wide: "3:18", tall: "0:54" },
  { file: "drama-agentkim", test: "agentkim", on: "SBS", name: ["김부장", "Agent Kim Reactivated"], year: 2026, wide: "3:03", tall: "0:49" },
  { file: "drama-tantara", test: "tantara", on: "Netflix", name: ["천천히 강렬하게", "Tantara"], year: 2026, wide: "3:14", tall: "0:53" },
];

/** From circle, triangle and square to reading a syllable, in the order the author gave. */
export default function View() {
  const { ko, lang, tt } = useLang();
  const phone = usePhone();
  const here = usePathname() ?? "/";
  const book = ko ? "『한글정음』" : "HANGUL, The Cosmic Philosophy";
  const pages: [n: string, koPage: number, enPage: number, title: string][] = [
    ["01", 361, 407, tt("동그라미, 세모, 네모", "Circle, triangle, square")],
    ["02", 359, 405, tt("원세네에서 ᄋᆞ시므로", "From three shapes to AhSiMeu")],
    ["03", 357, 403, tt("모양에서 글자까지", "From shapes to letters")],
    ["04", 102, 117, tt("홀소리 만드는 법", "How the vowels are made")],
    ["08", 362, 404, tt("세 갈래 정리표", "Three families of letters")],
    ["09", 363, 408, tt("5×5 원세네 한글표", "The 5×5 Hangul chart")],
    ["10", 367, 412, tt("닿소리와 홀소리가 만나는 한눈표", "The whole chart at a glance")],
    ["07", 184, 213, tt("모아쓰기", "Building a syllable")],
    ["12", 261, 303, "0 1 2"],
  ];
  return (
    <div className="container" style={{ maxWidth: 960, paddingTop: 32, paddingBottom: 24 }}>
      <h1 className="serif" style={{ fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 800, lineHeight: 1.15, margin: "0 0 10px" }}>{tt("59초 한글 영상과 한글표", "Hangul in 59 seconds: films and charts")}</h1>
      <p style={soft}>{tt("동그라미, 세모, 네모. 오징어 게임에서 많이 보셨지요? 이 셋에서 한글이 모두 나옵니다.", "Circle, triangle, square. You know them from Squid Game. All of Hangul grows from these three.")}</p>
      <h2 className="serif" style={h2}>{tt("1편 한글의 짜임 · 59초", "Part 1. How Hangul works · 59 sec")}</h2>
      <Film name={`fast-${ko ? "ko" : "en"}-${phone ? "tall" : "wide"}`} tall={phone} label={tt("59초 영상, 동그라미 세모 네모에서 한글까지 (한국어 자막, 소리 있음)", "59-second film: from circle, triangle and square to Hangul (English captions, with sound)")} />
      <p style={{ margin: "10px 0 0", color: "var(--ink-soft)", fontSize: "0.9rem" }}>{tt("소리가 나옵니다.", "With sound.")}</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 14 }}>
        <a href="#slow" className="btn btn-primary">{tt("천천히 보기 · 2분 32초", "Watch it slowly · 2 min 32 s")}</a>
        <a href={front59(lang)} className="btn btn-ghost">{tt("59한글 놀이", "Play 59 Hangul")}</a>
        <Link href={stay(here, "/59/about")} className="btn btn-ghost">{tt("59한글 소개", "About 59 Hangul")}</Link>
      </div>
      <div style={{ display: "grid", gap: "30px 18px", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", marginTop: 34 }}>
        {([
          ["birth", tt("한글이 자라나는 차례 · 59초", "How Hangul grows · 59 sec"), tt("하늘, 사람, 땅에서 시작해 한글이 나오는 차례를 말로 들으며 봅니다.", "Sky, person, earth: watch every letter grow, with a spoken guide.")],
          ["read", tt("2편 읽기 연습 · 2분 39초", "Part 2. Reading practice · 2 min 39 sec"), tt("낱말을 먼저 읽어 보세요. 잠시 뒤 답이 나옵니다.", "Read each word out loud, then check the answer.")],
          ["along", tt("3편 따라 읽기 · 59초", "Part 3. Read along · 59 sec"), tt("낱말 서른 개를 쉬지 않고 읽습니다.", "30 words, no stopping.")],
          ["street", tt("4편 거리에서 한글 찾기 · 59초", "Part 4. Hangul hiding in the street · 59 sec"), tt("거리에서 만나는 모양 속에 한글 낱자가 숨어 있습니다.", "Hangul letters are hiding in the shapes of the street.")],
          ["words59", tt("낱말 쉰아홉 · 4분 54초", "59 words · 4 min 54 sec"), tt("모든 닿소리와 홀소리가 들어간 낱말을 되풀이해 읽습니다.", "Practice every basic letter, slowly first, then 59 words in 59 seconds.")],
        ] as const).map(([name, title, about]) => (
          <section key={name}>
            <h2 className="serif" style={{ ...h2, fontSize: "1.3rem" }}>{title}</h2>
            <Film name={`${name}-${ko ? "ko" : "en"}-${phone && name !== "birth" ? "tall" : "wide"}`} tall={phone && name !== "birth"} label={title} />
            <p style={{ ...soft, margin: "10px 0 0" }}>{about}</p>
            {(name === "along" || name === "words59") && <Tests read={name} />}
          </section>
        ))}
      </div>

      <Part id="arirang" t={tt("아리랑으로 한글 깨우치기", "Read Hangul with Arirang")} d={tt("낱자 넷이면 아리랑을 읽습니다. 한 줄씩 부르며 읽어 보세요.", "Four letters are enough to read “Arirang”. Learn line by line, then sing.")}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "26px 18px", alignItems: "flex-start" }}>
          {/* The short one is tall only: first on a phone, second on a computer */}
          {(phone ? [true, false] : [false, true]).map((short) => (
            <section key={String(short)} style={{ minWidth: 0, flex: phone ? "1 1 100%" : short ? "0 1 220px" : "1 1 440px" }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>{short ? tt("짧은 판 · 56초", "Short · 56 sec") : tt("긴 판 · 3분 32초", "Full lesson · 3 min 32 sec")}</h3>
              <Film name={`arirang-${short ? "short-" : ""}${ko ? "ko" : "en"}-${short || phone ? "tall" : "wide"}`} tall={short || phone} at="#arirang" tail="#아리랑 #한글 #hangul" label={tt("아리랑으로 한글 깨우치기", "Read Hangul with Arirang")} />
            </section>
          ))}
        </div>
        <p style={{ ...soft, margin: "14px 0", fontSize: "0.9rem" }}>{tt("아티스트, 소속사와 관계없는 영상입니다.", "Not affiliated with any artist or agency.")}</p>
        <Tests read="ari" />
        <p style={{ margin: "12px 0 0" }}><a href={`${front59(lang)}#ari`} className="btn btn-ghost">{tt("아리랑을 한 줄씩 읽는 놀이", "Play Arirang, line by line")}</a></p>
      </Part>

      <Part id="songs" t={tt("노래 속 한글", "Hangul in K-pop")} d={tt("노래에 나오는 낱말로 한글을 읽습니다.", "Learn to read Hangul with words you hear in songs.")}>
        <div style={{ display: "grid", gap: "30px 18px", gridTemplateColumns: "repeat(auto-fill, minmax(min(340px, 100%), 1fr))" }}>
        {SONGS.map(({ artist, songs }) => (
          <section key={artist[1]} style={{ minWidth: 0 }}>
            <h3 style={{ margin: "0 0 10px", fontSize: "1.15rem" }}>{ko ? artist[0] : artist[1]}</h3>
            <div style={{ display: "grid", gap: 26 }}>
              {songs.map((s) => (
                <div key={s.file}>
                  <h4 style={{ margin: "0 0 8px", fontSize: "1.05rem" }}>{tt("〈{song}〉 속 낱말", "Words in “{song}”", { song: s.name[ko ? 0 : 1] })} · {phone ? s.tall : s.wide}</h4>
                  <Film name={`${s.file}-${ko ? "ko" : "en"}-${phone ? "tall" : "wide"}`} tall={phone} at="#songs" tail="#한글 #hangul" label={ko ? `노래 속 한글: 〈${s.name[0]}〉 속 낱말` : `Hangul in K-pop: words in “${s.name[1]}”`} />
                  <p style={{ ...soft, margin: "10px 0 0" }}>{tt("{artist} 노래 〈{song}〉({year})에 나오는 낱말입니다.", "Words that appear in “{song}” ({year}) by {artist}.", { artist: artist[ko ? 0 : 1], song: s.name[ko ? 0 : 1], year: s.year })}</p>
                  <Tests read={s.test} test={s.test} />
                </div>
              ))}
            </div>
          </section>
        ))}
        </div>
        <p style={{ ...soft, margin: "14px 0", fontSize: "0.9rem" }}>{tt("아티스트, 소속사와 관계없는 한글 학습 영상입니다.", "Hangul lessons, not affiliated with the artists or their labels.")}</p>
        <a href={`${front59(lang)}#test`} className="btn btn-ghost">{tt("가수와 노래를 골라 읽기 시험 보기", "Pick an artist or a song and test your reading")}</a>
      </Part>

      <Part id="dramas" t={tt("드라마와 영화 말로 한글 익히기", "Hangul from K-drama and movie lines")} d={tt("드라마와 영화에 나온 짧은 말을 이야기를 따라가며 읽습니다.", "Follow the story and read short lines from K-dramas and films.")}>
        <div style={{ display: "grid", gap: "30px 18px", gridTemplateColumns: "repeat(auto-fill, minmax(min(340px, 100%), 1fr))" }}>
          {DRAMAS.map((s) => (
            <section key={s.file} style={{ minWidth: 0 }}>
              <h3 style={{ margin: "0 0 8px", fontSize: "1.15rem" }}>{ko ? s.name[0] : s.name[1]} · {phone ? s.tall : s.wide}</h3>
              <Film name={`${s.file}-${ko ? "ko" : "en"}-${phone ? "tall" : "wide"}`} tall={phone} at="#dramas" tail="#한글 #hangul" label={ko ? `${s.on ? "드라마" : "영화"} 말로 한글 익히기: ${s.name[0]}` : `Hangul from ${s.on ? "K-drama" : "K-movie"} lines: ${s.name[1]}`} />
              <p style={{ ...soft, margin: "10px 0 0" }}>{ko ? `${s.on === "Netflix" ? "넷플릭스 시리즈" : s.on ? `${s.on} 드라마` : "영화"} 『${s.name[0]}』(${s.year})에 나온 말입니다.` : !s.on ? tt("", "Lines heard in the film “{show}” ({year}).", { show: s.name[1], year: s.year }) : tt("", "Lines heard in “{show}” ({on}, {year}).", { show: s.name[1], on: s.on, year: s.year })}</p>
              <Tests read={s.test} />
            </section>
          ))}
        </div>
        <p style={{ ...soft, margin: "14px 0", fontSize: "0.9rem" }}>{tt("드라마, 영화, 제작사, 배급사, 방송사, 넷플릭스와 관계없는 영상입니다.", "Not affiliated with these dramas and films, their producers, distributors, broadcasters or Netflix.")}</p>
        <a href={`${front59(lang)}#drama`} className="btn btn-ghost">{tt("드라마에서 자주 들리는 말 맞히기", "Play with lines you often hear in K-dramas")}</a>
      </Part>

      <Part t={tt("이 셋이 그대로 한글입니다", "They are already Korean letters")} d={tt("ㅇ은 첫소리일 때 소리가 없고, 받침일 때 ng 소리가 납니다.", "ㅇ is silent at the start of a syllable and sounds like ng at the end.")}>
        <Turn to="ㅇㅅㅁ" />
      </Part>

      <Part t={tt("네모는 ㄴ(n)과 ㄱ(g)으로 나뉩니다", "Split the square: ㄴ(n) and ㄱ(g)")}>
        <div style={{ ...sheet, ...line }}><Jamo k="ㅁ" size={60} /><Arrow /><Jamo k="ㄴ" size={60} /><Jamo k="ㄱ" size={60} /></div>
      </Part>

      <Part t={tt("선을 긋고 점을 더하면 닿소리가 됩니다", "Add a line or a dot to make the consonants")} d={tt("책에서는 이것을 덧그음과 덧점이라고 부릅니다. 다섯 글자에서 열네 글자가 나옵니다.", "Five letters grow into fourteen.")}>
        <div style={{ ...sheet, display: "grid", gap: 20, justifyContent: "center" }}>
          {GROW.map((g) => <div key={g} dir="ltr" style={{ display: "flex", alignItems: "center", gap: "clamp(8px, 3vw, 22px)" }}>{[...g].map((k, i) => <span key={k} style={{ display: "contents" }}>{i > 0 && <Arrow />}<Jamo k={k} /></span>)}</div>)}
        </div>
      </Part>

      <Part t={tt("같은 세 도형에서 홀소리도 나옵니다", "The same shapes give the vowels")} d={tt("동그라미에서 점 ㆍ, 세모에서 선 ㅣ, 네모에서 선 ㅡ가 나옵니다. 점 ㆍ는 지금은 쓰지 않는 옛글자 하늘아(arae-a)입니다.", "The circle gives a dot ㆍ, the triangle an upright line ㅣ, the square a flat line ㅡ. The dot is an old letter called arae-a, no longer used today.")}>
        <Turn to="ㆍㅣㅡ" />
        <h3 style={{ margin: "26px 0 8px", fontSize: "1.1rem", wordBreak: "keep-all" }}>{tt("둘을 합치면 ᄋᆞ시므(AhSiMeu)", "Put them together: ᄋᆞ시므, AhSiMeu")}</h3>
        <div dir="ltr" style={{ ...sheet, ...line }}>
          {[["ᄋᆞ", "Ah", SKY], ["시", "Si", PERSON], ["므", "Meu", EARTH]].map(([h, r, c]) => <span key={h} style={{ textAlign: "center" }}><span className="serif" style={{ display: "block", fontWeight: 700, fontSize: "3.4rem", lineHeight: 1.25, color: c }}>{h}</span><span lang="en" style={{ color: "#444" }}>{r}</span></span>)}
        </div>
        <h3 style={{ margin: "26px 0 4px", fontSize: "1.1rem", wordBreak: "keep-all" }}>{tt("점이 움직이면 소리가 바뀝니다", "Move the dot and the sound changes")}</h3>
        <p style={soft}>{tt("점이 오른쪽이면 ㅏ(a), 왼쪽이면 ㅓ(eo), 위면 ㅗ(o), 아래면 ㅜ(u)입니다. 점이 하나 더 붙으면 ㅑ(ya), ㅕ(yeo), ㅛ(yo), ㅠ(yu)가 됩니다.", "Right is ㅏ(a), left is ㅓ(eo), above is ㅗ(o), below is ㅜ(u). A second dot adds a y sound: ㅑ(ya), ㅕ(yeo), ㅛ(yo), ㅠ(yu).")}</p>
        <div style={{ ...sheet, display: "grid", gap: 20, justifyContent: "center" }}>
          {MOVE.slice(1).map((g) => <div key={g} dir="ltr" style={{ display: "flex", gap: "clamp(14px, 4vw, 30px)" }}>{[...g].map((k) => <Jamo key={k} k={k} />)}</div>)}
        </div>
      </Part>

      <Part t={tt("이게 다입니다, 5×5 한글표", "That is all of it: the 5×5 chart")}>
        <div dir="ltr" style={{ ...sheet, maxWidth: 520, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "22px 6px", justifyItems: "center" }}>{FIVE.flatMap((r) => [...r]).map((k) => <Jamo key={k} k={k} />)}</div>
      </Part>

      <Part t={tt("차례대로 읽어 보세요", "Now read them in order")} d={tt("위는 닿소리, 아래는 홀소리입니다.", "Consonants first, vowels below.")}>
        <div dir="ltr" style={{ ...sheet, display: "grid", gap: 24 }}>
          {[GROW, MOVE].map((row, i) => <div key={i} style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "16px 24px" }}>{row.map((g) => <span key={g} style={{ display: "inline-flex", gap: 12 }}>{[...g].map((k) => <Jamo key={k} k={k} size={30} />)}</span>)}</div>)}
        </div>
      </Part>

      <Part t={tt("묶으면 글자가 됩니다", "Stack them into a syllable")} d={tt("닿소리와 홀소리를 옆이나 아래로 붙이고, 그 밑에 받침을 놓습니다. 한(han)과 글(geul)을 모으면 한글입니다.", "Put the vowel beside or below the consonant, then a final consonant underneath. 한(han) and 글(geul) make 한글, Hangul.")}>
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(min(250px, 100%), 1fr))" }}>
          {BLOCKS.map(([parts, h, r]) => (
            <div key={h} dir="ltr" style={{ ...sheet, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
              {[...parts].map((k) => <Jamo key={k} k={k} size={30} />)}<Arrow />
              <span style={{ textAlign: "center" }}><span className="serif" style={{ display: "block", fontWeight: 700, fontSize: "2.8rem", lineHeight: 1.2 }}>{h}</span><span lang="en" style={{ color: "#444" }}>{r}</span></span>
            </div>
          ))}
        </div>
      </Part>

      <Part t={tt("만나는 곳을 읽습니다, 한눈표", "Pick a row and a column")} d={tt("글자를 눌러 보세요. 미(mi)와 소(so)를 찾으면 미소(miso)입니다.", "Tap any syllable. Find 미(mi) and 소(so), and you can read 미소(miso), a smile.")}>
        <Glance />
      </Part>

      <Part id="slow" t={tt("천천히 보기", "Watch it slowly")} d={tt("맨 위의 영상과 같은 차례를 2분 32초 동안 천천히 보여 줍니다. 소리가 나옵니다.", "The same lesson as the film at the top, at an easier pace: 2 min 32 s, with sound.")}>
        <Film name={`shapes-${ko ? "ko" : "en"}-${phone ? "tall" : "wide"}`} tall={phone} label={tt("동그라미 세모 네모에서 한글까지 (한국어 자막, 소리 있음)", "From circle, triangle and square to Hangul (English captions, with sound)")} />
      </Part>

      <Part id="films" t={tt("다른 59초 영상", "More 59-second films")} d={tt("앞의 영상은 소리 없이 홀소리의 짝을 찾고, 뒤의 영상은 소리와 함께 미소(miso)를 읽습니다.", "The first is silent: find the pairs of vowels. The second has sound and reads 미소(miso).")}>
        <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))" }}>
          <Film name="vowels59" label={tt("59초 한글, 홀소리의 짝 (소리 없음, 영어 자막)", "Hangul in 59 seconds: pairs of vowels (silent, English captions)")} />
          <Film name="miso59" label={tt("59초 한글, 미소 읽기 (영어 자막, 소리 있음)", "Hangul in 59 seconds: reading 미소 (English captions, with sound)")} />
        </div>
      </Part>

      <Part t={tt("책 속의 그림과 표", "Charts from the book")} d={tt("다 읽으셨다면 이제 뜻을 더해 보세요. 동그라미는 하늘, 세모는 사람, 네모는 땅입니다. 그림을 누르면 크게 보입니다.", "Now that you can read, here is the meaning: the circle is heaven, the triangle is the human, the square is earth. Tap a picture to enlarge it.")}>
        <div style={{ display: "grid", gap: 14, gridTemplateColumns: "repeat(auto-fill, minmax(min(260px, 100%), 1fr))" }}>
          {pages.map(([n, k, e, t]) => {
            const src = `/59/book/${ko ? "ko" : "en"}${n}.jpg`;
            return (
              <figure key={n} className="card" style={{ margin: 0, padding: 0, overflow: "hidden" }}>
                <a href={src} target="_blank" rel="noopener" style={{ display: "block", background: "#fff" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt={t} loading="lazy" style={{ display: "block", width: "100%", height: 300, objectFit: "contain" }} />
                </a>
                <figcaption style={{ padding: "10px 14px", fontSize: "0.9rem", wordBreak: "keep-all" }}>{t}<br /><span style={{ color: "var(--ink-soft)" }}>{book} {ko ? `${k}쪽` : `p. ${e}`}</span></figcaption>
              </figure>
            );
          })}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 20 }}>
          <Link href="/learn" className="btn btn-primary">{tt("자모 조합기로 글자 쌓기", "Build syllables yourself")}</Link>
          <Link href="/book/ashimeu" className="btn btn-ghost">{tt("책에서 더 읽기 · ᄋᆞ시므 AhSiMeu", "Read more in the book · AhSiMeu")}</Link>
          <Link href="/totlliz/words" className="btn btn-ghost">{tt("인기 한국 단어 쓰기", "Popular Korean words")}</Link>
        </div>
      </Part>
      <p style={{ margin: "36px 0 0", color: "var(--ink-soft)", fontSize: "0.9rem" }}>『한글정음』 조산구 · @josanku</p>
    </div>
  );
}

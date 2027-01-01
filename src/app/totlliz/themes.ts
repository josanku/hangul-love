/** Settings of the drawing tool; anything left out keeps its first-screen value. `pick` is the part of `text` selected for editing. */
export type Look = { text: string; pick?: [number, number]; font?: string; lay?: number; col?: number; oh?: number; ohw?: number; tri?: number; sq?: number; ink?: string; same?: boolean; fl?: number };
/** A sample as the tool writes it: `f` is the font's name, the rest are the tool's own settings. */
export type Sample = { f: string; lay?: number; col?: number; same?: boolean; oh?: number; tri?: number; sq?: number; fl?: number; mf?: number; mx?: number; fs?: number; amt?: number; mid?: number; seed?: number; tone?: number; ink?: string; bg?: string };
type Kit = { fonts: string[]; /** Fonts before this one are Latin, the rest Hangul. */ latin: number; pal: number; cols: number; bgs: string[]; looks: Sample[]; made(): Sample };
type Tool = { text(): string; write(text: string): void; mean(s: string): void; draw(o: Look, height?: number): Promise<string>; open(o: Look, from: number, to: number, quiet?: boolean): void;
  filmMax: number; arm(): void;
  kit(): Kit; snap(o: Sample, text: string): Promise<string>; wear(o: Sample, text: string): void;
  film(o: { looks?: Look[]; caps?: string[]; by?: string; tick?: (done: number) => void; stop?: AbortSignal }): Promise<FilmFile> };
/** A short vertical film made in the visitor's own browser. `mute` when the browser could not add the sound. */
export type FilmFile = { blob: Blob; name: string; mute: boolean; sec: number };

// col: 0 root colors, 2 photo colors (no button any more), 4 by sound, 5 mixed, 6 traditional, 7 dancheong, 8 Seoul, 9 Yeouido, 10 BTS, 11 Blackpink, 12 candy, 13-25 recent palettes that bring their own background (NEW in tool.html).
// oh (circle ㅇ): 2 heart, 3 flower, 5 flowers, 6 sun, 7 taegeuk. tri (triangle ㅅ): 1 tent ... 6 mountain, 7 mixed, 8 praying hands. sq (square ㅁ): 1 gift ... 6 TV, 7 mixed, 8 dollar bill, 9 safe.
const PLAIN = { lay: 0, same: false, oh: 0 } as const;
export const STYLES: Omit<Look, "text">[] = [
  { col: 5, oh: 3 },
  { font: "Bodoni", ...PLAIN, col: 0 },
  { font: "Lobster", col: 12, oh: 2 },
  { font: "Limelight", col: 4, oh: 6 },
  { font: "Abril", col: 7, oh: 5 },
  { font: "Times", ...PLAIN, col: 0 },
];

export type Theme = "newyear" | "birthday" | "name" | "idol" | "oed" | "words" | "old";
export const THEMES: { id: Theme; href: string; ko: string; en: string; sample: Look; /** What the sample says. */ means?: string }[] = [
  { id: "newyear", href: "/totlliz/newyear", ko: "새해 인사 쓰기", en: "New Year greetings", sample: { text: "새해 복 많이 \n받으세요\n2027" }, means: "Happy New Year 2027" },
  { id: "birthday", href: "/totlliz/birthday", ko: "생일 축하 쓰기", en: "Birthday greetings", sample: { text: "생일\n축하해", font: "Cherry", col: 5, oh: 5 }, means: "Happy birthday" },
  { id: "name", href: "/totlliz/name", ko: "내 이름 쓰기", en: "Write my name", sample: { text: "하늘", ...STYLES[5] } },
  { id: "idol", href: "/totlliz/idol", ko: "나의 아이돌에게 쓰기", en: "Write to my idol", sample: { text: "우리 별\n사랑해", font: "Rye", col: 9, oh: 2 }, means: "I love you, my star" },
  { id: "oed", href: "/totlliz/oed", ko: "옥스퍼드 사전 속 한국말", en: "Korean words in the Oxford dictionary", sample: { text: "대박", ...STYLES[3] }, means: "jackpot, awesome" },
  { id: "words", href: "/totlliz/words", ko: "인기 한국 단어", en: "Popular Korean words", sample: { text: "사랑해", font: "Lobster", col: 12, oh: 2 }, means: "I love you" },
  { id: "old", href: "/totlliz/old", ko: "옛한글 쓰기", en: "Old Hangul", sample: { text: "\u1106\u119e\u1140\u119e\u11b7", ...STYLES[5] }, means: "heart, mind" },
];

export const frame = () => document.querySelector<HTMLIFrameElement>("#try iframe");
export const tool = () => (frame()?.contentWindow as (Window & { totlliz?: Tool }) | null | undefined)?.totlliz;
export async function toolReady() {
  for (let i = 0; i < 100 && !tool(); i++) await new Promise((r) => setTimeout(r, 150));
  return tool();
}
export const hit = (e: string) => navigator.sendBeacon?.("/api/totlliz/event", JSON.stringify({ e, src: sessionStorage.getItem("hl.src") }));

export function toStage(behavior: ScrollBehavior = "smooth") {
  const f = frame(), wall = f?.contentDocument?.getElementById("wall");
  if (f && wall) window.scrollTo({ top: scrollY + f.getBoundingClientRect().top + wall.offsetTop - 60, behavior });
}

// ── Names, through the public API of myhangulname.com ────────────────
export type Variant = { country: string; flag: string; options: string[]; phonetic: string; ipa: string };
export type NameResult = { variants: Variant[]; origin: string };
export const isForeign = (s: string) => /[^\s\d.,·'’\-가-힣ㄱ-ㅣ]/.test(s);

/** Throws "busy" when the limit is reached, "failed" otherwise. */
export async function toHangul(name: string, lang: string): Promise<NameResult> {
  let r: Response, d: Partial<NameResult> | null;
  try {
    r = await fetch("https://www.myhangulname.com/api/v1/transliterate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ name: name.trim(), lang }),
      signal: AbortSignal.timeout(25_000),
    });
    d = await r.json();
  } catch {
    throw new Error("failed");
  }
  if (r.status === 429 || r.status === 503) throw new Error("busy");
  const variants = (Array.isArray(d?.variants) ? d.variants : []).filter((v) => typeof v?.options?.[0] === "string");
  if (!r.ok || !variants.length) throw new Error("failed");
  return { variants, origin: typeof d?.origin === "string" ? d.origin : "" };
}
export const whyNot = (e: unknown, t: (ko: string, en: string) => string) =>
  (e as Error)?.message === "busy"
    ? t("지금 이름을 바꾸는 사람이 많습니다. 잠시 뒤 다시 하거나 한글로 직접 써 주세요.", "Too many conversions right now. Try again later, or type it in Hangul.")
    : t("한글로 바꾸지 못했습니다. 잠시 뒤 다시 눌러 주세요.", "Could not convert. Please try again later.");

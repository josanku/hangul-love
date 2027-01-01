import "server-only";
import { randomBytes } from "node:crypto";
import { K, hcount, hgetAll, hincr, hset, listPush, listRange, listRemove } from "@/lib/kv";
import { koreanDay } from "@/lib/totlliz";

// ── Where visitors come from ─────────────────────────────────────────
/** id: [label, site names, in-app browser marks]. First match wins. */
const SOURCES: Record<string, [string, RegExp, RegExp?]> = {
  youtube: ["유튜브", /(^|\.)(youtube\.com|youtu\.be)$|com\.google\.android\.youtube/],
  x: ["X", /(^|\.)(t\.co|x\.com|twitter\.com)$|com\.twitter\.android/, /Twitter/],
  instagram: ["인스타그램", /(^|\.)instagram\.com$|com\.instagram/, /Instagram/],
  threads: ["스레드", /(^|\.)threads\.(net|com)$/, /Barcelona/],
  facebook: ["페이스북", /(^|\.)(facebook\.com|fb\.com|fb\.me)$|com\.facebook/, /FBAN|FBAV/],
  linkedin: ["링크드인", /(^|\.)(linkedin\.com|lnkd\.in)$|com\.linkedin/, /LinkedInApp/],
  brunch: ["브런치", /(^|\.)brunch\.co\.kr$/],
  reddit: ["레딧", /(^|\.)(reddit\.com|redd\.it)$|com\.reddit/],
  kakao: ["카카오톡", /(^|\.)kakao\.com$|com\.kakao/, /KAKAOTALK/],
  blog: ["블로그와 카페", /^(m\.)?(blog|cafe)\.naver\.com$|(^|\.)(tistory\.com|medium\.com|velog\.io)$/],
  news: ["개발 커뮤니티", /(^|\.)(news\.ycombinator\.com|news\.hada\.io|producthunt\.com)$/],
  ai: ["AI 답변", /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com)$/],
  wehome: ["위홈", /(^|\.)wehome\.me$/],
  search: ["검색", /(^|\.)(google(\.[a-z]{2,3}){1,2}|bing\.com|duckduckgo\.com|daum\.net|yahoo(\.[a-z]{2,3}){1,2}|search\.naver\.com)$|com\.google\.android\.googlequicksearchbox/, /NAVER\(inapp/],
  short: ["공유받은 짧은 링크", /^short$/],
  other: ["다른 사이트", /./],
  direct: ["모름 (직접 입력, 메신저 등)", /^$/],
};
export const SOURCE_NAMES = Object.fromEntries(Object.entries(SOURCES).map(([id, [name]]) => [id, name]));

function hostOf(ref: unknown): string {
  if (typeof ref !== "string" || !ref || ref.length > 300) return "";
  if (ref === "short:") return "short";
  try {
    const h = new URL(ref).hostname.toLowerCase();
    return /^(www\.)?(hangul\.love|xn--bj0bj06e\.love)$/.test(h) ? "" : h;
  } catch { return ""; }
}

export function sourceOf(ref: unknown, from: unknown, ua: string): string {
  // ?from=x-newyear: the part before the first "-" names the place.
  const tag = typeof from === "string" ? from.toLowerCase().split("-")[0] : "";
  if (Object.hasOwn(SOURCES, tag) && tag !== "direct") return tag;
  const host = hostOf(ref);
  if (host && host !== "short") return Object.entries(SOURCES).find(([, [, re]]) => re.test(host))?.[0] ?? "other";
  return Object.entries(SOURCES).find(([, s]) => s[2]?.test(ua))?.[0] ?? (host === "short" ? "short" : "direct");
}

const TAG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export async function countVisit(ref: unknown, from: unknown, ua: string): Promise<string> {
  const src = sourceOf(ref, from, ua);
  // Crawlers that run scripts are not visitors.
  if (/bot|crawl|spider|slurp|preview|headless/i.test(ua)) return src;
  await hincr(K.refs, `${koreanDay()}|${src}|visit`);
  const tag = typeof from === "string" ? from.toLowerCase() : "";
  if (tag.length <= 40 && TAG.test(tag) && (await hcount(K.refTags)) < 1000) await hincr(K.refTags, tag);
  return src;
}

const SHARE = new Set(["save", "save_picture", "share_screen", "share_site", "share_image", "share_sns", "save_film", "gift"]);
/** Adds making and sharing to the place the visitor came from. */
export async function countAct(src: unknown, event: string): Promise<void> {
  const act = event === "make" ? "make" : SHARE.has(event) ? "share" : null;
  if (act && typeof src === "string" && Object.hasOwn(SOURCES, src)) await hincr(K.refs, `${koreanDay()}|${src}|${act}`);
}

export async function visits(n = 30) {
  const [raw, tags] = await Promise.all([hgetAll(K.refs), hgetAll(K.refTags)]);
  const days = Array.from({ length: n }, (_, i) => koreanDay(new Date(Date.now() - (n - 1 - i) * 86400_000)));
  const of = (id: string, act: string) => days.map((d) => raw[`${d}|${id}|${act}`] ?? 0);
  const sources = Object.keys(SOURCES)
    .map((id) => ({ id, name: SOURCE_NAMES[id], visit: of(id, "visit"), make: of(id, "make"), share: of(id, "share") }))
    .filter((s) => [...s.visit, ...s.make, ...s.share].some(Boolean));
  return { days, sources, tags: Object.entries(tags).sort((a, b) => b[1] - a[1]).slice(0, 50) };
}

// ── Places we posted, and the numbers seen there ─────────────────────
export type PromoPost = { id: string; src: string; title: string; url: string; day: string };
export const METRICS = ["views", "likes", "comments"] as const;

/** Already posted before this page existed. */
const FIRST: PromoPost[] = [
  { id: "brunch-idol", src: "brunch", title: "KI DIL, 이 영어가 읽히면 아미입니다", url: "https://brunch.co.kr/@josanku/100", day: "2027-01-01" },
  { id: "brunch-newyear", src: "brunch", title: "2027 새해 인사 이미지, 이 영어가 읽히나요?", url: "https://brunch.co.kr/@josanku/99", day: "2027-01-01" },
  { id: "yt-short-newyear", src: "youtube", title: "쇼츠: 이 영어, 무슨 뜻일까요?", url: "https://www.youtube.com/shorts/0mHLTbS2zJE", day: "2027-01-01" },
  { id: "yt-wide-newyear", src: "youtube", title: "가로 영상: 영어로 쓴 한글 새해 인사", url: "https://youtu.be/8NSVnRu3zug", day: "2027-01-01" },
  { id: "x-newyear", src: "x", title: "새해 인사", url: "https://x.com/JoSanKu/status/2138824537143955823", day: "2027-01-01" },
  { id: "fb-newyear", src: "facebook", title: "새해 인사", url: "https://www.facebook.com/josanku", day: "2027-01-01" },
  { id: "x-oed", src: "x", title: "옥스퍼드 사전에 오른 한국말", url: "https://x.com/JoSanKu/status/2138837748979229129", day: "2027-01-01" },
  { id: "x-bts", src: "x", title: "BTS에게 새해 인사", url: "https://x.com/JoSanKu/status/2138839224443183415", day: "2027-01-01" },
  { id: "x-president", src: "x", title: "대통령께 보내는 응원", url: "https://x.com/JoSanKu/status/2138856914922709159", day: "2027-01-01" },
  { id: "ig-hangulart", src: "instagram", title: "새해 인사 릴스 (@hangulart)", url: "https://www.instagram.com/p/Dho25pwC52n/", day: "2027-01-01" },
  { id: "ig-josanku", src: "instagram", title: "새해 인사 릴스 (@jo.sanku)", url: "https://www.instagram.com/p/DhpAhnJAkgG/", day: "2027-01-01" },
  { id: "li-newyear", src: "linkedin", title: "새해 인사", url: "https://www.linkedin.com/feed/update/urn:li:share:7544589520575545344", day: "2027-01-01" },
];

const added = async () => (await listRange(K.promoPosts, 0, 499)).map((s) => JSON.parse(s) as PromoPost);

export async function addPromoPost(p: { src: unknown; title: unknown; url: unknown }): Promise<boolean> {
  const title = typeof p.title === "string" ? p.title.trim().slice(0, 120) : "", url = typeof p.url === "string" ? p.url.trim() : "";
  if (!title || url.length > 500 || !/^https:\/\/[^\s"<>]+$/.test(url) || typeof p.src !== "string" || !Object.hasOwn(SOURCES, p.src)) return false;
  await listPush(K.promoPosts, JSON.stringify({ id: randomBytes(6).toString("hex"), src: p.src, title, url, day: koreanDay() } satisfies PromoPost));
  return true;
}

/** Takes a post off the list. Posts in FIRST are part of the code and stay. */
export async function removePromoPost(id: string): Promise<void> {
  for (const s of await listRange(K.promoPosts, 0, 499)) if (JSON.parse(s).id === id) await listRemove(K.promoPosts, s);
}

export async function saveNumbers(id: unknown, nums: Record<string, unknown>): Promise<boolean> {
  if (typeof id !== "string" || ![...FIRST, ...(await added())].some((p) => p.id === id)) return false;
  let any = false;
  for (const m of METRICS) {
    const v = nums[m];
    if (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v > 1e10) continue;
    await hset(K.promoNums, `${id}|${koreanDay()}|${m}`, v);
    any = true;
  }
  return any;
}

const youtubeId = (url: string) => /(?:youtu\.be\/|shorts\/|[?&]v=)([\w-]{11})/.exec(url)?.[1];

/** Today's numbers of our videos from the official YouTube Data API. Needs YOUTUBE_API_KEY. */
async function refreshYouTube(posts: PromoPost[]): Promise<"off" | "ok" | "failed"> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return "off";
  const byId = new Map(posts.flatMap((p) => { const v = youtubeId(p.url); return v ? [[v, p.id] as const] : []; }));
  if (!byId.size) return "ok";
  try {
    const r = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${[...byId.keys()].slice(0, 50).join(",")}`, { headers: { "x-goog-api-key": key }, next: { revalidate: 600 } });
    if (!r.ok) return "failed";
    for (const v of (await r.json()).items ?? []) {
      const s = v.statistics ?? {}, n = (x: unknown) => (x === undefined ? undefined : Number(x));
      await saveNumbers(byId.get(v.id), { views: n(s.viewCount), likes: n(s.likeCount), comments: n(s.commentCount) });
    }
    return "ok";
  } catch { return "failed"; }
}

export type Said = { title: string; url: string; who: string; text: string; ts: string };
/** The newest comments on our videos, read live and not stored. Needs YOUTUBE_API_KEY. */
async function youtubeComments(posts: PromoPost[]): Promise<Said[]> {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return [];
  const all = await Promise.all(posts.map(async (p) => {
    const v = youtubeId(p.url);
    if (!v) return [];
    try {
      const r = await fetch(`https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${v}&maxResults=20&order=time&textFormat=plainText`, { headers: { "x-goog-api-key": key }, next: { revalidate: 600 } });
      if (!r.ok) return []; // comments may be turned off
      return ((await r.json()).items ?? []).map((c: { snippet: { topLevelComment: { snippet: { authorDisplayName: string; textDisplay: string; publishedAt: string } } } }) => {
        const s = c.snippet.topLevelComment.snippet;
        return { title: p.title, url: p.url, who: s.authorDisplayName, text: s.textDisplay, ts: s.publishedAt } satisfies Said;
      }) as Said[];
    } catch { return []; }
  }));
  return all.flat().sort((a, b) => b.ts.localeCompare(a.ts)).slice(0, 50);
}

export async function promoPosts() {
  const mine = await added(), posts = [...mine, ...FIRST];
  const [youtube, said] = await Promise.all([refreshYouTube(posts), youtubeComments(posts)]);
  const raw = await hgetAll(K.promoNums);
  const seen: Record<string, Record<string, Record<string, number>>> = {};
  for (const [k, v] of Object.entries(raw)) { const [id, day, m] = k.split("|"); ((seen[id] ??= {})[day] ??= {})[m] = v; }
  return {
    youtube, said,
    posts: posts.map((p) => ({
      ...p, place: SOURCE_NAMES[p.src], fixed: !mine.includes(p),
      // oldest first; each entry is what the place showed that day
      history: Object.entries(seen[p.id] ?? {}).sort((a, b) => a[0].localeCompare(b[0])).map(([day, n]) => ({ day, ...n }) as { day: string; views?: number; likes?: number; comments?: number }),
    })),
  };
}

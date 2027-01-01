import "server-only";
import { postPath } from "@/app/totlliz/paths";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { K, del, hdel, hgetMany, hincr, jsonGetMany, listPush, listRange, listRemove, strSetNew, withinRate } from "@/lib/kv";

/** What people make with the TOTL LIZ tool: `s` is the tool's packed state (words and look). */
export type Post = { id: string; s: string; text: string; name: string; note: string; ts: string; key: string };
export type PostView = Omit<Post, "key"> & { likes: number; comments: number; views: number };

export { postPath };
export const ID = /^[2-9A-HJ-NP-Za-km-z]{6,12}$/;
const ABC = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz"; // no 0 O 1 I l

export function code(seed: string | Buffer, n = 12): string {
  let out = "";
  for (const b of createHash("sha256").update(seed).digest()) out += ABC[b % ABC.length];
  return out.slice(0, n);
}

/** The typed words, or null when the state is not one the tool made. */
export function textOf(s: unknown): string | null {
  if (typeof s !== "string" || s.length > 4000 || !/^eyJ[\w-]+$/.test(s)) return null;
  try {
    const o = JSON.parse(Buffer.from(s, "base64url").toString("utf8"));
    return typeof o?.text === "string" && o.text.length <= 500 ? o.text : null;
  } catch {
    return null;
  }
}

/** Accepts a JPEG data URL up to `max` bytes; returns its base64 part. */
export function jpegOf(u: unknown, max = 300_000): string | null {
  const m = typeof u === "string" && u.length < max * 1.4 ? /^data:image\/jpeg;base64,([A-Za-z0-9+/]+=*)$/.exec(u) : null;
  if (!m) return null;
  const b = Buffer.from(m[1], "base64");
  return b.length <= max && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? m[1] : null;
}

export function jpegResponse(b64: string | null): Response {
  if (!b64) return new Response(null, { status: 302, headers: { Location: "/opengraph-image" } });
  return new Response(new Uint8Array(Buffer.from(b64, "base64")), {
    headers: {
      "content-type": "image/jpeg",
      "x-content-type-options": "nosniff",
      "cache-control": "public, max-age=600, s-maxage=600",
    },
  });
}

/** True while this visitor is under the hourly limit. Only a hash of the address is kept, for an hour. */
export function allowed(req: Request, what: string, perHour: number): Promise<boolean> {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?";
  return withinRate(K.rate(what, createHash("sha256").update(ip).digest("hex").slice(0, 16)), perHour, 3600);
}

const hash = (k: string) => createHash("sha256").update(k).digest("hex");

export async function addPost(p: { s: string; text: string; name: string; note: string; img: string }) {
  const id = code(randomBytes(16), 8);
  const key = randomBytes(16).toString("hex"); // the poster's browser keeps it to delete the post later
  const post: Post = { id, s: p.s, text: p.text, name: p.name, note: p.note, ts: new Date().toISOString(), key: hash(key) };
  await strSetNew(K.postImg(id), p.img);
  await strSetNew(K.post(id), JSON.stringify(post));
  await listPush(K.posts, id, 100_000);
  return { id, key };
}

export async function getPost(id: string): Promise<Post | null> {
  return ID.test(id) ? (await jsonGetMany<Post>([K.post(id)]))[0] : null;
}

export async function listPosts(from: number, count: number): Promise<PostView[]> {
  const ids = await listRange(K.posts, from, from + count - 1);
  const paths = ids.map(postPath);
  const [posts, likes, comments, views] = await Promise.all([
    jsonGetMany<Post>(ids.map(K.post)),
    hgetMany(K.likes, paths),
    hgetMany(K.commentCount, paths),
    hgetMany(K.views, paths),
  ]);
  return posts.flatMap((p, i) => {
    if (!p) return [];
    const { id, s, text, name, note, ts } = p;
    return [{ id, s, text, name, note, ts, likes: likes[i], comments: comments[i], views: views[i] }];
  });
}

export function ownsPost(p: Post, key: string | null): boolean {
  if (!key) return false;
  const a = Buffer.from(hash(key)), b = Buffer.from(p.key);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function removePost(id: string): Promise<void> {
  const path = postPath(id);
  for (const c of await listRange(K.commentList(path), 0, 4999)) await listRemove(K.commentsAll, c);
  await listRemove(K.posts, id);
  await del(K.post(id), K.postImg(id), K.commentList(path));
  await Promise.all([hdel(K.reports, id), hdel(K.commentCount, path), hdel(K.likes, path)]);
}

// ── Usage counts ─────────────────────────────────────────────────────
export const EVENTS = {
  visitor: "방문자",
  open: "도구 열기",
  open_mobile: "휴대폰에서 열기",
  open_shared: "공유받은 화면으로 열기",
  make: "글자 만들기",
  share_screen: "현재 화면 공유",
  share_site: "토틀리즈 공유",
  share_image: "그림 공유",
  share_sns: "SNS에 올리기",
  promo: "예시 고르기",
  gift: "친구에게 선물하기",
  page_newyear: "새해 인사 화면",
  page_name: "내 이름 화면",
  page_idol: "아이돌 화면",
  page_words: "인기 한국 단어 화면",
  page_birthday: "생일 축하 화면",
  page_oed: "옥스퍼드 사전 한국말 화면",
  page_samples: "글꼴과 모양 보기 화면",
  page_old: "옛한글 화면",
  page_scripts: "다른 문자로 써 보기 화면",
  page_pictures: "새해 인사 그림 모음 화면",
  save_picture: "새해 인사 그림 내려받기",
  save: "PNG 저장",
  film: "동영상 만들기",
  save_film: "동영상 저장과 공유",
  post: "올리기",
  remix: "이어서 만들기",
} as const;
export type EventName = keyof typeof EVENTS;

/** YYYY-MM-DD in Korea. */
export const koreanDay = (d = new Date()) => new Date(d.getTime() + 9 * 3600_000).toISOString().slice(0, 10);

export const count = (e: EventName) => hincr(K.events, `${koreanDay()}|${e}`);

import "server-only";

/**
 * Storage for site stats, likes and comments.
 *  - Production with Vercel KV connected (KV_REST_API_URL/TOKEN): durable Redis.
 *  - Otherwise: in-memory fallback (works, but resets on redeploy/scale).
 * All keys are prefixed `hl:` so this can safely share a KV store with other projects.
 *
 * To make it durable: Vercel dashboard → hangul-love → Storage → connect a
 * KV (Upstash Redis) store. Env vars are then injected automatically.
 */

const P = "hl:";
export const K = {
  views: `${P}views`, // hash: path -> count
  likes: `${P}likes`, // hash: path -> count
  daily: `${P}daily`, // hash: YYYY-MM-DD -> count
  visitors: `${P}visitors`, // hash: YYYY-MM-DD -> unique-ish count
  commentsAll: `${P}comments:all`, // list of recent comments (JSON)
  short: (id: string) => `${P}s:${id}`, // totlliz short link: id -> packed state
  shortImg: (id: string) => `${P}simg:${id}`, // its preview picture (expires)
  rate: (what: string, who: string) => `${P}rate:${what}:${who}`,
  commentCount: `${P}ccount`, // hash: path -> count (only pages that show a count)
  posts: `${P}t:posts`, // totlliz: list of post ids, newest first
  post: (id: string) => `${P}t:post:${id}`,
  postImg: (id: string) => `${P}t:img:${id}`,
  proposals: `${P}prop:ids`, // list of proposal ids, newest first
  proposal: (id: string) => `${P}prop:${id}`, // one proposal (expires after a year)
  filmVotes: `${P}film:votes`, // hash: "/59/fast-ko|like" (or sent, fast, hard …) -> count
  filmNotes: `${P}film:notes`, // list of one-line opinions (JSON), newest first
  rank59: (board: string) => `${P}59:rank:${board}`, // 59한글: list of places (JSON), one per person
  join59: (what: string, id: string) => `${P}59:j:${what}:${id}`, // 59한글 members: m (member), id (who they are, hashed), ses, save, once (links)
  mail59: `${P}59:mail`, // hash: member -> the day (number) their daily word began
  mailed59: `${P}59:mailed`, // hash: member -> the last day a word was sent
  votes59: `${P}59:votes`, // hash: idea -> how many want it next
  talk59: `${P}59:talk`, // list of opinions about 59 Seconds (JSON), newest first
  reports: `${P}t:reports`, // hash: post id -> count
  wrote: (month: string) => `${P}t:wrote:${month}`, // hash: words -> how many times they were saved, shared or copied
  wroteIn: (lang: string, month: string) => `${P}t:wrotein:${lang}:${month}`, // the same by page language ("all" too), one person once an hour
  looks: `${P}t:looks`, // hash: "font|Rye", "col|5" -> count
  wroteLast: `${P}t:wrote:last`, // list of the newest words (JSON)
  events: `${P}t:events`, // hash: "YYYY-MM-DD|event" -> count (Korean day)
  refs: `${P}ref:days`, // hash: "YYYY-MM-DD|source|visit" (or make, share) -> count (Korean day)
  refTags: `${P}ref:tags`, // hash: "tag" from ?from= -> visits
  promoPosts: `${P}promo:posts`, // list of places we posted (JSON), newest first
  promoNums: `${P}promo:nums`, // hash: "post id|YYYY-MM-DD|views" (or likes, comments) -> number seen that day
  commentList: (path: string) => `${P}comments:${encodeURIComponent(path)}`,
};

export function isKVConfigured(): boolean {
  return !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

type KVClient = typeof import("@vercel/kv").kv;
let _kv: KVClient | null = null;
async function kvClient(): Promise<KVClient | null> {
  if (!isKVConfigured()) return null;
  if (_kv) return _kv;
  try {
    const mod = await import("@vercel/kv");
    _kv = mod.kv;
    return _kv;
  } catch {
    return null;
  }
}

// ── In-memory fallback ───────────────────────────────────────────────
// On globalThis: pages and route handlers are bundled apart and must share it.
type Mem = {
  hash: Map<string, Map<string, number>>;
  list: Map<string, string[]>;
  str: Map<string, string>;
};
const mem: Mem = ((globalThis as { __hlMem?: Mem }).__hlMem ??= {
  hash: new Map(),
  list: new Map(),
  str: new Map(),
});
function memHash(key: string) {
  if (!mem.hash.has(key)) mem.hash.set(key, new Map());
  return mem.hash.get(key)!;
}

// ── Ops ──────────────────────────────────────────────────────────────
export async function hincr(key: string, field: string, by = 1): Promise<number> {
  const kv = await kvClient();
  if (kv) return kv.hincrby(key, field, by);
  const h = memHash(key);
  const v = (h.get(field) ?? 0) + by;
  h.set(field, v);
  return v;
}

export async function hset(key: string, field: string, value: number): Promise<void> {
  const kv = await kvClient();
  if (kv) await kv.hset(key, { [field]: value });
  else memHash(key).set(field, value);
}

export async function hgetAll(key: string): Promise<Record<string, number>> {
  const kv = await kvClient();
  if (kv) {
    const r = (await kv.hgetall<Record<string, number>>(key)) ?? {};
    // @vercel/kv may return numbers or strings; coerce.
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(r)) out[k] = Number(v) || 0;
    return out;
  }
  return Object.fromEntries(memHash(key));
}

export async function listPush(key: string, value: string, cap = 5000): Promise<void> {
  const kv = await kvClient();
  if (kv) {
    await kv.lpush(key, value);
    await kv.ltrim(key, 0, cap - 1);
    return;
  }
  const l = mem.list.get(key) ?? [];
  l.unshift(value);
  mem.list.set(key, l.slice(0, cap));
}

export async function listRange(key: string, start = 0, stop = 99): Promise<string[]> {
  const kv = await kvClient();
  if (kv) {
    const r = (await kv.lrange<string>(key, start, stop)) ?? [];
    return r.map((x) => (typeof x === "string" ? x : JSON.stringify(x)));
  }
  return (mem.list.get(key) ?? []).slice(start, stop + 1);
}

export async function listRemove(key: string, value: string): Promise<void> {
  const kv = await kvClient();
  if (kv) {
    await kv.lrem(key, 0, value);
    return;
  }
  const l = mem.list.get(key) ?? [];
  mem.list.set(key, l.filter((x) => x !== value));
}

export async function strGet(key: string): Promise<string | null> {
  const kv = await kvClient();
  if (kv) return (await kv.get<string>(key)) ?? null;
  return mem.str.get(key) ?? null;
}

/** Stores only when the key is free. Returns false when it was taken. */
export async function strSetNew(key: string, value: string, ttl?: number): Promise<boolean> {
  const kv = await kvClient();
  if (kv) return (await kv.set(key, value, ttl ? { nx: true, ex: ttl } : { nx: true })) === "OK";
  if (mem.str.has(key)) return false;
  mem.str.set(key, value);
  return true;
}

/** Stores a value, over the old one, for that many seconds. */
export async function strSet(key: string, value: string, ttl: number): Promise<void> {
  const kv = await kvClient();
  if (kv) await kv.set(key, value, { ex: ttl });
  else mem.str.set(key, value);
}

/** Keeps a value that many seconds from now. */
export async function keep(key: string, ttl: number): Promise<void> {
  const kv = await kvClient();
  if (kv) await kv.expire(key, ttl);
}

/** Values stored as JSON strings, in the order asked for. */
export async function jsonGetMany<T>(keys: string[]): Promise<(T | null)[]> {
  if (!keys.length) return [];
  const kv = await kvClient();
  if (kv) return await kv.mget<(T | null)[]>(...keys); // the client parses JSON itself
  return keys.map((k) => {
    const v = mem.str.get(k);
    return v ? (JSON.parse(v) as T) : null;
  });
}

export async function hcount(key: string): Promise<number> {
  const kv = await kvClient();
  return kv ? kv.hlen(key) : memHash(key).size;
}

export async function hgetMany(key: string, fields: string[]): Promise<number[]> {
  if (!fields.length) return [];
  const kv = await kvClient();
  if (kv) {
    const r = (await kv.hmget<Record<string, unknown>>(key, ...fields)) ?? {};
    return fields.map((f) => Number(r[f]) || 0);
  }
  return fields.map((f) => memHash(key).get(f) ?? 0);
}

export async function hdel(key: string, field: string): Promise<void> {
  const kv = await kvClient();
  if (kv) await kv.hdel(key, field);
  else memHash(key).delete(field);
}

export async function del(...keys: string[]): Promise<void> {
  const kv = await kvClient();
  if (kv) {
    await kv.del(...keys);
    return;
  }
  for (const k of keys) {
    mem.str.delete(k);
    mem.list.delete(k);
    mem.hash.delete(k);
  }
}

/** Counts hits in a time window; true while within the limit. */
export async function withinRate(key: string, limit: number, seconds: number): Promise<boolean> {
  const kv = await kvClient();
  if (!kv) return true;
  const n = await kv.incr(key);
  if (n === 1) await kv.expire(key, seconds);
  return n <= limit;
}

export function today(): string {
  // Server timezone; good enough for a daily bucket.
  return new Date().toISOString().slice(0, 10);
}

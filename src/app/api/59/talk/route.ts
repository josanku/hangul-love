import { NextResponse } from "next/server";
import { hgetAll, hincr, isKVConfigured, K, listPush, listRange, listRemove } from "@/lib/kv";
import { allowed } from "@/lib/totlliz";
import { IDEAS, TALK_TAG, type Talk } from "@/lib/talk59";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const no = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });
const isAdmin = (req: Request) => !!process.env.ADMIN_KEY && req.headers.get("x-admin-key") === process.env.ADMIN_KEY;

/** Votes for everyone. What people wrote is for the operator only. */
export async function GET(req: Request) {
  const all = await hgetAll(K.talk59), admin = isAdmin(req);
  const votes = Object.fromEntries(Object.keys(IDEAS).map((k) => [k, all[`vote|${k}`] ?? 0]));
  if (!admin) return NextResponse.json({ ok: true, votes }, { headers: { "cache-control": "public, max-age=0, s-maxage=20", vary: "x-admin-key" } });
  const notes = (await listRange(K.notes59, 0, 2999)).map((s) => JSON.parse(s) as Talk);
  return NextResponse.json({ ok: true, votes, tags: Object.fromEntries(Object.entries(all).filter(([k]) => k.startsWith("tag|"))), notes }, { headers: { "cache-control": "no-store" } });
}

/** A vote, or quick answers and a few words. No name, no address. */
export async function POST(req: Request) {
  if (!isKVConfigured() && process.env.NODE_ENV === "production") return no("storage", 503);
  const b = await req.json().catch(() => null);
  if (typeof b?.vote === "string") {
    if (!Object.hasOwn(IDEAS, b.vote)) return no("idea", 400);
    if (!(await allowed(req, `vote59:${b.vote}`, 5))) return no("many", 429);
    return NextResponse.json({ ok: true, votes: await hincr(K.talk59, `vote|${b.vote}`) });
  }
  const at = typeof b?.at === "string" && /^[a-z0-9]{1,12}(:[\p{L}\p{N}_-]{1,12})?$/u.test(b.at) ? b.at : "";
  const tags = Object.keys(TALK_TAG).filter((t) => Array.isArray(b?.tags) && b.tags.includes(t));
  const text = typeof b?.text === "string" ? b.text.replace(/[\p{Cc}\p{Cf}]+/gu, " ").trim().slice(0, 400) : "";
  if (!at || (!tags.length && !text)) return no("empty", 400);
  if (!(await allowed(req, "talk59", 30))) return no("many", 429);
  await Promise.all(tags.map((t) => hincr(K.talk59, `tag|${at}|${t}`)));
  const note: Talk = { id: crypto.randomUUID(), at, tags, text, lang: b.lang === "ko" ? "ko" : "en", ts: new Date().toISOString() };
  if (text) await listPush(K.notes59, JSON.stringify(note), 3000);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!isAdmin(req)) return no("key", 401);
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const s = (await listRange(K.notes59, 0, 2999)).find((x) => (JSON.parse(x) as Talk).id === id);
  if (!s) return no("id", 404);
  await listRemove(K.notes59, s);
  return NextResponse.json({ ok: true });
}

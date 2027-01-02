import { NextResponse } from "next/server";
import { hgetAll, hincr, isKVConfigured, K, listPush, listRange } from "@/lib/kv";
import { allowed } from "@/lib/totlliz";
import { IDEAS, TAGS59, type Talk59 } from "@/lib/talk59";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const no = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });
const isAdmin = (req: Request) => !!process.env.ADMIN_KEY && req.headers.get("x-admin-key") === process.env.ADMIN_KEY;

/** How many want each idea. What people wrote goes to the operator only. */
export async function GET(req: Request) {
  const votes = await hgetAll(K.votes59);
  if (!isAdmin(req)) return NextResponse.json({ votes }, { headers: { "cache-control": "no-store" } });
  const notes = (await listRange(K.talk59, 0, 499)).map((s) => JSON.parse(s) as Talk59);
  return NextResponse.json({ votes, notes }, { headers: { "cache-control": "no-store" } });
}

/** One vote, or quick answers and a few words. No name and no address is kept. */
export async function POST(req: Request) {
  if (!isKVConfigured() && process.env.NODE_ENV === "production") return no("storage", 503);
  const b = await req.json().catch(() => null);
  if (typeof b?.vote === "string") {
    if (!Object.hasOwn(IDEAS, b.vote)) return no("idea", 400);
    if (!(await allowed(req, `vote59:${b.vote}`, 3))) return no("many", 429);
    return NextResponse.json({ ok: true, votes: await hincr(K.votes59, b.vote) });
  }
  const tags = Object.keys(TAGS59).filter((t) => Array.isArray(b?.tags) && b.tags.includes(t));
  const text = typeof b?.text === "string" ? b.text.replace(/[\p{Cc}\p{Cf}]+/gu, " ").trim().slice(0, 400) : "";
  if (!tags.length && !text) return no("empty", 400);
  if (!(await allowed(req, "talk59", 20))) return no("many", 429);
  const at = typeof b.at === "string" && /^[\w:=-]{1,40}$/.test(b.at) ? b.at : "";
  const note: Talk59 = { id: crypto.randomUUID(), at, tags, text, lang: /^[a-z]{2}$/.test(b.lang) ? b.lang : "", ts: new Date().toISOString() };
  await listPush(K.talk59, JSON.stringify(note), 3000);
  return NextResponse.json({ ok: true });
}

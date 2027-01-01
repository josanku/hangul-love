import { NextResponse } from "next/server";
import { isKVConfigured } from "@/lib/kv";
import { allowed } from "@/lib/totlliz";
import { enter, isBoard, keyHash, leave, LIMIT, nameOf, places } from "@/lib/rank59";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const no = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });
const isKey = (v: unknown): v is string => typeof v === "string" && /^[\w-]{20,64}$/.test(v);
const isAdmin = (req: Request) => !!process.env.ADMIN_KEY && req.headers.get("x-admin-key") === process.env.ADMIN_KEY;

/** The first 59 places. With x-rank-key, also where that person stands. The hashes go to the operator only. */
export async function GET(req: Request) {
  const board = new URL(req.url).searchParams.get("board");
  if (!isBoard(board)) return no("board", 400);
  const all = await places(board), key = req.headers.get("x-rank-key"), admin = isAdmin(req), me = isKey(key) ? all.findIndex((p) => p.k === keyHash(key)) + 1 : 0;
  const top = all.slice(0, admin ? all.length : 59).map(({ k, ...p }, i) => ({ ...p, ...(admin ? { k } : {}), ...(i + 1 === me ? { me: true } : {}) }));
  return NextResponse.json({ ok: true, top, total: all.length, me }, { headers: { "cache-control": "no-store" } });
}

/** A nickname in Hangul and a time. Nothing else about the person is kept. */
export async function POST(req: Request) {
  if (!isKVConfigured() && process.env.NODE_ENV === "production") return no("storage", 503);
  const b = await req.json().catch(() => null);
  if (!isBoard(b?.board) || !isKey(b.key)) return no("bad", 400);
  const name = nameOf(b.name), ms = Math.round(Number(b.ms)), [min, max] = LIMIT[b.board as "sec" | "min"];
  if (!name) return no("name", 400);
  if (!(ms >= min && ms <= max)) return no("time", 400);
  if (!(await allowed(req, "rank59", 20))) return no("many", 429);
  const day = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
  const place = await enter(b.board, { k: keyHash(b.key), name, ms, lang: /^[a-z]{2}$/.test(b.lang) ? b.lang : "", day });
  return NextResponse.json({ ok: true, place });
}

/** The person (with the key their browser kept) or the operator takes a place away. */
export async function DELETE(req: Request) {
  const q = new URL(req.url).searchParams, board = q.get("board"), key = req.headers.get("x-rank-key");
  if (!isBoard(board)) return no("board", 400);
  const k = isAdmin(req) ? q.get("k") : isKey(key) ? keyHash(key) : null;
  if (!k) return no("key", 401);
  return NextResponse.json({ ok: await leave(board, k) });
}

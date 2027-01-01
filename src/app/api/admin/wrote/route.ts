import { NextResponse } from "next/server";
import { hgetAll, K, listRange } from "@/lib/kv";
import { koreanDay } from "@/lib/totlliz";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** What people wrote: the most frequent words of one month, the newest ones, and the looks they chose. */
export async function GET(req: Request) {
  const key = process.env.ADMIN_KEY;
  if (!key || req.headers.get("x-admin-key") !== key) return NextResponse.json({ ok: false }, { status: 401 });
  const asked = new URL(req.url).searchParams.get("month") ?? "", month = /^20\d\d-(0[1-9]|1[0-2])$/.test(asked) ? asked : koreanDay().slice(0, 7);
  const [words, looks, last] = await Promise.all([hgetAll(K.wrote(month)), hgetAll(K.looks), listRange(K.wroteLast, 0, 99)]);
  const all = Object.entries(words).sort((a, b) => b[1] - a[1]);
  const groups: Record<string, [string, number][]> = {};
  for (const [k, v] of Object.entries(looks)) { const [g, id] = k.split("|"); (groups[g] ??= []).push([id, v]); }
  for (const g of Object.values(groups)) g.sort((a, b) => b[1] - a[1]);
  return NextResponse.json({ ok: true, month, kinds: all.length, total: all.reduce((n, [, v]) => n + v, 0), top: all.slice(0, 100), looks: groups, last: last.map((s) => JSON.parse(s)) });
}

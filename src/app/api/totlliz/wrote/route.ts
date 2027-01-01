import { NextResponse } from "next/server";
import { createHash } from "node:crypto";
import { hcount, hincr, K, listPush } from "@/lib/kv";
import { allowed, koreanDay } from "@/lib/totlliz";

export const runtime = "nodejs";

const LANG = /^[a-z]{2}$/, FONT = /^[A-Za-z가-힣 ]{2,20}$/;

/** Counts the words someone saved, shared or copied, and how they looked. Nothing about the person is kept, and words holding an address or a long number are skipped. */
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const text = String(b?.text ?? "").replace(/\s+/g, " ").trim();
  if (!text || text.length > 80 || /@|https?:|www\.|\d[\d\s-]{6,}/i.test(text)) return NextResponse.json({ ok: false }, { status: 400 });
  if (!(await allowed(req, "wrote", 60))) return NextResponse.json({ ok: false }, { status: 429 });
  const key = K.wrote(koreanDay().slice(0, 7));
  const looks: string[] = [];
  if (FONT.test(b.font)) looks.push(`font|${b.font}`);
  if (LANG.test(b.lang)) looks.push(`lang|${b.lang}`);
  for (const k of ["col", "oh", "tri", "sq"]) if (Number.isInteger(b[k]) && b[k] >= 0 && b[k] <= (k === "col" ? 25 : 12)) looks.push(`${k}|${b[k]}`);
  // For the public list, the same words from one person count once an hour.
  const month = koreanDay().slice(0, 7), once = await allowed(req, `w:${createHash("sha256").update(text).digest("hex").slice(0, 16)}`, 1);
  const places = once ? ["all", ...(LANG.test(b.lang) ? [b.lang as string] : [])] : [];
  await Promise.all([
    ...places.map(async (l) => (await hcount(K.wroteIn(l, month))) < 20_000 && hincr(K.wroteIn(l, month), text)),
    (await hcount(key)) < 20_000 ? hincr(key, text) : null,
    listPush(K.wroteLast, JSON.stringify({ text, ts: new Date().toISOString() }), 300),
    ...looks.map((l) => hincr(K.looks, l)),
  ]);
  return NextResponse.json({ ok: true });
}

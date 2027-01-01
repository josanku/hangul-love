import { NextResponse } from "next/server";
import { hdel, K } from "@/lib/kv";
import { joinOn, member, ours, setMember, stopOf, whoIs } from "@/lib/join59";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Stops the daily word and forgets the address: from the page, from the link in a letter, or from the mail app's own button (?stop=). */
export async function POST(req: Request) {
  if (!joinOn()) return NextResponse.json({ ok: false }, { status: 404 });
  const t = new URL(req.url).searchParams.get("stop"), uid = t ? stopOf(t) : ours(req) ? (await whoIs(req))?.uid : null;
  if (!uid) return NextResponse.json({ ok: false }, { status: 401 });
  const m = await member(uid);
  if (m) await setMember(uid, { w: m.w, id: m.id, at: m.at, lang: m.lang });
  await Promise.all([hdel(K.mail59, uid), hdel(K.mailed59, uid)]);
  return NextResponse.json({ ok: true });
}

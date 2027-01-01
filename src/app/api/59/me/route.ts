import { NextResponse } from "next/server";
import { forget, nick, ours, signOut, stayAYear, waysOn, whoIs } from "@/lib/join59";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** The ways in that are open, and who is here. */
export async function GET(req: Request) {
  const me = await whoIs(req);
  if (me) await stayAYear(me.uid, me.m);
  const mail = me?.m.mail?.replace(/^(.).*@/, "$1…@");
  return NextResponse.json({ ok: true, ways: waysOn(), me: me && { id: nick(me.uid), way: me.m.w, at: me.m.at, ...(mail ? { mail } : {}) } }, { headers: { "cache-control": "no-store" } });
}

/** Leaves: everything we keep about the member goes at once. */
export async function DELETE(req: Request) {
  const me = ours(req) ? await whoIs(req) : null;
  if (!me) return NextResponse.json({ ok: false }, { status: 401 });
  await forget(me.uid);
  return NextResponse.json({ ok: true }, { headers: { "set-cookie": await signOut(req) } });
}

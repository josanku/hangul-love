import { NextResponse } from "next/server";
import { K, withinRate } from "@/lib/kv";
import { loadSave, ours, putSave, whoIs } from "@/lib/join59";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const no = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

/** A member's progress, exactly as their own page wrote it. Only that member can read it. */
export async function GET(req: Request) {
  const me = await whoIs(req);
  return me ? NextResponse.json({ ok: true, save: await loadSave(me.uid) }, { headers: { "cache-control": "no-store" } }) : no("who", 401);
}

export async function PUT(req: Request) {
  const me = ours(req) ? await whoIs(req) : null;
  if (!me) return no("who", 401);
  if (!(await withinRate(K.rate("join59save", me.uid), 600, 3600))) return no("many", 429);
  const t = await req.text();
  if (t.length > 200_000) return no("big", 413);
  let v: unknown;
  try { v = JSON.parse(t); } catch { return no("bad", 400); }
  if (!v || typeof v !== "object" || Array.isArray(v)) return no("bad", 400);
  await putSave(me.uid, JSON.stringify(v));
  return NextResponse.json({ ok: true });
}

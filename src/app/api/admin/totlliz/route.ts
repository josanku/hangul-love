import { NextResponse } from "next/server";
import { K, hgetAll } from "@/lib/kv";
import { EVENTS, koreanDay, listPosts } from "@/lib/totlliz";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** TOTL LIZ usage by day, and recent posts with their report counts. */
export async function GET(req: Request) {
  const key = process.env.ADMIN_KEY;
  if (!key || req.headers.get("x-admin-key") !== key) return NextResponse.json({ ok: false }, { status: 401 });
  const [raw, reports, posts] = await Promise.all([hgetAll(K.events), hgetAll(K.reports), listPosts(0, 100)]);
  const total: Record<string, number> = {};
  const byDay: Record<string, Record<string, number>> = {};
  for (const [k, v] of Object.entries(raw)) {
    const [day, e] = k.split("|");
    total[e] = (total[e] ?? 0) + v;
    (byDay[day] ??= {})[e] = v;
  }
  const days = Array.from({ length: 30 }, (_, i) => koreanDay(new Date(Date.now() - (29 - i) * 86400_000)));
  return NextResponse.json({
    ok: true,
    events: Object.entries(EVENTS).map(([id, label]) => ({ id, label, total: total[id] ?? 0, days: days.map((d) => byDay[d]?.[id] ?? 0) })),
    days,
    posts: posts.map((p) => ({ ...p, reports: reports[p.id] ?? 0 })),
  });
}

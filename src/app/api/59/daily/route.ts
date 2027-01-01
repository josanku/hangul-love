import { NextResponse } from "next/server";
import { hdel, hgetAll, hset, K } from "@/lib/kv";
import { dayNo, mailOn, member, post, wordLetter, type Letter } from "@/lib/join59";
import WORDS from "@/lib/words59.json";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/** Once a day (vercel.json, 9:00 in Korea): one of the 59 words to everyone who asked. Running it twice sends nothing twice. */
export async function GET(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) return NextResponse.json({ ok: false }, { status: 401 });
  if (!mailOn()) return NextResponse.json({ ok: true, sent: 0 });
  const day = dayNo(), began = await hgetAll(K.mail59), last = await hgetAll(K.mailed59), max = Number(process.env.JOIN_MAIL_MAX) || 40;
  // Those who have waited longest come first when there are more people than the mail plan allows.
  const due = Object.keys(began).filter((u) => (last[u] ?? 0) < day).sort((a, b) => (last[a] ?? 0) - (last[b] ?? 0)).slice(0, max);
  let sent = 0;
  for (let i = 0; i < due.length; i += 50) {
    const some: [string, Letter][] = [];
    for (const u of due.slice(i, i + 50)) {
      const m = await member(u);
      if (!m?.mail) { await hdel(K.mail59, u); await hdel(K.mailed59, u); continue; }
      const n = Math.max(0, day - began[u]) % WORDS.length;
      some.push([u, wordLetter(u, m, n, WORDS[n])]);
    }
    if (some.length && (await post(some.map((x) => x[1])))) {
      await Promise.all(some.map(([u]) => hset(K.mailed59, u, day)));
      sent += some.length;
    }
  }
  return NextResponse.json({ ok: true, sent, left: Object.keys(began).length - sent });
}

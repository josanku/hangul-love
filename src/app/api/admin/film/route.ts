import { NextResponse } from "next/server";
import { hgetAll, K, listRange, listRemove } from "@/lib/kv";
import type { FilmNote, FilmReport, Tag } from "@/lib/filmTalk";

export const runtime = "nodejs";

const authorized = (req: Request) => !!process.env.ADMIN_KEY && req.headers.get("x-admin-key") === process.env.ADMIN_KEY;

/** Every film people spoke about, the most answered first. */
export async function GET(req: Request) {
  if (!authorized(req)) return NextResponse.json({ ok: false }, { status: 401 });
  const [votes, raw] = await Promise.all([hgetAll(K.filmVotes), listRange(K.filmNotes, 0, 2999)]);
  const all = new Map<string, FilmReport>();
  const of = (film: string) => all.get(film) ?? (all.set(film, { film, likes: 0, sent: 0, tags: {}, notes: [] }), all.get(film)!);
  for (const [k, n] of Object.entries(votes)) {
    const [film, what] = k.split("|"), r = of(film);
    if (what === "like") r.likes = n; else if (what === "sent") r.sent = n; else r.tags[what as Tag] = n;
  }
  for (const s of raw) { const n = JSON.parse(s) as FilmNote; of(n.film).notes.push(n); }
  return NextResponse.json({ ok: true, list: [...all.values()].sort((a, b) => b.sent - a.sent || b.likes - a.likes) });
}

/** Takes one line away. The counts stay. */
export async function DELETE(req: Request) {
  if (!authorized(req)) return NextResponse.json({ ok: false }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const s = (await listRange(K.filmNotes, 0, 2999)).find((x) => (JSON.parse(x) as FilmNote).id === id);
  if (!s) return NextResponse.json({ ok: false }, { status: 404 });
  await listRemove(K.filmNotes, s);
  return NextResponse.json({ ok: true });
}

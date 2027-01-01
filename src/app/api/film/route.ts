import { NextResponse } from "next/server";
import { hgetAll, hincr, K, listPush } from "@/lib/kv";
import { allowed } from "@/lib/totlliz";
import { filmId, NOTE_MAX, TAGS, type FilmNote } from "@/lib/filmTalk";

export const runtime = "nodejs";

// Every film in the public folder, listed by next.config.ts when the site is built. A new film needs nothing here.
const FILMS = new Set((process.env.FILM_FILES ?? "").split("\n").filter(Boolean).map(filmId));
const no = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });

/** Likes of every film. What people wrote is for the operator only. */
export async function GET() {
  const likes = Object.fromEntries(Object.entries(await hgetAll(K.filmVotes)).flatMap(([k, n]) => (k.endsWith("|like") ? [[k.slice(0, -5), n]] : [])));
  return NextResponse.json({ likes }, { headers: { "cache-control": "public, max-age=0, s-maxage=20" } });
}

/** A like, or quick answers and one line. No name, no address: only the film, the words and the page's language are kept. */
export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  const film = typeof b?.film === "string" ? filmId(b.film) : "";
  if (!FILMS.has(film)) return no("film", 400);

  if (b.like === true) {
    // A few people may share one address, but nobody can push a film up alone.
    if (!(await allowed(req, `flike:${film}`, 5)) || !(await allowed(req, "flike", 60))) return no("many", 429);
    return NextResponse.json({ ok: true, likes: await hincr(K.filmVotes, `${film}|like`) });
  }

  const tags = TAGS.filter((t) => Array.isArray(b.tags) && b.tags.includes(t));
  const text = typeof b.text === "string" ? b.text.replace(/[\p{Cc}\p{Cf}]+/gu, " ").trim().slice(0, NOTE_MAX) : "";
  if (!tags.length && !text) return no("empty", 400);
  if (!(await allowed(req, `fsay:${film}`, 5)) || !(await allowed(req, "fsay", 30))) return no("many", 429);

  await Promise.all(["sent", ...tags].map((t) => hincr(K.filmVotes, `${film}|${t}`)));
  if (text) {
    const note: FilmNote = { id: crypto.randomUUID(), film, tags, text, lang: /^[a-z]{2}$/.test(b.lang) ? b.lang : "", ts: new Date().toISOString() };
    await listPush(K.filmNotes, JSON.stringify(note), 3000);
  }
  return NextResponse.json({ ok: true });
}

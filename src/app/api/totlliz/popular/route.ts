import { NextResponse } from "next/server";
import { offered } from "@/app/totlliz/meaning";
import { popularWords } from "@/lib/totlliz";

export const runtime = "nodejs";

/** Words written most, for everyone to see: words and order only, never who wrote them. */
export async function GET(req: Request) {
  const lang = new URL(req.url).searchParams.get("lang") ?? "all";
  if (!/^(all|[a-z]{2})$/.test(lang)) return NextResponse.json({ words: [] }, { status: 400 });
  const words = (await popularWords(lang, offered)).map(({ text }) => text);
  return NextResponse.json({ words }, { headers: { "cache-control": "public, s-maxage=600, stale-while-revalidate=3600" } });
}

import { NextResponse } from "next/server";
import { hincr, hgetAll, hgetMany, K } from "@/lib/kv";
import { allowed } from "@/lib/totlliz";

export const runtime = "nodejs";

function keyOf(path: string | null): string {
  return (path && path.length <= 300 ? path : "/") || "/";
}

export async function GET(req: Request) {
  const path = keyOf(new URL(req.url).searchParams.get("path"));
  const all = await hgetAll(K.likes);
  return NextResponse.json({ count: all[path] ?? 0 });
}

export async function POST(req: Request) {
  const path = keyOf(new URL(req.url).searchParams.get("path"));
  // A few people may share one address, but nobody can push a work up alone.
  const count = (await allowed(req, `like:${path}`, 5)) ? await hincr(K.likes, path, 1) : (await hgetMany(K.likes, [path]))[0];
  return NextResponse.json({ count });
}

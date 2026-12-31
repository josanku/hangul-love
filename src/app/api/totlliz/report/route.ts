import { NextResponse } from "next/server";
import { K, hincr } from "@/lib/kv";
import { allowed, getPost } from "@/lib/totlliz";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const post = await getPost(new URL(req.url).searchParams.get("id") ?? "");
  if (!post) return NextResponse.json({ ok: false }, { status: 404 });
  if (await allowed(req, "report", 20)) await hincr(K.reports, post.id);
  return NextResponse.json({ ok: true });
}

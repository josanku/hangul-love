import { NextResponse } from "next/server";
import { isKVConfigured } from "@/lib/kv";
import { addPost, allowed, count, getPost, jpegOf, listPosts, ownsPost, removePost, textOf } from "@/lib/totlliz";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PAGE = 12;
const clean = (v: unknown, n: number) => String(v ?? "").replace(/\s+/g, " ").trim().slice(0, n);

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams;
  const from = Math.max(0, Math.floor(Number(q.get("from")) || 0));
  const posts = await listPosts(from, PAGE, q.get("sort") === "likes");
  return NextResponse.json({ posts, next: posts.length ? from + PAGE : null });
}

export async function POST(req: Request) {
  if (!isKVConfigured() && process.env.NODE_ENV === "production") {
    return NextResponse.json({ ok: false, error: "storage" }, { status: 503 });
  }
  const b = await req.json().catch(() => null);
  const text = textOf(b?.s);
  const img = jpegOf(b?.img);
  if (!text?.trim() || !img) return NextResponse.json({ ok: false, error: "bad" }, { status: 400 });
  if (!(await allowed(req, "post", 20))) return NextResponse.json({ ok: false, error: "many" }, { status: 429 });
  const made = await addPost({ s: b.s, text, img, name: clean(b.name, 40) || "익명", note: clean(b.note, 200) });
  await count("post").catch(() => {});
  return NextResponse.json({ ok: true, ...made });
}

/** The poster (with the key their browser kept) or the operator removes a post. */
export async function DELETE(req: Request) {
  const post = await getPost(new URL(req.url).searchParams.get("id") ?? "");
  if (!post) return NextResponse.json({ ok: false }, { status: 404 });
  const admin = process.env.ADMIN_KEY && req.headers.get("x-admin-key") === process.env.ADMIN_KEY;
  if (!admin && !ownsPost(post, req.headers.get("x-post-key"))) return NextResponse.json({ ok: false }, { status: 401 });
  await removePost(post.id);
  return NextResponse.json({ ok: true });
}

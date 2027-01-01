import { NextResponse } from "next/server";
import { SOURCE_NAMES, addPromoPost, promoPosts, removePromoPost, saveNumbers, visits } from "@/lib/promo";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowed = (req: Request) => !!process.env.ADMIN_KEY && req.headers.get("x-admin-key") === process.env.ADMIN_KEY;
const no = (status: number) => NextResponse.json({ ok: false }, { status });

/** What our posts brought: visits by place, and the numbers shown on each post. */
export async function GET(req: Request) {
  if (!allowed(req)) return no(401);
  const [v, p] = await Promise.all([visits(), promoPosts()]);
  return NextResponse.json({ ok: true, names: SOURCE_NAMES, ...v, ...p });
}

/** { add: { src, title, url } } or { id, views, likes, comments } */
export async function POST(req: Request) {
  if (!allowed(req)) return no(401);
  const b = await req.json().catch(() => null);
  if (!b || typeof b !== "object") return no(400);
  return (b.add ? await addPromoPost(b.add) : await saveNumbers(b.id, b)) ? NextResponse.json({ ok: true }) : no(400);
}

export async function DELETE(req: Request) {
  if (!allowed(req)) return no(401);
  await removePromoPost(new URL(req.url).searchParams.get("id") ?? "");
  return NextResponse.json({ ok: true });
}

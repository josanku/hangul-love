import { NextResponse } from "next/server";
import { hincr, K, today } from "@/lib/kv";
import { countVisit } from "@/lib/promo";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { path, first, ref, from } = await req.json();
    if (typeof path !== "string" || path.length > 300) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    await hincr(K.views, path || "/");
    await hincr(K.daily, today());
    const src = first === true ? await countVisit(ref, from, req.headers.get("user-agent") ?? "") : undefined;
    return NextResponse.json({ ok: true, src });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

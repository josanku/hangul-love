import { NextRequest, NextResponse } from "next/server";
import { K, isKVConfigured, strGet, strSetNew } from "@/lib/kv";
import { allowed, code, jpegOf, textOf } from "@/lib/totlliz";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PREVIEW_DAYS = 90;

/**
 * Makes a short address for a TOTL LIZ picture. The address depends on the state and the preview
 * together, so nobody can attach another preview to somebody else's link.
 */
export async function POST(req: NextRequest) {
  // Memory-only storage would forget the link, so the tool falls back to the long one.
  if (!isKVConfigured() && process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "no storage" }, { status: 503 });
  }
  const body = await req.json().catch(() => null);
  const s = body?.s;
  if (textOf(s) === null) return NextResponse.json({ error: "bad state" }, { status: 400 });
  const img = jpegOf(body.img);
  try {
    if (!(await allowed(req, "short", 100))) return NextResponse.json({ error: "too many" }, { status: 429 });
    const all = code(img ? `${s}|${img}` : s);
    for (let n = 6; n <= 12; n++) {
      const id = all.slice(0, n);
      if ((await strSetNew(K.short(id), s)) || (await strGet(K.short(id))) === s) {
        if (img) await strSetNew(K.shortImg(id), img, PREVIEW_DAYS * 86400);
        return NextResponse.json({ id });
      }
    }
  } catch {}
  return NextResponse.json({ error: "failed" }, { status: 500 });
}

import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { K, isKVConfigured, strGet, strSetNew, withinRate } from "@/lib/kv";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ABC = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz"; // no 0 O 1 I l

function code(s: string): string {
  let out = "";
  for (const b of createHash("sha256").update(s).digest()) out += ABC[b % ABC.length];
  return out;
}

/** The tool packs its state as base64url JSON with a `text` string. */
function valid(s: unknown): s is string {
  if (typeof s !== "string" || s.length > 4000 || !/^eyJ[\w-]+$/.test(s)) return false;
  try {
    const o = JSON.parse(Buffer.from(s, "base64url").toString("utf8"));
    return typeof o?.text === "string" && o.text.length <= 500;
  } catch {
    return false;
  }
}

/** Makes a short address for a TOTL LIZ picture. The same picture always gets the same one. */
export async function POST(req: NextRequest) {
  // Memory-only storage would forget the link, so the tool falls back to the long one.
  if (!isKVConfigured() && process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "no storage" }, { status: 503 });
  }
  const s = (await req.json().catch(() => null))?.s;
  if (!valid(s)) return NextResponse.json({ error: "bad state" }, { status: 400 });
  try {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "?";
    const who = createHash("sha256").update(ip).digest("hex").slice(0, 16);
    if (!(await withinRate(K.shortRate(who), 100, 3600))) {
      return NextResponse.json({ error: "too many" }, { status: 429 });
    }
    const all = code(s);
    for (let n = 6; n <= 12; n++) {
      const id = all.slice(0, n);
      if ((await strSetNew(K.short(id), s)) || (await strGet(K.short(id))) === s) {
        return NextResponse.json({ id });
      }
    }
  } catch {}
  return NextResponse.json({ error: "failed" }, { status: 500 });
}

import { NextResponse } from "next/server";
import { EVENTS, count, type EventName } from "@/lib/totlliz";

import { countAct } from "@/lib/promo";

export const runtime = "nodejs";

/** Counts one use of the tool. Only the day and the kind are kept, nothing about the person. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null), e = body?.e;
  if (typeof e !== "string" || !Object.hasOwn(EVENTS, e) || e === "post") return NextResponse.json({ ok: false }, { status: 400 });
  await count(e as EventName);
  await countAct(body.src, e);
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { del, jsonGetMany, K, listRange, listRemove } from "@/lib/kv";
import type { Proposal } from "@/lib/proposals";

export const runtime = "nodejs";

const authorized = (req: Request) => !!process.env.ADMIN_KEY && req.headers.get("x-admin-key") === process.env.ADMIN_KEY;

export async function GET(req: Request) {
  if (!authorized(req)) return NextResponse.json({ ok: false }, { status: 401 });
  const ids = await listRange(K.proposals, 0, 199);
  const list = (await jsonGetMany<Proposal>(ids.map(K.proposal))).filter(Boolean);
  return NextResponse.json({ ok: true, mail: !!(process.env.RESEND_API_KEY && process.env.PROPOSAL_TO), list });
}

export async function DELETE(req: Request) {
  if (!authorized(req)) return NextResponse.json({ ok: false }, { status: 401 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!/^[0-9a-z]{8,30}$/.test(id)) return NextResponse.json({ ok: false }, { status: 400 });
  await del(K.proposal(id));
  await listRemove(K.proposals, id);
  return NextResponse.json({ ok: true });
}

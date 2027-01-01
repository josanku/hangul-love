import { NextResponse } from "next/server";
import { isKVConfigured, K, listPush, strSetNew } from "@/lib/kv";
import { ABOUTS, ABOUT_KO, isEmail, type About, type Proposal } from "@/lib/proposals";
import { allowed } from "@/lib/totlliz";

export const runtime = "nodejs";

const YEAR = 365 * 24 * 3600;
const line = (v: unknown, n: number) => String(v ?? "").replace(/[\r\n<>]/g, " ").trim().slice(0, n);

/** Sends the proposal by mail (Resend). Needs RESEND_API_KEY and PROPOSAL_TO; without them the proposal is only kept for /admin. */
async function mail(p: Proposal): Promise<boolean> {
  const key = process.env.RESEND_API_KEY, to = process.env.PROPOSAL_TO;
  if (!key || !to) return false;
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.PROPOSAL_FROM || "hangul.love <onboarding@resend.dev>",
        to: [to],
        reply_to: p.email,
        subject: `[한글.love 협력 제안] ${ABOUT_KO[p.about]} · ${p.name}`,
        text: `${p.text}\n\n---\n종류: ${ABOUT_KO[p.about]}\n이름: ${p.name}\n소속: ${p.org || "-"}\n이메일: ${p.email}\n\n이 메일에 답장하면 제안한 분에게 갑니다.`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) console.error("propose mail", r.status);
    return r.ok;
  } catch {
    console.error("propose mail failed");
    return false;
  }
}

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  if (b.site) return NextResponse.json({ ok: true }); // the hidden box was filled in: a robot
  const p: Proposal = {
    id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
    about: ABOUTS.includes(b.about as About) ? (b.about as About) : "other",
    name: line(b.name, 60), org: line(b.org, 80), email: line(b.email, 121),
    text: String(b.text ?? "").trim().slice(0, 3000), ts: new Date().toISOString(),
  };
  if (!p.name || !p.text || !isEmail(p.email) || b.agree !== true) return NextResponse.json({ ok: false, error: "fields" }, { status: 400 });
  if (!(await allowed(req, "propose", 5))) return NextResponse.json({ ok: false, error: "many" }, { status: 429 });
  p.mailed = await mail(p);
  let kept = false;
  try {
    kept = (await strSetNew(K.proposal(p.id), JSON.stringify(p), YEAR)) && (isKVConfigured() || process.env.NODE_ENV !== "production");
    if (kept) await listPush(K.proposals, p.id, 1000);
  } catch { kept = false; }
  // Never tell the visitor it arrived when it went nowhere
  return p.mailed || kept ? NextResponse.json({ ok: true }) : NextResponse.json({ ok: false }, { status: 500 });
}

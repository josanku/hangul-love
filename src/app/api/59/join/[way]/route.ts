import { NextResponse } from "next/server";
import { hset, K, withinRate } from "@/lib/kv";
import { isEmail } from "@/lib/proposals";
import { allowed } from "@/lib/totlliz";
import { checkCode, dayNo, enter, front, hashed, isOauth, isPhone, langOf, linkLetter, mailOn, makeLink, member, openLink, ours, phoneOn, post, setMember, signIn, signOut, start, textCode, whoIs } from "@/lib/join59";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ way: string }> };
const no = (error: string, status: number) => NextResponse.json({ ok: false, error }, { status });
const yes = (cookie?: string, more = {}) => NextResponse.json({ ok: true, ...more }, { headers: { "cache-control": "no-store", ...(cookie ? { "set-cookie": cookie } : {}) } });

/** Off to Google, Apple and the others. ok=1 says that the person ticked the box (14 or older, has seen what is kept). */
export async function GET(req: Request, { params }: Ctx) {
  const { way } = await params, q = new URL(req.url).searchParams, lang = langOf(q.get("lang"));
  if (!isOauth(way) || q.get("ok") !== "1" || !(await allowed(req, "join59", 40))) return NextResponse.redirect(front(lang, "join"));
  const s = start(way), r = NextResponse.redirect(s.url);
  r.headers.append("set-cookie", `h59j=${way}.${s.state}.${s.verifier}.${lang}; Path=/api/59/join; HttpOnly; SameSite=Lax; Max-Age=600${process.env.NODE_ENV === "production" ? "; Secure" : ""}`);
  return r;
}

export async function POST(req: Request, { params }: Ctx) {
  const { way } = await params;
  if (!ours(req)) return no("origin", 403);
  if (way === "out") return yes(await signOut(req));
  const b = await req.json().catch(() => null), lang = langOf(b?.lang);

  if (way === "email") {
    if (!mailOn()) return no("off", 404);
    const mail = typeof b?.mail === "string" ? b.mail.trim().toLowerCase() : "", me = b?.add === true ? await whoIs(req) : null;
    if (!isEmail(mail)) return no("mail", 400);
    if (b.add === true ? !me : b.ok !== true) return no("ok", 400);
    if (!(await allowed(req, "join59mail", 6)) || !(await withinRate(K.rate("join59to", hashed(mail)), 4, 3600)) || !(await withinRate(K.rate("join59mails", String(dayNo())), Number(process.env.JOIN_MAIL_LINKS) || 60, 90000))) return no("many", 429);
    const t = await makeLink({ mail, lang, daily: b.add === true || b.daily === true, ...(me ? { uid: me.uid } : {}) });
    return (await post([linkLetter(mail, t, lang, !!me)])) ? yes() : no("send", 502);
  }
  // The link from the letter, sent on by the page itself so that mail scanners do not use it up.
  if (way === "open") {
    const l = typeof b?.t === "string" && /^[\w-]{20,64}$/.test(b.t) ? await openLink(b.t) : null;
    if (!l) return no("old", 410);
    const uid = l.uid ?? (await enter("email", l.mail, l.lang)), m = await member(uid);
    if (!m) return no("old", 410);
    if (l.daily) {
      await setMember(uid, { ...m, mail: l.mail, lang: l.lang });
      await hset(K.mail59, uid, dayNo());
    }
    return yes(l.uid ? undefined : await signIn(uid), { daily: l.daily });
  }
  if (way === "phone") {
    if (!phoneOn()) return no("off", 404);
    if (!isPhone(b?.phone)) return no("phone", 400);
    if (b.code === undefined) {
      if (b.ok !== true) return no("ok", 400);
      // Every text costs money: few per person, and a ceiling for the day.
      if (!(await allowed(req, "join59sms", 4)) || !(await withinRate(K.rate("join59num", hashed(b.phone)), 3, 3600)) || !(await withinRate(K.rate("join59texts", String(dayNo())), Number(process.env.JOIN_SMS_MAX) || 50, 90000))) return no("many", 429);
      return (await textCode(b.phone, lang)) ? yes() : no("send", 502);
    }
    if (typeof b.code !== "string" || !/^\d{4,10}$/.test(b.code)) return no("code", 400);
    if (!(await allowed(req, "join59code", 20)) || !(await withinRate(K.rate("join59try", hashed(b.phone)), 8, 3600))) return no("many", 429);
    if (!(await checkCode(b.phone, b.code))) return no("code", 400);
    return yes(await signIn(await enter("phone", b.phone, lang)));
  }
  return no("way", 404);
}

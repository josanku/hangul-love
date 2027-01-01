import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { cookieOf, enter, finish, front, isOauth, langOf, signIn } from "@/lib/join59";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Google, Apple and the others send the person back here. */
export async function GET(req: Request, { params }: { params: Promise<{ way: string }> }) {
  const { way } = await params, q = new URL(req.url).searchParams, [w, state = "", verifier = "", l] = (cookieOf(req, "h59j") ?? "").split("."), lang = langOf(l);
  const code = q.get("code"), ok = isOauth(way) && w === way && !!state && !!code && same(state, q.get("state") ?? "");
  const who = ok ? await finish(way, code, verifier) : undefined;
  const r = NextResponse.redirect(front(lang, who ? "joined" : q.get("error") ? "join" : "nojoin"));
  r.headers.append("set-cookie", "h59j=; Path=/api/59/join; HttpOnly; SameSite=Lax; Max-Age=0");
  if (who) r.headers.append("set-cookie", await signIn(await enter(way, who, lang)));
  r.headers.set("cache-control", "no-store");
  return r;
}

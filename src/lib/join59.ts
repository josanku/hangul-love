import "server-only";
import { createHash, createHmac, createPrivateKey, randomBytes, sign, timingSafeEqual } from "node:crypto";
import { del, hdel, isKVConfigured, jsonGetMany, K, keep, strGet, strSet, strSetNew } from "./kv";

/**
 * Members of 59한글. Nothing here runs until JOIN59_SECRET is set, and each way in shows only when its own keys are set.
 * We keep no password, name, picture or phone number. Who someone is at Google, LINE and so on is kept as a keyed hash.
 * An email address is kept only for people who asked for the daily word.
 */
const env = (k: string) => process.env[k]?.trim() || "";
export const SITE59 = process.env.NODE_ENV === "production" ? "https://hangul.love" : env("JOIN59_ORIGIN") || "http://localhost:3000";
const YEAR = 366 * 86400, SESSION = 180 * 86400;
export const LINK_MINUTES = 15;

export type Lang = "ko" | "en";
export const langOf = (v: unknown): Lang => (v === "ko" ? "ko" : "en");
export const front = (l: Lang, hash = "") => `${SITE59}/59${l === "ko" ? "/ko" : ""}${hash && `#${hash}`}`;
export const joinOn = () => env("JOIN59_SECRET").length >= 32 && (isKVConfigured() || process.env.NODE_ENV !== "production");

const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const mac = (s: string) => createHmac("sha256", env("JOIN59_SECRET")).update(s).digest("hex");
export const random = (n = 32) => randomBytes(n).toString("base64url");
export const hashed = (s: string) => mac(`rate|${s}`).slice(0, 24);

// ── Ways in ──────────────────────────────────────────────────────────
type Token = { access_token?: string; id_token?: string };
type Way = { at: string; token: string; scope: string; more?: Record<string, string>; basic?: boolean; who: (t: Token, id: string, secret: string) => Promise<string | undefined> };

const ask = async (url: string, init: RequestInit = {}) => {
  const r = await fetch(url, { ...init, signal: AbortSignal.timeout(8000), cache: "no-store" });
  return r.ok ? ((await r.json()) as Record<string, unknown>) : null;
};
const text = (v: unknown) => (typeof v === "string" || typeof v === "number" ? String(v) : undefined);
const bearer = (t: Token) => ({ headers: { Authorization: `Bearer ${t.access_token}` } });
/** The token comes straight from the company over TLS, so its claims are checked and its signature is not needed (OpenID Connect Core 3.1.3.7). */
const claims = (iss: string[]) => async (t: Token, id: string) => {
  try {
    const c = JSON.parse(Buffer.from(t.id_token!.split(".")[1], "base64url").toString());
    return iss.includes(c.iss) && c.aud === id && c.exp * 1000 > Date.now() ? text(c.sub) : undefined;
  } catch {
    return undefined;
  }
};
const FB = "https://graph.facebook.com/v25.0";
const WAYS: Record<string, Way> = {
  google: { at: "https://accounts.google.com/o/oauth2/v2/auth", token: "https://oauth2.googleapis.com/token", scope: "openid email", more: { prompt: "select_account" }, who: claims(["https://accounts.google.com", "accounts.google.com"]) },
  apple: { at: "https://appleid.apple.com/auth/authorize", token: "https://appleid.apple.com/auth/token", scope: "", more: { response_mode: "query" }, who: claims(["https://appleid.apple.com"]) },
  facebook: { at: "https://www.facebook.com/v25.0/dialog/oauth", token: `${FB}/oauth/access_token`, scope: "public_profile", who: async (t, _id, secret) => text((await ask(`${FB}/me?fields=id&appsecret_proof=${createHmac("sha256", secret).update(t.access_token!).digest("hex")}`, bearer(t)))?.id) },
  line: { at: "https://access.line.me/oauth2/v2.1/authorize", token: "https://api.line.me/oauth2/v2.1/token", scope: "openid", who: claims(["https://access.line.me"]) },
  kakao: { at: "https://kauth.kakao.com/oauth/authorize", token: "https://kauth.kakao.com/oauth/token", scope: "", who: async (t) => text((await ask("https://kapi.kakao.com/v2/user/me", bearer(t)))?.id) },
  x: { at: "https://x.com/i/oauth2/authorize", token: "https://api.x.com/2/oauth2/token", scope: "users.read tweet.read", basic: true, who: async (t) => text(((await ask("https://api.x.com/2/users/me", bearer(t)))?.data as { id?: string } | undefined)?.id) },
  discord: { at: "https://discord.com/oauth2/authorize", token: "https://discord.com/api/oauth2/token", scope: "identify", who: async (t) => text((await ask("https://discord.com/api/v10/users/@me", bearer(t)))?.id) },
};
/** PKCE is sent where the company documents it. */
const PKCE = ["google", "line", "x", "discord"];

const idOf = (w: string) => env(`JOIN_${w.toUpperCase()}_ID`);
const appleReady = () => !!(env("JOIN_APPLE_TEAM") && env("JOIN_APPLE_KEY_ID") && env("JOIN_APPLE_KEY"));
const secretOf = (w: string) => {
  if (w !== "apple") return env(`JOIN_${w.toUpperCase()}_SECRET`);
  // Apple's secret is a short-lived token we sign ourselves.
  const part = (o: object) => Buffer.from(JSON.stringify(o)).toString("base64url"), now = Math.floor(Date.now() / 1000);
  const body = `${part({ alg: "ES256", kid: env("JOIN_APPLE_KEY_ID") })}.${part({ iss: env("JOIN_APPLE_TEAM"), iat: now, exp: now + 300, aud: "https://appleid.apple.com", sub: idOf("apple") })}`;
  return `${body}.${sign("sha256", Buffer.from(body), { key: createPrivateKey(env("JOIN_APPLE_KEY").replace(/\\n/g, "\n")), dsaEncoding: "ieee-p1363" }).toString("base64url")}`;
};
export const isOauth = (w: string) => Object.hasOwn(WAYS, w) && joinOn() && !!idOf(w) && (w === "apple" ? appleReady() : !!env(`JOIN_${w.toUpperCase()}_SECRET`));
export const mailOn = () => joinOn() && !!env("RESEND_API_KEY") && !!env("JOIN_MAIL_FROM");
export const phoneOn = () => joinOn() && !!env("TWILIO_ACCOUNT_SID") && !!env("TWILIO_AUTH_TOKEN") && !!env("TWILIO_VERIFY_SID");
export const waysOn = () => [...Object.keys(WAYS).filter(isOauth), ...(mailOn() ? ["email"] : []), ...(phoneOn() ? ["phone"] : [])];

const back = (w: string) => `${SITE59}/api/59/join/${w}/back`;
/** Where to send the person, and what their browser must bring back. */
export function start(w: string) {
  const state = random(24), verifier = random(), way = WAYS[w];
  const q = new URLSearchParams({ client_id: idOf(w), redirect_uri: back(w), response_type: "code", state, ...way.more });
  if (way.scope) q.set("scope", way.scope);
  if (PKCE.includes(w)) { q.set("code_challenge", createHash("sha256").update(verifier).digest("base64url")); q.set("code_challenge_method", "S256"); }
  return { url: `${way.at}?${q}`, state, verifier };
}
/** Trades the code for who the person is there. */
export async function finish(w: string, code: string, verifier: string): Promise<string | undefined> {
  const way = WAYS[w], id = idOf(w);
  try {
    const secret = secretOf(w);
    const body = new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: back(w), client_id: id, ...(way.basic ? {} : { client_secret: secret }), ...(PKCE.includes(w) ? { code_verifier: verifier } : {}) });
    const t = await ask(way.token, { method: "POST", body, headers: way.basic ? { Authorization: `Basic ${Buffer.from(`${encodeURIComponent(id)}:${encodeURIComponent(secret)}`).toString("base64")}` } : {} });
    return t ? await way.who(t as Token, id, secret) : undefined;
  } catch (e) {
    console.error("join59", w, e instanceof Error ? e.name : "failed");
    return undefined;
  }
}

// ── Phone: the code is made, sent and checked by Twilio Verify ───────
export const isPhone = (s: unknown): s is string => typeof s === "string" && /^\+[1-9]\d{7,14}$/.test(s);
async function twilio(path: string, body: Record<string, string>) {
  try {
    return await ask(`https://verify.twilio.com/v2/Services/${env("TWILIO_VERIFY_SID")}/${path}`, { method: "POST", body: new URLSearchParams(body), headers: { Authorization: `Basic ${Buffer.from(`${env("TWILIO_ACCOUNT_SID")}:${env("TWILIO_AUTH_TOKEN")}`).toString("base64")}` } });
  } catch {
    return null;
  }
}
export const textCode = async (to: string, lang: Lang) => !!(await twilio("Verifications", { To: to, Channel: "sms", Locale: lang }));
export const checkCode = async (to: string, code: string) => (await twilio("VerificationCheck", { To: to, Code: code }))?.status === "approved";

// ── Members ──────────────────────────────────────────────────────────
export type Member = { w: string; id: string; at: string; lang: Lang; mail?: string };
const key = (what: string, id: string) => K.join59(what, id);

/** Finds the member, or makes one. Everything about a member is forgotten a year after the last visit. */
export async function enter(w: string, who: string, lang: Lang): Promise<string> {
  const id = mac(`${w}|${who}`), fresh = `m${randomBytes(12).toString("hex")}`;
  const uid = (await strSetNew(key("id", id), fresh, YEAR)) ? fresh : (await strGet(key("id", id))) ?? fresh;
  if (!(await member(uid))) await strSet(key("m", uid), JSON.stringify({ w, id, lang, at: new Date().toISOString().slice(0, 10) } satisfies Member), YEAR);
  return uid;
}
export const member = async (uid: string) => (await jsonGetMany<Member>([key("m", uid)]))[0];
export const setMember = (uid: string, m: Member) => strSet(key("m", uid), JSON.stringify(m), YEAR);
export const nick = (uid: string) => mac(`nick|${uid}`).slice(0, 12); // lets a browser notice that another person signed in

export async function forget(uid: string) {
  const m = await member(uid);
  await Promise.all([del(key("m", uid), key("save", uid), ...(m ? [key("id", m.id)] : [])), hdel(K.mail59, uid), hdel(K.mailed59, uid)]);
}

const COOKIE = "h59s";
const cookie = (v: string, age: number) => `${COOKIE}=${v}; Path=/api/59; HttpOnly; SameSite=Lax; Max-Age=${age}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
export const cookieOf = (req: Request, name: string) => req.headers.get("cookie")?.match(new RegExp(`(?:^|; )${name}=([\\w.-]+)`))?.[1];
export async function signIn(uid: string): Promise<string> {
  const s = random();
  await strSet(key("ses", sha(s)), uid, SESSION);
  return cookie(s, SESSION);
}
export async function signOut(req: Request): Promise<string> {
  const s = cookieOf(req, COOKIE);
  if (s) await del(key("ses", sha(s)));
  return cookie("", 0);
}
export async function whoIs(req: Request): Promise<{ uid: string; m: Member } | null> {
  const s = joinOn() && cookieOf(req, COOKIE);
  const uid = s ? await strGet(key("ses", sha(s))) : null, m = uid ? await member(uid) : null;
  return uid && m ? { uid, m } : null;
}
export const stayAYear = (uid: string, m: Member) => Promise.all([keep(key("m", uid), YEAR), keep(key("id", m.id), YEAR), keep(key("save", uid), YEAR)]);
/** Other sites cannot make a visitor's browser change anything here. */
export const ours = (req: Request) => (req.headers.get("origin") ?? "") === SITE59 || (process.env.NODE_ENV !== "production" && !req.headers.get("origin"));

export const loadSave = async (uid: string) => (await jsonGetMany<Record<string, unknown>>([key("save", uid)]))[0];
export const putSave = (uid: string, json: string) => strSet(key("save", uid), json, YEAR);

// ── Links in letters ─────────────────────────────────────────────────
export type Link = { mail: string; lang: Lang; daily: boolean; uid?: string };
export async function makeLink(l: Link): Promise<string> {
  const t = random();
  await strSet(key("once", sha(t)), JSON.stringify(l), LINK_MINUTES * 60);
  return t;
}
/** A link opens once. */
export async function openLink(t: string): Promise<Link | null> {
  const k = key("once", sha(t)), l = (await jsonGetMany<Link>([k]))[0];
  if (!l || !(await strSetNew(`${k}:used`, "x", LINK_MINUTES * 60))) return null;
  await del(k);
  return l;
}
export const stopToken = (uid: string) => `${uid}.${mac(`stop|${uid}`).slice(0, 32)}`;
export function stopOf(t: string): string | null {
  const [uid] = t.split("."), want = Buffer.from(stopToken(uid)), got = Buffer.from(t);
  return want.length === got.length && timingSafeEqual(want, got) ? uid : null;
}

export type Letter = { to: string; subject: string; text: string; html: string; stop?: string };
export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
export async function post(letters: Letter[]): Promise<boolean> {
  try {
    const body = letters.map((l) => ({ from: env("JOIN_MAIL_FROM"), to: [l.to], subject: l.subject, text: l.text, html: l.html, ...(l.stop ? { headers: { "List-Unsubscribe": `<${SITE59}/api/59/mail?stop=${l.stop}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } } : {}) }));
    const r = await fetch("https://api.resend.com/emails/batch", { method: "POST", headers: { Authorization: `Bearer ${env("RESEND_API_KEY")}`, "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(15000) });
    if (!r.ok) console.error("join59 mail", r.status);
    return r.ok;
  } catch {
    console.error("join59 mail failed");
    return false;
  }
}
const box = (inner: string) => `<div style="max-width:480px;margin:0 auto;padding:28px 20px;font-family:sans-serif;color:#15151a;font-size:17px;line-height:1.6">${inner}</div>`;
export function linkLetter(to: string, t: string, lang: Lang, mailOnly: boolean): Letter {
  const ko = lang === "ko", url = front(lang, `in=${t}`);
  const head = mailOnly ? (ko ? "하루 한 낱말을 이 주소로 받습니다" : "Get your daily word at this address") : ko ? "59한글에 들어오세요" : "Sign in to 59 Hangul";
  const button = mailOnly ? (ko ? "네, 받겠습니다" : "Yes, send it here") : ko ? "59한글 열기" : "Open 59 Hangul";
  const note = ko ? `${LINK_MINUTES}분 안에 한 번만 열립니다. 부탁한 적이 없다면 이 편지를 지우시면 됩니다.` : `This link works once, for ${LINK_MINUTES} minutes. If you didn’t ask for it, just delete this email.`;
  return { to, subject: head, text: `${head}\n\n${url}\n\n${note}`, html: box(`<h1 style="font-size:24px">${head}</h1><p><a href="${esc(url)}" style="display:inline-block;background:#0000f2;color:#fff;padding:14px 24px;border-radius:4px;text-decoration:none;font-weight:700">${button}</a></p><p style="color:#55565e;font-size:15px">${note}</p>`) };
}
export function wordLetter(uid: string, m: Member, i: number, w: { h: string; r: string; e: string; en: string; ko: string; wen: string }): Letter {
  const ko = m.lang === "ko", when = ko ? w.ko : w.wen, url = front(m.lang, `W${i}`), stop = stopToken(uid), off = front(m.lang, `stop=${stop}`);
  const go = ko ? "소리 듣고 따라 말하기" : "Hear it and say it", bye = ko ? "그만 받기" : "Stop these emails";
  return { to: m.mail!, stop, subject: `${w.e} ${w.h} · ${ko ? w.r : w.en}`, text: `${w.h}\n${w.r}\n${w.en}\n${when}\n\n${go}: ${url}\n\n${bye}: ${off}`, html: box(`<p style="font-size:44px;margin:0">${w.e}</p><p lang="ko" style="font-size:40px;font-weight:900;margin:8px 0;line-height:1.25">${esc(w.h)}</p><p style="color:#0000f2;font-weight:700;margin:0">${esc(w.r)}</p><p style="margin:12px 0 0"><b>${esc(w.en)}</b><br>${esc(when)}</p><p style="margin:24px 0"><a href="${url}" style="display:inline-block;background:#0000f2;color:#fff;padding:14px 24px;border-radius:4px;text-decoration:none;font-weight:700">${go}</a></p><p style="font-size:14px"><a href="${off}" style="color:#55565e">${bye}</a></p>`) };
}
export const dayNo = (t = Date.now()) => Math.floor((t + 9 * 3600e3) / 86400e3); // Korean day

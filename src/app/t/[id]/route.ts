import { K, strGet } from "@/lib/kv";
import { ID, textOf } from "@/lib/totlliz";
import { shareWords } from "./words";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/**
 * Short TOTL LIZ link: opens the tool with the saved words and look. It answers with a small page
 * instead of a redirect so that messengers can show the picture as the preview.
 */
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = ID.test(id) ? await strGet(K.short(id)).catch(() => null) : null;
  const text = textOf(s);
  if (text === null) return new Response(null, { status: 302, headers: { Location: "/totlliz" } });
  const q = new URL(req.url).searchParams, g = q.has("g"); // sent as a gift
  const w = shareWords(q.get("l"), text, g); // in the language of whoever shared it
  const to = `/totlliz?t=${id}${g ? "&g=1" : ""}#s=${s}`; // both checked above; `t` lets the page show likes for this link
  const own = [g && "g=1", w.lang !== "ko" && `l=${w.lang}`].filter(Boolean).join("&");
  const title = esc(`${text.replace(/\s+/g, " ").trim().slice(0, 60)} · ${w.name}`);
  const html = `<!DOCTYPE html><html lang="${w.lang}"${w.lang === "ar" ? ' dir="rtl"' : ""}><head><meta charset="utf-8"><title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:site_name" content="한글.love"><meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(w.line)}">
<meta property="og:url" content="https://hangul.love/t/${id}${own ? `?${esc(own)}` : ""}"><meta property="og:image" content="https://hangul.love/t/${id}/image.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<script>try{sessionStorage.getItem("hl.ref")||sessionStorage.setItem("hl.ref",document.referrer||"short:")}catch(e){}location.replace(${JSON.stringify(to)})</script><noscript><meta http-equiv="refresh" content="0;url=${to}"></noscript></head>
<body><a href="${to}">${w.open}</a></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}

import { K, strGet } from "@/lib/kv";
import { ID, textOf } from "@/lib/totlliz";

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
  const g = new URL(req.url).searchParams.has("g"); // sent as a gift
  const to = `/totlliz?t=${id}${g ? "&g=1" : ""}#s=${s}`; // both checked above; `t` lets the page show likes for this link
  const title = esc(`${text.replace(/\s+/g, " ").trim().slice(0, 60)} · ${g ? "한글아트 선물" : "토틀리즈 한글"}`);
  const html = `<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<meta property="og:type" content="website"><meta property="og:site_name" content="한글.love"><meta property="og:title" content="${title}">
<meta property="og:description" content="${g ? "친구가 영문 글자로 쓴 한글을 선물했습니다. 열어 보세요." : "영문 대문자를 돌리고 쌓아 쓴 한글입니다. 열어서 이어서 만들어 보세요."}">
<meta property="og:url" content="https://hangul.love/t/${id}${g ? "?g=1" : ""}"><meta property="og:image" content="https://hangul.love/t/${id}/image.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<script>try{sessionStorage.getItem("hl.ref")||sessionStorage.setItem("hl.ref",document.referrer||"short:")}catch(e){}location.replace(${JSON.stringify(to)})</script><noscript><meta http-equiv="refresh" content="0;url=${to}"></noscript></head>
<body><a href="${to}">토틀리즈 한글 열기</a></body></html>`;
  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}

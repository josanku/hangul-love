// 59한글 대문 넣기: node scripts/put59.mjs <사이트파일 폴더>
// 다른 곳에서 만든 index.html(영어)과 ko.html을 그대로 가져오고, 사이트 공통 서명, 방문 수, 옛 주소 이어 주기만 더한다.
import fs from "node:fs";
import path from "node:path";

const from = process.argv[2], to = path.join(import.meta.dirname, "../public/59");
const draw = (box) => `<svg viewBox="0 0 120 138" aria-hidden="true">${box}</svg>`;
const K = 'fill="none" stroke="currentColor" stroke-width="13"';
// Same drawing as src/components/Signature.tsx
const name = draw(`<circle cx="60" cy="52" r="40" ${K}/><circle cx="60" cy="122" r="11" fill="currentColor"/>`) + draw(`<path d="M50 14 92 92H8Z" ${K}/><path d="M113 4V134" ${K}/>`) + draw(`<rect x="26" y="12" width="68" height="68" ${K}/><path d="M4 118H116" ${K}/>`);
const sign = (l) => `<div class="ahs ${l}" dir="ltr"><a href="https://www.hangulart.com/ahsimeu${l === "ko" ? "" : "/en"}"><span role="img" aria-label="ᄋᆞ시므">${name}</span></a><i>powered by</i><a href="https://www.wehome.me" target="_blank" rel="noopener"><img src="/wehome/logo-${l}.svg" alt="${l === "ko" ? "위홈 여행 살다" : "Wehome K-LIVE"}" width="192" height="42" loading="lazy"></a></div>`;
// Shown under the front page only, in the language the page is in at that moment.
const css = `.ahs{display:none;flex-wrap:wrap;gap:4px 10px;align-items:center;padding:0 max(16px,calc(50vw - 560px)) 40px;color:#55565e}html:lang(ko) .home~.ahs.ko,html:lang(en) .home~.ahs.en{display:flex}.ahs a{display:inline-flex;min-height:44px;align-items:center}.ahs span{display:inline-flex;gap:4.2px}.ahs svg{display:block;overflow:visible;width:22.6px;height:26px}.ahs svg:nth-child(1){color:#0a3cff}.ahs svg:nth-child(2){color:#12a552}.ahs svg:nth-child(3){color:#e3200c}.ahs i{font-style:normal;font-size:15px;line-height:1}.ahs img{display:block}`;
// Old links such as /59#films open the films. The page is counted the same way as the others (src/components/TrackView.tsx): its address only.
// The address decides the language: /59 opens in English and /59/ko in Korean, whatever was chosen last, and the language button changes the address too.
const js = (page) => `{const h=document.documentElement;try{const k=JSON.parse(localStorage.han59||"{}");if(k.lang&&k.lang!=h.lang){k.lang=h.lang;localStorage.han59=JSON.stringify(k)}}catch(e){}new MutationObserver(()=>{const p=h.lang=="ko"?"/59/ko":"/59";if(location.pathname!=p)history.replaceState(null,"",p+location.hash)}).observe(h,{attributes:true,attributeFilter:["lang"]})}if(/^#(slow|films)$/.test(location.hash))location.replace((document.documentElement.lang=="ko"?"":"/en")+"/59/films"+location.hash);else{let f,r;try{const s=sessionStorage;f=!s.getItem("hl.src");if(f)s.setItem("hl.src","direct");r=s.getItem("hl.ref")}catch(e){}r=r||document.referrer;fetch("/api/track",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(f?{path:"${page}",first:f,ref:r.split("/").slice(0,3).join("/"),from:new URLSearchParams(location.search).get("from")}:{path:"${page}"}),keepalive:true}).then(r=>r.json()).then(d=>{if(f&&d&&d.src)sessionStorage.setItem("hl.src",d.src)}).catch(()=>{})}`;

const once = (s, a, b) => { if (s.split(a).length !== 2) throw Error(`한 번만 있어야 합니다: ${a}`); return s.replace(a, () => b); };
for (const [f, page] of [["index.html", "/59"], ["ko.html", "/59/ko"]]) {
  let s = fs.readFileSync(path.join(from, f), "utf8");
  s = once(s, "</style></head>", `${css}</style></head>`);
  s = once(s, "</div><script>{", `</div>${sign("ko")}${sign("en")}<script>${js(page)}</script><script>{`);
  s = once(s, "</body>", '<script src="/59/talk.js" defer></script></body>'); // likes and opinions under each film
  s = s.replaceAll('src="real/', 'src="/59/real/v1/'); // the street picture in the ready-made front page
  // The same page also answers at 59seconds.kr: the ranking, the photo reader and the street photos must work there too.
  s = once(s, "location.hostname=='hangul.love'", String.raw`/^(hangul\.love|59seconds\.kr)$/.test(location.hostname)`);
  s = once(s, String.raw`/(^|\.)hangul\.love$/`, String.raw`/(^|\.)(hangul\.love|59seconds\.kr)$/`);
  s = s.replaceAll("location.hostname.endsWith('hangul.love')", String.raw`/(hangul\.love|59seconds\.kr)$/.test(location.hostname)`);
  fs.writeFileSync(path.join(to, f), s);
}
// Pictures that are already here are the same ones at full size: keep them. Calendars are always renewed.
for (const f of fs.readdirSync(from)) if (!f.endsWith(".html") && (f.endsWith(".ics") || !fs.existsSync(path.join(to, f)))) fs.copyFileSync(path.join(from, f), path.join(to, f));

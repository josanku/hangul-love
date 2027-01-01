// 한글.love: 도구의 단추와 설명을 페이지 언어(<html lang>)에 맞춰 바꾼다. 번역은 ui/<언어>.json 에 한국어를 열쇠로 적어 둔다.
{
const home=()=>{try{return parent.document.documentElement}catch(e){return document.documentElement}};
const more=document.currentScript?.dataset.more; // 다른 문자 글자판: 영어 풀이가 든 낱말 묶음의 주소
const SKIP='script,style,textarea,#read,#plain,#at,#by,#pad'+(more?'':',h1'),ATTR=['aria-label','title'],from=new WeakMap(),back={};
let map={},words=null; // words: 글자판의 짧은 낱말들. 이어 붙인 설명에서 긴 것부터 찾아 바꾼다
// 낱말로 이어 붙인 설명(예: 'I 눕힘')은 부분만 바꾼다
const put=s=>{const t=s.trim();return t in map?s.replace(t,map[t]):(words&&!/니다|[“‘]/.test(s)?s.replace(words,w=>map[w]).replace(/ (\d+)개/g,' ×$1'):s).replace(/오른쪽 90°|왼쪽 90°|눕힘|마침표|주소를 복사하지 못했습니다\./g,w=>map[w]??w)};
function text(n){if(n.parentElement?.closest(SKIP))return;const now=n.data;if(!now.trim())return;
 const ko=/[가-힣]/.test(now)?now:from.get(n)??back[now.trim()];if(!ko)return;from.set(n,ko);const v=put(ko);if(v!=now){back[v.trim()]=ko.trim();n.data=v}}
function attrs(e){if(e.matches(SKIP+',canvas')&&!e.matches('textarea'))return;for(const a of ATTR){const now=e.getAttribute(a);if(!now)continue;const k='ko'+a.replace(/\W/g,''),ko=e.dataset[k]??=/[가-힣]/.test(now)?now:'';if(!ko)continue;const v=put(ko);if(v!=now)e.setAttribute(a,v)}}
function all(r){if(r.nodeType==3)return text(r);if(r.nodeType!=1)return;attrs(r);for(const e of r.querySelectorAll('[aria-label],[title]'))attrs(e);const w=document.createTreeWalker(r,4);while(w.nextNode())text(w.currentNode)}
async function turn(){const l=home().lang||'ko';
 const get=async x=>{try{const r=await fetch('/totlliz/ui/'+x+'.json');return r.ok?await r.json():{}}catch(e){return{}}};
 const plus=more&&l!='ko'?await fetch(more).then(r=>r.json()).catch(()=>({})):{};const m=l=='ko'?{}:l=='en'?{...plus,...await get('en')}:{...plus,...await get('en'),...await get(l)};if((home().lang||'ko')!=l)return;
 map=m;words=more&&l!='ko'?new RegExp(Object.keys(plus).filter(k=>k.length<14&&/[가-힣]/.test(k)&&!/가지$/.test(k)).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g'):null;document.documentElement.lang=l;document.documentElement.dir=l=='ar'?'rtl':'ltr';all(document.body)}
new MutationObserver(ms=>{for(const m of ms)if(m.type=='characterData')text(m.target);else m.addedNodes.forEach(all)}).observe(document.body,{subtree:true,childList:true,characterData:true});
if(parent!=window)new MutationObserver(turn).observe(home(),{attributes:true,attributeFilter:['lang']});
const css=document.createElement('style');css.textContent='html:not([lang=ko]) .top p[lang=en]{display:none}canvas,.g,.q,#read,#plain,textarea{direction:ltr}';document.head.append(css);
turn();
}

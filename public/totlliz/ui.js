// 한글.love: 도구의 단추와 설명을 페이지 언어(<html lang>)에 맞춰 바꾼다. 번역은 ui/<언어>.json 에 한국어를 열쇠로 적어 둔다.
{
const home=()=>{try{return parent.document.documentElement}catch(e){return document.documentElement}};
const SKIP='script,style,textarea,#read,#plain,#at,#by,#pad,h1',ATTR=['aria-label','title'],from=new WeakMap(),back={};
let map={};
// 낱말로 이어 붙인 설명(예: 'I 눕힘')은 부분만 바꾼다
const put=s=>{const t=s.trim();return t in map?s.replace(t,map[t]):s.replace(/오른쪽 90°|왼쪽 90°|눕힘|마침표|주소를 복사하지 못했습니다\./g,w=>map[w]??w)};
function text(n){if(n.parentElement?.closest(SKIP))return;const now=n.data;if(!now.trim())return;
 const ko=/[가-힣]/.test(now)?now:from.get(n)??back[now.trim()];if(!ko)return;from.set(n,ko);const v=put(ko);if(v!=now){back[v.trim()]=ko.trim();n.data=v}}
function attrs(e){if(e.matches(SKIP+',canvas')&&!e.matches('textarea'))return;for(const a of ATTR){const now=e.getAttribute(a);if(!now)continue;const k='ko'+a.replace(/\W/g,''),ko=e.dataset[k]??=/[가-힣]/.test(now)?now:'';if(!ko)continue;const v=put(ko);if(v!=now)e.setAttribute(a,v)}}
function all(r){if(r.nodeType==3)return text(r);if(r.nodeType!=1)return;attrs(r);for(const e of r.querySelectorAll('[aria-label],[title]'))attrs(e);const w=document.createTreeWalker(r,4);while(w.nextNode())text(w.currentNode)}
async function turn(){const l=home().lang||'ko';
 const get=async x=>{try{const r=await fetch('/totlliz/ui/'+x+'.json');return r.ok?await r.json():{}}catch(e){return{}}};
 const m=l=='ko'?{}:l=='en'?await get('en'):{...await get('en'),...await get(l)};if((home().lang||'ko')!=l)return;
 map=m;document.documentElement.lang=l;document.documentElement.dir=l=='ar'?'rtl':'ltr';all(document.body)}
new MutationObserver(ms=>{for(const m of ms)if(m.type=='characterData')text(m.target);else m.addedNodes.forEach(all)}).observe(document.body,{subtree:true,childList:true,characterData:true});
if(parent!=window)new MutationObserver(turn).observe(home(),{attributes:true,attributeFilter:['lang']});
const css=document.createElement('style');css.textContent='html:not([lang=ko]) .top p[lang=en]{display:none}canvas,.g,.q,#read,#plain,textarea{direction:ltr}';document.head.append(css);
turn();
}

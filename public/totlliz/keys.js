// 한글.love: 한글 글쇠가 없는 사람을 위한 화면 자판(두벌식). 한국어 화면에서는 보이지 않고, 다른 언어에서 단추를 눌러 연다.
// 도구의 입력창에는 저절로 붙고, 다른 화면은 window.hangulKeys(입력칸, 놓을 자리, 단추 글)로 붙인다.
window.hangulKeys=(ta,host,name='한글 자판')=>{
const open=document.createElement('button'),pad=document.createElement('div');
const ROWS=['ㅂㅈㄷㄱㅅㅛㅕㅑㅐㅔ','ㅁㄴㅇㄹㅎㅗㅓㅏㅣ','⇧ㅋㅌㅊㅍㅠㅜㅡ⌫','.!? ␣⏎'],UP={'ㅂ':'ㅃ','ㅈ':'ㅉ','ㄷ':'ㄸ','ㄱ':'ㄲ','ㅅ':'ㅆ','ㅐ':'ㅒ','ㅔ':'ㅖ'};
const SAY={'ㅂ':'b','ㅈ':'j','ㄷ':'d','ㄱ':'g','ㅅ':'s','ㅛ':'yo','ㅕ':'yeo','ㅑ':'ya','ㅐ':'ae','ㅔ':'e','ㅃ':'pp','ㅉ':'jj','ㄸ':'tt','ㄲ':'kk','ㅆ':'ss','ㅒ':'yae','ㅖ':'ye','ㅁ':'m','ㄴ':'n','ㅇ':'ng','ㄹ':'r, l','ㅎ':'h','ㅗ':'o','ㅓ':'eo','ㅏ':'a','ㅣ':'i','ㅋ':'k','ㅌ':'t','ㅊ':'ch','ㅍ':'p','ㅠ':'yu','ㅜ':'u','ㅡ':'eu'};
const L=[...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'],V=[...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'],T=['',...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
const JOIN={'ㅗㅏ':'ㅘ','ㅗㅐ':'ㅙ','ㅗㅣ':'ㅚ','ㅜㅓ':'ㅝ','ㅜㅔ':'ㅞ','ㅜㅣ':'ㅟ','ㅡㅣ':'ㅢ','ㄱㅅ':'ㄳ','ㄴㅈ':'ㄵ','ㄴㅎ':'ㄶ','ㄹㄱ':'ㄺ','ㄹㅁ':'ㄻ','ㄹㅂ':'ㄼ','ㄹㅅ':'ㄽ','ㄹㅌ':'ㄾ','ㄹㅍ':'ㄿ','ㄹㅎ':'ㅀ','ㅂㅅ':'ㅄ'};
const CUT=Object.fromEntries(Object.entries(JOIN).map(([k,v])=>[v,k]));
const make=(l,v,t='')=>String.fromCharCode(0xac00+(L.indexOf(l)*21+V.indexOf(v))*28+T.indexOf(t));
const split=c=>{const n=c.charCodeAt(0)-0xac00;return n>=0&&n<11172?[L[n/588|0],V[(n/28|0)%21],T[n%28]]:null};
// 앞 글자에 낱자 하나를 잇는다. 이어지지 않으면 새 글자로 둔다
function add(c,j){const s=c&&split(c);
 if(V.includes(j)){
  if(s){const[l,v,t]=s;if(!t)return JOIN[v+j]?make(l,JOIN[v+j]):c+j;const p=CUT[t]||t,last=p.at(-1),rest=CUT[t]?p[0]:'';return make(l,v,rest)+make(last,j)}
  return L.includes(c)?make(c,j):JOIN[c+j]||c+j}
 if(s){const[l,v,t]=s;if(!t&&T.includes(j))return make(l,v,j);if(JOIN[t+j])return make(l,v,JOIN[t+j])}
 return c+j}
// 지우기는 마지막 낱자부터
function drop(c){const s=split(c);if(!s)return'';const[l,v,t]=s;return t?make(l,v,CUT[t]?.[0]||''):CUT[v]?make(l,CUT[v][0]):l}
let up=false,live=-1; // live: 아직 이어 쓸 수 있는 글자가 끝나는 자리
const put=(from,to,s,keep)=>{ta.setRangeText(s,from,to,'end');live=keep?ta.selectionEnd:-1;ta.dispatchEvent(new InputEvent('input',{bubbles:true}))};
function press(k){let a=ta.selectionStart,b=ta.selectionEnd,on=a==b&&a==live&&a>0;
 if(k=='⇧'){up=!up;return face()}
 if(k=='⌫'){if(a!=b)put(a,b,'');else if(a){const s=on?drop(ta.value[a-1]):'';put(a-1,a,s,on&&s)}return}
 if(k=='⏎'||k=='␣'||'.!?'.includes(k))return put(a,b,k=='⏎'?'\n':k=='␣'?' ':k);
 const j=up&&UP[k]||k;on?put(a-1,a,add(ta.value[a-1],j),true):put(a,b,j,true);if(up){up=false;face()}}
function face(){for(const b of pad.querySelectorAll('button')){const k=b.dataset.k,j=up&&UP[k]||k;if(SAY[k])b.innerHTML=`<b>${j}</b><small>${SAY[j]}</small>`;if(k=='⇧')b.setAttribute('aria-pressed',up)}}
pad.id='pad';pad.hidden=true;pad.dir='ltr';
pad.innerHTML=ROWS.map(r=>`<div>${[...r.replace(' ','')].map(k=>`<button type="button" data-k="${k}"${{'⇧':' aria-label="Shift" class="wide"','⌫':' aria-label="Backspace" class="wide"','␣':' aria-label="Space" class="space"','⏎':' aria-label="Enter" class="wide"'}[k]||''}>${k=='␣'?'':k}</button>`).join('')}</div>`).join('');
pad.addEventListener('pointerdown',e=>e.preventDefault()); // 쓰던 자리를 잃지 않게
pad.onclick=e=>{const b=e.target.closest('button');if(b){if(document.activeElement!=ta)ta.focus({preventScroll:true});press(b.dataset.k)}};
open.id='kb';open.type='button';open.textContent=name;open.setAttribute('aria-expanded','false');open.setAttribute('aria-controls','pad');
open.onclick=()=>{const on=pad.hidden;pad.hidden=!on;open.setAttribute('aria-expanded',on);on?ta.setAttribute('inputmode','none'):ta.removeAttribute('inputmode');if(on){ta.focus({preventScroll:true});ta.setSelectionRange(ta.value.length,ta.value.length)}};
const css=document.createElement('style');css.textContent='#kb,#pad button{font:inherit;color:inherit;background:none;border:1px solid;cursor:pointer}#kb{margin:0 0 14px;min-height:44px;padding:6px 14px}#kb::before{content:"⌨";margin-inline-end:8px}html[lang=ko] #kb,html[lang=ko] #pad{display:none}#pad{max-width:640px;margin:0 0 18px;display:grid;gap:6px}#pad>div{display:flex;gap:min(6px,1vw);justify-content:center}#pad button{flex:1 1 0;max-width:60px;padding:4px 0;min-height:50px;border-radius:6px;border-color:#8b8f99;line-height:1.1;touch-action:manipulation}#pad b{display:block;font-size:20px;font-weight:700}#pad small{font-size:11px;opacity:.75}#pad .wide{flex-grow:1.5;max-width:90px}#pad .space{flex-grow:5;max-width:none}';
document.head.append(css);host?host.append(open,pad):ta.after(open,pad);face();
return open;
};
if(document.getElementById('t')&&document.getElementById('cv'))hangulKeys(document.getElementById('t'));

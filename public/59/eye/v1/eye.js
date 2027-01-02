/* 59한글의 눈: 사진에서 한글을 찾는다. 모두 이 기기 안에서 돌고 사진은 어디로도 가지 않는다.
   모형: PaddleOCR PP-OCRv5 mobile (Apache 2.0), ONNX Runtime Web (MIT) */
(()=>{const here=document.currentScript.src.replace(/[^/]*$/,'');let det,rec,dic,ready;
const MEAN=[.406,.456,.485],STD=[.225,.224,.229]; // B, G, R
const get=async(f,on)=>{const r=await fetch(here+f);if(!r.ok)throw Error(f+' '+r.status);if(!r.body)return new Uint8Array(await r.arrayBuffer());const a=[],rd=r.body.getReader();let n=0;for(;;){const{done,value}=await rd.read();if(done)break;a.push(value);n+=value.length;on(value.length)}const o=new Uint8Array(n);let p=0;for(const x of a){o.set(x,p);p+=x.length}return o};
const SIZE=24178309;
const load=(on=()=>{})=>ready=ready||(async()=>{let n=0;const add=k=>on(Math.min(1,(n+=k)/SIZE));
 if(!window.ort)await new Promise((ok,no)=>{const s=document.createElement('script');s.src=here+'ort.wasm.min.js';s.onload=ok;s.onerror=()=>no(Error('ort'));document.head.append(s)});
 const[w,d,r,t]=await Promise.all(['ort-wasm-simd-threaded.wasm','det.onnx','rec.onnx','rec.txt'].map(f=>get(f,add)));
 ort.env.wasm.wasmBinary=w;ort.env.wasm.wasmPaths={mjs:here+'ort-wasm-simd-threaded.mjs'};ort.env.wasm.numThreads=1;ort.env.logLevel='error';
 det=await ort.InferenceSession.create(d);rec=await ort.InferenceSession.create(r);dic=['',...new TextDecoder().decode(t).split('\n'),' ']})().catch(e=>{ready=0;throw e});
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},cx=c=>c.getContext('2d',{willReadFrequently:true});
const tensor=(c,norm)=>{const{width:w,height:h}=c,d=cx(c).getImageData(0,0,w,h).data,n=w*h,o=new Float32Array(3*n);for(let i=0;i<n;i++)for(let k=0;k<3;k++)o[k*n+i]=norm(d[i*4+2-k]/255,k);return new ort.Tensor('float32',o,[1,3,h,w])};
const run=async(s,t)=>(await s.run({[s.inputNames[0]]:t}))[s.outputNames[0]];
const cross=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
const hull=p=>{p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const f=q=>{const r=[];for(const x of q){while(r.length>1&&cross(r[r.length-2],r[r.length-1],x)<=0)r.pop();r.push(x)}r.pop();return r};return[...f(p),...f(p.slice().reverse())]};
// 가장 작은 네모. 글자가 놓인 기울기를 함께 얻는다
const box=p=>{const h=hull(p);let best;for(let i=0;i<h.length;i++){const a=h[i],b=h[(i+1)%h.length];let t=Math.atan2(b[1]-a[1],b[0]-a[0]);t-=Math.round(t/(Math.PI/2))*Math.PI/2;const c=Math.cos(t),s=Math.sin(t);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const[x,y]of h){const u=x*c+y*s,v=y*c-x*s;x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v)}const A=(x1-x0)*(y1-y0);if(!best||A<best.A)best={A,t,w:x1-x0,h:y1-y0,x:(x0+x1)/2*c-(y0+y1)/2*s,y:(x0+x1)/2*s+(y0+y1)/2*c}}return best};
const find=async src=>{const k=Math.min(1,960/Math.max(src.width,src.height)),w=Math.max(32,Math.round(src.width*k/32)*32),h=Math.max(32,Math.round(src.height*k/32)*32),c=cv(w,h),g=cx(c);g.imageSmoothingQuality='high';g.drawImage(src,0,0,w,h);
 const o=(await run(det,tensor(c,(v,i)=>(v-MEAN[i])/STD[i]))).data,seen=new Uint8Array(w*h),out=[];
 for(let i=0;i<w*h;i++)if(!seen[i]&&o[i]>.3){const st=[i],edge=[];let sum=0,n=0;seen[i]=1;while(st.length){const q=st.pop(),x=q%w,y=q/w|0;sum+=o[q];n++;let e=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=w||Y>=h){e=1;continue}const z=Y*w+X;if(o[z]<=.3)e=1;else if(!seen[z]){seen[z]=1;st.push(z)}}if(e)edge.push([x,y],[x+1,y],[x,y+1],[x+1,y+1])}
  if(n<12||sum/n<.5)continue;const b=box(edge),d=b.w*b.h*1.6/(2*(b.w+b.h));b.w+=2*d;b.h+=2*d;if(Math.min(b.w,b.h)<8)continue;const sx=src.width/w,sy=src.height/h;out.push({x:b.x*sx,y:b.y*sy,w:b.w*sx,h:b.h*sy,t:b.t})}
 return out};
// 기울어진 네모를 반듯하게 펴서 48 높이로
const cut=(src,b,H=48,x0=0,x1=1,y0=0,y1=1)=>{const bw=b.w*(x1-x0),bh=b.h*(y1-y0),W=Math.max(16,Math.min(1600,Math.round(H*bw/bh))),c=cv(W,H),g=cx(c);g.imageSmoothingQuality='high';g.scale(W/bw,H/bh);g.translate(b.w/2-x0*b.w,b.h/2-y0*b.h);g.rotate(-b.t);g.translate(-b.x,-b.y);g.drawImage(src,0,0);return c};
const word=async c=>{const pad=cv(Math.max(c.width,64),48),g=cx(pad);g.fillStyle='#7f7f7f';g.fillRect(0,0,pad.width,48);g.drawImage(c,0,0);const r=await run(rec,tensor(pad,v=>(v-.5)/.5)),[,T,C]=r.dims,d=r.data,out=[];let last=0;for(let t=0;t<T;t++){let m=0,mi=0;for(let k=t*C,i=0;i<C;i++)if(d[k+i]>m){m=d[k+i];mi=i}if(mi&&mi!=last)out.push({c:dic[mi].normalize('NFC'),p:m,x:(t+.5)/T*pad.width/c.width});last=mi}return out};
// 세로 간판에서 글자가 시작하고 끝나는 곳
const ink=c=>{const{width:w,height:h}=c,d=cx(c).getImageData(0,0,w,h).data,v=[];for(let x=0;x<w;x++){let s=0,q=0,n=0;for(let y=h*.2|0;y<h*.8;y++){const k=(y*w+x)*4,l=d[k]*.3+d[k+1]*.6+d[k+2]*.1;s+=l;q+=l*l;n++}v.push(Math.sqrt(Math.max(0,q/n-(s/n)**2)))}const t=Math.max(...v)*.25;let a=v.findIndex(x=>x>t),b=v.length-1;while(b>a&&v[b]<=t)b--;return[...(b-a<w*.4?[0,w]:[Math.max(0,a-1),b+1]),v]};
const H=c=>c>='가'&&c<='힣';
/** 사진(canvas)에서 한글 낱말을 찾는다: [{t:글자, p:믿음, x,y,w,h,r:기울기}] 사진 좌표 */
const read=async src=>{await load();const bs=await find(src),out=[];
 for(const b of bs){if(b.h>b.w*1.35&&b.h>24){ // 세로 간판: 한 글자씩 나누어 읽는다
   const q=cut(src,{...b,t:b.t+Math.PI/2,w:b.h,h:b.w},96),L=ink(q),iw=(L[1]-L[0])*b.h/q.width,y0=L[0]/q.width,y1=L[1]/q.width,n=Math.max(2,Math.round(iw/b.w*1.25)),best=[];
   for(let m=Math.max(2,n-2);m<=n+2;m++){const pg=6,line=cv(m*(48+pg),48),g=cx(line),e=(y1-y0)/m,V=L[2],N=V.length,at=[y0];
    for(let i=1;i<m;i++){const o=(y0+i*e)*N;let z=o,zv=1e9;for(let u=Math.ceil(o-e*N*.22);u<=o+e*N*.22;u++){const q=V[u]+Math.abs(u-o)/(e*N)*12;if(q<zv){zv=q;z=u}}at.push(z/N)}at.push(y1);
    for(let i=0;i<m;i++){const c=cut(src,b,96,0,1,at[i],at[i+1]);g.drawImage(c,0,0,c.width,96,i*(48+pg)+pg/2,0,48,48)}const r=(await word(line)).filter(x=>H(x.c));best.push({m,a:r,s:r.length==m?r.reduce((s,x)=>s+x.p,0)/m:0})}
   best.sort((x,y)=>y.s-x.s);if(best[0].s>.7){out.push({t:best[0].a.map(x=>x.c).join(''),p:best[0].s,x:b.x,y:b.y,w:b.w,h:b.h,r:b.t});continue}}
  // 바로 위아래 글자가 물리면 받침으로 잘못 읽는다. 여백을 줄여서도 읽고 더 확실한 쪽을 고른다
  let r,rs=-1;for(const m of[0,.07,.13]){const q=await word(cut(src,b,48,0,1,m,1-m)),h=q.filter(x=>H(x.c));const v=h.length?h.reduce((z,x)=>z+x.p,0)/h.length*.5+Math.min(...h.map(x=>x.p))*.5:0;if(m&&!h.length)break;if(v>rs+.0005){rs=v;r=q}if(!h.length||v>.9995)break}let cur=null;const end=()=>{if(cur){const p=cur.a.reduce((s,x)=>s+x.p,0)/cur.a.length;if(p>.6){const hw=b.h*.5/b.w,l=Math.max(0,cur.a[0].x-hw),e=Math.min(1,cur.a[cur.a.length-1].x+hw),m=((l+e)/2-.5)*b.w;out.push({t:cur.a.map(x=>x.c).join(''),p,x:b.x+m*Math.cos(b.t),y:b.y+m*Math.sin(b.t),w:(e-l)*b.w,h:b.h,r:b.t})}cur=null}};
  for(const x of r)if(H(x.c)){cur=cur||{a:[]};cur.a.push(x)}else end();end()}
 return out.sort((a,b)=>b.h*Math.sqrt(b.w)-a.h*Math.sqrt(a.w))};
window.EYE={load,read,cut}})();

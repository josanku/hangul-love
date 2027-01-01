// 한글.love: 쓴 글로 세로 숏폼(1080×1920)을 만든다. 영문으로 쓴 줄이 글자마다 돌아 올라가 한글이 된다.
// 모두 방문자의 브라우저 안에서 그리고 소리도 여기서 계산한다. 서버나 AI는 쓰지 않는다.
// 도구(tool.html)가 window.totlliz.in 으로 내어 준 그리기 코드를 쓰므로, 도구에서 보던 모양 그대로 끝난다.
{
const {S,mk,fam,put,glyph,hue,rnd,layout,see,chars,fresh}=totlliz.in,W=1080,H=1920,POSE=12,FPS=30,RATE=48000,INK='#17171a';
const MAX=5,LONG=21; // 이어 붙이는 그림 수와 그때의 길이(초)
const E=[0,.34,.82,1.07,1]; // 손으로 돌리듯 네 장에 나누어 돌린다
const AT=document.getElementById('at').textContent,BY=document.getElementById('by').textContent;
// 그리는 동안만 도구의 설정을 장면의 것으로 바꾼다
const as=(set,f)=>{const was={...S};Object.assign(S,set);try{return f()}finally{Object.assign(S,was)}};
const near=(a,b)=>{let d=(b-a)%360;if(d>180)d-=360;if(d<-180)d+=360;return a+d};

// 한글의 자리는 도구의 배치 그대로, 영문의 자리는 아래쪽에 바로 쓴 줄
function scene(set,cap){return as(set,()=>{fresh();const P=960,Q=1060,s=S.size;let best;
 for(let w=s*1.7;w<s*400&&(!best||w/P<best.v);w*=1.05){const o=layout(w,s);if(o.mw>w-s*.3)continue;const h=o.H-16,D=Math.max(w/P,h/Q),v=D*(o.cut?1.35:1);if(!best||v<best.v)best={o,w,h,D,v}}
 const{o,w,h,D}=best,k=1/D,X=W/2-w*k/2,Y=770-h*k/2,ps=[];
 for(const l of o.lines)for(const u of l.us){const C=Math.cos(u.a),N=Math.sin(u.a);for(const p of u.ps){const x=(p.x-u.mx)*u.sx*u.k,y=(p.y-u.my)*u.sy*u.k,sx=u.sx*u.k*k,sy=u.sy*u.k*k;
  ps.push({p,sx,sy,a:u.a,x:X+(l.dx+u.x+x*C-y*N)*k,y:Y+(l.dy+u.y+x*N+y*C)*k,turn:u.a*180/Math.PI+p.r*90,zx:(p.r%2?sy:sx)*p.s,zy:(p.r%2?sx:sy)*p.s,m:glyph(p.c,p.ft)})}}
 ps.sort((a,b)=>a.p.i-b.p.i);
 // 온글자(같은 차례)끼리 묶고, 줄은 낱말 사이에서 나눈다. 숫자와 영문은 붙여 쓴다
 const word=[];let wn=0;for(const c of chars(S.text)){if(/\s/.test(c))wn++;if(c!='\n')word.push([wn,/[가-힣ㄱ-ㅣ]/.test(c)])}
 const gap=(a,b)=>{const[w,h]=word[a[0].p.i]??[],[v,k]=word[b[0].p.i]??[];return w!=v?1.15:h||k?.6:.16};
 const ws=[];for(const q of ps){if(ws.at(-1)?.[0].p.i!==q.p.i)ws.push([]);ws.at(-1).push(q)}
 const wide=g=>g.reduce((t,q)=>t+q.m.w+.16,-.16);let rows,z;
 for(z=110;;z*=.94){rows=[];let L=[],x=0;let end=0;ws.forEach((g,i)=>{const sp=L.length?gap(ws[i-1],g):0;let need=wide(g);if(sp>1)for(let j=i+1;j<ws.length&&gap(ws[j-1],ws[j])<1;j++)need+=gap(ws[j-1],ws[j])+wide(ws[j]);
   if(L.length&&(sp>1&&need*z<=P?end+sp+need:end+sp+wide(g))*z>P){rows.push([L,end]);L=[];x=0}else x=end+sp;L.push([g,x]);end=x+wide(g)});rows.push([L,end]);if(z<16||rows.length*z*1.5<300&&rows.every(r=>r[1]*z<=P))break}
 rows.forEach(([L,rw],n)=>{for(const[g,gx]of L){let x=gx;for(const q of g){q.ex=W/2+(x+q.m.w/2-rw/2)*z;q.ey=1470+(n-(rows.length-1)/2)*z*1.5;q.ez=z;x+=q.m.w+.16}}});
 return{set,cap,ps}})}

function plan(scenes){const n=scenes.length;let t=0;const ev=[];
 for(const[i,c]of scenes.entries()){const N=c.ps.length,hold=n==1?40:i==n-1?32:20,room=n==1?66:Math.max(10,LONG*POSE/n-10-5-hold),len=Math.min(N*2.4,room);
  c.from=t;c.at=c.ps.map((_,k)=>t+10+Math.round(k*len/N));c.ps.forEach((q,k)=>ev.push([c.at[k]+2,q.p.c]));c.done=t+10+Math.round(len)+4;ev.push([c.done,'']);t=c.to=c.done+hold}
 return{end:t,ev}}

function draw(g,scenes,f,by){const c=scenes.find(c=>f<c.to)??scenes.at(-1);g.setTransform(1,0,0,1,0,0);g.fillStyle=c.set.bg;g.fillRect(0,0,W,H);g.textAlign='left';g.textBaseline='alphabetic';
 as(c.set,()=>c.ps.forEach((q,i)=>{const t=f-c.at[i],shiver=(rnd(i+1,(f/4|0)+3)-.5)*.03;
  if(t>=4){put(g,q.p,q.x,q.y,q.sx,q.sy,q.a+shiver);return}
  const e=t<0?0:E[t],mix=(a,b)=>a+(b-a)*e,a0=(rnd(i+1,3)-.5)*5,pop=t>0?1.07:1,[w,fm]=fam(q.p.ft),{m}=q;
  g.save();g.translate(mix(q.ex,q.x),mix(q.ey,q.y));g.rotate((mix(a0,near(a0,q.turn))+(t>0?(rnd(i+t*7,5)-.5)*6:0))*Math.PI/180);g.scale(mix(q.ez,q.zx)*pop/100,mix(q.ez,q.zy)*pop/100);
  g.font=`${w} ${m.em*100}px ${fm}`;g.fillStyle=t>=2?hue(q.p):see(INK,4.5);g.fillText(q.p.c,-m.x*100,-m.y*100);g.restore()}));
 const line=(s,y,z,w,col)=>{if(!s)return;const fnt=()=>g.font=`${w} ${z}px "Gothic A1",sans-serif`;fnt();z*=Math.min(1,980/g.measureText(s).width);fnt();g.fillStyle=as(c.set,()=>see(col,w==500&&z<30?2:4.5));g.fillText(s,W/2,y)};
 g.textAlign='center';if(f>=c.done){line(c.set.text.replace(/\s+/g,' ').trim(),1455,54,800,INK);line(c.cap,1525,42,500,'#55565c')}
 line(AT,1712,25,500,'#9a9da3');line(by,1750,25,500,'#9a9da3')}

// 소리: 영문자마다 제 음이 있어 글자가 놓이는 차례가 곧 가락이 된다
function sound(ev,sec){const L=Math.ceil(sec*RATE),b=new Float32Array(L),sc=[0,2,4,7,9],of={},memo={};[...'LIZTOVFHEAKUDM'].forEach((c,i)=>of[c]=220*2**((12*(i/5|0)+sc[i%5])/12));
 const bar=(f,d,v)=>memo[f+'_'+d+'_'+v]??=Float32Array.from({length:d*RATE},(_,i)=>{const t=i/RATE,w=2*Math.PI*f*t;return v*(Math.sin(w)*Math.exp(-t/.28)+.32*Math.sin(w*3.93)*Math.exp(-t/.06)+.12*Math.sin(w*9.2)*Math.exp(-t/.02)+(rnd(i,3)-.5)*.5*Math.exp(-t/.004))*Math.min(1,t/.002)});
 const mix=(s,at)=>{for(let i=Math.max(0,-at);i<s.length&&at+i<L;i++)b[at+i]+=s[i]};
 for(const[f,c]of ev){const p=Math.round(f/POSE*RATE);if(c)mix(bar(of[c]??261.6,.9,.4),p);else[110,220,277.2,329.6,440].forEach((f,i)=>mix(bar(f,1.5,.25),p+i*RATE*.014|0))}
 for(const[d,v]of[[.061,.2],[.097,.13]]){const n=d*RATE|0;for(let i=n;i<L;i++)b[i]+=b[i-n]*v} // 작은 방 울림
 const out=RATE*.4;for(let i=0;i<L;i++)b[i]=Math.tanh(b[i]*1.1)*.8*Math.min(1,(L-i)/out);return b}

// ── mp4 파일 쓰기 (H.264 와 AAC) ──
const te=new TextEncoder(),u8=(...a)=>{const p=a.flat(9).map(x=>typeof x=='string'?te.encode(x):typeof x=='number'?Uint8Array.of(x):x),r=new Uint8Array(p.reduce((n,x)=>n+x.length,0));let o=0;for(const x of p){r.set(x,o);o+=x.length}return r};
const n4=x=>Uint8Array.of(x>>>24,x>>>16,x>>>8,x),n2=x=>Uint8Array.of(x>>>8,x),box=(t,...a)=>{const b=u8(...a);return u8(n4(b.length+8),t,b)},zero=n=>new Uint8Array(n);
const nums=a=>{const r=new Uint8Array(a.length*4),v=new DataView(r.buffer);a.forEach((x,i)=>v.setInt32(i*4,x));return r};
const MAT=nums([65536,0,0,0,65536,0,0,0,0x40000000]);
const runs=a=>{const r=[];for(const x of a)r.at(-1)?.[1]===x?r.at(-1)[0]++:r.push([1,x]);return r};
function mp4(V,A){const tracks=[V,A].filter(Boolean),sec=V.s.length/FPS;
 // 반 초씩 그림과 소리를 번갈아 담는다
 for(const t of tracks){t.chunks=[];const per=Math.max(1,Math.round(t.scale/t.dur/2));for(let i=0;i<t.s.length;i+=per)t.chunks.push(t.s.slice(i,i+per))}
 const order=[];for(let i=0;i<Math.max(...tracks.map(t=>t.chunks.length));i++)for(const t of tracks)if(t.chunks[i])order.push([t,t.chunks[i]]);
 const head=box('ftyp','isom',n4(512),'isomiso2avc1mp41');
 const moov=base=>{let o=base;for(const t of tracks)t.off=[];for(const[t,c]of order){t.off.push(o);o+=c.reduce((n,s)=>n+s.data.length,0)}
  return box('moov',box('mvhd',n4(0),n4(0),n4(0),n4(1000),n4(Math.round(sec*1000)),n4(65536),n2(256),zero(10),MAT,zero(24),n4(tracks.length+1)),tracks.map((t,i)=>{const len=t.s.length*t.dur,sync=t.s.flatMap((s,i)=>s.key?[i+1]:[]),shift=t.s.map((s,i)=>s.ts-i*t.dur);
   return box('trak',box('tkhd',n4(3),n4(0),n4(0),n4(i+1),n4(0),n4(Math.round(len/t.scale*1000)),zero(8),n4(0),n2(t.v?0:256),n2(0),MAT,n4(t.v?W*65536:0),n4(t.v?H*65536:0)),
    box('mdia',box('mdhd',n4(0),n4(0),n4(0),n4(t.scale),n4(len),n2(0x55c4),n2(0)),box('hdlr',n4(0),n4(0),t.v?'vide':'soun',zero(12),'TOTLLIZ',0),
     box('minf',t.v?box('vmhd',n4(1),zero(8)):box('smhd',zero(8)),box('dinf',box('dref',n4(0),n4(1),box('url ',n4(1)))),
      box('stbl',box('stsd',n4(0),n4(1),t.entry),box('stts',n4(0),n4(1),n4(t.s.length),n4(t.dur)),
       t.v&&shift.some(Boolean)?box('ctts',n4(0x01000000),n4(shift.length),nums(shift.flatMap(x=>[1,x]))):[],
       t.v?box('stss',n4(0),n4(sync.length),nums(sync)):[],
       (()=>{let k=1;const r=runs(t.chunks.map(c=>c.length)).flatMap(([n,x])=>{const q=[k,x,1];k+=n;return q});return box('stsc',n4(0),n4(r.length/3),nums(r))})(),
       box('stsz',n4(0),n4(0),n4(t.s.length),nums(t.s.map(s=>s.data.length))),box('stco',n4(0),n4(t.off.length),nums(t.off))))))}))};
 const size=order.reduce((n,[,c])=>n+c.reduce((n,s)=>n+s.data.length,0),0),m=moov(head.length+moov(0).length+8);
 return new Blob([head,m,n4(size+8),'mdat',...order.flatMap(([,c])=>c.map(s=>s.data))],{type:'video/mp4'})}
const videoEntry=avcc=>box('avc1',zero(6),n2(1),zero(16),n2(W),n2(H),n4(0x480000),n4(0x480000),n4(0),n2(1),zero(32),n2(24),n2(0xffff),box('avcC',avcc),box('colr','nclx',n2(1),n2(1),n2(1),0));
const audioEntry=asc=>{const d=(t,...a)=>{const b=u8(...a);return u8(t,0x80,0x80,0x80,b.length,b)};return box('mp4a',zero(6),n2(1),zero(8),n2(2),n2(16),n4(0),n4(RATE*65536),box('esds',n4(0),d(3,n2(1),0,d(4,0x40,0x15,zero(3),n4(128000),n4(128000),d(5,asc)),d(6,2))))};
const bytes=c=>{const b=new Uint8Array(c.byteLength);c.copyTo(b);return b},raw=d=>ArrayBuffer.isView(d)?new Uint8Array(d.buffer,d.byteOffset,d.byteLength):new Uint8Array(d);
const nap=ms=>new Promise(r=>setTimeout(r,ms));

const AAC={codec:'mp4a.40.2',sampleRate:RATE,numberOfChannels:2,bitrate:128000};
const aac=async()=>{try{return!!window.AudioEncoder&&(await AudioEncoder.isConfigSupported(AAC)).supported}catch(e){return false}};
const avc=async()=>{if(window.VideoEncoder)for(const codec of['avc1.640028','avc1.4d0028','avc1.420028'])for(const hw of['prefer-hardware','no-preference']){const c={codec,width:W,height:H,bitrate:5e6,framerate:FPS,hardwareAcceleration:hw,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(c)).supported)return c}catch(e){}}};

async function encode(conf,cv,frame,frames,pcm,tick,stop){let bad,cfgV,cfgA;const V={v:1,s:[],scale:FPS*1000,dur:1000},A=pcm&&{s:[],scale:RATE,dur:1024};
 const ve=new VideoEncoder({error:e=>bad=e,output:(c,m)=>{cfgV??=m?.decoderConfig?.description;V.s.push({data:bytes(c),key:c.type=='key',ts:Math.round(c.timestamp*FPS/1e6)*1000})}});ve.configure(conf);
 try{for(let i=0;i<frames;i++){if(bad)throw bad;if(stop?.aborted)throw stop.reason;frame(i/FPS);const f=new VideoFrame(cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});ve.encode(f,{keyFrame:i%60==0});f.close();while(ve.encodeQueueSize>6&&!bad)await nap(4);if(i%8==0){tick(i/frames);await nap(0)}}
  await ve.flush()}finally{if(ve.state!='closed')ve.close()}
 if(bad)throw bad;V.entry=videoEntry(raw(cfgV));
 if(A){const ae=new AudioEncoder({error:e=>bad=e,output:(c,m)=>{cfgA??=m?.decoderConfig?.description;A.s.push({data:bytes(c)})}});ae.configure(AAC);
  for(let i=0;i<pcm.length;i+=RATE){const p=pcm.subarray(i,i+RATE),d=new Float32Array(p.length*2);d.set(p);d.set(p,p.length);const a=new AudioData({format:'f32-planar',sampleRate:RATE,numberOfFrames:p.length,numberOfChannels:2,timestamp:Math.round(i/RATE*1e6),data:d});ae.encode(a);a.close()}
  await ae.flush();ae.close();if(bad)throw bad;A.entry=audioEntry(cfgA?raw(cfgA):Uint8Array.of(0x11,0x90))}
 return mp4(V,A)}

// 위의 방법이 안 되는 브라우저: 화면에 돌리면서 그대로 녹화한다
async function record(type,cv,frame,sec,pcm,tick,stop,ac){const stream=cv.captureStream(FPS);let src;
 if(ac?.state=='running'){const b=ac.createBuffer(1,pcm.length,RATE),to=ac.createMediaStreamDestination();b.copyToChannel(pcm,0);src=ac.createBufferSource();src.buffer=b;src.connect(to);stream.addTrack(to.stream.getAudioTracks()[0])}
 const r=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:5e6}),got=[];r.ondataavailable=e=>e.data.size&&got.push(e.data);const end=new Promise((ok,no)=>{r.onstop=ok;r.onerror=e=>no(e.error||e)});
 frame(0);r.start(500);src?.start();const t0=performance.now();
 for(let t=0;t<sec;t=(performance.now()-t0)/1000){if(stop?.aborted){r.stop();throw stop.reason}frame(t);tick(t/sec);await nap(1000/FPS)}
 r.stop();await end;stream.getTracks().forEach(t=>t.stop());return{blob:new Blob(got,{type:type.split(';')[0]}),mute:!src}}

let ac;
totlliz.filmMax=MAX;
// 소리를 녹음하려면 누른 바로 그때 열어 두어야 하는 브라우저가 있다
totlliz.arm=()=>{if(window.AudioEncoder||ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)({sampleRate:RATE});ac.resume()}catch(e){}};
// looks 가 없으면 지금 도구에 있는 글로 만든다. 돌려주는 값: {blob, name, mute}
totlliz.film=async({looks,caps=[],by=BY,tick=()=>{},stop})=>{
 const clean={cap:false,how:false,sig:false,size:120},sets=(looks?.length?looks.slice(0,MAX).map(mk):[structuredClone({...S})]).map(s=>({...s,...clean,text:s.text.slice(0,120).trim()}));if(sets.some(s=>!s.text))throw Error('empty');
 await Promise.allSettled(sets.flatMap(s=>(s.mf?Array.from({length:s.mx},(_,i)=>i):[s.font]).map(i=>[i,s.text])).flatMap(([i,t])=>{const[w,f]=fam(i,t);return f.split(',').slice(0,-1).map(x=>document.fonts.load(`${w} 40px ${x}`,'TFOL'))}).concat([500,800].map(w=>document.fonts.load(`${w} 40px "Gothic A1"`,'가'))));
 const scenes=sets.map((s,i)=>scene(s,caps[i]));if(!scenes.some(c=>c.ps.length))throw Error('empty');
 const{end,ev}=plan(scenes),sec=end/POSE,pcm=sound(ev,sec),cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d',{alpha:false});let last=-1;
 const frame=(t,force)=>{const f=Math.min(end-1,Math.floor(t*POSE+1e-6));if(f!=last||force){last=f;draw(g,scenes,f,by)}};
 const name=ext=>'토틀리즈한글-'+[...sets[0].text.normalize('NFC').replace(/[\s\\/:*?"<>|.]/g,'')].slice(0,5).join('')+'.'+ext;
 const[conf,voice]=await Promise.all([avc(),aac()]),can=t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t)&&t,rec=can('video/mp4;codecs=avc1.42E01E,mp4a.40.2')||can('video/mp4');
 if(conf&&(voice||!rec))try{return{blob:await encode(conf,cv,frame,Math.round(sec*FPS),voice&&pcm,tick,stop),name:name('mp4'),mute:!voice,sec}}catch(e){if(stop?.aborted)throw e;last=-1}
 const type=rec||can('video/webm;codecs=vp9,opus')||can('video/webm');if(!type)throw Error('unsupported');
 return{...await record(type,cv,t=>frame(t,1),sec,pcm,tick,stop,ac),name:name(rec?'mp4':'webm'),sec}};
}

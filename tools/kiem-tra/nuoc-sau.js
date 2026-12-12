// NƯỚC SÂU (src/dailuc.js, src/cuoi.js): người chơi báo cưỡi voi đi bộ qua được biển. Giờ biển khơi sâu ~18–20 m, giữa hồ lớn ~8 m, ven bờ và sông suối vẫn nông lội được;
// bờ biển, bờ hồ giữ nguyên chỗ cũ (chỉ khoét sâu thêm phần vốn đã ngập). Voi lội tới ~3 m rồi dừng, ngựa ~1,7 m. In NS-DAT / NS-HONG.
const {chromium}=require('playwright');const HTML=process.argv[2]||require('path').resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:1280,height:720}});
await c.addInitScript(()=>{try{localStorage.setItem('ldtt-news','2026-11-h');localStorage.setItem('ldtt-nohd','1');localStorage.setItem('ldtt-kt','1');}catch(e){}});const p=await c.newPage();const logs=[];p.on('pageerror',e=>logs.push('ERR '+e.message));
await p.goto('file://'+HTML);await p.waitForTimeout(5000);
const click=async t=>{await p.evaluate(t=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>b.innerText.includes(t));b&&b.click()},t);await p.waitForTimeout(1500)};
await click('Tạo nhân vật mới');await click('Bắt đầu');await p.waitForFunction(()=>typeof G==='object'&&G.on&&P.model,null,{timeout:300000});await p.waitForTimeout(2500);
// tìm chỗ nước rộng gần nhất trong vùng đã nạp: đi theo các tia từ người chơi, ghi độ sâu theo khoảng cách từ bờ
const o=await p.evaluate(()=>{let best=null;for(let a=0;a<64;a++){const an=a/64*Math.PI*2,cx=Math.cos(an),cz=Math.sin(an);let shore=null,prof=[];for(let d=0;d<9000;d+=40){const x=P.x+cx*d,z=P.z+cz*d,w=wdAt(x,z);if(w>0&&shore==null)shore=d;if(shore!=null){prof.push(Math.round(w));if(w<=0&&prof.length>3)break;}}
  if(shore!=null){const m=Math.max(...prof);if(!best||m>best.m||(m===best.m&&prof.length>best.prof.length))best={an,shore,prof,m};}}
  if(!best)return {none:1};const L=best.prof;return {an:best.an,shore:best.shore,len:L.length*2,prof:L.filter((v,i)=>i%5===0).slice(0,40),max:Math.max(...L)};});
o.all=await p.evaluate(()=>{const R=DL.R,sea=[],in_=[];for(let i=0;i<160;i++)for(let j=0;j<160;j++){const x=(i/159-0.5)*2.4*R,z=(j/159-0.5)*2.4*R,h=dlBase(x,z);if(h>=0)continue;(Math.hypot(x,z)/R>0.75?sea:in_).push(-h);}const q=a=>{a.sort((x,y)=>x-y);return [Math.round(a[Math.floor(a.length*0.5)]||0),Math.round(a[Math.floor(a.length*0.9)]||0),Math.round(a[a.length-1]||0),Math.round(a[Math.floor(a.length*0.3)]||0)];};return {sea:q(sea),in:q(in_)};});
if(o.an!=null){const r=await p.evaluate(async o=>{const cx=Math.cos(o.an),cz=Math.sin(o.an);const x0=P.x+cx*(o.shore-60),z0=P.z+cz*(o.shore-60);S.mounts=[{id:92,k:'elephant',n:'Voi thử',x:x0,z:z0,land:S.land}];S.mseq=92;try{mtSpawnAll();}catch(e){}P.x=x0;P.z=z0;P.y=hAt(x0,z0);try{mtRide(S.mounts[0]);}catch(e){G.mnt=S.mounts[0];}
  P.ry=Math.atan2(cx,cz);const tr=[];const deep=true;/* thử giới hạn lội trên vùng nước dựng sẵn sâu dần đều (bờ thật có cây, đá chắn đường, mỗi thế giới một khác) */P.x=x0;P.z=z0;P.y=hAt(x0,z0);if(G.mnt){G.mnt.x=x0;G.mnt.z=z0;}try{collide=(x,z)=>[x,z];}catch(e){}const _wd=wdAt;if(deep){/* gần nhà không có chỗ sâu (thế giới ngẫu nhiên): giả lập nước sâu dần theo khoảng cách để thử giới hạn lội của voi */wdAt=function(x,z){return Math.max(0,Math.hypot(x-x0,z-z0)-40)*0.5;};}G.paused=true;for(let i=0;i<300;i++){move(cx,cz,1,0.05,false);if(i%15===0)tr.push([Math.round(Math.hypot(P.x-x0,P.z-z0)),Math.round(wdAt(P.x,P.z))]);}G.paused=false;
  const wdEnd=Math.round(wdAt(P.x,P.z));wdAt=_wd;return {sim:deep,wdEnd,mnt:!!G.mnt,k:G.mnt&&G.mnt.k,go:Math.round(Math.hypot(P.x-x0,P.z-z0)),wd:Math.round(wdAt(P.x,P.z)),tr};},o);
o.voi=r;}
const bad=[];if(!(o.all.sea[0]>=250))bad.push('biển khơi chưa sâu: '+JSON.stringify(o.all.sea));if(!(o.all.in[2]>=120))bad.push('hồ lớn chưa sâu: '+JSON.stringify(o.all.in));if(!(o.all.in[3]<=12))bad.push('sông suối không còn nông: '+JSON.stringify(o.all.in));
if(!o.voi||!(o.voi.wdEnd<=70&&o.voi.wdEnd>=34))bad.push('voi lội sai: '+JSON.stringify(o.voi));
const errs=logs.filter(l=>l.startsWith('ERR'));if(errs.length)bad.push('lỗi trang: '+errs.slice(0,3).join(' | '));
console.log(JSON.stringify(o).slice(0,1200));
console.log(bad.length?'NS-HONG '+bad.join(' ; '):`NS-DAT nước sâu: biển khơi sâu ${(o.all.sea[0]/20).toFixed(0)}–${(o.all.sea[2]/20).toFixed(0)} m, hồ, vịnh trong đất liền sâu tới ${(o.all.in[2]/20).toFixed(0)} m, sông suối vẫn nông (${(o.all.in[3]/20).toFixed(1)} m), voi lội ra tới chỗ sâu ${(o.voi.wdEnd/20).toFixed(1)} m thì dừng`);
await b.close();})().catch(e=>{console.log('NS-HONG '+e.message);process.exit(1);});

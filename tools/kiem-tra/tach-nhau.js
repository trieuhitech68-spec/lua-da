// KHÔNG CHỒNG LÊN NHAU (src/viecthem.js, src/tachnhau.js, src/sapxep.js): người chơi báo thợ thủ công đứng lọt vào trong bàn chế tác, chó và hổ đứng đè lên người.
// Ba thợ ở bàn: mỗi người một chỗ quanh bàn, cách bàn ≥ 24, cách nhau ≥ 18. Đặt chó ngay chân người chơi: tự dạt ra ≥ 14. Hổ chiến đi theo không đè người làng.
// Thanh nút thu nhỏ (sx-t1): chữ không bị cắt «Nghiên ...» mà xuống dòng. Không lỗi trang. In TN-DAT / TN-HONG.
const {chromium}=require('playwright');const HTML=process.argv[2]||require('path').resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:1280,height:720}});
await c.addInitScript(()=>{try{localStorage.setItem('ldtt-news','2026-11-h');localStorage.setItem('ldtt-nohd','1');localStorage.setItem('ldtt-kt','1');}catch(e){}});const p=await c.newPage();const logs=[];p.on('pageerror',e=>logs.push('ERR '+e.message));
await p.goto('file://'+HTML);await p.waitForTimeout(5000);
const click=async t=>{await p.evaluate(t=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>b.innerText.includes(t));b&&b.click()},t);await p.waitForTimeout(1500)};
await click('Tạo nhân vật mới');await click('Bắt đầu');await p.waitForFunction(()=>typeof G==='object'&&G.on&&P.model,null,{timeout:300000});await p.waitForTimeout(2500);
await p.evaluate(()=>{WC.off+=((10-wcHour()+24)%24)*3600000;const mk=(k,dx,dz)=>{const x=P.x+dx,z=P.z+dz;const b={id:S.bseq++,k,x,y:groundY(x,z),z,r:0};S.builds.push(b);structAdd(b,true);return b;};
 const bed=mk('hammock',-60,40);mk('hammock',-60,80);mk('hammock',-60,120);mk('workbench',60,0);
 const F=(job,i)=>({n:'F'+i,role:'hunter',seed:900+i,sex:'m',bed:bed.id,job,x:P.x+20+i*8,z:P.z+20,fed:TNOW(),lv:1});S.folk=[F('craft',0),F('craft',1),F('craft',2)];for(const f of S.folk)folkSpawn(f);
 S.pets=[{id:1,k:'dog',x:P.x+30,z:P.z+10,born:TNOW()-9,fed:TNOW(),job:'nha',stay:true}];petsInit();
 try{const L=ltS();L.list.push({id:++L.seq,k:'tiger',n:'Hổ Một',lv:3,xp:0,st:0});L.act=L.list[0].id;}catch(e){}});
await p.waitForTimeout(40000);
const o=await p.evaluate(async()=>{const wb=S.builds.find(b=>b.k==='workbench');const F=S.folk;const wbd=F.map(f=>Math.round(Math.hypot(f.x-wb.x,f.z-wb.z)));const ff=[];for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++)ff.push(Math.round(Math.hypot(F[i].x-F[j].x,F[i].z-F[j].z)));
  const d=S.pets[0];d.x=P.x+3;d.z=P.z+2;await new Promise(r=>setTimeout(r,2500));const dogP=Math.round(Math.hypot(d.x-P.x,d.z-P.z));
  let tf=-1;if(typeof LT==='object'&&LT.o){LT.x=F[0].x+2;LT.z=F[0].z+1;await new Promise(r=>setTimeout(r,1500));tf=Math.round(Math.min(...F.map(f=>Math.hypot(LT.x-f.x,LT.z-f.z))));}
  const m=document.getElementById('menu');m.classList.add('sx-t1');const lab=[...m.querySelectorAll('button i')].find(i=>/Nghiên/.test(i.textContent));const cs=lab?getComputedStyle(lab):null;const cut=cs?(cs.textOverflow==='ellipsis'&&cs.whiteSpace==='nowrap'):null;m.classList.remove('sx-t1');
  return {wbd,ff,dogP,tf,cut,st:F.map(f=>f._st)};});
const bad=[];if(!(Math.min(...o.wbd)>=24))bad.push('thợ vẫn đứng lọt vào bàn');if(!(Math.min(...o.ff)>=18))bad.push('thợ vẫn đứng chồng nhau');if(!(o.dogP>=14))bad.push('chó vẫn đè lên người chơi');if(!(o.tf===-1||o.tf>=20))bad.push('hổ vẫn đè lên người làng');if(o.cut!==false)bad.push('chữ trên thanh nút vẫn bị cắt');
const errs=logs.filter(l=>l.startsWith('ERR'));if(errs.length)bad.push('lỗi trang: '+errs.slice(0,3).join(' | '));
console.log(JSON.stringify(o));
console.log(bad.length?'TN-HONG '+bad.join(' ; '):`TN-DAT không chồng nhau: 3 thợ đứng quanh bàn (cách bàn ${Math.min(...o.wbd)}–${Math.max(...o.wbd)}, cách nhau ≥ ${Math.min(...o.ff)}), chó dạt ra ${o.dogP}, hổ cách người làng ${o.tf}, chữ thanh nút xuống dòng`);
await b.close();})().catch(e=>{console.log('TN-HONG '+e.message);process.exit(1);});

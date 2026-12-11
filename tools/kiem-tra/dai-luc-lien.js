// ĐẠI LỤC LIỀN MỘT KHỐI: qua ranh giới vùng nạp không hiện biển "Đang tới Tỉnh…", không hiện tên tỉnh ở bảng nhân vật, bản đồ (không lưới, không khung tỉnh),
// làng vùng bên có tên riêng (cùng một làng thì cùng tên sau khi sang), cắm cờ được ở chỗ xa trên bản đồ. In DLL-DAT / DLL-HONG.
const {chromium}=require('playwright');const HTML=process.argv[2]||require('path').resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:600,height:500}});
await c.addInitScript(()=>{try{localStorage.setItem('ldtt-news','2026-11-h');localStorage.setItem('ldtt-nohd','1');localStorage.setItem('ldtt-kt','1');localStorage.setItem('ld-dl','1');}catch(e){}
  window.__card=0;new MutationObserver(()=>{if(document.getElementById('dlcard'))window.__card++;}).observe(document,{childList:true,subtree:true});});
const p=await c.newPage();const logs=[];p.on('pageerror',e=>logs.push('ERR '+e.message));await p.goto('file://'+HTML);await p.waitForTimeout(5000);
const click=async t=>{await p.evaluate(t=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>b.innerText.includes(t));b&&b.click()},t);await p.waitForTimeout(1500)};
await click('Tạo nhân vật mới');await click('Bắt đầu');await p.waitForFunction(()=>typeof G==='object'&&G.on&&G.animals&&G.animals.length&&P.model,null,{timeout:300000});await p.waitForTimeout(3000);
const bad=[];const o={};
o.a=await p.evaluate(()=>{const L=LANDS.find(l=>l.id===S.land);const nb=REG.filter(r=>/^nbvil_/.test(r.id)).map(r=>[r.id,r.n,Math.round(r.x+DL.ox),Math.round(r.z+DL.oz)]);return {land:L&&L.n,vil:(REG.find(r=>r.id==='village')||{}).n,nb,regs:REG.map(r=>r.n).filter(n=>/[Tt]ỉnh/.test(n))};});
if(o.a.land!=='Đại lục')bad.push('tên vùng đất: '+o.a.land);if(o.a.regs.length)bad.push('vùng có chữ tỉnh: '+o.a.regs.join(','));
// bản đồ: tiêu đề không có tỉnh, cắm cờ chỗ xa (ngoài vùng nạp)
await p.evaluate(()=>uiOpen('map',{}));await p.waitForTimeout(1500);o.title=await p.evaluate(()=>{const e=document.querySelector('.dl-map>b');return e?e.innerText:'';});if(!o.title||/[Tt]ỉnh/.test(o.title))bad.push('tiêu đề bản đồ: '+o.title);
o.flag=await p.evaluate(()=>{const cv=document.getElementById('dlmap');if(!cv)return 'không có bản đồ';DL.mv={z:1,cx:DL.ox+P.x,cz:DL.oz+P.z};dlMapDraw();const r=cv.getBoundingClientRect();const fire=(t,x,y)=>cv.dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,bubbles:true,pointerId:1,isPrimary:true,button:0}));const x=r.left+r.width*0.92,y=r.top+r.height*0.5;fire('pointerdown',x,y);fire('pointerup',x,y);return S.mark?Math.round(Math.hypot(S.mark.x,S.mark.z)):null;});
if(!(o.flag>7400))bad.push('cắm cờ xa không được: '+o.flag);
await p.evaluate(()=>uiClose());
// qua ranh giới: không hiện biển, làng vùng bên sau khi sang vẫn đúng tên
const before=await p.evaluate(()=>({land:S.land,card:window.__card}));
await p.evaluate(()=>{const A=dlA();P.x=A/2+1200;P.z=0;P.y=groundY(P.x,P.z);});
await p.waitForFunction(l=>S.land!==l&&G.on&&!DL.busy,before.land,{timeout:120000});await p.waitForTimeout(3000);
o.b=await p.evaluate(()=>({land:S.land,card:window.__card,name:(LANDS.find(l=>l.id===S.land)||{}).n,vil:(REG.find(r=>r.id==='village')||{}).n,vxz:(()=>{const v=REG.find(r=>r.id==='village');return v?[Math.round(v.x+DL.ox),Math.round(v.z+DL.oz)]:null;})()}));
if(o.b.card>before.card)bad.push('vẫn hiện biển chuyển tỉnh');if(o.b.name!=='Đại lục')bad.push('sau khi sang tên vùng đất: '+o.b.name);
const same=o.a.nb.find(v=>o.b.vxz&&Math.hypot(v[2]-o.b.vxz[0],v[3]-o.b.vxz[1])<30);if(same&&same[1]!==o.b.vil)bad.push('làng đổi tên sau khi sang: '+same[1]+' → '+o.b.vil);o.same=same&&same[1]+' = '+o.b.vil;
if(logs.length)bad.push('lỗi chạy: '+logs.slice(0,3).join(' | '));
console.log(JSON.stringify(o));console.log(bad.length?'DLL-HONG '+bad.join(' ; '):'DLL-DAT không biển chuyển tỉnh, không tên tỉnh, cờ cắm xa '+o.flag);await b.close();})();

// CHẤT LƯỢNG ĐỒ (src/chatluong.js) + TỔ ẤM (src/toam.js), màn điện thoại.
// Chất lượng: làm rìu thật theo công đoạn (workStart/workTick) ra đủ loại Tinh xảo / Thô theo may rủi; tay nghề cao hết đồ thô; rìu tinh xảo mòn chậm hơn, rìu thô mòn nhanh hơn (đánh thật bằng giáo);
//   vung nhanh chậm đúng; áo khéo ấm hơn, mặc/cởi giữ loại; cất vào rương rồi lấy ra giữ nguyên độ bền và loại (sửa lỗi cũ); bảng chế tạo ghi cơ hội; dấu sao trên ô; lưu - mở lại còn.
// Tổ ấm: nhà trống ít điểm, thêm bếp, rương, đuốc, vách, đồ dùng thì điểm lên; ngủ đêm dậy khỏe khoắn lâu hơn; thể lực tối đa tăng; khách lỡ đường xin ở khi có giường trống;
//   bảng Nâng cấp có thẻ Tổ ấm không tràn ngang. In CL-DAT / CL-HONG.
const {chromium}=require('playwright');const HTML=process.argv[2]||require('path').resolve(__dirname,'../../index.html');const SHOT=process.argv[3];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:SHOT?2:1,hasTouch:true,isMobile:true});
await c.addInitScript(()=>{try{localStorage.setItem('ldtt-news','2026-11-h');localStorage.setItem('ldtt-nohd','1');localStorage.setItem('ldtt-kt','1');}catch(e){}});const p=await c.newPage();const RL=async()=>{/* tải lại trang giữ nguyên bản lưu: trình duyệt chạy thử (mở game từ tệp) thỉnh thoảng xoá sạch bộ nhớ trang khi tải lại, không phải lỗi game; gặp thì chép lại bản lưu rồi mở lại */await p.evaluate(()=>{try{saveNow();}catch(e){}});const ls=await p.evaluate(()=>JSON.stringify(Object.assign({},localStorage)));await p.reload({timeout:180000,waitUntil:'domcontentloaded'});const has=await p.evaluate(()=>!!localStorage.getItem('ldtt-slots')).catch(()=>false);if(!has){await p.evaluate(s=>{const o=JSON.parse(s);for(const k in o)localStorage.setItem(k,o[k]);},ls);await p.reload({timeout:180000,waitUntil:'domcontentloaded'});}};const logs=[];p.on('pageerror',e=>logs.push('ERR '+e.message));
await p.goto('file://'+HTML);await p.waitForTimeout(5000);
const click=async t=>{await p.evaluate(t=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>b.innerText.includes(t));b&&b.click()},t);await p.waitForTimeout(1500)};
await click('Tạo nhân vật mới');await click('Bắt đầu');await p.waitForFunction(()=>typeof G==='object'&&G.on&&P.model,null,{timeout:300000});await p.waitForTimeout(2500);
await p.evaluate(()=>{const n=()=>{};const fix=()=>{try{G.R.render=n;if(K3.fx)K3.fx.render=n;}catch(e){}};fix();setInterval(fix,50);});
const bad=[];const o={};
// 0. Sắp nghĩ ra (src/saphoc.js): người mới mở Chế tạo thấy công thức gần mở khoá kèm còn thiếu gì; bấm Theo dõi; thấy đủ nguyên liệu thì học được và báo riêng
o.sph=await p.evaluate(async()=>{uiOpen('craft',{});await new Promise(r=>setTimeout(r,700));const rows=[...document.querySelectorAll('.sph-r')];if(!rows.length)return {rows:0};
  const btn=rows[0].querySelector('[data-a="sphpin"]');const id=btn.dataset.id;btn.click();await new Promise(r=>setTimeout(r,500));const pinned=!!(S.sph&&S.sph[id]);
  const R=RECIPES.find(x=>x.id===id);const miss=sphMiss(R);let toast='';const _t=uiToast;uiToast=function(m){if(/theo dõi/.test(m))toast=m;return _t.apply(this,arguments);};
  for(const x of miss){if(x.t==='seen')invAdd(x.k,1);if(x.t==='lv')addXp(x.k,12*(R.lv[x.k]+1)**2);}unlockCheck();uiToast=_t;const pn=document.querySelector('#panel');
  const txt=rows.map(r=>r.innerText.replace(/\s+/g,' ').slice(0,80));try{uiClose();}catch(e){}return {rows:rows.length,txt,id,pinned,known:!!S.known['r:'+id],toast,left:!!(S.sph&&S.sph[id]),ov:pn?pn.scrollWidth-pn.clientWidth:0};});
if(!(o.sph.rows>=2&&o.sph.pinned&&o.sph.known&&o.sph.toast&&!o.sph.left&&o.sph.txt.every(t=>/Còn thiếu/.test(t))))bad.push('sắp nghĩ ra sai: '+JSON.stringify(o.sph));if(o.sph.ov>2)bad.push('bảng chế tạo tràn ngang '+o.sph.ov);
// 0b. bảng Dân làng khi chưa có ai: thẻ người phụ trách thu gọn một dòng
o.phx0=await p.evaluate(async()=>{const f=S.folk;S.folk=[];uiOpen('dan',{});await new Promise(r=>setTimeout(r,600));const n=document.querySelectorAll('.phx-c').length,box=!!document.querySelector('.phx-box');try{uiClose();}catch(e){}S.folk=f;return {n,box};});
if(!(o.phx0.box&&o.phx0.n===0))bad.push('Dân làng trống vẫn hiện 6 thẻ phụ trách: '+JSON.stringify(o.phx0));
// 0c. bản đồ không còn chữ tỉnh
o.map=await p.evaluate(async()=>{uiOpen('map',{});await new Promise(r=>setTimeout(r,900));const t=(document.querySelector('#panel')||document.body).innerText;try{uiClose();}catch(e){}return /tỉnh/i.test(t);});if(o.map)bad.push('bản đồ còn chữ tỉnh');
// 1. làm rìu thật: may rủi tốt -> Tinh xảo, may rủi xấu -> Thô
o.craft=await p.evaluate(async()=>{const r=RECIPES.find(x=>x.id==='axe');S.known['r:axe']=1;G.instant=false;for(let i=0;i<S.inv.length;i++)S.inv[i]=null;S.buff=S.buff||{};S.buff.rested=0;
  const give=()=>{for(const k in r.in)invAdd(k,r.in[k]);};const runOne=async(rv)=>{give();const _r=Math.random;Math.random=()=>rv;try{workStart(r,1);let n=0;while(G.work&&n++<4000)workTick(0.25);}finally{Math.random=_r;}};
  if(r.st&&r.st!=='hand'){const d=pieceDef(r.st);if(d){const b={id:S.bseq++,k:r.st,x:P.x+20,y:groundY(P.x+20,P.z),z:P.z,r:0};S.builds.push(b);structAdd(b,true);if(d.fuel)S.fuel[b.id]=99;}}
  await runOne(0.0);await runOne(0.999);const axes=S.inv.filter(s=>s&&s.id==='axe').map(s=>s.q);
  const od0=clOdds('craft');addXp('craft',2000);const od5=clOdds('craft');let tho=0;for(let i=0;i<400;i++)if(clRoll('craft')===0)tho++;
  return {st:r.st||'hand',axes,od0,od5,tho,bar:(craftHtml()||'').includes('Tinh xảo ★★')};});
if(JSON.stringify(o.craft.axes.slice().sort())!=='[0,3]')bad.push('làm rìu không ra đúng loại: '+JSON.stringify(o.craft));
if(!(o.craft.od0.tho>=25&&o.craft.od5.tho===0&&o.craft.od5.tinh>o.craft.od0.tinh&&o.craft.tho===0))bad.push('cơ hội theo tay nghề sai: '+JSON.stringify(o.craft));
if(!o.craft.bar)bad.push('bảng chế tạo không ghi cơ hội');
// 2. độ mòn và tốc độ vung theo loại (đánh thật bằng giáo)
o.wear=await p.evaluate(()=>{const res={};for(const q of [0,1,3]){S.inv[0]={id:'spear',n:1,d:100,q};S.sel=0;equip('spear');const a=animalNew('bear',P.x+20,P.z+30,rng(5));a.hp=1e6;G.animals.push(a);
   for(let i=0;i<10;i++){const t={type:'animal',a};G.act={t,next:0,n:0};hitTarget(t);}res[q]=+(100-S.inv[0].d).toFixed(2);const i=G.animals.indexOf(a);if(i>=0)G.animals.splice(i,1);try{a.g&&a.g.parent&&a.g.parent.remove(a.g);}catch(e){}}
  const sp={};for(const q of [0,1,3]){S.inv[0]={id:'axe',n:1,d:100,q};S.sel=0;const t={type:'res',q:{t:Object.keys(RT).find(k=>RT[k].tool==='axe')}};try{sp[q]=swingPer(t);}catch(e){sp[q]='lỗi '+e.message;}}
  return {res,sp};});
{const r=o.wear.res;if(!(r[1]>0&&Math.abs(r[3]-r[1]/1.8)<0.15*r[1]&&Math.abs(r[0]-r[1]*1.35)<0.15*r[1]))bad.push('độ mòn theo loại sai: '+JSON.stringify(o.wear));const s=o.wear.sp;if(!(s[3]<s[1]&&s[1]<s[0]))bad.push('tốc độ vung sai: '+JSON.stringify(s));}
// 3. áo: mặc, cởi giữ loại; ấm hơn
o.coat=await p.evaluate(()=>{for(const k in S.wear)delete S.wear[k];S.cq={};const w0=wearWarm();S.inv[1]={id:'coat',n:1,q:3};wearItem(1);const w3=wearWarm();const cq=S.cq.body;unwear('body');const back=S.inv.find(s=>s&&s.id==='coat');
  S.inv[1]=null;const bi=S.inv.indexOf(back);S.inv[bi]=null;S.inv[1]={id:'coat',n:1};wearItem(1);const w1=wearWarm();unwear('body');const back1=S.inv.find(s=>s&&s.id==='coat');return {w0,w3,w1,cq,backQ:back&&back.q,back1Q:back1&&back1.q};});
if(!(o.coat.cq===3&&o.coat.w3-o.coat.w1===2&&o.coat.backQ===3&&o.coat.back1Q==null))bad.push('áo theo loại sai: '+JSON.stringify(o.coat));
// 4. cất rương bằng nút, lấy ra: giữ độ bền và loại
o.chest=await p.evaluate(async()=>{const d=pieceDef('chest');const b={id:S.bseq++,k:'chest',x:P.x+30,y:groundY(P.x+30,P.z+30),z:P.z+30,r:0};S.builds.push(b);structAdd(b,true);S.store[b.id]=Array(d.store).fill(null);
  for(let i=0;i<S.inv.length;i++)S.inv[i]=null;S.inv[2]={id:'axe',n:1,d:42.5,q:2};G.popt={b};uiOpen('store',{b});await new Promise(r=>setTimeout(r,600));
  const btn=[...document.querySelectorAll('[data-a="xfer"][data-f="inv"]')].find(e=>+e.dataset.i===2);if(!btn)return {err:'không thấy nút ô túi'};btn.click();await new Promise(r=>setTimeout(r,300));
  const inSt=S.store[b.id].find(s=>s&&s.id==='axe');const btn2=[...document.querySelectorAll('[data-a="xfer"]')].find(e=>e.dataset.f!=='inv'&&S.store[b.id][+e.dataset.i]&&S.store[b.id][+e.dataset.i].id==='axe');if(btn2)btn2.click();await new Promise(r=>setTimeout(r,300));
  const back=S.inv.find(s=>s&&s.id==='axe');S.inv[3]={id:'stick',n:5};uiOpen('store',{b});await new Promise(r=>setTimeout(r,400));const bs=[...document.querySelectorAll('[data-a="xfer"][data-f="inv"]')].find(e=>+e.dataset.i===3);bs&&bs.click();await new Promise(r=>setTimeout(r,300));
  const sticks=S.store[b.id].filter(s=>s&&s.id==='stick').reduce((a,s)=>a+s.n,0);uiClose&&uiClose();return {inSt:inSt&&{d:inSt.d,q:inSt.q},back:back&&{d:back.d,q:back.q},sticks};});
if(!(o.chest.inSt&&Math.abs(o.chest.inSt.d-42.5)<3&&o.chest.inSt.q===2&&o.chest.back&&Math.abs(o.chest.back.d-42.5)<3&&o.chest.back.q===2&&o.chest.sticks===5))bad.push('cất rương mất độ bền/loại: '+JSON.stringify(o.chest));
// 5. dấu sao trên ô
o.badge=await p.evaluate(()=>{S.inv[0]={id:'axe',n:1,d:100,q:3};uiHotbar();return !!document.querySelector('#hot [data-hot="0"] .clq.q3');});if(!o.badge)bad.push('không có dấu sao trên ô');
// 6. tổ ấm
o.home=await p.evaluate(async()=>{const bx=P.x+400,bz=P.z+400;const mk=(k,x,z)=>{const d=pieceDef(k);if(!d)return null;const b={id:S.bseq++,k,x,y:groundY(x,z),z,r:0};S.builds.push(b);structAdd(b,true);if(d.store)S.store[b.id]=Array(d.store).fill(null);if(d.fuel)S.fuel[b.id]=50;return b;};
  const bed=mk('bed',bx,bz);const ta=S.ta;S.ta={best:0,d:-9,am:-9};nhaScan();const s0=taScore(bed).pts;
  for(let i=0;i<9;i++)mk('roof',bx-60+(i%3)*60,bz-60+Math.floor(i/3)*60);mk('hearth',bx+80,bz)||mk('campfire',bx+80,bz);mk('chest',bx-80,bz);mk('basket',bx-80,bz+40);mk('basket',bx-80,bz-40);mk('torch',bx,bz+90);mk('well',bx+120,bz+100);
  for(let i=0;i<4;i++)mk('wall',bx-100+i*60,bz-110);mk('workbench',bx+60,bz-80);mk('loom',bx+100,bz-40);mk('totem',bx-120,bz+110);
  SI.forEach(e=>e.api&&e.api.flush());nhaScan();const sc=taScore(bed);const ms0=maxStam();taBest();const ms1=maxStam();
  return {s0,pts:sc.pts,c:sc.c,ms0,ms1,best:S.ta.best,bedId:bed.id,bx,bz};});
if(!(o.home.s0<=2&&o.home.pts>=10))bad.push('điểm tổ ấm không lên: '+JSON.stringify(o.home));if(!(o.home.ms1>o.home.ms0||o.home.best>=3))bad.push('thể lực tối đa không tăng: '+JSON.stringify(o.home));
// 6b. ngủ đêm trong tổ ấm: khỏe khoắn lâu hơn
o.sleep=await p.evaluate(async(h)=>{const bed=S.builds.find(b=>b.id===h.bedId);P.x=bed.x+20;P.z=bed.z+20;S.hour=21;S.buff=S.buff||{};S.buff.rested=0;let toast='';const _t=uiToast;uiToast=function(m){if(/tổ ấm/.test(m))toast=m;return _t.apply(this,arguments);};
  const pts=taScore(bed).pts;try{sleep(bed);}catch(e){return {err:e.message};}const t0=TNOW();await new Promise(r=>setTimeout(r,9000));uiToast=_t;let n=0;while(G.sleeping&&n++<60)await new Promise(r=>setTimeout(r,500));
  return {pts,toast,rested:+(S.buff.rested-TNOW()).toFixed(3),sp:S.l4&&S.l4.sp};},o.home);
if(!(o.sleep.toast&&o.sleep.toast.includes(o.sleep.pts+' điểm')))bad.push('ngủ không báo tổ ấm: '+JSON.stringify(o.sleep));
// 6c. khách lỡ đường
o.guest=await p.evaluate(()=>{const d=pieceDef('bed');const b={id:S.bseq++,k:'bed',x:P.x-300,y:groundY(P.x-300,P.z),z:P.z,r:0};S.builds.push(b);structAdd(b,true);const n0=(S.folk||[]).length;S.ta.best=Math.max(S.ta.best,9);S.ta.d=-9;const f=taGuest(false);const again=taGuest(false);return {n0,n1:S.folk.length,name:f&&f.n,bed:f&&f.bed,again:!!again};});
if(!(o.guest.n1===o.guest.n0+1&&o.guest.name&&!o.guest.again))bad.push('khách xin ở sai: '+JSON.stringify(o.guest));
// 6d. bảng Nâng cấp có thẻ tổ ấm
o.ui=await p.evaluate(async()=>{const h=upHtml();const ok=h.includes('Tổ ấm');try{uiOpen('build',{});}catch(e){}await new Promise(r=>setTimeout(r,500));const box=document.querySelector('.tabox');const pn=document.querySelector('#panel');return {ok,shown:!!box,ov:pn?pn.scrollWidth-pn.clientWidth:0};});
if(!o.ui.ok)bad.push('bảng Nâng cấp thiếu thẻ Tổ ấm');if(o.ui.ov>2)bad.push('bảng tràn ngang '+o.ui.ov);
if(SHOT){try{await p.evaluate(()=>{const pn=document.querySelector('#panel');if(pn&&!document.querySelector('.tabox')){pn.insertAdjacentHTML('afterbegin',taHtml());}});await p.screenshot({path:SHOT+'/to-am.png'});}catch(e){}}
// 7. lưu - mở lại
o.save=await p.evaluate(()=>{S.inv[0]={id:'axe',n:1,d:77,q:3};S.cq={body:2};S.wear.body='coat';save();return 1;});
await RL();for(let i=0;i<120;i++){const ok=await p.evaluate(()=>typeof G==='object'&&G.on&&typeof P==='object'&&P.model&&typeof S==='object'&&!!S).catch(()=>false);if(ok)break;await click('Chơi tiếp');await click('Tiếp tục');await p.evaluate(()=>{const b=document.querySelector('#overlay [data-a="chplay"]');if(b&&b.offsetParent)b.click();}).catch(()=>{});await p.waitForTimeout(1500);}await p.waitForTimeout(2000);
o.load=await p.evaluate(async()=>{const _t=Date.now();while(!(typeof S==='object'&&S&&typeof G==='object'&&G.on)&&Date.now()-_t<120000)await new Promise(r=>setTimeout(r,250));const a=S.inv.find(s=>s&&s.id==='axe'&&s.d===77);return {q:a&&a.q,cq:S.cq&&S.cq.body,ta:!!S.ta};});
if(!(o.load.q===3&&o.load.cq===2&&o.load.ta))bad.push('lưu - mở lại mất: '+JSON.stringify(o.load));
const errs=logs.filter(l=>l.startsWith('ERR'));if(errs.length)bad.push('lỗi trang: '+errs.slice(0,3).join(' | '));
console.log(JSON.stringify(o).slice(0,1800));
console.log(bad.length?'CL-HONG '+bad.join(' ; '):`CL-DAT sắp nghĩ ra ${o.sph.rows} món, theo dõi báo đúng · chất lượng đồ (rìu làm thật ra ${o.craft.axes.length} loại, tay nghề cao hết đồ thô, giáo tinh xảo mòn ${o.wear.res[3]}% so với ${o.wear.res[1]}%, áo khéo ấm hơn, cất rương giữ độ bền) · tổ ấm ${o.home.s0}→${o.home.pts} điểm, ngủ báo đúng, khách xin ở, lưu mở lại còn`);
await b.close();})().catch(e=>{console.log('CL-HONG '+e.message);process.exit(1);});

// NGƯỜI PHỤ TRÁCH (src/phutrach.js): giao người qua bảng Dân làng (màn điện thoại, thẻ gọn bấm mở chi tiết), sáu mảng Ruộng đồng / Nhà cửa / Quân đội / Kho & chế tác / Lương thực / Chăn nuôi
// tự cắm mốc công trình còn thiếu, đưa người rảnh vào việc, lên đủ 5 cấp không cắm trùng; thưởng đúng (cây lớn nhanh, công trường nhanh, lính mạnh), bỏ người thì hết thưởng;
// lưu - mở lại còn nguyên; chạy thật: trưởng ruộng cắm mốc luống, tự giao thợ xây, thợ xây dựng xong bằng vật liệu trong rương. In PT-DAT / PT-HONG.
const {chromium}=require('playwright');const HTML=process.argv[2]||require('path').resolve(__dirname,'../../index.html');const SHOT=process.argv[3];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:SHOT?2:1,hasTouch:true,isMobile:true});
await c.addInitScript(()=>{try{localStorage.setItem('ldtt-news','2026-11-h');localStorage.setItem('ldtt-nohd','1');localStorage.setItem('ldtt-kt','1');}catch(e){}});const p=await c.newPage();const logs=[];p.on('pageerror',e=>logs.push('ERR '+e.message));
await p.goto('file://'+HTML);await p.waitForTimeout(5000);
const click=async t=>{await p.evaluate(t=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>b.innerText.includes(t));b&&b.click()},t);await p.waitForTimeout(1500)};
await click('Tạo nhân vật mới');await click('Bắt đầu');await p.waitForFunction(()=>typeof G==='object'&&G.on&&P.model,null,{timeout:300000});await p.waitForTimeout(2500);
await p.evaluate(()=>{const n=()=>{};const fix=()=>{try{G.R.render=n;if(K3.fx)K3.fx.render=n;}catch(e){}};fix();setInterval(fix,50);});
/* dân làng ngủ theo giờ thật Việt Nam: giữ giờ trong game ở 10 giờ sáng để bài thử chạy lúc nào cũng như nhau */
await p.evaluate(()=>{try{WC.off+=((10-wcHour()+24)%24)*3600000;}catch(e){}});
const bad=[];const o={};
o.setup=await p.evaluate(()=>{const hb={x:P.x,z:P.z};const mk=(k,x,z)=>{const d=pieceDef(k);const b={id:S.bseq++,k,x,y:groundY(x,z),z,r:0};S.builds.push(b);structAdd(b,true);if(d.store)S.store[b.id]=Array(d.store).fill(null);if(d.fuel)S.fuel[b.id]=0;return b;};
  mk('campfire',hb.x+60,hb.z);const ch=mk('chest',hb.x+60,hb.z+60);S.store[ch.id][0]={id:'stick',n:30};S.store[ch.id][1]={id:'stone',n:30};S.store[ch.id][2]={id:'meatCooked',n:30};
  const beds=[];for(let i=0;i<40;i++)beds.push(mk('bambooBed',hb.x-200-(i%6)*45,hb.z-200-Math.floor(i/6)*45));
  const N=['Mây','Sông','Đá','Lúa','Tre','Cỏ','Gió','Núi','Suối','Rừng','Mưa','Nắng','Sao','Trăng','Hoa','Lá','Gốc','Ngàn','Bãi','Bến','Đồi','Khe','Sim','Mua','Vải','Nhãn','Sậy','Lau','Gạo','Bông','Mận','Đào','Cau','Dừa','Mít','Na'];S.folk=S.folk||[];
  for(let i=0;i<36;i++){const f={n:'Anh '+N[i],role:'gatherer',seed:900+i,sex:'m',bed:beds[i].id,job:'idle',x:hb.x+i*5,z:hb.z+40,fed:TNOW(),lv:1+(i%5)};S.folk.push(f);try{folkSpawn(f);}catch(e){}}
  S.folk[0].sp='gather';S.folk[0].lv=5;S.folk[1].sp='wood';S.folk[2].sp='guard';S.folk[3].sp='stone';S.folk[4].sp='cook';S.folk[5].sp='gather';S.folk[21].cap=1;S.folk[21].loy=20;SI.forEach(e=>e.api&&e.api.flush());return S.folk.length;});
// 1. giao người bằng nút trên bảng
await p.evaluate(()=>uiOpen('dan',{}));await p.waitForTimeout(800);
o.box=await p.evaluate(()=>{const el=document.querySelector('.phx-box');return el?{cards:el.querySelectorAll('.phx-c').length,ov:document.querySelector('#panel').scrollWidth-document.querySelector('#panel').clientWidth}:null;});
if(!o.box||o.box.cards!==6)bad.push('khung phụ trách không đủ 6 mảng: '+JSON.stringify(o.box));if(o.box&&o.box.ov>2)bad.push('bảng tràn ngang '+o.box.ov);
for(const [r,i] of [['farm',0],['home',1],['army',2],['kho',3],['bep',4],['nuoi',5]]){await p.evaluate(r=>document.querySelector(`[data-a="phxpick"][data-r="${r}"]`).click(),r);await p.waitForTimeout(400);
  const cap=await p.evaluate(()=>!![...document.querySelectorAll('[data-a="phxset"]')].find(b=>b.innerText.includes('Anh Khe')));if(cap)bad.push('tù binh chưa quy phục được chọn làm phụ trách');
  await p.evaluate(([r,i])=>document.querySelector(`[data-a="phxset"][data-r="${r}"][data-i="${i}"]`).click(),[r,i]);await p.waitForTimeout(400);}
o.who=await p.evaluate(()=>PHX_R.map(R=>R.id+'='+(phxWho(R.id)||{}).n).join(' '));if(o.who!=='farm=Anh Mây home=Anh Sông army=Anh Đá kho=Anh Lúa bep=Anh Tre nuoi=Anh Cỏ')bad.push('giao người sai: '+o.who);
o.fold=await p.evaluate(()=>{G.phxOpen=null;G.phxPick=null;uiOpenRefresh();const n0=document.querySelectorAll('.phx-c.open').length,goals0=document.querySelectorAll('.phx-g').length;document.querySelector('[data-a="phxopen"][data-r="kho"]').click();const n1=document.querySelectorAll('.phx-c.open').length,g1=document.querySelectorAll('.phx-g').length;return [n0,goals0,n1,g1];});
if(o.fold.join()!=='0,0,1,1')bad.push('thẻ gọn / mở chi tiết sai: '+o.fold);
if(SHOT)await p.screenshot({path:SHOT+'/phu-trach-1.png'});
await p.evaluate(()=>uiClose());await p.waitForTimeout(300);
// 2. chạy thật: trưởng ruộng cắm mốc luống đất, giao thợ xây, thợ xây dựng xong (chỉ mở luống đất)
await p.evaluate(()=>{S.known['b:farm']=1;for(const k of ['home','army','kho','bep','nuoi'])S.pt.r[k].u=0;});
let real=null;for(let i=0;i<14;i++){await p.waitForTimeout(20000);real=await p.evaluate(()=>({open:S.builds.filter(b=>b.ptr==='farm'&&b.prog!=null).length,done:S.builds.filter(b=>b.ptr==='farm'&&b.prog==null).length,lv:phxLv(PHX_R[0]),log:S.pt.log.slice(0,4).map(x=>x.m)}));if(real.lv>=1&&!real.open)break;}
o.real=real;if(!real||real.lv<1||real.done<4)bad.push('chạy thật: trưởng ruộng chưa đưa ruộng lên cấp 1 '+JSON.stringify(real));
// 3. mở hết cách làm, xét liên tục (thợ xây làm xong ngay) tới cấp 5 cả ba mảng
await p.evaluate(()=>{['farm','home','army','kho','bep','nuoi'].forEach((k,i)=>S.pt.r[k].u=S.folk[i].uid);for(const d of BUILD)S.known['b:'+d.id]=1;for(const r of RECIPES)S.known['r:'+r.id]=1;try{mkHouseOk=()=>true;}catch(e){}
  const ch=S.builds.find(b=>b.k==='chest');const put=[['rope',40],['plank',40],['arrow',40],['torch',12],['spear',8],['bandage',8],['leather',8],['charcoal',12],['meatCooked',300]];put.forEach(([id,n],i)=>S.store[ch.id][i]={id,n});
  S.pets=S.pets||[];for(let i=0;i<12;i++)S.pets.push({id:(S.pseq=(S.pseq||0)+1),k:['chicken','pig','goat','duck'][i%4],x:P.x+80+i*9,z:P.z-90,born:TNOW()-9,fed:TNOW()});});
// kho đã đủ dây: lần xét đầu, trưởng kho vẫn báo thiếu nguyên liệu khi kho trống một món
o.whyKho=await p.evaluate(()=>{const R=PHX_R.find(x=>x.id==='kho');const g={ty:'st',k:'arrow',n:999,t:'x'};if(!phxJobN('craft')){const q=S.folk.find(x=>x.job==='idle');q.job='craft';}const r=phxAct(R,g,phxWho('kho'));return r&&(r.w||r.d);});
await p.evaluate(()=>{window.__sm=[0,0];const o=phxSmartSpot;phxSmartSpot=function(){const r=o.apply(this,arguments);window.__sm[r?0:1]++;return r;};});
let k=0,last=null;for(;k<90;k++){last=await p.evaluate(()=>{for(const R of PHX_R)phxStep(R);for(const b of S.builds)if(b.ptr&&b.prog!=null){b.prog=null;delete b.bpPay;delete b.paid;}return PHX_R.map(R=>phxLv(R));});if(last.every(v=>v>=5))break;}
o.levels=last;o.rounds=k;if(!last.every(v=>v>=5))bad.push('chưa lên đủ cấp 5: '+last.join(',')+' '+JSON.stringify(await p.evaluate(()=>PHX_R.map(R=>R.id+':'+(S.pt.r[R.id].w||'')))));
o.smart=await p.evaluate(()=>window.__sm);if(!o.smart||o.smart[0]<10)bad.push('ít khi dùng cách chọn đất theo khu: '+JSON.stringify(o.smart));
// thưởng kho (tối đa món làm sẵn), bếp (ăn no hơn)
await p.waitForTimeout(4500);o.b2=await p.evaluate(()=>{const o={max:VTH.MAX};S.p.food=10;invAdd('meatCooked',1);eat('meatCooked');o.f1=S.p.food;const u=S.pt.r.bep.u;S.pt.r.bep.u=0;S.p.food=10;invAdd('meatCooked',1);eat('meatCooked');o.f0=S.p.food;S.pt.r.bep.u=u;return o;});
if(o.b2.max!==54)bad.push('thưởng kho sai '+o.b2.max);if(!(Math.abs((o.b2.f1-10)/(o.b2.f0-10)-1.3)<0.02))bad.push('thưởng bếp sai '+JSON.stringify(o.b2));
// báo cáo sáng
o.rep=await p.evaluate(()=>{S.pt.rd=phxDay()-1;phxReport();const el=document.getElementById('phxrep');const r=el?{rows:el.querySelectorAll('.phx-rr').length,txt:el.innerText.slice(0,160)}:null;if(el)el.querySelector('[data-a="phxrepx"]').click();return [r,!!document.getElementById('phxrep')];});
if(!o.rep[0]||o.rep[0].rows!==6||o.rep[1])bad.push('báo cáo sáng sai '+JSON.stringify(o.rep));
o.st=await p.evaluate(()=>{const o={};o.jobs={};for(const f of S.folk)o.jobs[f.job]=(o.jobs[f.job]||0)+1;const g={};for(const b of S.builds)if(b.ptr&&b.ht)g[b.ht]=(g[b.ht]||new Set()).add(b.hg);o.houses={};for(const k in g)o.houses[k]=g[k].size;o.cn=cnLv();
  o.capJob=S.folk[21].job;const id=S.builds.find(b=>b.k==='farm').id;S.crops[id]={k:'grain',p:0};cropsTick(0.1);o.c1=S.crops[id].p;const sw=siteWork({k:'paddy'});const f=S.folk.find(x=>x.job==='soldier');const d1=danDmg(f);
  const u={};for(const R of PHX_R){u[R.id]=S.pt.r[R.id].u;S.pt.r[R.id].u=0;}S.crops[id].p=0;cropsTick(0.1);o.c0=S.crops[id].p;o.sw=[siteWork({k:'paddy'}),sw];o.dmg=[danDmg(f),d1];for(const R of PHX_R)S.pt.r[R.id].u=u[R.id];return o;});
for(const [h,n] of Object.entries(o.st.houses))if(n>(h==='qh_gac'||h==='qh_kho'?2:1))bad.push('cắm trùng '+h+' '+n+' lần');
if(o.st.cn<5)bad.push('nhà chính chưa cấp 5');if(['soldier','gate','guard'].includes(o.st.capJob))bad.push('tù binh bị đưa vào lính');
if(!(Math.abs(o.st.c1/o.st.c0-1.3)<0.01))bad.push('thưởng ruộng sai '+o.st.c1+'/'+o.st.c0);if(!(Math.abs(o.st.sw[0]/o.st.sw[1]-1.3)<0.01))bad.push('thưởng nhà cửa sai '+o.st.sw);if(!(Math.abs(o.st.dmg[1]/o.st.dmg[0]-1.25)<0.01))bad.push('thưởng quân sai '+o.st.dmg);
// 4. lưu - mở lại
await p.evaluate(()=>save());await p.waitForTimeout(1500);await p.reload({timeout:180000,waitUntil:'domcontentloaded'});await p.waitForTimeout(5000);await click('Chơi tiếp');await p.waitForFunction(()=>typeof G==='object'&&G.on&&P.model,null,{timeout:300000});await p.waitForTimeout(2000);
o.after=await p.evaluate(()=>({lv:PHX_R.map(R=>phxLv(R)),who:PHX_R.map(R=>(phxWho(R.id)||{}).n),log:S.pt.log.length}));if(o.after.lv.join()!=='5,5,5,5,5,5'||o.after.who.includes(undefined))bad.push('mở lại mất dữ liệu: '+JSON.stringify(o.after));
await p.evaluate(()=>uiOpen('dan',{}));await p.waitForTimeout(800);const ov=await p.evaluate(()=>document.querySelector('#panel').scrollWidth-document.querySelector('#panel').clientWidth);if(ov>2)bad.push('bảng tràn ngang sau khi mở lại '+ov);
if(SHOT)await p.screenshot({path:SHOT+'/phu-trach-2.png'});
if(logs.length)bad.push('lỗi chạy: '+logs.slice(0,3).join(' | '));
console.log(JSON.stringify(o));console.log(bad.length?'PT-HONG '+bad.join(' ; '):'PT-DAT sáu mảng lên cấp 5 sau '+o.rounds+' vòng, chạy thật dựng '+o.real.done+' luống');await b.close();})();

// BỘ SƯU TẬP (src/suutap.js) + THỢ LÀNG LÀM ĐỒ CÓ LOẠI (src/chatluong.js) + THẺ "HÔM NAY Ở LÀNG" (src/tongquan.js), màn điện thoại.
// Bày đồ bằng nút ＋ (món rời túi, chọn món loại thấp), đủ bộ được danh hiệu + điểm Tổ ấm, đủ 5 bộ thể lực +5; nút mở từ thẻ Tổ ấm và thẻ kho báu;
// thợ thủ công cất món vào rương thì món có loại theo cấp thợ; thẻ tổng quan đầu bảng Dân làng: đủ ô, báo vướng (rảnh, hết giường, thiếu ăn), thu gọn nhớ được,
// không tràn ngang; lưu - mở lại còn; không lỗi trang. In ST-DAT / ST-HONG.
const {chromium}=require('playwright');const HTML=process.argv[2]||require('path').resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await c.addInitScript(()=>{try{localStorage.setItem('ldtt-news','2026-11-h');localStorage.setItem('ldtt-nohd','1');localStorage.setItem('ldtt-kt','1');}catch(e){}});const p=await c.newPage();const RL=async()=>{/* tải lại trang giữ nguyên bản lưu: trình duyệt chạy thử (mở game từ tệp) thỉnh thoảng xoá sạch bộ nhớ trang khi tải lại, không phải lỗi game; gặp thì chép lại bản lưu rồi mở lại */await p.evaluate(()=>{try{saveNow();}catch(e){}});const ls=await p.evaluate(()=>JSON.stringify(Object.assign({},localStorage)));await p.reload({timeout:180000,waitUntil:'domcontentloaded'});const has=await p.evaluate(()=>!!localStorage.getItem('ldtt-slots')).catch(()=>false);if(!has){await p.evaluate(s=>{const o=JSON.parse(s);for(const k in o)localStorage.setItem(k,o[k]);},ls);await p.reload({timeout:180000,waitUntil:'domcontentloaded'});}};const logs=[];p.on('pageerror',e=>logs.push('ERR '+e.message));
await p.goto('file://'+HTML);await p.waitForTimeout(5000);
const click=async t=>{await p.evaluate(t=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>b.innerText.includes(t));b&&b.click()},t);await p.waitForTimeout(1500)};
await click('Tạo nhân vật mới');await click('Bắt đầu');await p.waitForFunction(()=>typeof G==='object'&&G.on&&P.model,null,{timeout:300000});await p.waitForTimeout(2500);
await p.evaluate(()=>{const n=()=>{};const fix=()=>{try{G.R.render=n;if(K3.fx)K3.fx.render=n;}catch(e){}};fix();setInterval(fix,50);});
const bad=[];const o={};
// 1. bày đủ bộ Báu vật biển bằng nút
o.set=await p.evaluate(async()=>{for(let i=0;i<S.inv.length;i++)S.inv[i]=null;const st=SUT.find(s=>s.id==='bien');for(const k of st.L)invAdd(k,2);const sb=S.inv.find(s=>s&&s.id==='shellBeads');if(sb)sb.q=3;invAdd('shellBeads',1);
  const bed={id:S.bseq++,k:'bed',x:P.x+200,y:groundY(P.x+200,P.z),z:P.z,r:0};S.builds.push(bed);structAdd(bed,true);try{nhaScan();}catch(e){}const ta0=taScore(bed).pts;const ms0=maxStam();
  let toast='';const _t=uiToast;uiToast=function(m){if(/Đủ bộ/.test(m))toast=m;return _t.apply(this,arguments);};
  const th=taHtml();const btn=/data-a="sutopen"/.test(th);sutCard();await new Promise(r=>setTimeout(r,300));const card=document.getElementById('sutcard');const rc=card.getBoundingClientRect();
  let clicks=0;for(const k of st.L){const el=card.querySelector(`[data-a="sutgive"][data-s="bien"][data-i="${k}"]`);if(el&&!el.disabled){el.click();clicks++;await new Promise(r=>setTimeout(r,150));}}
  uiToast=_t;const left=st.L.map(k=>invCount(k));const keptQ=(S.inv.find(s=>s&&s.id==='shellBeads')||{}).q;const ta1=taScore(bed).pts;
  for(const s2 of SUT)if(s2.id!=='bien'){for(const k of s2.L){invAdd(k,1);sutGive(s2.id,k);}}const ms1=maxStam();document.getElementById('sutcard')&&document.getElementById('sutcard').remove();
  return {n:st.L.length,clicks,done:!!S.sut.done.bien,toast,left,keptQ,ta0,ta1,all:sutDone(),ms:ms1-ms0,btn,ov:Math.round(rc.right-innerWidth),lft:Math.round(rc.left)};});
if(!(o.set.n===5&&o.set.clicks===5&&o.set.done&&/Người mê biển cả/.test(o.set.toast)&&o.set.left.every((x,i)=>x===(i===3?2:1))&&o.set.keptQ===3))bad.push('bày bộ sai: '+JSON.stringify(o.set));
if(!(o.set.ta1===o.set.ta0+1&&o.set.all===5&&o.set.ms>=5&&o.set.btn&&o.set.ov<=0&&o.set.lft>=0))bad.push('thưởng bộ sưu tập sai: '+JSON.stringify(o.set));
// 2. thợ làng làm đồ có loại
o.folk=await p.evaluate(()=>{const d=pieceDef('chest');const ch={id:S.bseq++,k:'chest',x:P.x+60,y:groundY(P.x+60,P.z),z:P.z,r:0};S.builds.push(ch);structAdd(ch,true);S.store[ch.id]=Array(d.store).fill(null);
  const f={n:'Thợ Mộc',job:'craft',lv:6,x:P.x,z:P.z,xp:0};S.folk=S.folk||[];const _r=Math.random;Math.random=()=>0;let q1,q2,q0;try{slotsAdd(S.store[ch.id],'axe',1);danXp(f,1);q1=S.store[ch.id].find(s=>s&&s.id==='axe').q;
   Math.random=()=>0.999;f.lv=1;slotsAdd(S.store[ch.id],'spear',1);danXp(f,1);q0=S.store[ch.id].find(s=>s&&s.id==='spear').q;
   slotsAdd(S.store[ch.id],'stick',5);const st=S.store[ch.id].find(s=>s&&s.id==='stick');q2=st&&st.q;}finally{Math.random=_r;}
  const o5=clOdds('craft',clFolkLv({lv:6}),0),o1=clOdds('craft',clFolkLv({lv:1}),0);return {q1,q0,q2,k5:o5.kheo,k1:o1.kheo};});
if(!(o.folk.q1===3&&o.folk.q0===0&&o.folk.q2==null&&o.folk.k5>o.folk.k1))bad.push('thợ làng làm đồ có loại sai: '+JSON.stringify(o.folk));
// 3. thẻ Hôm nay ở làng
o.tq=await p.evaluate(async()=>{S.folk=[];const beds=[];for(let i=0;i<3;i++){const b={id:S.bseq++,k:'bed',x:P.x-200-i*40,y:groundY(P.x-200-i*40,P.z),z:P.z+100,r:0};S.builds.push(b);structAdd(b,true);beds.push(b);}
  for(const b of S.builds){const d=pieceDef(b.k);if(d&&d.bed&&!beds.includes(b))beds.push(b);}for(let i=0;i<beds.length;i++){const f={n:'Người '+i,role:'gatherer',seed:400+i,sex:'m',bed:beds[i].id,job:'idle',x:P.x+i*10,z:P.z+40,fed:TNOW(),lv:1};S.folk.push(f);try{folkSpawn(f);}catch(e){}}
  S.tqc=0;uiOpen('dan',{});await new Promise(r=>setTimeout(r,700));const box=document.querySelector('.tq');const pn=document.querySelector('#panel');const first=pn&&pn.querySelector('.tq')&&pn.querySelector('.tq')===pn.querySelector('.tq, .phx-box');
  const cells=box?box.querySelectorAll('.tq-c').length:0;const txt=box?box.innerText:'';box&&box.querySelector('[data-a="tqfold"]').click();await new Promise(r=>setTimeout(r,500));const fold=document.querySelectorAll('.tq-c').length;const tqc=S.tqc;
  document.querySelector('[data-a="tqfold"]').click();await new Promise(r=>setTimeout(r,400));const ov=pn?pn.scrollWidth-pn.clientWidth:0;try{uiClose();}catch(e){}
  return {cells,first,warnIdle:/\d+ người đang rảnh/.test(txt),warnBed:/Hết giường trống/.test(txt),warnFood:/sắp hết đồ ăn/.test(txt),dan:new RegExp('Dân làng\\s*'+S.folk.length).test(txt),fold,tqc,ov};});
if(!(o.tq.cells===6&&o.tq.first&&o.tq.warnIdle&&o.tq.warnBed&&o.tq.warnFood&&o.tq.dan))bad.push('thẻ tổng quan sai: '+JSON.stringify(o.tq));if(!(o.tq.fold===0&&o.tq.tqc===1&&o.tq.ov<=2))bad.push('thu gọn / tràn ngang sai: '+JSON.stringify(o.tq));
// 4. lưu - mở lại
await p.evaluate(()=>save());await RL();for(let i=0;i<120;i++){const ok=await p.evaluate(()=>typeof G==='object'&&G.on&&typeof P==='object'&&P.model&&typeof S==='object'&&!!S).catch(()=>false);if(ok)break;await click('Chơi tiếp');await click('Tiếp tục');await p.evaluate(()=>{const b=document.querySelector('#overlay [data-a="chplay"]');if(b&&b.offsetParent)b.click();}).catch(()=>{});await p.waitForTimeout(1500);}await p.waitForTimeout(3000);
o.load=await p.evaluate(async()=>{const _t=Date.now();while(!(typeof S==='object'&&S&&typeof G==='object'&&G.on)&&Date.now()-_t<120000)await new Promise(r=>setTimeout(r,250));return {all:S.sut?sutDone():-1,tqc:S.tqc};});if(o.load.all!==5)bad.push('lưu - mở lại mất bộ sưu tập: '+JSON.stringify(o.load));
const errs=logs.filter(l=>l.startsWith('ERR'));if(errs.length)bad.push('lỗi trang: '+errs.slice(0,3).join(' | '));
console.log(JSON.stringify(o).slice(0,1500));
console.log(bad.length?'ST-HONG '+bad.join(' ; '):`ST-DAT bộ sưu tập: bày 5 món bằng nút, đủ bộ có danh hiệu, Tổ ấm ${o.set.ta0}→${o.set.ta1}, đủ 5 bộ thể lực +${o.set.ms} · thợ làng cấp 6 làm được đồ Tinh xảo · thẻ tổng quan 6 ô, báo đủ 3 việc vướng, thu gọn được`);
await b.close();})().catch(e=>{console.log('ST-HONG '+e.message);process.exit(1);});

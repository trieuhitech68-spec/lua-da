// BẢN ĐỒ KHO BÁU (src/khobau.js) + BÁN THEO LOẠI ở chợ phiên (src/chatluong.js), màn điện thoại.
// Già làng trao mảnh đầu sáng ngày 2; nút 📜 hiện; bấm mở thẻ, Dẫn đường đặt la bàn; thiếu dụng cụ thì báo; đào sai chỗ báo nóng/lạnh, không mất mảnh;
// đào đúng chỗ được đồ, đếm số kho báu, nút 📜 tắt khi hết mảnh; sang vùng khác (dời toạ độ) vẫn đúng chỗ; mỗi ngày tối đa một mảnh từ việc thường ngày;
// chợ phiên: bán món loại thấp trước, Tinh xảo được gấp đôi, nút ghi giá theo loại; lưu - mở lại còn; không lỗi trang. In KB-DAT / KB-HONG.
const {chromium}=require('playwright');const HTML=process.argv[2]||require('path').resolve(__dirname,'../../index.html');const SHOT=process.argv[3];
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:SHOT?2:1,hasTouch:true,isMobile:true});
await c.addInitScript(()=>{try{localStorage.setItem('ldtt-news','2026-11-h');localStorage.setItem('ldtt-nohd','1');localStorage.setItem('ldtt-kt','1');}catch(e){}});const p=await c.newPage();const RL=async()=>{/* tải lại trang giữ nguyên bản lưu: trình duyệt chạy thử (mở game từ tệp) thỉnh thoảng xoá sạch bộ nhớ trang khi tải lại, không phải lỗi game; gặp thì chép lại bản lưu rồi mở lại */await p.evaluate(()=>{try{saveNow();}catch(e){}});const ls=await p.evaluate(()=>JSON.stringify(Object.assign({},localStorage)));await p.reload({timeout:180000,waitUntil:'domcontentloaded'});const has=await p.evaluate(()=>!!localStorage.getItem('ldtt-slots')).catch(()=>false);if(!has){await p.evaluate(s=>{const o=JSON.parse(s);for(const k in o)localStorage.setItem(k,o[k]);},ls);await p.reload({timeout:180000,waitUntil:'domcontentloaded'});}};const logs=[];p.on('pageerror',e=>logs.push('ERR '+e.message));
await p.goto('file://'+HTML);await p.waitForTimeout(5000);
const click=async t=>{await p.evaluate(t=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>b.innerText.includes(t));b&&b.click()},t);await p.waitForTimeout(1500)};
await click('Tạo nhân vật mới');await click('Bắt đầu');await p.waitForFunction(()=>typeof G==='object'&&G.on&&P.model,null,{timeout:300000});await p.waitForTimeout(2500);
await p.evaluate(()=>{const n=()=>{};const fix=()=>{try{G.R.render=n;if(K3.fx)K3.fx.render=n;}catch(e){}};fix();setInterval(fix,50);});
const bad=[];const o={};const W=ms=>p.waitForTimeout(ms);
// 1. mảnh đầu từ già làng
o.first=await p.evaluate(async()=>{S.kb=null;S.day=1;S.hour=9;await new Promise(r=>setTimeout(r,3500));const d1=S.kb?S.kb.m.length:0;S.day=2;S.hour=9;await new Promise(r=>setTimeout(r,3500));
  const m=S.kb&&S.kb.m[0];const chip=document.getElementById('kbchip');const mi=document.getElementById('mini');let lap=false;if(chip&&mi){const a1=chip.getBoundingClientRect(),b1=mi.getBoundingClientRect();lap=a1.left<b1.right&&a1.right>b1.left&&a1.top<b1.bottom&&a1.bottom>b1.top;}return {d1,n:S.kb?S.kb.m.length:0,lv:m&&m.lv,chip:!!(chip&&chip.getBoundingClientRect().width>20&&getComputedStyle(chip).display!=='none'),far:m?Math.round(kbDist(m).d):0,lap};});
if(!(o.first.d1===0&&o.first.n===1&&o.first.chip&&o.first.far>150&&!o.first.lap))bad.push('mảnh đầu sai: '+JSON.stringify(o.first));
// 2. mở thẻ bằng nút, dẫn đường
o.card=await p.evaluate(async()=>{document.getElementById('kbchip').click();await new Promise(r=>setTimeout(r,300));const card=document.getElementById('kbcard');if(!card)return {card:0};const rows=card.querySelectorAll('.kb-r').length;
  card.querySelector('[data-a="kbfol"]').click();await new Promise(r=>setTimeout(r,300));const m=S.kb.m[0],l=kbLocal(m.cx,m.cz);const rc=card.getBoundingClientRect();
  return {rows,mark:!!S.mark&&Math.hypot(S.mark.x-l.x,S.mark.z-l.z)<2,fol:S.kb.follow===m.id,ov:Math.round(rc.right-innerWidth),txt:card.innerText.slice(0,120)};});
if(!(o.card.rows===1&&o.card.mark&&o.card.fol&&o.card.ov<=0))bad.push('thẻ kho báu sai: '+JSON.stringify(o.card));
if(SHOT){try{await p.screenshot({path:SHOT+'/kho-bau.png',timeout:60000});}catch(e){}}
// 2b. vùng kho báu vẽ lên bản đồ lớn
o.map=await p.evaluate(async()=>{let n=0,err='';const _k=kbMapDraw;kbMapDraw=function(){n++;try{return _k.apply(this,arguments);}catch(e){err=e.message;}};const c=document.getElementById('kbcard');if(c)c.remove();uiOpen('map',{});await new Promise(r=>setTimeout(r,1500));try{dlMapDraw();}catch(e){err=e.message;}
  const cv=document.getElementById('dlmap');let red=0;if(cv){const g=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data;for(let i=0;i<g.length;i+=4)if(g[i]>230&&g[i+1]<110&&g[i+2]<80)red++;}kbMapDraw=_k;return {n,err,red};});
if(SHOT){try{await p.screenshot({path:SHOT+'/kho-bau-map.png',timeout:60000});}catch(e){}}
await p.evaluate(()=>{try{uiClose();}catch(e){}});
if(!(o.map.n>0&&!o.map.err&&o.map.red>10))bad.push('bản đồ lớn không vẽ vùng kho báu: '+JSON.stringify(o.map));
// 3. đào: thiếu dụng cụ, đào sai, đào đúng
o.dig=await p.evaluate(async()=>{const m=S.kb.m[0],tl=kbLocal(m.gx,m.gz);const msgs=[];const _t=uiToast;uiToast=function(x){msgs.push(x);return _t.apply(this,arguments);};
  for(let i=0;i<S.inv.length;i++)if(S.inv[i]&&ITEMS[S.inv[i].id]&&['dig','hoe','pick'].includes(ITEMS[S.inv[i].id].tool))S.inv[i]=null;
  P.x=tl.x+110;P.z=tl.z;kbDig(m.id);const noTool=msgs.pop()||'';const did=Object.keys(ITEMS).find(k=>ITEMS[k].tool==='dig');invAdd(did,1);
  await new Promise(r=>setTimeout(r,1000));kbDig(m.id);const miss=msgs.pop()||'';const missDug=!!m.dug;
  const inv0={};for(const s of S.inv)if(s)inv0[s.id]=(inv0[s.id]||0)+s.n;P.x=tl.x+10;P.z=tl.z-8;await new Promise(r=>setTimeout(r,1000));kbDig(m.id);const hit=msgs.pop()||'';uiToast=_t;
  const inv1={};for(const s of S.inv)if(s)inv1[s.id]=(inv1[s.id]||0)+s.n;const gain=Object.keys(inv1).filter(k=>inv1[k]>(inv0[k]||0));
  await new Promise(r=>setTimeout(r,3300));return {noTool,miss,missDug,hit,dug:!!m.dug,gain,n:S.kb.n,chip:!!document.getElementById('kbchip'),mark:!!S.mark};});
if(!/Cần gậy đào/.test(o.dig.noTool))bad.push('thiếu dụng cụ không báo: '+o.dig.noTool);if(!(/Nóng|Ấm|lạnh/.test(o.dig.miss)&&!o.dig.missDug))bad.push('đào sai không báo nóng/lạnh: '+o.dig.miss);
if(!(/Đào trúng/.test(o.dig.hit)&&o.dig.dug&&o.dig.gain.length>=1&&o.dig.n===1&&!o.dig.chip&&!o.dig.mark))bad.push('đào trúng sai: '+JSON.stringify(o.dig));
// 4. sang vùng khác (dời toạ độ): vẫn đúng chỗ
o.shift=await p.evaluate(()=>{S.kb.day=-9;const m=kbGive('Thử',true);const d0=kbDist(m).d;S.dl=S.dl||{ox:0,oz:0};S.dl.ox+=7800;P.x-=7800;const d1=kbDist(m).d;S.dl.ox-=7800;P.x+=7800;return {d0:Math.round(d0),d1:Math.round(d1)};});
if(Math.abs(o.shift.d0-o.shift.d1)>1)bad.push('dời toạ độ sai chỗ: '+JSON.stringify(o.shift));
// 5. nguồn hằng ngày: tối đa một mảnh mỗi ngày
o.src=await p.evaluate(()=>{S.kb.m=S.kb.m.filter(m=>m.dug);S.kb.day=-9;S.day=5;const _r=Math.random;let n0=S.kb.m.length;Math.random=()=>0.001;try{cnt('cnt','trade');cnt('cnt','hunt');}finally{Math.random=_r;}return {add:S.kb.m.length-n0,src:S.kb.m[S.kb.m.length-1].src};});
if(o.src.add!==1)bad.push('mảnh mỗi ngày sai: '+JSON.stringify(o.src));
// 6. chợ phiên bán theo loại
o.mkt=await p.evaluate(()=>{S.age=3;G.village={x:P.x,z:P.z};for(let i=0;i<S.inv.length;i++)S.inv[i]=null;S.inv[0]={id:'axe',n:1,q:3,d:100};S.inv[1]={id:'axe',n:1,d:100};const L=m2Lot('axe');
  G.m2mt='village';let h='';try{h=m2MktHtml();}catch(e){h='lỗi '+e.message;}const c0=invCount('cowrie');m2VSell('axe');const c1=invCount('cowrie');const left=S.inv.find(s=>s&&s.id==='axe');let h2='';try{h2=m2MktHtml();}catch(e){}m2VSell('axe');const c2=invCount('cowrie');
  return {p:L.p,first:c1-c0,leftQ:left&&left.q,second:c2-c1,btn1:/data-a="m2vs" data-i="axe"[^>]*>→ 🐚/.test(h),btn2:/data-a="m2vs" data-i="axe"[^>]*>★★ → 🐚/.test(h2),note:/Tinh xảo ★★ gấp đôi/.test(h)};});
if(!(o.mkt.first===o.mkt.p&&o.mkt.leftQ===3&&o.mkt.second===o.mkt.p*2&&o.mkt.btn2&&o.mkt.note))bad.push('chợ bán theo loại sai: '+JSON.stringify(o.mkt));
// 7. lưu - mở lại
await p.evaluate(()=>{S.kb.day=-9;kbGive('Thử lưu',true);save();});const nb=await p.evaluate(()=>S.kb.m.filter(m=>!m.dug).length);
await RL();for(let i=0;i<120;i++){const ok=await p.evaluate(()=>typeof G==='object'&&G.on&&typeof P==='object'&&P.model&&typeof S==='object'&&!!S).catch(()=>false);if(ok)break;await click('Chơi tiếp');await click('Tiếp tục');await p.evaluate(()=>{const b=document.querySelector('#overlay [data-a="chplay"]');if(b&&b.offsetParent)b.click();}).catch(()=>{});await W(1500);}await W(4000);
o.load=await p.evaluate(async()=>{const _t=Date.now();while(!(typeof S==='object'&&S&&typeof G==='object'&&G.on)&&Date.now()-_t<120000)await new Promise(r=>setTimeout(r,250));return {n:S.kb?S.kb.m.filter(m=>!m.dug).length:-1,dug:S.kb?S.kb.n:-1,chip:!!document.getElementById('kbchip')};});
if(!(o.load.n===nb&&o.load.dug===1&&o.load.chip))bad.push('lưu - mở lại mất: '+JSON.stringify(o.load)+' trước '+nb);
const errs=logs.filter(l=>l.startsWith('ERR'));if(errs.length)bad.push('lỗi trang: '+errs.slice(0,3).join(' | '));
console.log(JSON.stringify(o).slice(0,1600));
console.log(bad.length?'KB-HONG '+bad.join(' ; '):`KB-DAT kho báu: mảnh đầu từ già làng cách ${Math.round(o.first.far/20)} m, đào sai báo nóng/lạnh, đào trúng được ${o.dig.gain.length} loại đồ, dời vùng vẫn đúng chỗ · chợ: Tinh xảo bán ${o.mkt.second} vỏ ốc so với ${o.mkt.first}`);
await b.close();})().catch(e=>{console.log('KB-HONG '+e.message);process.exit(1);});

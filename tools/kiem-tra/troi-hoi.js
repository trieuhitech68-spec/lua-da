// TRÒ CHƠI NGÀY HỘI (src/troihoi.js), màn điện thoại: ngày thường không có nút 🎪; ngày hội có nút dưới bản đồ nhỏ (không đè bản đồ nhỏ, nút 📜);
// Hội xuân chơi Ném còn: bấm nút Ném thật, ném đúng lúc trúng, 5/5 được giải nhất (quà riêng + vỏ ốc); Hội mùa chơi Thi giã gạo: 8/10 vẫn giải nhất, trượt nhịp tính trượt;
// mỗi ngày mỗi trò một lần; bảng không tràn màn hình; lưu - mở lại nhớ đã chơi; không lỗi trang. In TH-DAT / TH-HONG.
const {chromium}=require('playwright');const HTML=process.argv[2]||require('path').resolve(__dirname,'../../index.html');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const c=await b.newContext({viewport:{width:393,height:852},deviceScaleFactor:1,hasTouch:true,isMobile:true});
await c.addInitScript(()=>{try{localStorage.setItem('ldtt-news','2026-11-h');localStorage.setItem('ldtt-nohd','1');localStorage.setItem('ldtt-kt','1');}catch(e){}});const p=await c.newPage();const RL=async()=>{/* tải lại trang giữ nguyên bản lưu: trình duyệt chạy thử (mở game từ tệp) thỉnh thoảng xoá sạch bộ nhớ trang khi tải lại, không phải lỗi game; gặp thì chép lại bản lưu rồi mở lại */await p.evaluate(()=>{try{saveNow();}catch(e){}});const ls=await p.evaluate(()=>JSON.stringify(Object.assign({},localStorage)));await p.reload({timeout:180000,waitUntil:'domcontentloaded'});const has=await p.evaluate(()=>!!localStorage.getItem('ldtt-slots')).catch(()=>false);if(!has){await p.evaluate(s=>{const o=JSON.parse(s);for(const k in o)localStorage.setItem(k,o[k]);},ls);await p.reload({timeout:180000,waitUntil:'domcontentloaded'});}};const logs=[];p.on('pageerror',e=>logs.push('ERR '+e.message));
await p.goto('file://'+HTML);await p.waitForTimeout(5000);
const click=async t=>{await p.evaluate(t=>{const b=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>b.innerText.includes(t));b&&b.click()},t);await p.waitForTimeout(1500)};
await click('Tạo nhân vật mới');await click('Bắt đầu');await p.waitForFunction(()=>typeof G==='object'&&G.on&&P.model,null,{timeout:300000});await p.waitForTimeout(2500);
await p.evaluate(()=>{const n=()=>{};const fix=()=>{try{G.R.render=n;if(K3.fx)K3.fx.render=n;}catch(e){}};fix();setInterval(fix,50);});
const bad=[];const o={};const W=ms=>p.waitForTimeout(ms);
o.none=await p.evaluate(async()=>{window._fest=null;const _f=l4FestNow;l4FestNow=function(){return window._fest===undefined?_f():window._fest;};await new Promise(r=>setTimeout(r,2400));return !!document.getElementById('lhchip');});
if(o.none)bad.push('ngày thường vẫn có nút 🎪');
// Hội xuân: ném còn
o.con=await p.evaluate(async()=>{const until=async(f,ms=15000)=>{const t=Date.now();while(Date.now()-t<ms){const v=f();if(v)return v;await new Promise(r=>setTimeout(r,100));}return null;};window._fest={k:'xuan',n:'Hội xuân'};kbGive('x',true);kbChip();await new Promise(r=>setTimeout(r,2400));const ch=await until(()=>document.getElementById('lhchip'));if(!ch)return {chip:0};
  const box=e=>e.getBoundingClientRect();const lap=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;const mi=document.getElementById('mini'),kb=document.getElementById('kbchip');const ov=[mi&&lap(box(ch),box(mi)),kb&&lap(box(ch),box(kb))];
  ch.click();const menu=await until(()=>{const m=document.getElementById('lhbox');return m&&m.querySelector('[data-a="lhplay"][data-k="con"]')?m:null;});const rows=menu?menu.querySelectorAll('.lh-r').length:0;const name=menu?menu.innerText:'';
  if(!menu)return {chip:1,menu:0};menu.querySelector('[data-a="lhplay"][data-k="con"]').click();await until(()=>document.querySelector('[data-a="lhhit"]'));const lb=box(document.getElementById('lhbox'));
  const c0=invCount('cowrie'),f0=invCount('featherCrown');document.querySelector('[data-a="lhhit"]').click();const afterBtn=LH.i;await new Promise(r=>setTimeout(r,420));
  LH.i=0;LH.hit=0;LH.log=[];for(let i=0;i<5;i++){lhHit(0);await new Promise(r=>setTimeout(r,380));}const res=document.getElementById('lhbox').innerText;
  return {chip:1,ov,rows,con:/Ném còn/.test(name),afterBtn,res:res.slice(0,80),cw:invCount('cowrie')-c0,crown:invCount('featherCrown')-f0,played:lhPlayed('con'),fit:lb.left>=0&&lb.right<=innerWidth+1&&lb.top>=0};});
if(!(o.con.chip&&!o.con.ov.some(Boolean)&&o.con.rows===1&&o.con.con))bad.push('nút / bảng hội xuân sai: '+JSON.stringify(o.con));
if(!(o.con.afterBtn===1&&/Giải nhất/.test(o.con.res)&&o.con.cw===10&&o.con.crown===1&&o.con.played&&o.con.fit))bad.push('ném còn sai: '+JSON.stringify(o.con));
// chơi lại cùng ngày: bị chặn
o.again=await p.evaluate(async()=>{lhClose();lhMenu();await new Promise(r=>setTimeout(r,200));const btn=document.querySelector('[data-a="lhplay"][data-k="con"]');lhStart('con');const k=LH.k;lhClose();return {dis:!!(btn&&btn.disabled),k};});
if(!(o.again.dis&&o.again.k==null))bad.push('chơi lại cùng ngày không bị chặn: '+JSON.stringify(o.again));
// Hội mùa: giã gạo 8/10
o.gia=await p.evaluate(async()=>{window._fest={k:'mua',n:'Hội mùa (lễ cơm mới)'};const s0=invCount('seedRice');lhStart('gia');if(LH.k!=='gia')return {start:0};for(let i=0;i<10;i++)lhHit(i<8?LH_BEAT*3:LH_BEAT*3+LH_BEAT/2);
  const res=document.getElementById('lhbox').innerText;const log=LH.log;lhClose();return {start:1,res:res.slice(0,60),seed:invCount('seedRice')-s0,best:lhS().best.gia,conOpen:lhOpen().includes('con')};});
if(!(o.gia.start&&/8\/10/.test(o.gia.res)&&/Giải nhất/.test(o.gia.res)&&o.gia.seed===6&&o.gia.best===8&&!o.gia.conOpen))bad.push('giã gạo sai: '+JSON.stringify(o.gia));
// lưu - mở lại
await p.evaluate(()=>save());await RL();for(let i=0;i<120;i++){const ok=await p.evaluate(()=>typeof G==='object'&&G.on&&typeof P==='object'&&P.model&&typeof S==='object'&&!!S).catch(()=>false);if(ok)break;await click('Chơi tiếp');await click('Tiếp tục');await p.evaluate(()=>{const b=document.querySelector('#overlay [data-a="chplay"]');if(b&&b.offsetParent)b.click();}).catch(()=>{});await W(1500);}await W(3000);
o.load=await p.evaluate(async()=>{const _t=Date.now();while(!(typeof S==='object'&&S&&typeof G==='object'&&G.on)&&Date.now()-_t<120000)await new Promise(r=>setTimeout(r,250));return {con:lhS().best.con,gia:lhPlayed('gia')};});if(!(o.load.con===5&&o.load.gia))bad.push('lưu - mở lại quên: '+JSON.stringify(o.load));
const errs=logs.filter(l=>l.startsWith('ERR'));if(errs.length)bad.push('lỗi trang: '+errs.slice(0,3).join(' | '));
console.log(JSON.stringify(o).slice(0,1400));
console.log(bad.length?'TH-HONG '+bad.join(' ; '):`TH-DAT trò chơi ngày hội: nút 🎪 chỉ hiện ngày hội, không đè; ném còn 5/5 giải nhất (+${o.con.cw} vỏ ốc, mũ lông chim); giã gạo 8/10 giải nhất; mỗi ngày một lần`);
await b.close();})().catch(e=>{console.log('TH-HONG '+e.message);process.exit(1);});

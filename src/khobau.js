/* ===================== BẢN ĐỒ KHO BÁU =====================
   Mảnh da vẽ dấu chỗ người xưa chôn đồ. Có được khi: lần đầu từ già làng (từ ngày thứ 2, lúc đang thức, giờ nào cũng được), đổi đồ với làng (12%), săn, đánh cá, gặt (3–4%),
   hạ thú dữ / kẻ địch (25%), nhặt nhạnh (0,3%). Tối đa 1 mảnh mỗi ngày, giữ cùng lúc tối đa KB_MAX mảnh.
   Mỗi mảnh khoanh một vùng bán kính KB_R quanh chỗ chôn thật (tâm vẽ lệch); la bàn (S.mark) chỉ tới tâm vùng khi bấm Dẫn đường.
   Tới nơi bấm Đào (cần gậy đào, cuốc hoặc cuốc chim): trúng trong KB_HIT thì đào được đồ theo cấp mảnh; trượt thì nói nóng/lạnh và hướng.
   Toạ độ lưu theo đại lục (cộng S.dl.ox/oz) nên sang vùng khác vẫn đúng. Trạng thái S.kb {m:[{id,gx,gz,cx,cz,lv,t,src,dug}], seq, day, n, first}. */
const KB_MAX=2,KB_R=160,KB_HIT=46,KB_M=20;/* 20 đơn vị ≈ 1 m */
const KB_LOOT=[null,
  [['cowrie',3,6],['shell',2,4],['sherd',1,2],['seedGourd',1,3],['seedFlax',1,3],['flint',2,4],['pot',1,1]],
  [['cowrie',5,10],['jade',1,2],['pearl',1,1],['sherd',1,2],['covat',1,1],['quartz',1,1],['polishedAxe',1,1,'q'],['shoulderAxe',1,1,'q'],['salt',2,4]],
  [['gold',1,3],['jade',2,3],['pearl',1,2],['covat',1,1],['vongdong',1,1],['andong',1,1],['buaho',1,1],['bronzeAxe',1,1,'q'],['bronzeKnife',1,1,'q'],['bronzeSpear',1,1,'q']]];
const KB_SRC={trade:0.12,hunt:0.04,fish:0.03,harvest:0.03,foe:0.25,cavebear:0.25,raid:0.2};
function kbS(){return S.kb||(S.kb={m:[],seq:0,day:-9,n:0,first:0});}
function kbO(){return S.dl?{x:S.dl.ox||0,z:S.dl.oz||0}:{x:0,z:0};}
function kbLocal(gx,gz){const o=kbO();return {x:gx-o.x,z:gz-o.z};}
function kbLv(){const n=kbS().n,a=S.age||0;return Math.max(1,Math.min(3,1+(n>=2?1:0)+(a>=3||n>=6?1:0)));}
function kbSpot(){for(let k=0;k<40;k++){const a=Math.random()*Math.PI*2,d=260+Math.random()*460,x=P.x+Math.sin(a)*d,z=P.z+Math.cos(a)*d;
  let wet=0;try{wet=waterAt(x,z);}catch(e){}if(wet>0.05)continue;let ok=true;try{const h=groundY(x,z),h2=groundY(x+30,z),h3=groundY(x,z+30);if(Math.abs(h-h2)>22||Math.abs(h-h3)>22)ok=false;}catch(e){}if(!ok)continue;return {x,z};}return null;}
function kbGive(src,force){const A=kbS(),day=S.day|0;if(!force&&(A.day===day||A.m.filter(m=>!m.dug).length>=KB_MAX))return null;const p=kbSpot();if(!p)return null;const o=kbO();
  const off=Math.random()*KB_R*0.6,oa=Math.random()*Math.PI*2;const m={id:++A.seq,gx:Math.round(p.x+o.x),gz:Math.round(p.z+o.z),cx:Math.round(p.x+o.x+Math.sin(oa)*off),cz:Math.round(p.z+o.z+Math.cos(oa)*off),lv:kbLv(),t:day,src:src||''};
  A.m.push(m);A.day=day;if(A.m.length>12)A.m=A.m.filter(x=>!x.dug).concat(A.m.filter(x=>x.dug).slice(-4));
  uiToast(`📜 ${src||'Bạn nhặt được'} một mảnh bản đồ kho báu (${'★'.repeat(m.lv)}). Bấm 📜 góc phải để xem.`,'gold');try{sfx('level');}catch(e){}kbChip();save();return m;}
function kbDist(m){const l=kbLocal(m.cx,m.cz);return {d:Math.hypot(l.x-P.x,l.z-P.z),dx:l.x-P.x,dz:l.z-P.z};}
function kbDir(dx,dz){const a=(Math.atan2(dx,-dz)*180/Math.PI+360)%360;return ['bắc','đông bắc','đông','đông nam','nam','tây nam','tây','tây bắc'][Math.round(a/45)%8];}
function kbTool(){return ['dig','hoe','pick'].some(t=>{try{return hasTool(t);}catch(e){return false;}});}
function kbDig(id){const A=kbS(),m=A.m.find(x=>x.id===+id&&!x.dug);if(!m)return;if(!kbTool()){uiToast('Cần gậy đào, cuốc hoặc cuốc chim trong túi mới đào được.','bad');sfx('no');return;}
  const now=performance.now();if(A._t&&now-A._t<900)return;A._t=now;const l=kbLocal(m.gx,m.gz),d=Math.hypot(l.x-P.x,l.z-P.z);P.anim='dig';try{puff(P.x+Math.sin(P.ry)*10,P.y+3,P.z+Math.cos(P.ry)*10,'#8a6a46',6);sfx('pick');}catch(e){}
  if(d>KB_R*2.2){uiToast(`Còn xa chỗ đánh dấu lắm: đi về phía ${kbDir(kbDist(m).dx,kbDist(m).dz)} chừng ${Math.round(kbDist(m).d/KB_M)} m.`,'');return;}
  if(d>KB_HIT){m.tries=(m.tries||0)+1;const h=d<KB_HIT*2?'🔥 Nóng lắm rồi':d<KB_R*0.8?'♨️ Ấm dần':'❄️ Còn lạnh';uiToast(`${h}: đất chỗ này chưa ai đào. Thử dịch về phía ${kbDir(l.x-P.x,l.z-P.z)}${m.tries>=4?` chừng ${Math.max(2,Math.round(d/KB_M))} m`:''}.`,'');save();return;}
  m.dug=1;A.n=(A.n||0)+1;const got={};const T=KB_LOOT[m.lv]||KB_LOOT[1];const pick=T.slice().sort(()=>Math.random()-0.5).slice(0,2+m.lv);const qs=[];
  for(const [k,a,b,q] of pick){if(!ITEMS[k])continue;const n=a+Math.floor(Math.random()*(b-a+1));if(q){if(invAdd(k,1)===0){const s=[...S.inv].reverse().find(x=>x&&x.id===k&&x.q==null);if(s){s.q=m.lv>=3?3:2;qs.push(k);}got[k]=(got[k]||0)+1;}}else{const left=invAdd(k,n);if(left<n)got[k]=(got[k]||0)+n-left;if(left>0)try{give({[k]:left},[P.x,P.y+20,P.z]);}catch(e){}}}
  try{cnt('cnt','treasure');}catch(e){}try{if(typeof l4Spirit==='function')l4Spirit(5+m.lv*3,1);}catch(e){}try{sfx('level');}catch(e){}
  if(S.mark&&A.follow===m.id){delete S.mark;A.follow=0;}
  const txt=Object.keys(got).map(k=>`${got[k]} ${ITEMS[k].n}${qs.includes(k)?' ★':''}`).join(', ');uiToast(`💰 Đào trúng kho báu! Được: ${txt||'vài mảnh gốm vỡ'}.`,'gold');uiHotbar();kbChip();save();uiOpenRefresh&&uiOpenRefresh();kbCard(true);}
/* nguồn có mảnh bản đồ */
{const _c=cnt;cnt=function(k,id,n){const r=_c.apply(this,arguments);try{if(S&&G.on){const p=k==='cnt'?KB_SRC[id]:k==='get'?0.003:0;if(p&&Math.random()<p)kbGive(k==='cnt'?({trade:'Người làng tặng',hunt:'Trong hang thú có',fish:'Lưới vớt lên',harvest:'Dưới gốc lúa có',foe:'Kẻ địch đánh rơi',cavebear:'Trong hang gấu có',raid:'Cướp được'}[id]||''):'Bạn nhặt được',false);}}catch(e){}return r;};}
setInterval(()=>{try{if(!G.on||!S||G.sleeping)return;const A=kbS();if(!A.first&&(S.day|0)>=2){A.first=1;kbGive('Già làng trao cho bạn',true);}
  if(A.follow){const m=A.m.find(x=>x.id===A.follow&&!x.dug);if(m){const l=kbLocal(m.cx,m.cz);S.mark={x:Math.round(l.x),z:Math.round(l.z)};}else A.follow=0;}
  kbChip();}catch(e){}},3000);
/* nút 📜 dưới bản đồ nhỏ + thẻ danh sách */
function kbChip(){let el=document.getElementById('kbchip');const n=S&&S.kb?S.kb.m.filter(m=>!m.dug).length:0;if(!n){if(el)el.remove();return;}
  if(!el){el=document.createElement('button');el.id='kbchip';el.setAttribute('aria-label','Bản đồ kho báu');el.dataset.a='kbopen';document.body.appendChild(el);}
  const near=S.kb.m.some(m=>!m.dug&&kbDist(m).d<KB_R);el.innerHTML=`📜<em>${n}</em>`;kbPlace(el);el.classList.toggle('near',near);}
/* đặt nút ngay dưới bản đồ nhỏ (#mini), thẻ ngay dưới nút: màn mỗi máy một khác */
function kbPlace(el){try{const mi=document.getElementById('mini');if(!mi||!mi.offsetParent&&getComputedStyle(mi).position!=='fixed')return;const r=mi.getBoundingClientRect();if(r.height<10)return;const w=el.offsetWidth||40;
  el.style.top=Math.round(r.bottom+8)+'px';el.style.right=Math.max(6,Math.round(innerWidth-r.right+(r.width-w)/2))+'px';const c=document.getElementById('kbcard');if(c)c.style.top=Math.round(r.bottom+16+w)+'px';}catch(e){}}
function kbCard(keep){let el=document.getElementById('kbcard');if(!keep&&el){el.remove();return;}if(keep&&!el)return;if(!el){el=document.createElement('div');el.id='kbcard';document.body.appendChild(el);}
  const A=kbS(),L=A.m.filter(m=>!m.dug);const rows=L.map(m=>{const k=kbDist(m),here=k.d<KB_R;return `<div class="kb-r${here?' here':''}"><div><b>${'★'.repeat(m.lv)} Mảnh #${m.id}</b><small>${m.src?esc(m.src)+' · ':''}${here?'Bạn đang ở trong vùng đánh dấu: dò đào quanh đây.':`Cách ${Math.round(k.d/KB_M)} m về phía ${kbDir(k.dx,k.dz)}.`}</small></div>
    <span><button class="btn sm${A.follow===m.id?' on':''}" data-a="kbfol" data-id="${m.id}">${A.follow===m.id?'🧭 Đang dẫn':'📍 Dẫn đường'}</button>${here?`<button class="btn sm gold" data-a="kbdig" data-id="${m.id}">⛏️ Đào</button>`:''}</span></div>`;}).join('');
  try{const ch=document.getElementById('kbchip');if(ch)kbPlace(ch);}catch(e){}el.innerHTML=`<div class="kb-h"><b>📜 Bản đồ kho báu</b><button class="btn sm" data-a="kbx" aria-label="Đóng">✕</button></div>${rows||'<p class="small muted">Không còn mảnh nào chưa đào.</p>'}<p class="small muted">Đã đào được ${A.n||0} kho báu. Vùng đánh dấu rộng chừng ${Math.round(KB_R/KB_M)} m: tới nơi đào thử, đào sai sẽ được mách nóng hay lạnh.${kbTool()?'':' <b>Cần gậy đào, cuốc hoặc cuốc chim.</b>'}</p>`;}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a^="kb"]');if(!el)return;const a=el.dataset.a;if(!/^kb(open|x|fol|dig)$/.test(a))return;e.stopImmediatePropagation();e.preventDefault();
  if(a==='kbopen')return kbCard();if(a==='kbx'){const c=document.getElementById('kbcard');if(c)c.remove();return;}
  const A=kbS(),id=+el.dataset.id;if(a==='kbfol'){if(A.follow===id){A.follow=0;delete S.mark;uiToast('Đã bỏ dẫn đường.','');}else{A.follow=id;const m=A.m.find(x=>x.id===id);const l=kbLocal(m.cx,m.cz);S.mark={x:Math.round(l.x),z:Math.round(l.z)};uiToast('🧭 La bàn đang chỉ tới vùng kho báu.','');}save();kbCard(true);return;}
  if(a==='kbdig')kbDig(id);},true);
setInterval(()=>{try{if(document.getElementById('kbcard'))kbCard(true);}catch(e){}},1500);
(function(){const c=document.createElement('style');c.textContent=`#kbchip{position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 104px);z-index:30;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,210,120,.5);background:rgba(40,28,16,.82);color:#fff;font-size:18px;display:flex;align-items:center;justify-content:center;padding:0}#kbchip em{position:absolute;right:-3px;bottom:-3px;font-style:normal;font-size:10px;background:#c8642a;border-radius:8px;padding:1px 5px}#kbchip.near{box-shadow:0 0 0 3px rgba(255,200,80,.55);animation:kbp 1.4s infinite}@keyframes kbp{50%{box-shadow:0 0 0 7px rgba(255,200,80,.15)}}#kbcard{position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 152px);z-index:31;width:min(330px,calc(100vw - 20px));max-height:60vh;overflow:auto;padding:10px 12px;border-radius:12px;background:rgba(32,24,16,.95);border:1px solid rgba(255,210,120,.35);color:#f3e6cf;box-sizing:border-box}.kb-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}.kb-r{display:flex;gap:8px;justify-content:space-between;align-items:center;padding:6px 0;border-top:1px solid rgba(255,255,255,.08)}.kb-r small{display:block;opacity:.8;font-size:11px}.kb-r span{display:flex;gap:4px;flex-shrink:0}.kb-r.here b{color:#ffd27a}`;document.head.appendChild(c);})();
/* vẽ vùng kho báu lên bản đồ lớn (gọi từ dlMapDraw): vòng nét đứt quanh tâm vùng, chữ ✕ đỏ */
function kbMapDraw(c,X,Z,V,W){if(!S||!S.kb)return;for(const m of S.kb.m){if(m.dug)continue;const x=X(m.cx),z=Z(m.cz),r=Math.max(5,KB_R/V.span*W);c.save();c.setLineDash([4,3]);c.lineWidth=1.6;c.strokeStyle='rgba(255,90,60,.95)';c.fillStyle='rgba(255,200,80,.18)';
  c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fill();c.stroke();c.setLineDash([]);c.font='bold 13px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#ff4a2a';c.fillText('✕',x,z);c.restore();}}

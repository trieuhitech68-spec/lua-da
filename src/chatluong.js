/* ===================== CHẤT LƯỢNG ĐỒ THEO TAY NGHỀ =====================
   Mỗi công cụ (có độ bền) hoặc y phục làm ra sẽ có 1 trong 4 loại, ghi vào ô đồ là s.q:
     0 ▫ Thô  · 1 Thường · 2 ★ Khéo · 3 ★★ Tinh xảo.
   Tay nghề (cấp kỹ năng của món đang làm) càng cao càng ít đồ thô, nhiều đồ khéo; ngủ đủ giấc (Khỏe khoắn) dễ ra đồ khéo hơn.
   Tác dụng: công cụ mòn chậm/nhanh hơn và vung nhanh/chậm hơn; áo ấm hơn/kém hơn. Áo đang mặc giữ loại trong S.cq[chỗ mặc].
   Cất vào rương hay lấy ra (ô chỉ chứa 1 món): chuyển nguyên ô, giữ cả độ bền lẫn loại. */
const CL_N=['Thô','Thường','Khéo','Tinh xảo'],CL_IC=['▫','','★','★★'];
const CL_WEAR=[1.35,1,1/1.3,1/1.8],CL_SPD=[1.1,1,0.93,0.86],CL_WARM=[-1,0,1,2];
function clOk(id){const I=ITEMS[id];return !!I&&(!!L4DUR[id]||I.t==='wear');}
function clOdds(sk,lvIn,rIn){const lv=Math.min(5,lvIn!=null?lvIn:skLv(sk||'craft')),r=rIn!=null?rIn:(S.buff&&S.buff.rested>TNOW()?4:0);
  const tho=Math.max(0,30-6*lv),tinh=Math.min(30,1+2.6*lv+r/2),kheo=Math.min(60,8+5*lv+r);return {tho,kheo,tinh};}
function clRoll(sk,lv,r){const o=clOdds(sk,lv,r),x=Math.random()*100;return x<o.tinh?3:x<o.tinh+o.kheo?2:x>=100-o.tho?0:1;}
function clTag(q){return q==null||q===1?'':`${CL_IC[q]} ${CL_N[q]}`;}
function clFx(id,q){if(q==null||q===1)return '';const I=ITEMS[id];if(I&&I.t==='wear')return `${CL_WARM[q]>0?'ấm thêm':'kém ấm'} ${Math.abs(CL_WARM[q])}`;
  return q===0?'mau mòn hơn, vung chậm hơn 10%':`bền gấp ${q===2?'1,3':'1,8'} lần, vung nhanh hơn ${q===2?7:14}%`;}
function clMark(id,sk){let s=null;for(let i=S.inv.length-1;i>=0;i--){const x=S.inv[i];if(x&&x.id===id&&x.q==null&&(x.d==null||x.d>=100)){s=x;break;}}if(!s)return;
  s.q=clRoll(sk);if(s.q===1)return;const I=ITEMS[id];
  if(s.q>=2){uiToast(`${CL_IC[s.q]} Làm khéo tay: ${I.n} loại ${CL_N[s.q]} (${clFx(id,s.q)}).`,'gold');try{sfx('level');}catch(e){}}
  else uiToast(`▫ ${I.n} làm hơi vụng: loại Thô (${clFx(id,0)}). Lên tay nghề sẽ đỡ hơn.`,'');}
/* đánh dấu đồ vừa làm xong (cả làm chậm theo công đoạn lẫn làm ngay) */
{const _c=cnt;cnt=function(k,id,n){const r=_c.apply(this,arguments);try{if(k==='craft'&&clOk(id)&&G.work&&G.work.r&&G.work.r.out&&G.work.r.out[id]){const sk=(G.work&&G.work.sk)||'craft';for(let i=0;i<(n||1);i++)clMark(id,sk);uiHotbar();}}catch(e){console.warn('chất lượng',e);}return r;};}
/* công cụ: mòn theo loại */
{const _ht=hitTarget;hitTarget=function(t){const s=S.inv[S.sel],q=s&&s.q,was=s&&s.d;const r=_ht.apply(this,arguments);
  try{if(s&&q!=null&&q!==1&&S.inv[S.sel]===s&&L4DUR[s.id]){const a=was??100,b=s.d??100;if(b<a)s.d=Math.max(0,+(a-(a-b)*CL_WEAR[q]).toFixed(2));}}catch(e){}return r;};}
/* công cụ: vung nhanh chậm theo loại */
{const _sp=swingPer;swingPer=function(t){let p=_sp(t);const s=S.inv[S.sel];if(s&&s.q!=null&&L4DUR[s.id])p*=CL_SPD[s.q];return p;};}
/* y phục: nhớ loại khi mặc, trả lại khi cởi */
function clBack(id,q){if(q==null)return;for(let i=S.inv.length-1;i>=0;i--){const x=S.inv[i];if(x&&x.id===id&&x.q==null){x.q=q;return;}}}
{const _wi=wearItem;wearItem=function(i){const s=S.inv[i],I=s&&ITEMS[s.id];if(!I||I.t!=='wear')return _wi.apply(this,arguments);
  const slot=I.slot||'body',cq=S.cq||(S.cq={}),oldId=S.wear[slot],oldQ=cq[slot],q=s.q,id=s.id;const r=_wi.apply(this,arguments);
  try{if(S.wear[slot]===id&&S.inv[i]!==s){if(q!=null)cq[slot]=q;else delete cq[slot];if(oldId)clBack(oldId,oldQ);}}catch(e){}return r;};}
{const _uw=unwear;unwear=function(slot){const cq=S.cq||(S.cq={}),id=S.wear[slot],q=cq[slot];const r=_uw.apply(this,arguments);
  try{if(id&&!S.wear[slot]){delete cq[slot];clBack(id,q);}}catch(e){}return r;};}
{const _ww=wearWarm;wearWarm=function(){let w=_ww();const cq=S.cq||{};for(const k in cq)if(S.wear&&S.wear[k])w+=CL_WARM[cq[k]]||0;return w;};}
/* cất vào rương / lấy ra: món 1 chiếc thì chuyển nguyên ô (giữ độ bền, loại) */
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a="xfer"]');if(!el)return;const B=G.popt&&G.popt.b;if(!B)return;const st=S.store[B.id];if(!st)return;
  const from=el.dataset.f==='inv'?S.inv:st,to=el.dataset.f==='inv'?st:S.inv,i=+el.dataset.i,s=from[i];if(!s||maxStack(s.id)>1)return;
  e.stopImmediatePropagation();e.preventDefault();const j=to.findIndex(x=>!x);if(j<0){uiToast('Hết chỗ chứa.','bad');return;}to[j]=s;from[i]=null;uiHotbar();uiOpenRefresh();save();},true);
/* dấu sao trên ô đồ */
function clBadge(el,s){if(!el||!s||s.q==null||s.q===1)return;el.insertAdjacentHTML('beforeend',`<b class="clq q${s.q}" title="${CL_N[s.q]}">${s.q===0?'▫':CL_IC[s.q]}</b>`);}
{const _uh=uiHotbar;uiHotbar=function(){_uh.apply(this,arguments);try{for(let i=0;i<HOTN;i++)clBadge(document.querySelector(`#hot [data-hot="${i}"]`),S.inv[i]);}catch(e){}};}
{const _bp=l4BagPost;l4BagPost=function(){_bp.apply(this,arguments);try{const p=$('#panel');if(!p)return;p.querySelectorAll('.sl[data-i]').forEach(el=>{const s=S.inv[+el.dataset.i];clBadge(el,s);if(s&&s.q!=null&&s.q!==1){const t=el.getAttribute('aria-label')||ITEMS[s.id].n;el.title=`${t} · ${CL_N[s.q]}: ${clFx(s.id,s.q)}`;}});}catch(e){}};}
/* bảng chế tạo: ghi cơ hội ra đồ khéo theo tay nghề */
{const _ch=craftHtml;craftHtml=function(){const h=_ch.apply(this,arguments);try{const o=clOdds('craft');
  return `<div class="clbar">🎯 Tay nghề làm công cụ, áo: Khéo ★ ${Math.round(o.kheo)}% · Tinh xảo ★★ ${Math.round(o.tinh)}%${o.tho>0?` · Thô ▫ ${Math.round(o.tho)}%`:''}${S.buff&&S.buff.rested>TNOW()?' <span class="muted">(đang Khỏe khoắn)</span>':''}</div>`+h;}catch(e){return h;}};}
(function(){const c=document.createElement('style');c.textContent=`.clq{position:absolute;left:2px;top:1px;font-size:10px;line-height:1;font-style:normal;pointer-events:none;text-shadow:0 0 2px #000}.clq.q0{color:#bbb}.clq.q2{color:#ffd65a}.clq.q3{color:#ffb02e}.clbar{font-size:12px;padding:6px 8px;margin:0 0 6px;border-radius:8px;background:rgba(255,214,90,.1);border:1px solid rgba(255,214,90,.25)}`;document.head.appendChild(c);})();
/* chợ phiên: đồ có loại bán theo giá loại (Thô 0,7 · Thường 1 · Khéo 1,5 · Tinh xảo 2 lần); bán món loại thấp nhất trước, giữ lại đồ tốt */
const CL_PRICE=[0.7,1,1.5,2];
function clSellQ(id){let q=9;for(const s of S.inv)if(s&&s.id===id){const v=s.q??1;if(v<q)q=v;}return q===9?null:q;}
function clSellP(id){const L=m2Lot(id),q=clSellQ(id);if(q==null||!L.p)return null;return {q,p:Math.max(1,Math.round(L.p*CL_PRICE[q]))};}
if(typeof m2VSell==='function'){const _vs=m2VSell;m2VSell=function(id){try{if(!clOk(id)||!m2AtVillage()||(S.age||0)<3)return _vs.apply(this,arguments);const L=m2Lot(id);if(L.n!==1||!L.p)return _vs.apply(this,arguments);
  const sp=clSellP(id);if(!sp)return;const i=S.inv.findIndex(s=>s&&s.id===id&&(s.q??1)===sp.q);if(i<0)return;S.inv[i]=null;equip(selTool());m2Give({cowrie:sp.p},'Bán ở chợ'+(sp.q!==1?' ('+CL_N[sp.q]+')':''));cnt('cnt','trade');sfx('pick');save();uiOpenRefresh();}catch(e){console.warn('bán theo loại',e);}};}
if(typeof m2MktHtml==='function'){const _mh=m2MktHtml;m2MktHtml=function(){let h=_mh.apply(this,arguments);try{if(!/data-a="m2vs"/.test(h))return h;
  h=h.replace(/(data-a="m2vs" data-i="([a-zA-Z0-9_]+)"[^>]*>)→ 🐚 (\d+)/g,(all,pre,id,p)=>{if(!clOk(id))return all;const sp=clSellP(id);if(!sp)return all;return `${pre}${sp.q!==1?(sp.q===0?'▫ ':CL_IC[sp.q]+' '):''}→ 🐚 ${sp.p}`;});
  h=h.replace('<h3>Bán</h3>','<h3>Bán</h3><p class="small muted">Đồ Khéo ★ bán được gấp rưỡi, Tinh xảo ★★ gấp đôi, đồ Thô ▫ chỉ 7 phần. Bán món loại thấp nhất trước, đồ tốt giữ lại.</p>');}catch(e){}return h;};}
/* thợ thủ công trong làng: món 1 chiếc vừa làm (cất vào rương qua slotsAdd) cũng có loại, theo cấp người thợ (cấp 1 → tay nghề 0 … cấp 6 → 5)
   cộng nửa cấp mảng Kho & chế tác của trưởng kho. Ghi nhận món vừa thêm ở slotsAdd, chấm loại ở danXp của chính người thợ (cùng nhịp). */
function clFolkLv(f){let lv=Math.max(0,(f.lv||1)-1);try{const R=PHX_R.find(r=>r.id==='kho');if(R&&phxWho('kho'))lv+=Math.floor(phxLv(R)/2);}catch(e){}return Math.min(5,lv);}
{const _sa=slotsAdd;slotsAdd=function(arr,id,n){const before=arr!==S.inv&&clOk(id)&&maxStack(id)===1?arr.map(x=>x):null;const r=_sa.apply(this,arguments);
  try{if(before){for(let i=0;i<arr.length;i++)if(arr[i]&&!before[i]&&arr[i].id===id){G._clNew={o:arr[i],t:G.t};break;}}}catch(e){}return r;};}
{const _dx=danXp;danXp=function(f,n){try{const c=G._clNew;if(f&&f.job==='craft'&&c&&c.t===G.t&&c.o.q==null){c.o.q=clRoll('craft',clFolkLv(f),0);G._clNew=null;
  if(c.o.q>=2&&Math.hypot(f.x-P.x,f.z-P.z)<900)uiToast(`${CL_IC[c.o.q]} ${f.n} làm được ${ITEMS[c.o.id].n} loại ${CL_N[c.o.q]}, đã cất vào rương.`,'gold');}}catch(e){}return _dx.apply(this,arguments);};}

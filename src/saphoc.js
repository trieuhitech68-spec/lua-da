/* ===================== SẮP NGHĨ RA: CÔNG THỨC GẦN MỞ KHOÁ =====================
   Cuối bảng Chế tạo: tối đa 5 công thức chưa học mà thiếu ít điều kiện nhất, ghi rõ còn thiếu gì:
   chưa từng thấy nguyên liệu nào (S.seen), kỹ năng nào cần lên cấp mấy (r.lv), cần ghi chép (r.note) hay thời đại sau (r.age).
   Bấm "Đánh dấu" để ghim theo dõi: khi đủ điều kiện mà học được sẽ báo riêng (S.sph). */
function sphMiss(r){const m=[];for(const k of (r.req||[]))if(!S.seen[k])m.push({t:'seen',k,s:ITEMS[k]?ITEMS[k].n:k});
  if(r.lv)for(const k in r.lv){const d=r.lv[k]-skLv(k);if(d>0)m.push({t:'lv',k,d,s:`${SKILL[k]||k} cấp ${r.lv[k]} (đang ${skLv(k)})`});}
  try{if(r.note&&!b3has(r.note))m.push({t:'note',s:'một ghi chép mới (xem 📜 Ghi chép)'});}catch(e){}
  try{if(r.age&&(S.age||0)<r.age)m.push({t:'age',s:'lên thời đại sau'});}catch(e){}return m;}
function sphList(n){const out=[];for(const r of RECIPES){if(S.known['r:'+r.id])continue;const m=sphMiss(r);if(!m.length||m.some(x=>x.t==='age'))continue;
  const cost=m.reduce((a,x)=>a+(x.t==='lv'?x.d*1.5:x.t==='note'?2:1),0);if(cost>3)continue;out.push({r,m,cost});}
  out.sort((a,b)=>a.cost-b.cost||String(a.r.id).localeCompare(b.r.id));return out.slice(0,n||5);}
function sphHtml(){const L=sphList(5);if(!L.length)return '';const pin=(S.sph||{});
  return `<div class="sph"><b>🔓 Sắp nghĩ ra</b><span class="small muted"> · thiếu ít điều kiện nhất</span>${L.map(({r,m})=>{const id=Object.keys(r.out)[0],I=ITEMS[id];
    return `<div class="sph-r"><span class="sph-i">${typeof icon==='function'?icon(id):''}</span><div><b>${esc(I?I.n:id)}</b><small>Còn thiếu: ${m.map(x=>x.t==='seen'?`thấy <u>${esc(x.s)}</u>`:esc(x.s)).join(', ')}</small></div><button class="btn sm${pin[r.id]?' on':''}" data-a="sphpin" data-id="${esc(r.id)}">${pin[r.id]?'📌 Đang theo':'Theo dõi'}</button></div>`;}).join('')}</div>`;}
{const _ch=craftHtml;craftHtml=function(){const h=_ch.apply(this,arguments);try{return h+sphHtml();}catch(e){return h;}};}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a="sphpin"]');if(!el)return;e.stopImmediatePropagation();const P2=S.sph||(S.sph={}),id=el.dataset.id;
  if(P2[id])delete P2[id];else P2[id]=1;save();uiOpenRefresh();},true);
{const _uc=unlockCheck;unlockCheck=function(){const P2=S&&S.sph;const r=_uc.apply(this,arguments);try{if(P2)for(const id in P2)if(S.known['r:'+id]){delete P2[id];const R=RECIPES.find(x=>x.id===id),o=R&&Object.keys(R.out)[0];
  uiToast(`📌 Đã nghĩ ra món bạn theo dõi: ${ITEMS[o]?ITEMS[o].n:id}. Mở 🛠️ Chế tạo để làm.`,'gold');}}catch(e){}return r;};}
(function(){const c=document.createElement('style');c.textContent=`.sph{margin:8px 0 4px;padding:8px 10px;border-radius:10px;background:rgba(140,200,255,.07);border:1px solid rgba(140,200,255,.22)}.sph-r{display:grid;grid-template-columns:30px 1fr auto;gap:8px;align-items:center;margin-top:6px}.sph-r small{display:block;opacity:.8;font-size:11px;line-height:1.35}.sph-r u{text-decoration:none;color:#ffd27a}.sph-i{width:30px;height:30px;display:flex;align-items:center;justify-content:center}.sph-i svg,.sph-i img{max-width:28px;max-height:28px}.sph .btn.on{background:#2f5a3a}`;document.head.appendChild(c);})();

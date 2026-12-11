/* ===================== HÔM NAY Ở LÀNG: THẺ TỔNG QUAN =====================
   Đầu bảng Dân làng: dân số (người rảnh, giường trống), lương thực trong kho (đủ ăn chừng mấy ngày, tính 2 phần mỗi người mỗi ngày),
   vật liệu chính trong kho làng, điểm Tổ ấm, mảnh kho báu, bộ sưu tập, và tối đa 5 việc đang vướng
   (lời báo của người phụ trách, thiếu giường, thiếu ăn, có người rảnh mà chưa ai phụ trách). Bấm tiêu đề để thu gọn (nhớ ở S.tqc). */
function tqData(){const F=(S.folk||[]).filter(f=>!f.cap),kids=F.filter(f=>f.kid).length,idle=F.filter(f=>!f.kid&&(!f.job||f.job==='idle')).length;
  let beds=0;try{const used=new Set((S.folk||[]).map(f=>f.bed));beds=S.builds.filter(b=>{const d=pieceDef(b.k);return d&&d.bed&&b.prog==null&&!b.remote&&!used.has(b.id);}).length;}catch(e){}
  let st={};try{st=phxStock();}catch(e){}let food=0;try{food=phxFood();}catch(e){}const eat=Math.max(1,F.length+1)*2,days=food/eat;
  let ta=null;try{const b=taMyBed();if(b){const s=taScore(b);ta={p:s.pts,n:TA_LV[taLv(s.pts)][1]};}}catch(e){}
  const kb=S.kb?S.kb.m.filter(m=>!m.dug).length:0;let sut=0;try{sut=sutDone();}catch(e){}
  const warn=[];try{for(const R of PHX_R){const e=phxS().r[R.id];if(e&&e.u&&e.w)warn.push(`${R.ic} ${e.w}`);}}catch(e){}
  if(F.length&&days<1)warn.unshift('🍲 Kho sắp hết đồ ăn: chưa đủ một ngày cho cả làng.');if(F.length&&!beds)warn.push('🛏️ Hết giường trống: không nhận thêm người được.');
  if(idle>=2){let farm=false;try{farm=!!phxWho('farm')||!!phxWho('bep');}catch(e){}if(!farm)warn.push(`🧍 ${idle} người đang rảnh: giao việc ở dưới, hoặc chọn người phụ trách để họ tự giao.`);}
  return {n:F.length,kids,idle,beds,food,days,st,ta,kb,sut,warn:warn.slice(0,5)};}
function tqHtml(){if(!S)return '';const d=tqData(),c=!!S.tqc;const m=(k,ic)=>ITEMS[k]?`<span>${ic} ${esc(ITEMS[k].n)} <b>${d.st[k]||0}</b></span>`:'';
  const cell=(ic,t,v,cls)=>`<div class="tq-c${cls?' '+cls:''}"><small>${ic} ${t}</small><b>${v}</b></div>`;
  return `<div class="tq"><button class="tq-h" data-a="tqfold"><b>📊 Hôm nay ở làng</b><span>${c?'▾':'▴'}</span></button>${c?'':`<div class="tq-g">
    ${cell('👥','Dân làng',d.n+(d.kids?` <small>(${d.kids} trẻ)</small>`:''))}${cell('🧍','Đang rảnh',d.idle,d.idle>=2?'warn':'')}${cell('🛏️','Giường trống',d.beds,d.n&&!d.beds?'warn':'')}
    ${cell('🍲','Đồ ăn trong kho',d.food+` <small>(~${d.days>=10?'10+':d.days.toFixed(1)} ngày)</small>`,d.n&&d.days<1?'warn':'')}${cell('🏡','Tổ ấm',d.ta?`${d.ta.p} <small>${esc(d.ta.n)}</small>`:'chưa có')}${cell('📜','Kho báu · 🏺 Sưu tập',`${d.kb} · ${d.sut}/5`)}</div>
    <div class="tq-st">${m('wood','🪵')}${m('stone','🪨')}${m('fiber','🌿')}${m('rope','🪢')}${m('plank','🪵')}${m('clay','🟫')}</div>
    ${d.warn.length?`<div class="tq-w"><b>⚠️ Đang vướng</b>${d.warn.map(w=>`<div>${esc(w)}</div>`).join('')}</div>`:'<p class="small muted">✅ Làng đang ổn, không có việc gì vướng.</p>'}`}</div>`;}
if(typeof danHtml==='function'){const _dh=danHtml;danHtml=function(){const h=_dh.apply(this,arguments);try{return tqHtml()+h;}catch(e){console.warn('tổng quan',e);return h;}};}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a="tqfold"]');if(!el)return;e.stopImmediatePropagation();S.tqc=S.tqc?0:1;save();uiOpenRefresh();},true);
(function(){const c=document.createElement('style');c.textContent=`.tq{margin:0 0 8px;padding:6px 10px 8px;border-radius:10px;background:rgba(120,200,255,.06);border:1px solid rgba(120,200,255,.22)}.tq-h{all:unset;cursor:pointer;display:flex;justify-content:space-between;width:100%;padding:2px 0}.tq-g{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-top:6px}.tq-c{padding:5px 6px;border-radius:8px;background:rgba(0,0,0,.22);min-width:0}.tq-c small{display:block;font-size:10px;opacity:.75;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tq-c b{font-size:14px}.tq-c b small{display:inline;font-size:10px;font-weight:normal;opacity:.75}.tq-c.warn{background:rgba(220,90,50,.22)}.tq-st{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:11px;margin:6px 0 2px;opacity:.9}.tq-w{margin-top:6px;font-size:12px;padding:5px 8px;border-radius:8px;background:rgba(220,120,50,.12)}.tq-w div{margin-top:3px}`;document.head.appendChild(c);})();

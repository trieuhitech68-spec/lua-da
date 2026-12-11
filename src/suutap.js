/* ===================== BỘ SƯU TẬP & GÓC TRƯNG BÀY =====================
   5 bộ, mỗi bộ 5 món có sẵn trong game. Bày một món = lấy 1 chiếc trong túi (món loại thấp nhất) đặt lên kệ, mất khỏi túi.
   Đủ bộ: danh hiệu riêng, +10 tinh thần, Tổ ấm thêm 1 điểm "Trưng bày" mỗi bộ (tối đa 3). Đủ cả 5 bộ: "Người giữ báu vật", thể lực tối đa +5.
   Mở từ thẻ Tổ ấm (Xây dựng → Nâng cấp) hoặc thẻ 📜 Kho báu. Trạng thái S.sut {h:{bộ:{món:1}}, done:{bộ:ngày}}. */
const SUT=[
  {id:'bien',ic:'🐚',n:'Báu vật biển',t:'Người mê biển cả',L:['shell','cowrie','pearl','shellBeads','netSinker']},
  {id:'da',ic:'💎',n:'Đá quý',t:'Thợ săn đá quý',L:['jade','quartz','gold','dpStone','stoneBracelet']},
  {id:'co',ic:'🏺',n:'Đồ cổ',t:'Người giữ hồn xưa',L:['sherd','covat','vongdong','andong','buaho']},
  {id:'san',ic:'🦴',n:'Chiến tích săn',t:'Thợ săn lão luyện',L:['bearClaw','toothNecklace','boarTusk','feather','sinew']},
  {id:'tay',ic:'🪈',n:'Đồ thủ công',t:'Bàn tay vàng',L:['woodStatue','carvedPost','bambooFlute','woodBowl','pot']}].map(s=>Object.assign(s,{L:s.L.filter(k=>ITEMS[k])}));
function sutS(){return S.sut||(S.sut={h:{},done:{}});}
function sutDone(){return Object.keys(sutS().done).length;}
function sutGive(setId,id){const A=sutS(),st=SUT.find(s=>s.id===setId);if(!st||!st.L.includes(id))return;const h=A.h[setId]||(A.h[setId]={});if(h[id])return;
  let bi=-1,bq=9;S.inv.forEach((s,i)=>{if(s&&s.id===id){const q=s.q??1;if(q<bq){bq=q;bi=i;}}});if(bi<0){uiToast('Trong túi không có '+ITEMS[id].n+'.','bad');sfx('no');return;}
  const s=S.inv[bi];if(s.n>1)s.n--;else S.inv[bi]=null;try{equip(selTool());}catch(e){}h[id]=1;sfx('pick');
  if(st.L.every(k=>h[k])&&!A.done[setId]){A.done[setId]=S.day|0;try{if(typeof l4Spirit==='function')l4Spirit(10,1);}catch(e){}try{cnt('cnt','collection');}catch(e){}sfx('level');
    uiToast(`${st.ic} Đủ bộ ${st.n}! Danh hiệu mới: «${st.t}». Tổ ấm thêm điểm trưng bày.`,'gold');if(sutDone()===SUT.length)uiToast('👑 Đủ cả 5 bộ: bạn là «Người giữ báu vật». Thể lực tối đa +5.','gold');}
  else uiToast(`${st.ic} Đã bày ${ITEMS[id].n} lên kệ (${st.L.filter(k=>h[k]).length}/${st.L.length}).`,'good');
  uiHotbar();save();sutCard(true);try{uiOpenRefresh();}catch(e){}}
function sutCard(keep){let el=document.getElementById('sutcard');if(!keep&&el){el.remove();return;}if(keep&&!el)return;if(!el){el=document.createElement('div');el.id='sutcard';document.body.appendChild(el);}
  const A=sutS();const rows=SUT.map(st=>{const h=A.h[st.id]||{},n=st.L.filter(k=>h[k]).length,done=!!A.done[st.id];
    const cells=st.L.map(k=>{const on=!!h[k],have=invCount(k)>0;return `<button class="sut-c${on?' on':have?' can':''}" ${on||!have?'disabled':''} data-a="sutgive" data-s="${st.id}" data-i="${k}" title="${esc(ITEMS[k].n)}">${typeof icon==='function'?icon(k):''}<small>${esc(ITEMS[k].n)}</small>${on?'<i>✓</i>':have?'<i>＋</i>':''}</button>`;}).join('');
    return `<div class="sut-s${done?' done':''}"><b>${st.ic} ${st.n} <span>${n}/${st.L.length}</span></b>${done?`<em>🏅 ${st.t}</em>`:''}<div class="sut-g">${cells}</div></div>`;}).join('');
  el.innerHTML=`<div class="kb-h"><b>🏺 Góc trưng bày</b><button class="btn sm" data-a="sutx" aria-label="Đóng">✕</button></div><p class="small muted">Món có dấu ＋ đang ở trong túi: chạm để bày lên kệ (món sẽ rời túi). Đủ bộ được danh hiệu, tinh thần và điểm Tổ ấm. Đủ ${sutDone()}/${SUT.length} bộ.</p>${rows}`;}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a^="sut"]');if(!el)return;const a=el.dataset.a;if(!/^sut(open|x|give)$/.test(a))return;e.stopImmediatePropagation();e.preventDefault();
  if(a==='sutopen'){const k=document.getElementById('kbcard');if(k)k.remove();return sutCard();}if(a==='sutx'){const c=document.getElementById('sutcard');if(c)c.remove();return;}if(a==='sutgive')sutGive(el.dataset.s,el.dataset.i);},true);
/* Tổ ấm: thêm hạng mục Trưng bày (mỗi bộ đủ 1 điểm, tối đa 3) */
if(typeof TA_C!=='undefined'){TA_C.push(['show','Trưng bày',3,'bày đủ bộ sưu tập ở 🏺 Góc trưng bày']);const _ts=taScore;taScore=function(bed){const r=_ts.apply(this,arguments);if(bed){const v=Math.min(3,sutDone());r.c.show=v;r.pts+=v;}return r;};
  const _th=taHtml;taHtml=function(){let h=_th.apply(this,arguments);return h.replace(/<\/div>$/,`<button class="btn sm" data-a="sutopen" style="margin-top:6px">🏺 Góc trưng bày (${sutDone()}/${SUT.length} bộ)</button></div>`);};}
/* thẻ kho báu: nút mở góc trưng bày */
if(typeof kbCard==='function'){const _kc=kbCard;kbCard=function(keep){const r=_kc.apply(this,arguments);try{const c=document.getElementById('kbcard');if(c&&!c.querySelector('[data-a="sutopen"]'))c.insertAdjacentHTML('beforeend',`<button class="btn sm" data-a="sutopen">🏺 Bày đồ lên kệ (${sutDone()}/${SUT.length} bộ)</button>`);}catch(e){}return r;};}
{const _ms=maxStam;maxStam=function(){return _ms.apply(this,arguments)+(S&&S.sut&&sutDone()>=SUT.length?5:0);};}
(function(){const c=document.createElement('style');c.textContent=`#sutcard{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:40;width:min(380px,calc(100vw - 16px));max-height:82vh;overflow:auto;padding:10px 12px;border-radius:12px;background:rgba(32,24,16,.97);border:1px solid rgba(255,210,120,.35);color:#f3e6cf;box-sizing:border-box}.sut-s{margin:8px 0;padding:6px 8px;border-radius:9px;background:rgba(255,255,255,.04)}.sut-s>b{display:flex;justify-content:space-between}.sut-s>b span{opacity:.75;font-weight:normal}.sut-s.done{background:rgba(255,200,80,.1);border:1px solid rgba(255,200,80,.3)}.sut-s em{display:block;font-style:normal;font-size:11px;color:#ffd27a}.sut-g{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-top:5px}.sut-c{position:relative;min-width:0;padding:4px 2px 3px;border-radius:8px;border:1px dashed rgba(255,255,255,.18);background:rgba(0,0,0,.25);color:inherit;display:flex;flex-direction:column;align-items:center;gap:2px;opacity:.45}.sut-c svg,.sut-c img{width:26px;height:26px}.sut-c small{font-size:9px;line-height:1.1;text-align:center;overflow:hidden;max-height:2.2em}.sut-c.on{opacity:1;border-style:solid;border-color:rgba(140,220,140,.5)}.sut-c.can{opacity:1;border-color:#ffb45a;cursor:pointer}.sut-c i{position:absolute;right:2px;top:1px;font-style:normal;font-size:10px}.sut-c.on i{color:#9be39b}.sut-c.can i{color:#ffb45a}`;document.head.appendChild(c);})();

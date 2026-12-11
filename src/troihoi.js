/* ===================== TRÒ CHƠI NGÀY HỘI =====================
   Trong ngày hội (l4FestNow: Hội xuân, Hội mùa) hiện nút 🎪 dưới bản đồ nhỏ. Mỗi ngày hội chơi mỗi trò một lần:
     🎯 Ném còn (Hội xuân): vạch chạy qua lại trên thanh, bấm "Ném" khi vạch nằm trong vòng; 5 lượt, vòng hẹp dần.
     🍚 Thi giã gạo (Hội mùa): chày nhấc lên rồi giáng xuống theo nhịp, bấm "Giã" đúng lúc chày chạm cối; 10 nhịp.
   Thưởng theo điểm: vỏ ốc tiền, tinh thần, tình thân với làng; đạt giải nhất (≥80%) được quà riêng của hội. Trạng thái S.lh {d: ngày đã chơi theo trò, best}. */
const LH_G={con:{n:'Ném còn',ic:'🎯',f:'xuan',N:5,prize:[['featherCrown',1],['shellBeads',1]]},gia:{n:'Thi giã gạo',ic:'🍚',f:'mua',N:10,prize:[['seedRice',6],['salt',4]]}};
function lhS(){return S.lh||(S.lh={d:{},best:{}});}
function lhFest(){try{return typeof l4FestNow==='function'?l4FestNow():null;}catch(e){return null;}}
function lhOpen(){const F=lhFest();return F?Object.keys(LH_G).filter(k=>LH_G[k].f===F.k):[];}
function lhPlayed(k){return lhS().d[k]===(S.day|0);}
/* ---- nút 🎪 xếp dưới bản đồ nhỏ, dưới nút 📜 nếu có ---- */
function lhChip(){let el=document.getElementById('lhchip');const L=lhOpen();if(!L.length||!G.on){if(el)el.remove();return;}
  if(!el){el=document.createElement('button');el.id='lhchip';el.dataset.a='lhopen';el.setAttribute('aria-label','Trò chơi ngày hội');document.body.appendChild(el);}
  const left=L.filter(k=>!lhPlayed(k)).length;el.innerHTML=`🎪${left?'<em>!</em>':''}`;el.classList.toggle('near',left>0);
  try{const mi=document.getElementById('mini');if(mi){const r=mi.getBoundingClientRect();const kb=document.getElementById('kbchip');const w=el.offsetWidth||40;let top=r.bottom+8;if(kb)top=kb.getBoundingClientRect().bottom+8;
    el.style.top=Math.round(top)+'px';el.style.right=Math.max(6,Math.round(innerWidth-r.right+(r.width-w)/2))+'px';}}catch(e){}}
setInterval(()=>{try{if(S)lhChip();}catch(e){}},2000);
/* ---- bảng chọn trò ---- */
function lhMenu(){const F=lhFest();if(!F){uiToast('Hôm nay không phải ngày hội.','');return;}const L=lhOpen();
  lhBox(`<h3>🎪 ${esc(F.n)}</h3><p class="small muted">Mỗi ngày hội chơi mỗi trò một lần. Đạt từ 80% được giải nhất.</p>${L.map(k=>{const g=LH_G[k],pl=lhPlayed(k);return `<div class="lh-r"><b>${g.ic} ${g.n}</b><small>Giải nhất: ${g.prize.map(([i,n])=>n+' '+esc(ITEMS[i].n)).join(', ')} · kỷ lục ${lhS().best[k]||0}/${g.N}</small><button class="btn sm${pl?'':' gold'}" data-a="lhplay" data-k="${k}" ${pl?'disabled':''}>${pl?'Đã chơi hôm nay':'Chơi'}</button></div>`;}).join('')}<button class="btn sm" data-a="lhx">Đóng</button>`);}
function lhBox(h){let el=document.getElementById('lhbox');if(!el){el=document.createElement('div');el.id='lhbox';document.body.appendChild(el);}el.innerHTML=h;}
function lhClose(){const el=document.getElementById('lhbox');if(el)el.remove();if(LH.raf)cancelAnimationFrame(LH.raf);LH.raf=0;LH.k=null;}
/* ---- trò chơi ---- */
const LH={k:null,i:0,hit:0,t0:0,raf:0,log:[]};
function lhStart(k){if(!LH_G[k]||lhPlayed(k)||!lhOpen().includes(k))return;LH.k=k;LH.i=0;LH.hit=0;LH.t0=performance.now();LH.log=[];LH.lock=0;const g=LH_G[k];
  lhBox(`<h3>${g.ic} ${g.n}</h3><p class="small muted" id="lhtip">${k==='con'?'Bấm Ném khi vạch đỏ nằm trong vòng vàng.':'Bấm Giã đúng lúc chày chạm cối (vòng sáng lên).'}</p><div class="lh-stage" id="lhst">${k==='con'?'<div class="lh-bar"><i id="lhz"></i><b id="lhm"></b></div>':'<div class="lh-coi"><b id="lhp"></b><i id="lhring"></i></div>'}</div><div class="lh-sc" id="lhsc">Lượt 1/${g.N} · Trúng 0</div><button class="btn gold lh-go" data-a="lhhit">${k==='con'?'🎯 Ném':'🍚 Giã'}</button><button class="btn sm" data-a="lhx">Bỏ cuộc</button>`);
  const loop=()=>{LH.raf=requestAnimationFrame(loop);lhDraw();};LH.raf=requestAnimationFrame(loop);}
/* vị trí vạch (0..1) và vòng ném còn theo lượt; nhịp chày cho giã gạo */
function lhConPos(t){const sp=1.1+LH.i*0.28;return 0.5+0.5*Math.sin(t/1000*sp*Math.PI);}
function lhConZone(){const w=0.2-LH.i*0.025;return [0.5-w/2,0.5+w/2];}
const LH_BEAT=760,LH_WIN=150;
function lhGiaPh(t){return (t%LH_BEAT)/LH_BEAT;}/* 0 = chày chạm cối */
function lhDraw(){const t=performance.now()-LH.t0;if(LH.k==='con'){const m=document.getElementById('lhm'),z=document.getElementById('lhz');if(!m||!z)return;const [a,b]=lhConZone();z.style.left=(a*100)+'%';z.style.width=((b-a)*100)+'%';m.style.left=(lhConPos(t)*100)+'%';}
  else if(LH.k==='gia'){const p=document.getElementById('lhp'),r=document.getElementById('lhring');if(!p)return;const ph=lhGiaPh(t),up=Math.sin(Math.PI*ph);p.style.transform=`translateY(${-up*34}px)`;const near=Math.min(t%LH_BEAT,LH_BEAT-t%LH_BEAT)<LH_WIN;r.classList.toggle('on',near);}}
function lhHit(tIn){if(!LH.k||LH.lock)return;const g=LH_G[LH.k],t=tIn!=null?tIn:performance.now()-LH.t0;let ok=false;
  if(LH.k==='con'){const [a,b]=lhConZone(),x=lhConPos(t);ok=x>=a&&x<=b;}else{const d=Math.min(t%LH_BEAT,LH_BEAT-t%LH_BEAT);ok=d<LH_WIN;}
  LH.log.push(ok);if(ok)LH.hit++;LH.i++;try{sfx(ok?'pick':'no');}catch(e){}const sc=document.getElementById('lhsc');if(sc)sc.textContent=`${ok?'✓ Trúng!':'✗ Trượt'} · Lượt ${Math.min(LH.i+1,g.N)}/${g.N} · Trúng ${LH.hit}`;
  if(LH.k==='con'){LH.lock=1;setTimeout(()=>{LH.lock=0;},350);}
  if(LH.i>=g.N)lhEnd();}
function lhEnd(){const k=LH.k,g=LH_G[k],A=lhS(),hit=LH.hit,r=hit/g.N;if(LH.raf)cancelAnimationFrame(LH.raf);LH.raf=0;LH.k=null;A.d[k]=S.day|0;A.best[k]=Math.max(A.best[k]||0,hit);
  const cw=hit*2;const got={cowrie:cw};const first=r>=0.8;if(first)for(const [i,n] of g.prize)got[i]=(got[i]||0)+n;try{give(got,[P.x,P.y+30,P.z]);}catch(e){for(const i in got)invAdd(i,got[i]);}
  try{if(typeof l4Spirit==='function')l4Spirit(Math.round(4+12*r),1);}catch(e){}S.rep=Math.min(100,(S.rep||0)+(first?4:1));try{cnt('cnt','festgame');}catch(e){}try{sfx(first?'level':'pick');}catch(e){}save();
  lhBox(`<h3>${g.ic} ${g.n}: ${hit}/${g.N}</h3><p>${first?'🏆 <b>Giải nhất!</b> Cả làng reo hò.':r>=0.5?'👏 Khá lắm, sang năm cố hơn nhé.':'😅 Lần sau sẽ khá hơn.'}</p><p class="small">Nhận: ${Object.keys(got).filter(i=>got[i]>0).map(i=>got[i]+' '+esc(ITEMS[i].n)).join(', ')||'không có gì'}.</p><button class="btn sm" data-a="lhopen">Trò khác</button><button class="btn sm" data-a="lhx">Đóng</button>`);lhChip();}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a^="lh"]');if(!el)return;const a=el.dataset.a;if(!/^lh(open|x|play|hit)$/.test(a))return;e.stopImmediatePropagation();e.preventDefault();
  if(a==='lhopen'){if(LH.raf)cancelAnimationFrame(LH.raf);LH.k=null;return lhMenu();}if(a==='lhx')return lhClose();if(a==='lhplay')return lhStart(el.dataset.k);if(a==='lhhit')return lhHit();},true);
(function(){const c=document.createElement('style');c.textContent=`#lhchip{position:fixed;right:10px;top:150px;z-index:30;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,150,200,.55);background:rgba(50,20,40,.85);color:#fff;font-size:18px;display:flex;align-items:center;justify-content:center;padding:0}#lhchip em{position:absolute;right:-3px;top:-3px;font-style:normal;font-size:10px;background:#d23a6a;border-radius:8px;padding:1px 5px}#lhchip.near{animation:kbp 1.4s infinite}
#lhbox{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:45;width:min(340px,calc(100vw - 20px));padding:12px 14px;border-radius:14px;background:rgba(36,20,30,.97);border:1px solid rgba(255,160,200,.4);color:#f6e8ee;box-sizing:border-box;text-align:center}#lhbox h3{margin:2px 0 6px}#lhbox .btn{margin:4px 3px}.lh-r{display:grid;grid-template-columns:1fr auto;gap:2px 8px;align-items:center;text-align:left;padding:7px 0;border-top:1px solid rgba(255,255,255,.08)}.lh-r small{grid-column:1;opacity:.8;font-size:11px}.lh-r .btn{grid-row:1/3;grid-column:2}
.lh-stage{height:120px;overflow:hidden;display:flex;align-items:center;justify-content:center;margin:6px 0}.lh-bar{position:relative;width:100%;height:22px;border-radius:11px;background:rgba(255,255,255,.12)}.lh-bar i{position:absolute;top:-4px;bottom:-4px;border-radius:8px;background:rgba(255,200,60,.45);border:2px solid #ffc83c}.lh-bar b{position:absolute;top:-8px;width:4px;height:38px;margin-left:-2px;background:#ff4a3a;border-radius:2px}
.lh-coi{position:relative;width:90px;height:116px}.lh-coi i{position:absolute;left:15px;right:15px;bottom:0;height:24px;border-radius:0 0 30px 30px;background:#6b4a2e;border:3px solid #8a6440;transition:box-shadow .08s}.lh-coi i.on{box-shadow:0 0 0 5px rgba(255,230,120,.7)}.lh-coi b{position:absolute;left:38px;bottom:18px;width:14px;height:58px;border-radius:7px;background:#c9a274}.lh-sc{font-size:13px;margin:4px 0}.lh-go{font-size:18px;padding:10px 26px}`;document.head.appendChild(c);})();

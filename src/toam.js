/* ===================== TỔ ẤM: ĐIỂM ĐẦY ĐỦ CỦA NHÀ Ở =====================
   Tính quanh giường (bán kính TA_R): mái nhà (cỡ nhà theo nha.js), bếp lửa, chỗ chứa, đèn đuốc, nước, tường vách, đồ dùng và trang trí.
   Bậc: Tạm bợ (0-3) · Ấm cúng (4-6) · Đầy đủ (7-9) · Khang trang (10-12) · Tổ ấm (13+).
   Tác dụng (theo giường ngủ đêm đó): "Khỏe khoắn" lâu thêm 6% mỗi điểm, thêm máu khi thức dậy, tinh thần mỗi sáng;
   thể lực tối đa +1 mỗi 3 điểm (theo nhà tốt nhất); từ 8 điểm có giường trống thì cứ 3 ngày có người lỡ đường xin về ở.
   Bảng hiện ở Xây dựng → Nâng cấp (trên "Nhà của bạn"), kèm gợi ý nên thêm gì. Trạng thái: S.ta {best, d (ngày khách tới gần nhất), am (ngày thưởng tinh thần)}. */
const TA_R=200,TA_LV=[[0,'Tạm bợ','🏚️'],[4,'Ấm cúng','🛖'],[7,'Đầy đủ','🏠'],[10,'Khang trang','🏡'],[13,'Tổ ấm','🏯']];
const TA_C=[
  ['roof','Mái che',4,'dựng thêm mái quanh giường (nhà càng lớn càng nhiều điểm)'],
  ['fire','Bếp lửa',2,'đặt bếp lửa hoặc lò bếp gần giường'],
  ['store','Chỗ chứa',2,'giỏ, rương, chum (3 cái được đủ điểm)'],
  ['light','Đèn đuốc',1,'cắm đuốc hoặc cây đuốc đứng'],
  ['water','Nước',1,'giếng hoặc chum nước gần nhà'],
  ['wall','Vách che',1,'dựng ít nhất 4 tấm vách quanh giường'],
  ['use','Đồ dùng',2,'bàn chế tác, khung dệt, giá phơi, cối…'],
  ['deco','Trang trí',2,'cột vật tổ, đồ trang trí, hoa…']];
function taS(){return S.ta||(S.ta={best:0,d:-9,am:-9});}
function taCat(b){const d=pieceDef(b.k);if(!d)return null;const k=b.k,n=(d.n||'')+'';
  if(d.kind==='roof')return null;if(d.bed)return null;
  if(d.fuel||/hearth|campfire|Hearth|bếp/i.test(k+n))return 'fire';
  if(/torch|lamp|lantern|đuốc|đèn/i.test(k+n))return 'light';
  if(/well|giếng|chum nước|waterJar/i.test(k+n))return 'water';
  if(d.store)return 'store';
  if(d.kind==='wall'||/^(wall|stoneWall|wallDoor|wallWindow|stoneWallDoor|bambooWall|mudWall)/.test(k)||/vách|tường/i.test(n))return 'wall';
  if(/totem|deco|flower|vase|statue|drum|vật tổ|trang trí|hoa|tượng|trống|chuông|rèm|thảm|chiếu/i.test(k+n))return 'deco';
  if(/workbench|carve|loom|potter|grind|mortar|dryRack|tanRack|table|bench|chair|shelf|bàn|ghế|kệ|giá|cối|khung/i.test(k+n))return 'use';
  return null;}
function taScore(bed){const r={pts:0,c:{},tier:0};if(!bed)return r;const near=S.builds.filter(b=>b!==bed&&b.prog==null&&!b.remote&&Math.hypot(b.x-bed.x,b.z-bed.z)<TA_R&&Math.abs((b.y||0)-(bed.y||0))<80);
  let tier=0;try{const o=(NHA.list||[]).find(x=>x.b===bed);tier=o?o.tier:0;}catch(e){}
  const cnt={};for(const b of near){const c=taCat(b);if(c)cnt[c]=(cnt[c]||0)+1;}
  const v={roof:tier,fire:cnt.fire?2:0,store:Math.min(2,cnt.store>=3?2:cnt.store?1:0),light:cnt.light?1:0,water:cnt.water?1:0,wall:(cnt.wall||0)>=4?1:0,use:Math.min(2,cnt.use||0),deco:Math.min(2,cnt.deco||0)};
  for(const [k,,mx] of TA_C){r.c[k]=Math.min(mx,v[k]||0);r.pts+=r.c[k];}r.tier=tier;return r;}
function taLv(p){let i=0;for(let j=0;j<TA_LV.length;j++)if(p>=TA_LV[j][0])i=j;return i;}
function taBeds(){return S.builds.filter(b=>b.prog==null&&!b.remote&&pieceDef(b.k)&&pieceDef(b.k).bed);}
function taMyBed(){try{if(typeof hoBed==='function'){const b=hoBed();if(b)return b;}}catch(e){}return taBeds()[0]||null;}
function taBest(){let best=0;for(const b of taBeds()){const p=taScore(b).pts;if(p>best)best=p;}taS().best=best;return best;}
/* ngủ: Khỏe khoắn lâu hơn, thêm máu, tinh thần buổi sáng */
{const _sl=sleep;sleep=function(b){const night=isNight()&&!G.sleeping;const r=_sl.apply(this,arguments);try{if(!night||!b)return r;const sc=taScore(b),p=sc.pts,L=TA_LV[taLv(p)];
  if(p>0){S.p.hp=Math.min(100,S.p.hp+Math.round(p*1.5));setTimeout(()=>{try{if(S&&S.buff&&S.buff.rested>TNOW())S.buff.rested=TNOW()+(S.buff.rested-TNOW())*(1+0.06*p);
    const A=taS(),day=S.day;if(A.am!==day&&p>=4){A.am=day;if(typeof l4Spirit==='function')l4Spirit(Math.min(8,Math.floor(p/2)),1);}}catch(e){}},4800);}
  uiToast(`${L[2]} Ngủ trong nhà ${L[1]} (${p} điểm tổ ấm)${p>0?': khỏe khoắn lâu thêm '+Math.round(p*6)+'%':''}.`,p>=7?'gold':'');}catch(e){console.warn('tổ ấm',e);}return r;};}
/* thể lực tối đa theo nhà tốt nhất */
{const _ms=maxStam;maxStam=function(){return _ms.apply(this,arguments)+Math.floor((S&&S.ta&&S.ta.best||0)/3);};}
/* khách lỡ đường xin về ở */
const TA_N=['Cụ Lành','Chị Mận','Anh Tùng','Bé Sen','Ông Gù','Cô Thắm','Chú Bờm','Anh Đá','Chị Lụa','Anh Sậy','Cô Mây','Bác Cối'];
function taGuest(force){const A=taS(),day=Math.floor(TNOW());if(!force&&(A.best<8||day-A.d<3))return null;const bed=freeBed();if(!bed)return null;
  const used=new Set((S.folk||[]).map(f=>f.n));const nm=TA_N.find(n=>!used.has(n));if(!nm)return null;const sps=Object.keys(DAN_SP);
  const f={n:nm,role:'gatherer',seed:100+Math.floor(Math.random()*800),sex:/Chị|Cô|Bé|Bà/.test(nm)?'f':'m',bed:bed.id,job:'idle',x:P.x+25,z:P.z+25,fed:TNOW(),lv:1,sp:sps[Math.floor(Math.random()*sps.length)],xp:0};
  S.folk=S.folk||[];S.folk.push(f);try{if(typeof qdUid==='function')qdUid(f);}catch(e){}try{folkSpawn(f);}catch(e){}A.d=day;try{cnt('cnt','folk');}catch(e){}
  uiToast(`🧳 ${nm} lỡ đường, thấy nhà bạn ấm cúng nên xin ở lại (${DAN_SP[f.sp][1]}). Giao việc ở bảng Dân làng.`,'gold');try{sfx('level');}catch(e){}save();return f;}
setInterval(()=>{try{if(!G.on||!S||!S.builds||G.sleeping)return;taBest();if(S.hour>=8&&S.hour<17)taGuest(false);}catch(e){}},6000);
/* bảng tổ ấm */
function taHtml(){const bed=taMyBed();if(!bed)return `<div class="tabox"><b>🏡 Tổ ấm</b><p class="small muted">Chưa có giường. Dựng giường dưới mái để bắt đầu có nhà.</p></div>`;
  const sc=taScore(bed),i=taLv(sc.pts),L=TA_LV[i],nx=TA_LV[i+1];const rows=TA_C.map(([k,n,mx,tip])=>`<div class="tarow${sc.c[k]>=mx?' ok':''}"><span>${n}</span><i style="--v:${Math.round(100*sc.c[k]/mx)}%"></i><em>${sc.c[k]}/${mx}</em>${sc.c[k]<mx?`<small>${tip}</small>`:''}</div>`).join('');
  return `<div class="tabox"><b>${L[2]} Tổ ấm: ${L[1]} · ${sc.pts} điểm</b><p class="small muted">${nx?`Thêm ${nx[0]-sc.pts} điểm nữa lên ${nx[1]}. `:'Đã là tổ ấm trọn vẹn. '}Ngủ ở đây: khỏe khoắn lâu thêm ${Math.round(sc.pts*6)}%, thể lực tối đa +${Math.floor(sc.pts/3)}${sc.pts>=8?', người lỡ đường sẽ xin về ở khi có giường trống':''}.</p>${rows}</div>`;}
if(typeof upHtml==='function'){const _uh=upHtml;upHtml=function(){let h=_uh.apply(this,arguments);try{h=taHtml()+h;}catch(e){}return h;};}
(function(){const c=document.createElement('style');c.textContent=`.tabox{padding:8px 10px;margin:0 0 8px;border-radius:10px;background:rgba(255,190,120,.08);border:1px solid rgba(255,190,120,.25)}.tabox p{margin:4px 0 6px}.tarow{display:grid;grid-template-columns:76px 1fr 34px;gap:2px 6px;align-items:center;font-size:12px;margin:3px 0}.tarow i{height:6px;border-radius:3px;background:linear-gradient(90deg,#ffb45a var(--v),rgba(255,255,255,.12) var(--v))}.tarow em{font-style:normal;text-align:right}.tarow small{grid-column:1/-1;opacity:.7;font-size:11px}.tarow.ok span{color:#9be39b}`;document.head.appendChild(c);})();

/* ===================== PHỤ TRÁCH: MỖI MẢNG CỦA LÀNG CÓ MỘT NGƯỜI ĐỨNG ĐẦU, TỰ LO PHÁT TRIỂN LÊN MỨC CAO NHẤT =====================
   Bảng 👥 Dân làng có khung "🏛️ Người phụ trách" với ba vị trí:
     🌾 Trưởng ruộng  : mở rộng luống đất, làm ruộng lúa nước, mương, giếng, kho thóc, cối giã; giữ đủ người làm ruộng.
     🏠 Trưởng nhà cửa: nâng nhà chính qua từng cấp, lo đủ chỗ ngủ cho cả làng, dựng kho, bếp, xưởng, nhà dài, đền, chợ; giữ đủ thợ xây.
     ⚔️ Trưởng quân   : dựng vọng gác, trại lính, kho vũ khí, trường bắn, nhà chỉ huy; giữ đủ lính, người canh, người giữ cổng.
   Mỗi mảng có 5 CẤP (cấp 5 là cao nhất), mỗi cấp một danh sách mục tiêu. Người phụ trách cứ một lúc lại xét mục tiêu còn thiếu của cấp kế tiếp
   rồi làm MỘT việc: tìm bãi đất và cắm mốc công trình còn thiếu (thợ xây của làng dựng dần bằng vật liệu trong kho), hoặc đưa người đang rảnh
   vào đúng việc. Mỗi mảng chỉ để một công trình dở dang một lúc cho vật liệu khỏi dàn trải. Thiếu gì (vật liệu, người rảnh, chưa mở cách làm)
   thì ghi rõ trong sổ của mảng đó.
   Đủ mục tiêu thì mảng lên cấp, cả làng được thưởng (chỉ khi còn người phụ trách):
     ruộng: cây trồng lớn nhanh hơn 6% mỗi cấp · nhà cửa: công trường dựng nhanh hơn 6% mỗi cấp · quân: lính, người canh đánh mạnh hơn 5% mỗi cấp.
   Người phụ trách giỏi (cấp cao, đúng sở trường) xét việc dày hơn. Lưu ở S.pt. */
const PHX={next:{},cur:0};
function phxS(){if(!S.pt||typeof S.pt!=='object')S.pt={r:{},log:[]};if(!S.pt.r||typeof S.pt.r!=='object')S.pt.r={};if(!Array.isArray(S.pt.log))S.pt.log=[];return S.pt;}
const phxDone=b=>b.prog==null&&!b.remote;
const phxKs=k=>Array.isArray(k)?k:[k];
const phxCnt=k=>{const L=phxKs(k);return (S.builds||[]).filter(b=>phxDone(b)&&L.includes(b.k)).length;};
const phxQH=id=>{try{return qhCount(id);}catch(e){return 0;}};
const phxJobN=j=>(S.folk||[]).filter(f=>f.job===j).length;
const phxBeds=()=>(S.builds||[]).filter(b=>{const d=pieceDef(b.k);return d&&d.bed&&phxDone(b);}).length;
const phxPN=k=>{const d=pieceDef(k);return d?d.n:k;};
const phxQN=id=>{const q=QH.find(x=>x.id===id);return q?q.n.replace(/ · cấp \d+$/,''):id;};
function phxHome(){try{return (typeof aqBed==='function'&&aqBed())||(typeof aqFire==='function'&&aqFire())||{x:P.x,z:P.z};}catch(e){return {x:P.x,z:P.z};}}
/* ---------- MỤC TIÊU ----------
   p: công trình đơn (mã hoặc danh sách mã thay thế nhau) · q: loại nhà trong Quy hoạch · j: số người làm một việc
   h: cấp nhà chính · bed: số chỗ ngủ dư so với số người trong làng */
const PHXG={
 p:(k,n,o)=>Object.assign({ty:'p',k,n,t:(o&&o.t)||phxPN(phxKs(k)[0])},o||{}),
 q:(id,n)=>({ty:'q',id,n:n||1,t:phxQN(id)}),
 j:(j,n)=>({ty:'j',j,n,t:(typeof dlName==='function'?dlName(j):j)}),
 h:n=>({ty:'h',n,t:'Nhà chính cấp '+n}),
 bed:n=>({ty:'bed',n,t:'Chỗ ngủ dư '+n+' so với số người'}),
 st:(k,n)=>({ty:'st',k,n,get t(){return phxItemN(k)+' trong kho';}}),
 food:n=>({ty:'food',n,t:'Đồ ăn mỗi người '+n+' phần'}),
 pet:n=>({ty:'pet',n,t:'Vật nuôi'})};
const PHX_R=[
 {id:'farm',ic:'🌾',n:'Ruộng đồng',ti:'Trưởng ruộng',sp:'gather',fx:lv=>`cây trồng lớn nhanh hơn ${lv*6}%`,
  L:[{n:'Mảnh vườn đầu',g:[PHXG.p('farm',4),PHXG.j('farm',1)]},
     {n:'Vườn ruộng',g:[PHXG.p('farm',8),PHXG.p('scarecrow',1),PHXG.p(['granary','granaryBamboo','granaryBig'],1,{t:'Kho thóc'}),PHXG.j('farm',2)]},
     {n:'Ruộng nước',g:[PHXG.p('paddy',4),PHXG.p('channel',2),PHXG.p(['well','wellStone'],1,{t:'Giếng'}),PHXG.j('farm',3)]},
     {n:'Cánh đồng lúa',g:[PHXG.p('paddy',8),PHXG.p(['mortar','footMortar'],1,{t:'Cối giã gạo'}),PHXG.p('farm',12),PHXG.j('farm',4)]},
     {n:'Vựa lúa',g:[PHXG.p('paddy',16),PHXG.p('granaryBig',1),PHXG.p('channel',6),PHXG.j('farm',5)]}]},
 {id:'home',ic:'🏠',n:'Nhà cửa',ti:'Trưởng nhà cửa',sp:'wood',fx:lv=>`công trường dựng nhanh hơn ${lv*6}%`,
  L:[{n:'Mái ấm',g:[PHXG.h(1),PHXG.bed(1),PHXG.j('build',1)]},
     {n:'Nếp nhà',g:[PHXG.h(2),PHXG.q('qh_kho'),PHXG.q('qh_bep')]},
     {n:'Xóm nhỏ',g:[PHXG.h(3),PHXG.q('qh_xuong'),PHXG.bed(2),PHXG.j('build',2)]},
     {n:'Làng khang trang',g:[PHXG.h(4),PHXG.q('qh_dai'),PHXG.q('qh_nghien')]},
     {n:'Làng trù phú',g:[PHXG.h(5),PHXG.q('qh_tho'),PHXG.q('qh_cho'),PHXG.bed(3),PHXG.j('build',3)]}]},
 {id:'army',ic:'⚔️',n:'Quân đội',ti:'Trưởng quân',sp:'guard',fx:lv=>`lính, người canh đánh mạnh hơn ${lv*5}%`,
  L:[{n:'Đội canh',g:[PHXG.q('qh_gac'),PHXG.j('guard',1)]},
     {n:'Trại lính',g:[PHXG.q('qh_linh'),PHXG.j('soldier',2),PHXG.j('gate',1)]},
     {n:'Đội quân',g:[PHXG.q('qh_vukhi'),PHXG.j('soldier',4),PHXG.j('guard',2)]},
     {n:'Quân thiện chiến',g:[PHXG.q('qh_truongban'),PHXG.j('soldier',6)]},
     {n:'Đạo quân hùng mạnh',g:[PHXG.q('qh_chihuy'),PHXG.q('qh_gac',2),PHXG.j('soldier',8),PHXG.j('guard',3)]}]},
 {id:'kho',ic:'📦',n:'Kho & chế tác',ti:'Trưởng kho',sp:'stone',fx:lv=>`thợ thủ công làm sẵn tới ${24+lv*6} món mỗi loại (thường 24)`,
  L:[{n:'Giỏ rương',g:[PHXG.p('chest',2,{t:'Rương'}),PHXG.j('craft',1),PHXG.st('rope',6)]},
     {n:'Nhà kho',g:[PHXG.q('qh_kho'),PHXG.p('workbench',1),PHXG.st('rope',12),PHXG.st('plank',10)]},
     {n:'Xưởng làng',g:[PHXG.q('qh_xuong'),PHXG.j('craft',2),PHXG.st('arrow',20),PHXG.st('torch',8)]},
     {n:'Kho đầy',g:[PHXG.st('spear',6),PHXG.st('bandage',6),PHXG.st('leather',6),PHXG.st('charcoal',10)]},
     {n:'Kho lớn',g:[PHXG.q('qh_kho',2),PHXG.j('craft',3),PHXG.st('rope',24),PHXG.st('plank',24),PHXG.st('arrow',24)]}]},
 {id:'bep',ic:'🍲',n:'Lương thực',ti:'Trưởng bếp',sp:'cook',fx:lv=>`ăn đồ ăn no hơn ${lv*6}%`,
  L:[{n:'Bếp lửa ấm',g:[PHXG.p('campfire',1,{t:'Bếp lửa'}),PHXG.j('cook',1),PHXG.food(2)]},
     {n:'Bếp có mái',g:[PHXG.q('qh_bep'),PHXG.j('hunt',1),PHXG.j('fish',1),PHXG.food(3)]},
     {n:'Gác bếp đầy',g:[PHXG.p('dryRack',2,{t:'Giàn phơi'}),PHXG.j('cook',2),PHXG.food(4)]},
     {n:'Bữa no đủ',g:[PHXG.q('qh_benca'),PHXG.j('hunt',2),PHXG.j('fish',2),PHXG.food(5)]},
     {n:'Làng no ấm',g:[PHXG.j('cook',3),PHXG.food(7)]}]},
 {id:'nuoi',ic:'🐄',n:'Chăn nuôi',ti:'Trưởng chăn nuôi',sp:'gather',fx:lv=>`vật nuôi lớn, đẻ, cho trứng nhanh hơn ${lv*6}%`,
  L:[{n:'Chuồng gà',g:[PHXG.q('qh_ga'),PHXG.pet(2),PHXG.j('herd',1)]},
     {n:'Đàn nhỏ',g:[PHXG.q('qh_lon'),PHXG.pet(4)]},
     {n:'Đồng cỏ',g:[PHXG.q('qh_de'),PHXG.q('qh_vit'),PHXG.pet(6),PHXG.j('herd',2)]},
     {n:'Chuồng trâu',g:[PHXG.q('qh_trau'),PHXG.pet(8)]},
     {n:'Trang trại',g:[PHXG.pet(12),PHXG.j('herd',3)]}]}];
const PHX_MAX=5;
function phxHave(g){try{if(g.ty==='p')return phxCnt(g.k);if(g.ty==='q')return phxQH(g.id);if(g.ty==='j')return phxJobN(g.j);if(g.ty==='h'){G._cnT=null;return typeof cnLv==='function'?cnLv():0;}if(g.ty==='bed')return phxBeds()-(S.folk||[]).length;if(g.ty==='st')return phxStock()[g.k]||0;if(g.ty==='food')return Math.floor(phxFood()/Math.max(1,(S.folk||[]).length)*10)/10;if(g.ty==='pet')return phxPets();}catch(e){}return 0;}
function phxFood(){const st=phxStock();let n=0;for(const k in st){const it=ITEMS[k];if(it&&it.t==='food'&&(it.food|0)>0)n+=st[k];}return n;}
function phxPets(){return (S.pets||[]).filter(q=>q&&!/^(dog|wolf|tiger|leopard|bear|monkey|horse|elephant)$/.test(q.k||q.kind||'')).length;}
const phxOk=g=>phxHave(g)>=g.n;
/* cấp hiện tại = số cấp liền nhau đã đủ mục tiêu (mất công trình, mất người thì có thể tụt) */
function phxLv(R){let lv=0;for(const L of R.L){if(L.g.every(phxOk))lv++;else break;}return lv;}
function phxFolk(u){return (S.folk||[]).find(f=>f.uid===u)||null;}
function phxUid(f){try{if(typeof qdUid==='function')return qdUid(f);}catch(e){}if(!f.uid){S.fseq=(S.fseq||1000)+1;f.uid=S.fseq;}return f.uid;}
function phxWho(rid){const e=phxS().r[rid];if(!e||!e.u)return null;const f=phxFolk(e.u);if(!f||f.cap){return null;}return f;}
/* thưởng của từng mảng: chỉ khi còn người phụ trách */
function phxBonus(rid){const f=phxWho(rid);if(!f)return 0;const R=PHX_R.find(x=>x.id===rid);return R?phxLv(R):0;}
function phxLog(rid,m){const s=phxS();s.log.unshift({r:rid,d:(()=>{try{return typeof wcAge==='function'?wcAge():(S.day|0)+1;}catch(e){return (S.day|0)+1;}})(),h:Math.floor(S.hour||0),m});if(s.log.length>40)s.log.length=40;}
/* ---------- CẮM MỐC KHÔNG CẦN NGƯỜI CHƠI CẦM TAY ----------
   Đi đúng con đường người chơi dùng (bản vẽ → đặt) để công trình mang đủ dấu như khi tự cắm mốc (loại nhà, nhóm bản vẽ). Tạm tắt các dòng báo của bước đặt. */
/* xét bản vẽ như khi người chơi đứng ngay tại bãi đất (điều kiện "xa quá" của bước đặt tay che mất các điều kiện khác: vướng, rơi xuống nước…) */
function phxPlanAt(parts,x,z,q){const px=P.x,pz=P.z;P.x=x;P.z=z;try{return b4BpPlan(parts,x,z,q);}finally{P.x=px;P.z=pz;}}
/* chọn bãi đất theo khu của làng (nhà ở gần tâm, sản xuất vòng giữa, chuồng trại xa, quân sự vòng ngoài): dùng cách chấm điểm của nút Tự dựng (chondat.js) */
function phxSmartSpot(parts,grp){if(typeof qhSpot!=='function'||typeof cdCenter!=='function')return null;const o=b4BpPlan;b4BpPlan=function(pa,x,z,q){const px=P.x,pz=P.z;P.x=x;P.z=z;try{return o(pa,x,z,q);}finally{P.x=px;P.z=pz;}};
  try{return qhSpot(parts,grp);}catch(e){return null;}finally{b4BpPlan=o;}}
function phxSpot(parts,cx,cz){const C=CELL;cx=Math.round(cx/C)*C;cz=Math.round(cz/C)*C;for(let r=C*2;r<=C*24;r+=C*2){const n=Math.max(8,Math.round(r/C)*2);for(let a=0;a<n;a++){const ang=a/n*6.283+r*0.37,tx=Math.round((cx+Math.cos(ang)*r)/C)*C,tz=Math.round((cz+Math.sin(ang)*r)/C)*C;
      try{if(wdAt(tx,tz)>0||slopeAt(tx,tz)>0.22)continue;}catch(e){}for(let q=0;q<4;q++){let pl=null;try{pl=phxPlanAt(parts,tx,tz,q);}catch(e){continue;}if(pl&&!pl.why)return {x:tx,z:tz,q};}}}return null;}
function phxPlace(bp,parts,spot,rid,qid){if(G.build)return 0;let r=null;try{r=phxPlanAt(parts,spot.x,spot.z,spot.q);}catch(e){console.warn('phụ trách cắm mốc',e);return 0;}
  if(!r||!r.plan||!r.plan.length||r.why)return 0;const st=b4S(),gid=st.seq++;let n=0;
  for(const p of r.plan){const d=p.d;const b={id:S.bseq++,k:p.k,x:+p.x.toFixed(1),y:+(p.y!=null?p.y:groundY(p.x,p.z)).toFixed(1),z:+p.z.toFixed(1),r:p.r,prog:0,lv:p.lv||0,bpg:gid,ptr:rid};
    if(typeof STG==='object'&&STG[p.k])b.paid=0;else b.bpPay=1;if(qid){b.ht=qid;b.hg=gid;}S.builds.push(b);structAdd(b,true);if(d.store)S.store[b.id]=Array(d.store).fill(null);if(d.fuel)S.fuel[b.id]=0;if(p.k==='rainBarrel'||p.k==='beeBox')S.tank[b.id]=0;n++;}
  st.prj[gid]={n:bp.n,t:S.day||0,c:n};try{SI.forEach(e=>e.api&&e.api.flush());decoRebuild();flameSync();}catch(e){}try{cnt('cnt','blueprint');if(qid)cnt('cnt','qh');}catch(e){}save();return n;}
/* các phần đang dở của mảng này (do người phụ trách cắm mốc) */
const phxOpen=rid=>(S.builds||[]).filter(b=>b.ptr===rid&&b.prog!=null&&!b.remote);
/* vật liệu còn phải trả cho các phần đang dở, so với kho của làng */
function phxStock(){const m={};try{for(const b of S.builds){if(b.remote||b.prog!=null)continue;const d=pieceDef(b.k);if(!d||!d.store)continue;const st=S.store&&S.store[b.id];if(!Array.isArray(st))continue;for(const s of st)if(s&&s.id)m[s.id]=(m[s.id]||0)+(s.n||1);}}catch(e){}return m;}
function phxNeed(rid){const need={};for(const b of phxOpen(rid)){const d=pieceDef(b.k);if(!d||!d.cost)continue;if(!(b.bpPay||b.paid===0))continue;for(const k in d.cost)need[k]=(need[k]||0)+d.cost[k];}const st=phxStock(),miss=[];for(const k in need){const h=st[k]||0;if(h<need[k])miss.push([k,need[k]-h]);}return miss;}
const phxItemN=k=>{try{return (ITEMS[k]&&ITEMS[k].n)||k;}catch(e){return k;}};
/* bản vẽ rời cho công trình đơn (luống, ruộng, mương, kho thóc…): xếp thành dải gọn */
function phxPieceParts(k,cnt){const C=CELL,d=pieceDef(k),fp=(d&&d.fp)||[1,1],w=Math.max(1,fp[0]|0),h=Math.max(1,fp[1]|0),cols=Math.min(cnt,w>1?2:4),P=[];
  for(let i=0;i<cnt;i++){const a=i%cols,b=Math.floor(i/cols);P.push([k,(a*w+w/2)*C,(b*h+h/2)*C,null,0,0]);}return P;}
/* chỗ đặt ruộng: quanh ruộng đã có, không thì quanh nhà */
function phxFarmC(){const L=(S.builds||[]).filter(b=>!b.remote&&['farm','paddy','channel'].includes(b.k));if(!L.length)return phxHome();let x=0,z=0;for(const b of L){x+=b.x;z+=b.z;}return {x:x/L.length,z:z/L.length};}
const PHX_BEDQ=['qh_dai','qh_nua','qh_tron','qh_san','qh_sanla','qh_bondoc','qh_linh'];
function phxQBeds(id){try{const q=QH.find(x=>x.id===id);if(!q)return 0;return qhParts(q).filter(p=>{const d=pieceDef(p[0]);return d&&d.bed;}).length;}catch(e){return 0;}}
function phxQOk(id){try{const q=QH.find(x=>x.id===id);if(!q)return 'Không có kiểu nhà này';if(typeof mkHouseOk==='function'&&!mkHouseOk(id))return `${phxQN(id)} chưa mở (nhân vật cần lên cấp cao hơn)`;const miss=b4BpMissing(qhParts(q));if(miss.length)return `chưa biết làm ${miss.slice(0,3).map(phxPN).join(', ')} cho ${phxQN(id)}`;}catch(e){return 'lỗi bản vẽ';}return '';}
/* MỘT việc cho mục tiêu g của mảng R: trả về câu ghi sổ (đã làm gì / vướng gì) */
function phxAct(R,g,f){const left=g.n-phxHave(g);if(left<=0)return null;
  if(g.ty==='j'){const pool=(S.folk||[]).filter(x=>(x.job||'idle')==='idle'&&!(x.cap&&(g.j==='soldier'||g.j==='gate'||g.j==='guard')));if(!pool.length)return {w:`Cần thêm ${left} người ${g.t.toLowerCase()} nhưng làng không còn ai rảnh. Nhận thêm người hoặc rút bớt người từ việc khác.`};
    pool.sort((a,b)=>((danSp(b)===g.j)-(danSp(a)===g.j))||(danLv(b)-danLv(a)));const p=pool[0];p.job=g.j;p._st='idle';return {d:`Giao ${p.n} làm ${g.t}.`};}
  if(g.ty==='st'){const k=g.k,r=RECIPES.find(x=>x.id===k);if(!r||!S.known['r:'+k])return {w:`Chưa biết cách làm ${phxItemN(k)}: làm tiếp nhiệm vụ, nghiên cứu để mở.`};
    if(!phxJobN('craft')){const p=(S.folk||[]).find(x=>(x.job||'idle')==='idle');if(!p)return {w:`Cần một thợ thủ công làm ${phxItemN(k)} nhưng làng không còn ai rảnh.`};p.job='craft';p._st='idle';return {d:`Giao ${p.n} làm thợ thủ công.`};}
    const st=phxStock(),keep=(typeof VTH==='object'&&VTH.KEEP)||6,miss=Object.keys(r.in).filter(x=>(st[x]||0)<r.in[x]+keep);if(miss.length)return {w:`Thiếu nguyên liệu làm ${phxItemN(k)}: kho cần thêm ${miss.map(x=>(r.in[x]+keep-(st[x]||0))+' '+phxItemN(x)).join(', ')}.`};
    if(r.st&&!S.builds.some(b=>b.prog==null&&!b.remote&&pieceDef(b.k)&&pieceDef(b.k).st===r.st))return {w:`Làm ${phxItemN(k)} cần ${r.st==='bench'||r.st==='workbench'?'bàn chế tác':'trạm làm riêng'} gần nhà.`};
    if(typeof VTH==='object'&&Array.isArray(VTH.MAKE)){const i=VTH.MAKE.indexOf(k);if(i>0){VTH.MAKE.splice(i,1);VTH.MAKE.unshift(k);return {d:`Dặn thợ thủ công làm ${phxItemN(k)} trước.`};}if(i<0)return {w:`Thợ thủ công chưa làm ${phxItemN(k)}: bạn tự chế rồi cất vào kho.`};}return null;}
  if(g.ty==='food'){const J=['hunt','fish'].sort((a,b)=>phxJobN(a)-phxJobN(b));const p=(S.folk||[]).find(x=>(x.job||'idle')==='idle');if(p&&phxJobN(J[0])<4){p.job=J[0];p._st='idle';return {d:`Đồ ăn còn ít: giao ${p.n} ${J[0]==='hunt'?'đi săn':'đánh cá'}.`};}
    return {w:`Đồ ăn trong kho mới đủ ${phxHave(g)} phần mỗi người (cần ${g.n}). Cần thêm người đi săn, đánh cá, làm ruộng hoặc cất đồ ăn vào kho.`};}
  if(g.ty==='pet')return {w:`Cần thêm ${left} vật nuôi: thuần thú rừng (lom khom lại gần cho ăn) hoặc đổi con giống ở làng rồi thả vào chuồng.`};
  if(phxOpen(R.id).length)return null;/* một công trình dở một lúc: để thợ xây làm xong đã */
  if(g.ty==='p'){const ks=phxKs(g.k);let k=null,why='';for(const c of ks){const d=pieceDef(c);if(!d){continue;}if(b4BpMissing([[c]]).length){why=why||`chưa biết làm ${d.n}`;continue;}k=c;break;}if(!k)return {w:`Chưa cắm mốc được ${g.t}: ${why||'chưa mở cách làm'}. Làm tiếp nhiệm vụ để mở.`};
    const n=Math.min(left,/paddy|farm|channel/.test(k)?4:2),parts=phxPieceParts(k,n),c=R.id==='farm'?phxFarmC():phxHome(),sp=phxSpot(parts,c.x,c.z);if(!sp)return {w:`Không tìm được bãi đất phẳng gần làng cho ${phxPN(k)}. Thử san nền hoặc dọn cây.`};
    const m=phxPlace({id:'pt_'+k,n:phxPN(k),ic:R.ic},parts,sp,R.id,null);return m?{d:`Cắm mốc ${m} ${phxPN(k).toLowerCase()} mới.`}:{w:`Cắm mốc ${phxPN(k)} không được.`};}
  let qid=null;if(g.ty==='q')qid=g.id;else if(g.ty==='h'){const t=typeof CN_T!=='undefined'&&CN_T[g.n];qid=t&&t.id;}else if(g.ty==='bed'){qid=PHX_BEDQ.find(id=>phxQBeds(id)>0&&!phxQOk(id));if(!qid)return {w:'Cần thêm chỗ ngủ nhưng chưa mở được kiểu nhà nào có giường.'};}
  if(!qid)return null;const why=phxQOk(qid);if(why)return {w:`Chưa dựng được: ${why}.`};if(S.builds.some(b=>b.ht===qid&&b.prog!=null&&!b.remote))return null;
  const q=QH.find(x=>x.id===qid),parts=qhParts(q),c=phxHome();let sp=phxSmartSpot(parts,q.g);if(sp){const pl=phxPlanAt(parts,sp.x,sp.z,sp.q);if(!pl||pl.why)sp=null;}if(!sp)sp=phxSpot(parts,c.x,c.z);if(!sp)return {w:`Không tìm được bãi đất phẳng đủ rộng gần nhà cho ${phxQN(qid)}. Thử san nền hoặc dọn cây quanh nhà.`};
  const m=phxPlace(q.bp,parts,sp,R.id,qid);return m?{d:`Cắm mốc ${phxQN(qid)} (${m} phần).`}:{w:`Cắm mốc ${phxQN(qid)} không được.`};}
/* thợ xây: có công trình dở mà làng không ai làm thợ xây thì đưa một người rảnh sang */
function phxBuilder(R){if(!phxOpen(R.id).length||phxJobN('build')>0)return null;const p=(S.folk||[]).find(x=>(x.job||'idle')==='idle');if(!p)return {w:'Có công trình đang dở nhưng làng không có thợ xây và không còn ai rảnh.'};p.job='build';p._st='idle';return {d:`Giao ${p.n} làm thợ xây để dựng công trình đang dở.`};}
function phxStep(R){const e=phxS().r[R.id];const f=phxWho(R.id);if(!f)return;const lv=phxLv(R);
  if(lv>(e.best|0)){e.best=lv;phxLog(R.id,`🎉 ${R.n} lên cấp ${lv}: ${R.L[lv-1].n}.`);try{uiToast(`${R.ic} ${f.n} (${R.ti.toLowerCase()}): ${R.n} lên cấp ${lv} · ${R.L[lv-1].n}. ${lv>=PHX_MAX?'Đã tới mức cao nhất!':'Cả làng: '+R.fx(lv)+'.'}`,'gold');sfx('level');}catch(er){}}
  if(R.id==='bep'&&(S.folk||[]).length){const per=phxFood()/S.folk.length;if(per<1&&e.alarm!==phxDay()){e.alarm=phxDay();try{uiToast(`🍲 ${f.n} (trưởng bếp): kho chỉ còn ${Math.floor(per*10)/10} phần ăn mỗi người. Cần thêm đồ ăn!`,'bad');}catch(er){}}}
  if(lv>=PHX_MAX){const r=R.id==='home'?phxBuilder(R):null;if(r&&r.d)phxLog(R.id,r.d);return;}
  const L=R.L[lv];let out=null;for(const g of L.g){if(phxOk(g))continue;const r=phxAct(R,g,f);if(r){out=r;if(r.d)break;}}
  if(!out||!out.d){const b=phxBuilder(R);if(b)out=b;}
  if(!out&&phxOpen(R.id).length){const miss=phxNeed(R.id);out=miss.length?{w:`Công trình đang dở thiếu trong kho: ${miss.slice(0,4).map(([k,n])=>n+' '+phxItemN(k)).join(', ')}.`}:{i:1};}
  if(!out)return;if(out.d){phxLog(R.id,out.d);e.w='';}else if(out.w&&out.w!==e.w){e.w=out.w;phxLog(R.id,'⚠️ '+out.w);}}
/* ---------- BÁO CÁO SÁNG ----------
   Mỗi sáng (6–11 giờ, lần đầu thấy ngày mới) hiện một thẻ nhỏ: mỗi người phụ trách hôm qua làm được mấy việc, lên cấp gì, đang vướng gì. Bấm để mở bảng Dân làng. */
const phxDay=()=>{try{return typeof wcAge==='function'?wcAge():(S.day|0)+1;}catch(e){return (S.day|0)+1;}};
function phxReport(){const s=phxS(),d=phxDay(),from=s.rd||0,rows=[];for(const R of PHX_R){const f=phxWho(R.id);if(!f)continue;const e=s.r[R.id]||{},L=s.log.filter(x=>x.r===R.id&&x.d>=from&&x.d<d),up=L.filter(x=>/^🎉/.test(x.m)),n=L.filter(x=>!/^🎉|^⚠️/.test(x.m)&&!/nhận làm/.test(x.m)).length;
    rows.push(`<div class="phx-rr"><span>${R.ic}</span><div><b>${esc(f.n)}</b> <span class="muted">· ${esc(R.n)} cấp ${phxLv(R)}/${PHX_MAX}</span><br>${up.length?esc(up[0].m.replace(/^🎉 /,'🎉 '))+' ':''}${n?`Làm được ${n} việc.`:'Chưa làm thêm được gì.'}${e.w?`<br><i>⚠️ ${esc(e.w)}</i>`:''}</div></div>`);}
  s.rd=d;if(!rows.length)return;let el=document.getElementById('phxrep');if(el)el.remove();el=document.createElement('div');el.id='phxrep';
  el.innerHTML=`<div class="phx-rh"><b>🌅 Báo cáo sáng · ngày ${d}</b><button class="btn sm ghost" data-a="phxrepx">✕</button></div>${rows.join('')}<button class="btn sm" data-a="phxrepo">👥 Mở bảng Dân làng</button>`;document.body.appendChild(el);save();}
setInterval(()=>{try{if(typeof G!=='object'||!G.on||!S||G.panel||G.sleeping||G.ldLeaving)return;const s=phxS();if(!PHX_R.some(R=>phxWho(R.id)))return;const d=phxDay();if(s.rd==null){s.rd=d;return;}if(s.rd>=d)return;if(!(S.hour>=6&&S.hour<11))return;phxReport();}catch(e){console.warn('báo cáo sáng',e);}},3000);
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a="phxrepx"],[data-a="phxrepo"]');if(!b)return;e.stopImmediatePropagation();const el=document.getElementById('phxrep');if(el)el.remove();if(b.dataset.a==='phxrepo')uiOpen('dan',{});},true);
/* nhịp xét việc: mỗi mảng có hẹn riêng; người phụ trách cấp cao, đúng sở trường thì xét dày hơn */
function phxGap(R){const f=phxWho(R.id);if(!f)return 60;return Math.max(18,60-4*(danLv(f)-1)-(danSp(f)===R.sp?12:0));}
setInterval(()=>{try{if(typeof G!=='object'||!G.on||!S||!S.folk||G.panel||G.build||G.sleeping||G.ldLeaving)return;if(typeof DL==='object'&&DL.busy)return;const s=phxS(),now=performance.now();
    const R=PHX_R[PHX.cur%PHX_R.length];PHX.cur++;if(!s.r[R.id]||!s.r[R.id].u)return;if(!phxWho(R.id)){const e=s.r[R.id];phxLog(R.id,`${R.ti} không còn ở làng: vị trí bỏ trống.`);e.u=0;return;}
    if(now<(PHX.next[R.id]||0))return;PHX.next[R.id]=now+phxGap(R)*1000;phxStep(R);}catch(e){console.warn('phụ trách',e);}},5000);
/* ---------- THƯỞNG ---------- */
{const _ct=cropsTick;cropsTick=function(gd){return _ct.call(this,gd*(1+0.06*phxBonus('farm')));};}
{const _sw=siteWork;siteWork=function(b){return _sw.apply(this,arguments)/(1+0.06*phxBonus('home'));};}
{const _dd=danDmg;danDmg=function(f){const v=_dd.apply(this,arguments);try{if(f&&(f.job==='soldier'||f.job==='guard'||f.job==='gate'))return v*(1+0.05*phxBonus('army'));}catch(e){}return v;};}
setInterval(()=>{try{if(typeof VTH==='object'&&S)VTH.MAX=24+6*phxBonus('kho');}catch(e){}},4000);
{const _e=eat;eat=function(id){const f0=S&&S.p?S.p.food:0;const r=_e.apply(this,arguments);try{const lv=phxBonus('bep'),I=ITEMS[id];if(lv&&I&&I.t==='food'&&S.p.food>f0)S.p.food=Math.min(100,S.p.food+(S.p.food-f0)*0.06*lv);}catch(e){}return r;};}
{const _ph=petsHourly;petsHourly=function(gh){return _ph.call(this,gh*(1+0.06*phxBonus('nuoi')));};}
/* ---------- BẢNG ---------- */
function phxGoalHtml(g){const h=phxHave(g),ok=h>=g.n;return `<li class="${ok?'ok':''}">${ok?'✅':'⬜'} ${esc(g.t)} <span class="muted">${g.ty==='h'?'cấp '+Math.max(0,h)+'/'+g.n:g.ty==='bed'?(h>=0?'dư '+h:'thiếu '+(-h))+'/'+g.n:Math.max(0,h)+'/'+g.n}</span></li>`;}
function phxHtml(){try{const s=phxS(),L=S.folk||[];if(!L.some(f=>!f.cap&&!f.kid)&&!Object.values(s.r||{}).some(x=>x&&x.u!=null))return `<div class="phx-box"><div class="phx-hd"><b>🏛️ Người phụ trách</b></div><p class="small muted">Khi có người theo về ở, bạn giao được 6 mảng cho họ lo: 🌾 ruộng đồng, 🏠 nhà cửa, ⚔️ quân đội, 📦 kho, 🍲 lương thực, 🐄 chăn nuôi. Mỗi người tự mở rộng mảng của mình tới cấp 5.</p></div>`;let h=`<div class="phx-box"><div class="phx-hd"><b>🏛️ Người phụ trách</b><span class="small muted">Giao mỗi mảng cho một người: họ tự chọn chỗ cắm mốc công trình, đưa người rảnh vào việc, mở rộng dần tới cấp ${PHX_MAX}.</span></div>`;
    if(!L.some(f=>!f.cap))h+=`<p class="small muted">Làng chưa có ai (hoặc chỉ có tù binh chưa quy phục). Nhận người vào làng rồi quay lại giao việc phụ trách.</p>`;
    for(const R of PHX_R){const e=s.r[R.id]||{},f=phxWho(R.id),lv=phxLv(R),nx=R.L[lv];
      const open=G.phxOpen===R.id||G.phxPick===R.id,lg0=s.log.find(x=>x.r===R.id);
      h+=`<div class="phx-c${open?' open':''}"><div class="phx-t" data-a="phxopen" data-r="${R.id}"><span class="phx-ic">${R.ic}</span><b>${R.n}</b><span class="phx-lv">Cấp ${lv}/${PHX_MAX}${lv?' · '+esc(R.L[lv-1].n):''}</span></div><div class="phx-bar">${R.L.map((_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}</div>`;
      if(!open){h+=`<div class="phx-who">${f?`👤 <b>${esc(f.n)}</b>`:`<span class="small muted">Chưa có ${R.ti.toLowerCase()}.</span>`}<span class="phx-btns"><button class="btn sm${f?' ghost':''}" data-a="${f?'phxopen':'phxpick'}" data-r="${R.id}">${f?'▾ Chi tiết':'Chọn người'}</button></span></div>`+(f&&(e.w||lg0)?`<div class="small phx-one">${e.w?'⚠️ '+esc(e.w):'📜 '+esc(lg0.m)}</div>`:'')+'</div>';continue;}
      if(f)h+=`<div class="phx-who">👤 <b>${esc(f.n)}</b> <span class="small muted">${esc(R.ti.toLowerCase())} · cấp ${danLv(f)}${danSp(f)===R.sp?' · đúng sở trường':''}</span><span class="phx-btns"><button class="btn sm ghost" data-a="phxopen" data-r="">▴ Thu gọn</button><button class="btn sm ghost" data-a="phxpick" data-r="${R.id}">Đổi người</button><button class="btn sm ghost" data-a="phxoff" data-r="${R.id}">Thôi</button></span></div>`+(lv?`<div class="small phx-fx">✨ Cả làng đang được: ${R.fx(lv)}</div>`:'');
      else h+=`<div class="phx-who"><span class="small muted">Chưa có ${R.ti.toLowerCase()}.</span><span class="phx-btns"><button class="btn sm" data-a="phxpick" data-r="${R.id}">Chọn người</button></span></div>`;
      if(G.phxPick===R.id){const C=L.filter(x=>!x.cap&&!PHX_R.some(o=>o.id!==R.id&&s.r[o.id]&&s.r[o.id].u&&s.r[o.id].u===x.uid));C.sort((a,b)=>((danSp(b)===R.sp)-(danSp(a)===R.sp))||(danLv(b)-danLv(a)));
        h+=`<div class="phx-pick">${C.length?C.map(x=>`<button class="btn sm${danSp(x)===R.sp?'':' ghost'}" data-a="phxset" data-r="${R.id}" data-i="${L.indexOf(x)}">${esc(x.n)} · cấp ${danLv(x)}${danSp(x)===R.sp?' ⭐':''}</button>`).join(''):'<span class="small muted">Không còn ai để chọn (mỗi người chỉ phụ trách một mảng).</span>'}<button class="btn sm ghost" data-a="phxpick" data-r="">Huỷ</button></div><div class="small muted">⭐ đúng sở trường: xét việc dày hơn.</div>`;}
      if(nx)h+=`<div class="small phx-nx">Lên cấp ${lv+1} · <b>${esc(nx.n)}</b> cần:</div><ul class="phx-g">${nx.g.map(phxGoalHtml).join('')}</ul>`;else h+=`<div class="small phx-nx">🏆 Đã đạt mức cao nhất. Giữ người phụ trách để cả làng còn được thưởng.</div>`;
      const lg=s.log.filter(x=>x.r===R.id).slice(0,3);if(lg.length)h+=`<div class="phx-log">${lg.map(x=>`<div class="small">📜 Ngày ${x.d}, ${x.h} giờ: ${esc(x.m)}</div>`).join('')}</div>`;else if(f)h+=`<div class="phx-log small muted">📜 ${esc(f.n)} đang xem xét việc của mảng này…</div>`;
      h+='</div>';}
    return h+'</div>';}catch(e){console.warn('bảng phụ trách',e);return '';}}
{const _dh=danHtml;danHtml=function(){const h=_dh.apply(this,arguments);try{return phxHtml()+h;}catch(e){return h;}};}
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a="phxpick"],[data-a="phxset"],[data-a="phxoff"],[data-a="phxopen"]');if(!b||!S)return;e.stopImmediatePropagation();const s=phxS(),rid=b.dataset.r,R=PHX_R.find(x=>x.id===rid);
  if(b.dataset.a==='phxopen'){G.phxOpen=G.phxOpen===rid?null:(rid||null);G.phxPick=null;}
  else if(b.dataset.a==='phxpick'){G.phxPick=rid||null;if(rid)G.phxOpen=rid;}
  else if(b.dataset.a==='phxset'&&R){const f=(S.folk||[])[+b.dataset.i];if(f&&!f.cap){const u=phxUid(f);for(const o of PHX_R)if(o.id!==rid&&s.r[o.id]&&s.r[o.id].u===u)s.r[o.id].u=0;s.r[rid]=Object.assign(s.r[rid]||{},{u,w:''});G.phxPick=null;PHX.next[rid]=performance.now()+4000;phxLog(rid,`${f.n} nhận làm ${R.ti.toLowerCase()}.`);try{uiToast(`${R.ic} ${f.n} làm ${R.ti.toLowerCase()}: sẽ tự lo phát triển ${R.n.toLowerCase()} khi bạn đóng bảng.`,'good');}catch(er){}}}
  else if(b.dataset.a==='phxoff'&&R){const e2=s.r[rid];if(e2&&e2.u){const f=phxFolk(e2.u);phxLog(rid,`${f?f.n:'Người phụ trách'} thôi làm ${R.ti.toLowerCase()}.`);e2.u=0;}}
  try{sfx('pick');}catch(er){}save();uiOpenRefresh();},true);
(function(){try{const st=document.createElement('style');st.textContent=`.phx-box{margin:4px 0 12px;padding:10px;border-radius:14px;background:rgba(255,210,122,.07);border:1px solid rgba(255,210,122,.28)}
.phx-hd b{display:block;font-size:15.5px;margin-bottom:2px}.phx-c{margin-top:9px;padding:9px 10px;border-radius:12px;background:rgba(0,0,0,.22);border:1px solid rgba(255,255,255,.08)}
.phx-t{display:flex;align-items:center;gap:7px;flex-wrap:wrap;cursor:pointer}.phx-one{margin-top:4px;opacity:.85;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.phx-c.open{border-color:rgba(255,210,122,.45)}.phx-ic{font-size:20px}.phx-lv{margin-left:auto;font-size:12.5px;color:#ffd27a;font-weight:700}
.phx-bar{display:flex;gap:4px;margin:6px 0}.phx-bar i{flex:1;height:6px;border-radius:3px;background:rgba(255,255,255,.12)}.phx-bar i.on{background:linear-gradient(90deg,#f2c55a,#ff9a3a)}
.phx-who{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.phx-btns{margin-left:auto;display:flex;gap:6px}.phx-pick{display:flex;flex-wrap:wrap;gap:6px;margin:7px 0 3px}
.phx-fx{color:#bfe8a0;margin-top:3px}.phx-nx{margin-top:6px;opacity:.9}.phx-g{list-style:none;margin:4px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:2px 10px}.phx-g li{font-size:13px}.phx-g li.ok{opacity:.65}
#phxrep{position:fixed;left:50%;top:max(70px,calc(env(safe-area-inset-top) + 60px));transform:translateX(-50%);z-index:8800;width:min(420px,92vw);max-height:60vh;overflow:auto;padding:10px 12px;border-radius:14px;background:rgba(28,21,14,.96);border:1px solid rgba(255,210,122,.55);box-shadow:0 10px 30px rgba(0,0,0,.55);color:#f4ead6;font-size:13.5px}#phxrep .phx-rh{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px}#phxrep .phx-rr{display:flex;gap:8px;padding:5px 0;border-top:1px dashed rgba(255,255,255,.12)}#phxrep .phx-rr>span{font-size:18px}#phxrep i{color:#ffcf8a;font-style:normal}#phxrep>.btn{margin-top:8px;width:100%}
.phx-log{margin-top:6px;padding-top:5px;border-top:1px dashed rgba(255,255,255,.12)}.phx-log div{margin:1px 0}`;document.head.appendChild(st);}catch(e){}})();

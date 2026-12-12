/* ---------- VẬT NUÔI, THÚ CHIẾN KHÔNG ĐỨNG ĐÈ LÊN NGƯỜI ----------
   Người chơi báo: chó, hổ đứng chồng lên người làng (cả lên người chơi), nhìn như dính vào nhau.
   Trước đây chỉ có người làng dạt nhau, chó dạt nhau; giữa vật nuôi / thú chiến với người thì không ai tránh ai.
   Giờ mỗi khung hình: vật nuôi đang đi tự do (không bị cưỡi, không bị buộc) và thú chiến đang theo người chơi tự dạt ra khỏi người,
   người thì không bị đẩy (để người làng vẫn đứng đúng chỗ làm việc). Thú to thì giữ khoảng cách rộng hơn. */
const TN_R={dog:12,chicken:7,duck:7,rabbit:7,pig:14,goat:13,sheep:13,deer:16,buffalo:24,cow:22,horse:22,elephant:40,monkey:10,bear:22,tiger:22,wolf:15,boar:16};
function tnR(k){return TN_R[k]||14;}
function tnPush(o,x,z,min,dt){const dx=o.x-x,dz=o.z-z;if(dx>min||dx<-min||dz>min||dz<-min)return false;const d=Math.sqrt(dx*dx+dz*dz);if(d>=min)return false;
  const ux=d>0.01?dx/d:Math.cos((o.id||1)*2.4),uz=d>0.01?dz/d:Math.sin((o.id||1)*2.4),k=(min-d)*Math.min(1,dt*30);o.x+=ux*k;o.z+=uz*k;return true;}
function tnTick(dt){if(!S||!G.on||G.paused||!(dt>0))return;const ppl=[];for(const f of S.folk||[]){if(!f._o||f._st==='sleep')continue;ppl.push([f.x,f.z,f._o.position.y||0,8]);}
  if(P&&P.model)ppl.push([P.x,P.z,P.y||0,9]);if(!ppl.length)return;
  for(const q of S.pets||[]){if(!q._o||q.hitch||G.mnt===q||q.dead)continue;const r=tnR(q.k),y=q._o.position.y||0;let mv=false;for(const a of ppl){if(Math.abs(a[2]-y)>30)continue;if(tnPush(q,a[0],a[1],r+a[3],dt))mv=true;}if(mv){q._o.position.x=q.x;q._o.position.z=q.z;}}
  try{if(typeof LT==='object'&&LT.o&&typeof ltAct==='function'){const p=ltAct();if(p&&!G.mnt){const o={x:LT.x,z:LT.z,id:p.id},r=tnR(p.k);let mv=false;for(const a of ppl)if(tnPush(o,a[0],a[1],r+a[3],dt))mv=true;for(const q of S.pets||[]){if(!q._o||q.hitch||G.mnt===q)continue;if(tnPush(o,q.x,q.z,r+tnR(q.k)*0.8,dt))mv=true;}if(mv){LT.x=o.x;LT.z=o.z;LT.o.position.x=o.x;LT.o.position.z=o.z;}}}}catch(e){}}
{const _ft=folkTick;folkTick=function(dt){const r=_ft.apply(this,arguments);try{tnTick(dt);}catch(e){if(!G._tnE){G._tnE=1;console.warn('tách nhau',e);}}return r;};}

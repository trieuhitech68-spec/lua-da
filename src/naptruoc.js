/* ===================== naptruoc: NẠP TRƯỚC VÙNG SẮP TỚI LÊN CARD ĐỒ HOẠ (bớt khựng khi đi xa) =====================
   Đất chi tiết, cây đá chi tiết, thú ở xa đang ẩn; trước đây chúng chỉ được đưa lên card đồ hoạ đúng lúc hiện ra (khi người chơi đi tới gần),
   khung hình đó phải chờ nạp nên bị khựng. Giờ cứ nửa giây xét quanh người chơi một vòng rộng hơn tầm hiện một khoảng: phần nào đã dựng
   (lưới đất, nhóm cây đá, thú) mà chưa lên card đồ hoạ thì nạp dần, mỗi khung một ít (tối đa 24 phần / 120 nghìn đỉnh), bằng một lần vẽ
   vào khung ẩn 1×1 điểm ảnh, không tô màu. Chỉ nạp vùng gần nên không tốn thêm bộ nhớ. Nhóm cây đá chưa dựng (dựng dần theo khoảng cách) thì bỏ qua.
   Sang vùng nạp mới (dựng lại cảnh) thì bắt đầu lại. Tắt: localStorage 'ld-ntr' = '0'. */
const NTR={rt:null,ws:null,cam:null,mat:null,q:[],up:0,f:0,scanT:-9,done:new WeakSet(),tex:new WeakSet(),on:true,err:''};
try{if(localStorage.getItem('ld-ntr')==='0')NTR.on=false;}catch(e){}
function ntrInit(){const T=THREE;NTR.rt=new T.WebGLRenderTarget(1,1);NTR.ws=new T.Scene();NTR.cam=new T.PerspectiveCamera();NTR.cam.position.set(0,1e6,0);
  NTR.mat=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,depthTest:false});}
function ntrTex(m){if(!m)return;for(const k of ['map','normalMap','roughnessMap','alphaMap','emissiveMap','aoMap','bumpMap']){const t=m[k];if(t&&t.isTexture&&!NTR.tex.has(t)){NTR.tex.add(t);try{G.R.initTexture(t);}catch(e){}}}}
function ntrWant(o){if(!o||typeof o.traverse!=='function')return;o.traverse(m=>{if((m.isMesh||m.isInstancedMesh)&&!m.isSkinnedMesh&&m.geometry&&m.geometry.attributes&&!NTR.done.has(m.geometry)&&!m._ntq){m._ntq=1;NTR.q.push(m);}});}
/* các phần sắp hiện quanh máy quay: dùng đúng ngưỡng hiện của game, cộng thêm một khoảng đi trước */
function ntrScan(){const cx=G.cam.position.x,cz=G.cam.position.z,q=G.q|0;
  if(typeof TCH!=='undefined'&&TCH.length){const S2=TCS*HSTEP;for(const c of TCH){if(!c||!c.L)continue;const d=Math.hypot(c.x-cx,c.z-cz)/S2;if(d<1.15+q*0.25+1.1)ntrWant(c.L[0]);if(d<2.6+q*0.4+1.1)ntrWant(c.L[1]);}}
  if(typeof RI!=='undefined'){const nearD=[480,650,900][q]||900,loD=[700,1000,1400][q]||1400,F=G.fogF||2000,pad=600;
    for(const v of RI.values()){const s=v&&v.sph,a=v&&v.api;if(!s||!a)continue;if(a.defer&&!a.built)continue;const d=Math.hypot(s.x-cx,s.z-cz)-s.r;if(d>(v.small?nearD:(G.treeD||F))+pad)continue;
      const lo=a.lo,hi=a.hi;if(lo){if(d+s.r*0.7<=loD+pad&&hi)ntrWant(hi.G);ntrWant(lo.G);}else ntrWant(a.G);}}
  /* thú, chim: ở xa thì ẩn, tới gần mới hiện */
  const av=(typeof L3!=='undefined'&&L3.C&&L3.C.vis)||1800;for(const L of [G.animals,G.birds]){if(!Array.isArray(L))continue;for(const a of L){if(!a||!a.o||a.o.visible)continue;const x=a.x!=null?a.x:a.o.position.x,z=a.z!=null?a.z:a.o.position.z;if(Math.hypot(x-cx,z-cz)<av+700)ntrWant(a.o);}}}
function ntrTick(){if(!NTR.on||!G.on||!G.R||!G.sc||!G.cam)return;if((NTR.f=(NTR.f||0)+1)<40)return;/* để vài chục khung đầu lên đã */
  if(typeof DL==='object'&&DL.busy)return;
  try{if(!NTR.rt)ntrInit();if(G.t-NTR.scanT>0.5||G.t<NTR.scanT){NTR.scanT=G.t;ntrScan();}
    if(!NTR.q.length)return;const prev=G.R.getRenderTarget(),list=[];let verts=0;
    while(NTR.q.length&&verts<120000&&list.length<24){const m=NTR.q.shift();m._ntq=0;if(!m.parent||NTR.done.has(m.geometry))continue;NTR.done.add(m.geometry);const pa=m.geometry.attributes.position;verts+=pa?pa.count:0;
      let p;if(m.isInstancedMesh){p=new THREE.InstancedMesh(m.geometry,NTR.mat,1);p.instanceMatrix=m.instanceMatrix;if(m.instanceColor)p.instanceColor=m.instanceColor;p.count=Math.min(m.count,1);}else p=new THREE.Mesh(m.geometry,NTR.mat);
      p.frustumCulled=false;list.push(p);(Array.isArray(m.material)?m.material:[m.material]).forEach(ntrTex);}
    if(list.length){for(const p of list)NTR.ws.add(p);G.R.setRenderTarget(NTR.rt);G.R.render(NTR.ws,NTR.cam);G.R.setRenderTarget(prev);for(const p of list)NTR.ws.remove(p);NTR.up+=list.length;}}
  catch(e){NTR.on=false;NTR.err=String(e&&e.message||e);console.warn('nạp trước hình',e);}}
{const _at=animTick;animTick=function(dt){_at.apply(this,arguments);ntrTick();};}
{const _si=sceneInit;sceneInit=function(){const r=_si.apply(this,arguments);Object.assign(NTR,{q:[],f:0,scanT:-9,done:new WeakSet(),tex:new WeakSet()});return r;};}

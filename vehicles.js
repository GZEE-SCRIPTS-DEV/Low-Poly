'use strict';
/* ===== VEÍCULOS: interior dos carros, moto (grau/queda), lancha, avião; mar, tubarão e afogamento ===== */
window.HOOKS=[];window.deathCause=null;
Object.assign(CARS.hatch,{shop:'used'});Object.assign(CARS.truck,{shop:'used'});Object.assign(CARS.sedan,{shop:'deal'});Object.assign(CARS.sport,{shop:'deal'});
Object.assign(CARS,{
  old:{n:'Sedan Antigo',c:0x8a6a4a,max:22,acc:11,hp:80,price:700,shop:'used'},
  van:{n:'Van',c:0xe8e8e8,max:24,acc:11,hp:150,price:1800,shop:'used'},
  moto:{n:'Moto Esportiva',c:0xd02030,max:48,acc:30,hp:70,price:4500,shop:'deal',moto:1},
  scooter:{n:'Scooter',c:0x3a7ad0,max:30,acc:18,hp:60,price:1800,shop:'deal',moto:1},
  boat:{n:'Lancha',c:0x2f8fff,max:30,acc:12,hp:120,price:9000,shop:'marina',boat:1},
  boat2:{n:'Lancha Esportiva',c:0xd02030,max:40,acc:18,hp:110,price:14500,shop:'marina',boat:1},
  plane:{n:'Monomotor',c:0xe8e8f0,max:70,acc:14,hp:150,price:35000,shop:'hangar',plane:1},
  tank:{n:'Tanque de Guerra',c:0x55604a,max:20,acc:8,hp:300},
  miltruck:{n:'Caminhão Militar',c:0x4a5540,max:24,acc:10,hp:200},
  dumptruck:{n:'Caminhão Basculante',c:0xd07020,max:22,acc:8,hp:200},
  harvester:{n:'Colheitadeira',c:0xd0a020,max:12,acc:4,hp:180},
  ambulance:{n:'Ambulância',c:0xf4f4f4,max:32,acc:18,hp:150},
  firetruck:{n:'Caminhão de Bombeiros',c:0xd02020,max:28,acc:14,hp:220},
  bus:{n:'Ônibus Urbano',c:0x2f6fd0,max:26,acc:9,hp:220},
  tractor:{n:'Trator',c:0xd0a020,max:14,acc:5,hp:150},
  jetski:{n:'Jet Ski',c:0x2fd0d0,max:46,acc:22,hp:60,boat:1,jetski:1}
});
const glassM=new THREE.MeshLambertMaterial({color:0x9fd0ee,transparent:true,opacity:.32,depthWrite:false});
function partM(list,parent,material,cast){const B=mkBuf();for(const q of list)addBox(B,q[4],q[5],q[6],q[0],q[1],q[2],q[3],4,4);const m=new THREE.Mesh(bufGeo(B),material);m.castShadow=!!cast&&!mobile;parent.add(m);return m}

/* ---------- carro com interior (bancos, painel, volante) e vidros translúcidos ---------- */
function makeCar2(c,police,id){
  const g=new THREE.Group(),K=[],GL=[],IN=[],sport=id==='sport',truck=id==='truck',hatch=id==='hatch',van=id==='van',old=id==='old',bus=id==='bus',tractor=id==='tractor'||id==='harvester';
  const L=bus?8.2:tractor?3.0:van||truck?4.8:hatch?3.8:old?4.2:4.4,cab=bus?6.6:van?3.3:truck?1.7:tractor?1.6:L*.44,cz=bus?-.4:van?-.2:truck?L*.2:tractor?L*.15:-L*.04;
  const body=police?0xf4f4f4:c,dark=police?0x15192a:body,A=(w,h,d,col,x,y,z)=>K.push([w,h,d,col,x,y,z]);
  const top=bus?2.35:tractor?2.0:van?1.95:1.5,bot=tractor?.55:.93,ch=top-bot,cy=(top+bot)/2,hw=bus?1.05:tractor?1.0:.92;
  A(2,.5,L,body,0,.62,0);A(1.96,.2,L*.3,body,0,.95,L*.33);
  A(2.04,.2,.14,0x222428,0,.5,L/2);A(2.04,.2,.14,0x222428,0,.5,-L/2);
  A(.5,.2,.08,0xfff4c0,-.68,.74,L/2+.02);A(.5,.2,.08,0xfff4c0,.68,.74,L/2+.02);A(1,.14,.06,0x111111,0,.6,L/2+.03);
  A(.5,.16,.08,0xcc1111,-.7,.76,-L/2-.02);A(.5,.16,.08,0xcc1111,.7,.76,-L/2-.02);
  for(const sx of[-1,1])for(const sz of[-1,1])A(.1,ch,.1,dark,sx*hw,cy,cz+sz*cab/2);
  A(1.96,.1,cab+.1,dark,0,top+.03,cz);A(1.96,.14,cab,body,0,bot-.02,cz);
  A(.14,.12,.2,body,-1.07,1.2,cz+cab*.4);A(.14,.12,.2,body,1.07,1.2,cz+cab*.4);
  const gy=cy+.02,gh2=ch-.16;
  GL.push([1.74,gh2,.05,0xffffff,0,gy,cz+cab/2],[1.74,gh2,.05,0xffffff,0,gy,cz-cab/2],[.05,gh2,cab-.2,0xffffff,-hw,gy,cz],[.05,gh2,cab-.2,0xffffff,hw,gy,cz]);
  IN.push([1.7,.05,cab,0x22222a,0,.72,cz],[1.7,.24,.45,0x1c1c22,0,1.02,cz+cab/2-.3],[.2,.08,.04,0x111111,0,top-.1,cz+cab/2-.12]);
  for(const sx of[-.45,.45])IN.push([.5,.14,.5,0x2a2a32,sx,.78,cz-.05],[.5,.5,.1,0x2a2a32,sx,1.02,cz-.34]);
  if(!truck)IN.push([1.7,.14,.5,0x2a2a32,0,.78,cz-cab*.3],[1.7,.5,.1,0x2a2a32,0,1.02,cz-cab*.45]);
  if(truck){A(1.9,.12,2.4,0x2a2a2e,0,.92,-L*.3);A(.1,.4,2.4,body,-.95,1.1,-L*.3);A(.1,.4,2.4,body,.95,1.1,-L*.3);A(1.9,.4,.1,body,0,1.1,-L/2+.05)}
  if(sport){A(1.8,.08,.5,0x111111,0,1.25,-L/2+.2);A(.1,.3,.1,0x111111,-.7,1.1,-L/2+.2);A(.1,.3,.1,0x111111,.7,1.1,-L/2+.2);A(.4,.02,L,0xffffff,0,.89,0)}
  if(police)A(2.02,.28,L*.46,0x15192a,0,.65,0);
  partM(K,g,hmat,true);partM(IN,g,hmat);partM(GL,g,glassM);
  g.wheel=new THREE.Group();g.wheel.position.set(.45,1.12,cz+cab/2-.55);g.wheel.rotation.x=-.45;
  partM([[.34,.04,.04,0x222222,0,.15,0],[.34,.04,.04,0x222222,0,-.15,0],[.04,.3,.04,0x222222,-.15,0,0],[.04,.3,.04,0x222222,.15,0,0],[.1,.1,.06,0x333333,0,0,0]],g.wheel,hmat);g.add(g.wheel);
  g.seat={x:.45,y:.85,z:cz-.12};
  if(police){g.red=mk(.5,.2,.4,0xff2020,-.4,top+.15,cz,g);g.blu=mk(.5,.2,.4,0x2050ff,.4,top+.15,cz,g)}
  g.door=new THREE.Group();g.door.position.set(hw+.06,.78,cz+cab*.3);g.add(g.door);mk(.05,.5,1.1,body,0,0,-.55,g.door);mk(.04,.06,.2,0x222222,0,.1,-1.0,g.door);
  mk(.5,.14,.03,0xf4f4f4,0,.5,L/2+.09,g);mk(.5,.14,.03,0xf4f4f4,0,.5,-L/2-.09,g);mk(.1,.1,.35,0x555555,-.6,.32,-L/2-.1,g);
  /* luzes funcionais: faróis, freio, ré e setas */
  const lM={head:new THREE.MeshBasicMaterial({color:0x6a6555}),brake:new THREE.MeshBasicMaterial({color:0x661414}),rev:new THREE.MeshBasicMaterial({color:0x555555}),ind:new THREE.MeshBasicMaterial({color:0xffa020})};
  const LM=(w,h,d,mt,x,y,z)=>{const q=new THREE.Mesh(BOX,mt);q.scale.set(w,h,d);q.position.set(x,y,z);q.frustumCulled=false;g.add(q);return q};
  g.lM=lM;
  g.lHead=[LM(.42,.17,.06,lM.head,-.66,.74,L/2+.07),LM(.42,.17,.06,lM.head,.66,.74,L/2+.07)];
  g.lBrake=[LM(.44,.15,.06,lM.brake,-.68,.76,-L/2-.07),LM(.44,.15,.06,lM.brake,.68,.76,-L/2-.07)];
  g.lRev=[LM(.16,.1,.06,lM.rev,0,.6,-L/2-.07)];
  g.lInd=[LM(.2,.1,.06,lM.ind,-.98,.74,L/2+.07),LM(.2,.1,.06,lM.ind,.98,.74,L/2+.07),LM(.2,.1,.06,lM.ind,-.98,.76,-L/2-.07),LM(.2,.1,.06,lM.ind,.98,.76,-L/2-.07)];
  g.wheels=[];
  for(const[x,z]of[[-1.05,L*.3],[1.05,L*.3],[-1.05,-L*.3],[1.05,-L*.3]]){const w=new THREE.Group();w.position.set(x,.42,z);w.add(new THREE.Mesh(WG,wm),new THREE.Mesh(RG,rimM));g.add(w);g.wheels.push(w)}
  scene.add(g);return g;
}
/* ---------- modelos GLB (Kenney Car Kit, CC0) para os carros ---------- */
const CAR_FILES={hatch:'hatchback-sports',sedan:'sedan',sport:'sedan-sports',truck:'truck',van:'van',old:'delivery',police:'police'};
const CAR_MODELS={},CAR_SIZE={},CAR_SCALE=1.45,CAR_GLB_BASE='assets/cars/';
const carGlbKey=(police,id)=>police||id==='police'?'police':(CAR_FILES[id]?id:null);
function measureCarGlb(key,root){
  const b=new THREE.Box3().setFromObject(root),s=CAR_SCALE;
  CAR_SIZE[key]={len:(b.max.z-b.min.z)*s,wid:(b.max.x-b.min.x)*s,hgt:(b.max.y-b.min.y)*s,cz:(b.max.z+b.min.z)*.5*s};
}
function makeCarGlb(police,id){
  const key=carGlbKey(police,id),src=key&&CAR_MODELS[key];if(!src)return null;
  const g=new THREE.Group(),s=CAR_SCALE,SZ=CAR_SIZE[key],len=SZ.len,wid=SZ.wid,hgt=SZ.hgt;
  const mdl=src.clone(true);mdl.scale.setScalar(s);g.add(mdl);g.glbKey=key;g.wheels=[];
  mdl.traverse(o=>{if(o.name&&o.name.indexOf('wheel')===0){o.rotation.order='YXZ';g.wheels.push(o)}});
  g.wheels.sort((a,b)=>(/front/.test(b.name)?1:0)-(/front/.test(a.name)?1:0));
  g.seat={x:.36,y:.85,z:SZ.cz-len*.04};
  g.wheel=new THREE.Group();g.wheel.position.set(.38,Math.max(.8,hgt*.66),SZ.cz+len*.1);g.wheel.rotation.x=-.5;
  g.wheel.add(new THREE.Mesh(new THREE.TorusGeometry(.15,.028,6,14),mat(0x1b1b20)));g.add(g.wheel);
  g.door=new THREE.Group();g.door.position.set(wid/2+.05,.78,SZ.cz+len*.14);g.add(g.door);
  /* luzes funcionais: faróis, freio, ré e setas */
  const lM={head:new THREE.MeshBasicMaterial({color:0x6a6555}),brake:new THREE.MeshBasicMaterial({color:0x661414}),rev:new THREE.MeshBasicMaterial({color:0x555555}),ind:new THREE.MeshBasicMaterial({color:0xffa020})};
  const LM=(w,h,d,mt,x,y,z)=>{const q=new THREE.Mesh(BOX,mt);q.scale.set(w,h,d);q.position.set(x,y,z);q.frustumCulled=false;g.add(q);return q};
  g.lM=lM;
  const fy=Math.max(.42,hgt*.35),fz=len/2+.02,bz=-len/2-.02,lx=wid*.25;
  g.lHead=[LM(.24,.10,.04,lM.head,-lx,fy,fz),LM(.24,.10,.04,lM.head,lx,fy,fz)];
  g.lBrake=[LM(.24,.09,.04,lM.brake,-lx,fy+.02,bz),LM(.24,.09,.04,lM.brake,lx,fy+.02,bz)];
  g.lRev=[LM(.12,.07,.04,lM.rev,0,fy-.03,bz)];
  g.lInd=[LM(.09,.07,.04,lM.ind,-wid*.42,fy+.02,fz),LM(.09,.07,.04,lM.ind,wid*.42,fy+.02,fz),LM(.09,.07,.04,lM.ind,-wid*.42,fy+.03,bz),LM(.09,.07,.04,lM.ind,wid*.42,fy+.03,bz)];
  if(police||id==='police'){g.red=mk(.42,.18,.34,0xff2020,-.32,hgt+.05,SZ.cz,g);g.blu=mk(.42,.18,.34,0x2050ff,.32,hgt+.05,SZ.cz,g)}
  scene.add(g);return g;
}
function makeCarModel(c,police,id){
  if(id==='tank'){const g=makeTankModel(police?0x4a5540:(c&&c.t?c.t.c:0x55604a),0x3d4538);g.seat={x:0,y:1.9,z:-.3};g.wheels=[];return g}
  if(id==='miltruck'||id==='dumptruck'){const g=makeMilTruckModel(police?0x3a4530:(c&&c.t?c.t.c:0x4a5540),0x5f6b52);g.seat={x:0,y:1.6,z:1.2};g.wheels=[];return g}
  return makeCarGlb(police,id)||makeCar2(c,police,id)
}
function upgradeCarsGlb(key){
  for(const c of cars){
    if(c.dead||!c.mesh||c.mesh.glbKey||carGlbKey(c.id==='police',c.id)!==key)continue;
    const nm=makeCarGlb(c.id==='police',c.id);if(!nm)continue;
    const old=c.mesh;nm.position.copy(old.position);nm.rotation.copy(old.rotation);nm.visible=old.visible;
    scene.remove(old);c.mesh=nm;
  }
}
function loadCarGlbs(){
  if(typeof THREE.GLTFLoader!=='function')return;
  const loader=new THREE.GLTFLoader();
  for(const key in CAR_FILES){
    loader.load(CAR_GLB_BASE+CAR_FILES[key]+'.glb',gltf=>{
      const root=gltf.scene;
      root.traverse(o=>{
        if(!o.isMesh)return;
        const m=o.material,map=m&&m.map;
        if(map)map.encoding=THREE.LinearEncoding;
        o.material=new THREE.MeshLambertMaterial({map:map||null,color:map?0xffffff:0xcccccc,side:m&&m.side?m.side:THREE.FrontSide});
        o.frustumCulled=false;o.castShadow=false;
      });
      CAR_MODELS[key]=root;measureCarGlb(key,root);upgradeCarsGlb(key);
    },undefined,()=>{});
  }
}
loadCarGlbs();
/* ---------- lanchas GLB (Kenney Watercraft Kit, CC0) ---------- */
const BOAT_FILES={boat:'boat-speed-e',boat2:'boat-speed-a'};
const BOAT_MODELS={},BOAT_SIZE={},BOAT_GLB_BASE='assets/boats/';
function measureBoatGlb(key,root,scale){
  const b=new THREE.Box3().setFromObject(root);
  BOAT_SIZE[key]={len:(b.max.z-b.min.z)*scale,wid:(b.max.x-b.min.x)*scale,hgt:(b.max.y-b.min.y)*scale,ymin:b.min.y*scale};
}
function makeBoatGlb(c,id){
  const key=id&&BOAT_MODELS[id]?id:(BOAT_MODELS.boat?'boat':null),src=key&&BOAT_MODELS[key];if(!src)return null;
  const SZ=BOAT_SIZE[key],g=new THREE.Group();g.rotation.order='YXZ';
  const mdl=src.clone(true);g.add(mdl);g.boatKey=key;
  g.seat={x:0,y:Math.max(.7,SZ.hgt*.34),z:-SZ.len*.06};
  g.wheel=new THREE.Group();g.wheel.position.set(0,Math.max(.85,SZ.hgt*.38),SZ.len*.03);g.wheel.rotation.x=-.5;
  g.wheel.add(new THREE.Mesh(new THREE.TorusGeometry(.16,.03,6,14),mat(0x1b1b20)));g.add(g.wheel);
  scene.add(g);return g;
}
function loadBoatGlbs(){
  if(typeof THREE.GLTFLoader!=='function')return;
  const loader=new THREE.GLTFLoader();
  for(const key in BOAT_FILES){
    loader.load(BOAT_GLB_BASE+BOAT_FILES[key]+'.glb',gltf=>{
      const root=gltf.scene;
      root.traverse(o=>{
        if(!o.isMesh)return;
        const m=o.material,map=m&&m.map;
        if(map)map.encoding=THREE.LinearEncoding;
        o.material=new THREE.MeshLambertMaterial({map:map||null,color:map?0xffffff:0xcccccc,side:m&&m.side?m.side:THREE.FrontSide});
        o.frustumCulled=false;o.castShadow=false;
      });
      const sc=key==='boat'?1.85:1.7;
      BOAT_MODELS[key]=root;root.scale.setScalar(sc);measureBoatGlb(key,root,1);
      for(const c of cars){if(c.t&&c.t.boat&&!c.dead&&c.mesh&&!c.mesh.boatKey&&(c.id===key||(key==='boat'&&c.id!=='boat2'))){const nm=makeBoatGlb(c,c.id);if(nm){nm.position.copy(c.mesh.position);nm.rotation.copy(c.mesh.rotation);scene.remove(c.mesh);c.mesh=nm}}}
    },undefined,()=>{});
  }
}
loadBoatGlbs();
/* ---------- moto e scooter com formas arredondadas (tanque, escapamento, garfos e farol) ---------- */
const MG=new THREE.CylinderGeometry(.38,.38,.16,12).rotateZ(Math.PI/2);
function makeMoto(c,sc){
  const g=new THREE.Group(),piv=new THREE.Group(),bd=new THREE.Group();g.rotation.order='YXZ';g.add(piv);piv.position.set(0,0,-.75);piv.add(bd);bd.position.set(0,0,.75);
  const R=sc?.3:.37,fz_=sc?1.05:1.25,bx=sc?-.98:-1.15,by=sc?.98:1.0;
  const tireG=new THREE.CylinderGeometry(R,R,.15,14).rotateZ(Math.PI/2),rimG=new THREE.CylinderGeometry(R*.5,R*.5,.17,10).rotateZ(Math.PI/2);
  g.bars=new THREE.Group();g.bars.position.set(0,by,fz_);bd.add(g.bars);
  const fw=new THREE.Group();fw.position.set(0,R-by,.03);fw.add(new THREE.Mesh(tireG,wm),new THREE.Mesh(rimG,rimM));g.bars.add(fw);
  const rw=new THREE.Group();rw.position.set(0,R-.06,bx);rw.add(new THREE.Mesh(tireG,wm),new THREE.Mesh(rimG,rimM));bd.add(rw);
  partM([[.055,.7,.055,0xb8bcc4,-.12,-.36,.02],[.055,.7,.055,0xb8bcc4,.12,-.36,.02]],g.bars,hmat,true);
  partM([[sc?.62:.74,.05,.05,0x1c1c22,0,.12,0],[.06,.06,.1,0x111111,-.36,.12,0],[.06,.06,.1,0x111111,.36,.12,0],[.2,.16,.14,0xfff4c0,0,.05,.15]],g.bars,hmat);
  if(sc){partM([[.56,.5,.05,0x9fd0ee,0,-.3,-.03]],g.bars,glassM);partM([[.05,.3,.05,0x222222,-.28,.32,-.05],[.05,.3,.05,0x222222,.28,.32,-.05],[.12,.08,.05,0x222222,-.3,.48,-.05],[.12,.08,.05,0x222222,.3,.48,-.05]],g.bars,hmat)}
  const body=sc?[
    [.34,.72,.2,c,0,.72,.7],[.3,.22,1.1,c,0,.52,.12],[.36,.26,.86,c,0,.74,-.62],[.32,.14,.62,0x1c1c22,0,.9,-.42],[.09,.09,.7,0x8a8f98,.2,.32,-.5],[.24,.18,.22,0xd02030,0,.76,-1.08],[.2,.04,.5,0x1c1c22,0,.48,.3]
  ]:[
    [.2,.22,1.1,0x222228,0,.56,0],[.3,.18,.72,0x1c1c22,0,.92,-.34],[.26,.2,.5,c,0,.88,-.78],[.3,.26,.5,c,0,.8,.55],[.1,.1,.62,0x7a8088,.22,.36,-.38],[.26,.14,.14,0xd02030,0,.86,-1.04],[.16,.05,.5,c,0,.98,.42]
  ];
  partM(body,bd,hmat,true);
  if(!sc){ball(.26,bd,c,0,.88,.12,.58,.44,.95);const eng=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.38,10).rotateZ(Math.PI/2),mat(0x555a62));eng.position.set(0,.48,.05);eng.castShadow=!mobile;bd.add(eng);const ex=new THREE.Mesh(new THREE.CylinderGeometry(.055,.07,.8,8).rotateX(Math.PI/2),mat(0x9aa0a8));ex.position.set(.21,.35,-.35);bd.add(ex)}
  g.wheels=[fw,rw];g.pivot=piv;g.seat={x:0,y:sc?.88:.84,z:-.28};scene.add(g);return g;
}
/* ---------- lancha (reserva em caixas; o modelo Kenney é usado quando disponível) ---------- */
function makeBoat2(c){
  const g=new THREE.Group();g.rotation.order='YXZ';
  partM([[1.9,.5,5.2,0xf2f2f2,0,.15,0],[1.4,.4,1.3,0xf2f2f2,0,.25,3],[.9,.35,1.1,c,0,.3,3.85],[1.7,.08,5.2,0x8a6a4a,0,.43,-.1],[.1,.3,5.2,c,-.97,.4,0],[.1,.3,5.2,c,.97,.4,0],[.3,.7,.3,0x222222,0,.35,-2.85],[1.1,.5,.4,0xdddddd,0,.75,1],[.5,.14,.5,0x2a2a32,0,.6,-.4],[.5,.5,.1,0x2a2a32,0,.85,-.7],[1.4,.14,.6,0x2a2a32,0,.6,-1.5]],g,hmat,true);
  partM([[1.2,.6,.05,0xffffff,0,1.05,.95]],g,glassM);
  g.wheel=new THREE.Group();g.wheel.position.set(0,.98,.62);g.wheel.rotation.x=-.5;partM([[.3,.04,.04,0x222222,0,.14,0],[.3,.04,.04,0x222222,0,-.14,0],[.04,.28,.04,0x222222,-.14,0,0],[.04,.28,.04,0x222222,.14,0,0]],g.wheel,hmat);g.add(g.wheel);
  g.seat={x:0,y:.62,z:-.35};scene.add(g);return g;
}
/* ---------- avião monomotor (modelo detalhado: fuselagem cilíndrica, cabine de vidro, trem fixo e hélice) ---------- */
const PG=new THREE.CylinderGeometry(.3,.3,.18,10).rotateZ(Math.PI/2);
function makePlane(c){
  const g=new THREE.Group();g.rotation.order='YXZ';
  const y0=1.15,col=c,accent=0xd02030;
  fz(.55,.86,4.6,g,col,0,y0,0,14);cz(.55,1.7,g,col,0,y0,3.15,14);
  fz(.88,.5,1.5,g,col,0,y0+.05,-3.0,12);
  fz(.58,.58,.45,g,accent,0,y0,3.55,14);
  m3(M3_DOME,0x7fc4ee,g,0,y0+.22,.25,1.25,.95,2.5,{trans:1,op:.5,flat:1});
  m3(M3_BOX,0x2a3440,g,0,y0+.28,1.35,.95,.5,.16);
  addWing(g,col,5.2,2.5,1.05,.55,.18,0,y0+.55,.15);
  addWing(g,accent,5.22,.36,.22,.22,.11,0,y0+.62,.1);
  addFin(g,col,1.8,1.6,.65,.95,.14,0,y0+.35,-2.45);
  addWing(g,col,2.0,1.15,.55,.5,.12,0,y0+.5,-2.75);
  m3(M3_BOX,accent,g,0,y0+.4,-2.95,1.7,.16,.7);
  /* trem de pouso fixo */
  g.wheels=[];const wgeo=new THREE.CylinderGeometry(.3,.3,.2,12).rotateZ(Math.PI/2);
  for(const [x,z,ay] of [[-1.55,1.0,y0-.05],[1.55,1.0,y0-.05],[0,2.75,y0-.15]]){
    m3(M3_BOX,0x555a62,g,x,(ay+.32)/2,z,.1,ay-.32+.2,.12);
    const w=new THREE.Mesh(wgeo,wm);w.position.set(x,.32,z);g.add(w);g.wheels.push(w);
    m3(new THREE.TorusGeometry(.27,.07,6,12).rotateY(Math.PI/2),col,g,x,.36,z,1,1,1,{ds:1});
  }
  /* hélice */
  g.prop=new THREE.Group();g.prop.position.set(0,y0,3.86);g.add(g.prop);
  const mb=new THREE.MeshLambertMaterial({color:0x222226});
  const b1=new THREE.Mesh(new THREE.BoxGeometry(.16,2.15,.07),mb),b2=new THREE.Mesh(new THREE.BoxGeometry(2.15,.16,.07),mb);b2.rotation.z=.35;
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.36,10).rotateX(Math.PI/2),mat(0xb8bcc4));hub.position.z=.08;
  g.prop.add(b1,b2,hub);
  g.seat={x:.38,y:y0-.2,z:.35};scene.add(g);return g;
}
function makeJetSki(c){const g=new THREE.Group();g.rotation.order='YXZ';partM([[1.1,.35,2.6,0x2fd0d0,0,.2,0],[.9,.2,1.6,0x2fd0d0,0,.45,-.2],[.6,.25,.9,0x2fd0d0,0,.35,1.0],[.2,.4,.2,0x222222,0,.55,.9],[.15,.15,.6,0x9fd0ee,0,.6,.2]],g,hmat,true);g.wheel=new THREE.Group();g.wheel.position.set(0,.55,.6);g.wheel.rotation.x=-.5;partM([[.22,.03,.03,0x222222,0,.1,0],[.22,.03,.03,0x222222,0,-.1,0]],g.wheel,hmat);g.add(g.wheel);g.seat={x:0,y:.5,z:-.2};scene.add(g);return g}
makeCar=function(c,police,id){const t=CARS[id];if(t&&t.jetski)return makeJetSki(c);if(t&&t.moto)return makeMoto(c,id==='scooter');if(t&&t.boat)return makeBoatGlb(c,id)||makeBoat2(c);if(t&&t.plane)return makePlane(c);return makeCarModel(c,police,id)};

/* ---------- piloto sentado (respira, acompanha o volante e inclina o tronco na curva) ---------- */
function sitPose(m,c){
  const t=performance.now()/60,st=c&&c.steer?clamp(c.steer,-1,1):0,sp=c?Math.abs(c.v||0):0;
  m.l1.rotation.x=m.l2.rotation.x=-1.35;m.l1.low.rotation.x=m.l2.low.rotation.x=1.45;
  m.a1.rotation.x=-1.15+Math.sin(t*.07)*.02;m.a2.rotation.x=-1.15-Math.sin(t*.07)*.02;
  m.a1.low.rotation.x=-.25+st*.18;m.a2.low.rotation.x=-.25+st*.18;
  m.body.position.y=Math.sin(t*.09)*.007*(sp<1?1:.45);
  m.body.rotation.z+=( -st*.07-(m.body.rotation.z||0))*Math.min(1,.12);
  m.body.rotation.y+=(st*.16-(m.body.rotation.y||0))*Math.min(1,.12);
}
function resetPose(m){if(!m)return;for(const l of[m.l1,m.l2,m.a1,m.a2,m.l1.low,m.l2.low,m.a1.low,m.a2.low])l.rotation.set(0,0,0);m.body.rotation.set(0,0,0);m.body.position.y=0}
const _updCam=updCam;
updCam=function(dt){
  const pp=camera.position.clone();
  _updCam(dt);
  const c=P.car;
  if(c&&!c.dead&&c.mesh.seat){
    const s=c.mesh.seat,h=c.h,co=Math.cos(h),si=Math.sin(h),wx=c.x+co*s.x+si*s.z,wz=c.z-si*s.x+co*s.z;
    if(fp){if(!paused)P.seatT=Math.min(1,P.seatT+dt/.55);if(c.mesh.door)c.mesh.door.rotation.y=0;const cp=Math.cos(look.pitch),ey=c.y+s.y+.72;camera.position.set(wx,ey,wz);camera.lookAt(wx-Math.sin(look.yaw)*cp,ey-Math.sin(look.pitch),wz-Math.cos(look.yaw)*cp)}
    else{
      P.mesh.visible=true;sitPose(P.mesh,c);
      const k=P.seatT<1?(P.seatT=Math.min(1,P.seatT+(paused?0:dt)/.55),P.seatT*P.seatT*(3-2*P.seatT)):1,F=P.seatFrom||{x:wx,y:c.y,z:wz};
      P.mesh.position.set(F.x+(wx-F.x)*k,F.y+(c.y+s.y-.68-F.y)*k,F.z+(wz-F.z)*k);
      const bend=Math.sin(k*Math.PI);
      if(k<1){const m=P.mesh;m.l1.rotation.x*=k;m.l2.rotation.x*=k;m.l1.low.rotation.x*=k;m.l2.low.rotation.x*=k;m.a1.rotation.x=-.65*bend-1.15*k;m.a2.rotation.x=-.65*bend-1.15*k;m.body.position.y=-.12*bend;}
      P.mesh.rotation.set(c.t.plane?-(c.pit||0):0,h,c.t.moto?(c.lean||0):(c.t.plane?(c.roll||0):0));
      if(c.mesh.door)c.mesh.door.rotation.y=P.seatT<1?-Math.sin(P.seatT*Math.PI)*1.15:0;
    }
    if(c.mesh.wheel)c.mesh.wheel.rotation.z=-(c.steer||0)*1.4;
  }
  if(P.camBlend>0){P.camBlend-=dt;camera.position.lerp(pp,clamp(P.camBlend/.5,0,1)*.85)}
};

/* ---------- moto: grau (Espaço) e queda em batida forte ---------- */
function throwRider(c,sp,back){
  const fx=Math.sin(c.h),fz=Math.cos(c.h);
  P.car=null;P.mesh.visible=true;P.x=c.x;P.z=c.z;P.y=c.y+1;P.vy=4+sp*.15;P.rag=1;P.kx=fx*sp*(back?-.3:.75);P.kz=fz*sp*(back?-.3:.75);
  hurtPlayer(Math.min(60,sp*1.6));c.kind='parked';c.v*=.2;c.fall=1;c.lean=1.45;nb(.3,.5,300,.7);say(back?'Você caiu da moto!':'Você foi arremessado!');
}
function updMoto(c,dt){
  tiltCalc(c,dt);
  const f=clamp((keys.KeyW?1:0)-(keys.KeyS?1:0)-tv.y,-1,1),s=c.steer,sp0=Math.abs(c.v);
  const want=keys.Space&&f>0&&c.v>7;c.wh=c.wh||0;c.wh+=((want?.75:0)-c.wh)*Math.min(1,3*dt);
  if(c.wh>.6){c.whT=(c.whT||0)+dt;if(c.whT>2.4){throwRider(c,6,true);return}}else c.whT=0;
  driveCar(c,dt,f,s*1.25,false,keys.ShiftLeft||keys.ShiftRight);if(P.car!==c)return;
  c.lean=(c.lean||0)+(clamp(-s*Math.min(sp0/18,1)*.6,-.6,.6)-(c.lean||0))*Math.min(1,6*dt);
  const m=c.mesh;m.position.set(c.x,c.y,c.z);m.rotation.set(-(c.pt||0),c.h,c.lean+(c.rl||0));m.pivot.rotation.x=-c.wh;m.bars.rotation.y=-s*.45;
  const r=c.v*dt/.38;for(const w of m.wheels)w.rotation.x+=r;
}
/* ---------- lancha ---------- */
function ejectWater(c,msg){if(P.car===c){P.car=null;P.mesh.visible=true;P.x=c.x+3;P.z=c.z;P.y=SEA-.8;P.vy=0;P.air=30}say(msg)}
function updBoat(c,dt){
  const m=c.mesh;
  if(c.sink){c.sink+=dt;c.y-=dt*1.2;m.rotation.z+=dt*.3;m.position.set(c.x,c.y,c.z);if(c.sink>6)removeCar(c);return}
  if(c.dead){c.dt=(c.dt||0)+dt;if(c.dt>6)removeCar(c);return}
  const pl=c.kind==='player',f=pl?clamp((keys.KeyW?1:0)-(keys.KeyS?1:0)-tv.y,-1,1):0,s=pl?c.steer:0,boost=pl&&(keys.ShiftLeft||keys.ShiftRight),mx=c.t.max*(boost?1.3:1);
  if(f>0)c.v+=f*c.t.acc*dt*(1-clamp(c.v/mx,0,1)*.8);else if(f<0)c.v+=f*c.t.acc*.7*dt;
  c.v-=c.v*(f?.15:.5)*dt;c.v=clamp(c.v,-6,mx);c.h-=s*dt*.9*clamp(c.v/6,-1,1);
  const ox=c.x,oz=c.z;c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;
  if(gh(c.x,c.z)>SEA-.4){c.x=ox;c.z=oz;c.v*=-.25}
  c.y=SEA+.05+Math.sin(performance.now()/500+c.x)*.06;
  m.position.set(c.x,c.y,c.z);m.rotation.set(-clamp(c.v*.006,0,.15),c.h,-s*clamp(c.v*.012,0,.3));
  if(pl){
    const far=farSea(c.x,c.z);
    if(far>780&&!c.w1){c.w1=1;say('Você está se afastando demais da ilha!')}
    if(far>900){c.hp-=dt*12;if(!c.w2){c.w2=1;say('O motor está falhando! Volte para a ilha!')}
      if(c.hp<=0){c.sink=.01;c.dead=1;c.kind='parked';ejectWater(c,'O barco quebrou e está afundando!');if(window.onVehicleLost)onVehicleLost(c)}}
  }
}
/* ---------- avião ---------- */
function planeCrash(c,why){
  if(c.dead)return;c.dead=1;c.dt=0;boom();c.mesh.traverse(q=>{if(q.isMesh)q.material=mat(0x1c1c1c)});
  if(P.car===c){P.car=null;P.mesh.visible=true;P.x=c.x;P.z=c.z;P.y=c.y;hurtPlayer(200);window.deathCause=why||'Morreu em um acidente aéreo'}
  if(window.onVehicleLost)onVehicleLost(c);
}
window.PLANE_INV=false;
function updPlane(c,dt){
  const m=c.mesh;
  if(c.sink){c.sink+=dt;c.y-=dt*2.2;m.position.set(c.x,c.y,c.z);if(c.sink>8)removeCar(c);return}
  if(c.dead){c.dt=(c.dt||0)+dt;m.position.set(c.x,c.y,c.z);if(c.dt>8)removeCar(c);return}
  const pl=c.kind==='player';c.thr=c.thr||0;c.pit=c.pit||0;c.roll=c.roll||0;c.vy=c.vy||0;c.v=c.v||0;
  const g0=gh(c.x,c.z),gw=Math.max(g0,SEA),air=c.y>gw+.4;
  if(pl&&!c.fail)c.thr=clamp(c.thr+((keys.KeyW?1:0)-(keys.KeyS?1:0))*dt*.45,0,1);else if(!pl)c.thr=0;
  if(c.fail)c.thr=Math.max(0,c.thr-dt*.5);
  /* analógico: X = inclinar/virar, Y = subir/descer (inversão opcional) */
  const rIn=pl?clamp((keys.KeyD?1:0)-(keys.KeyA?1:0)+tv.x,-1,1):0;
  const pIn=pl?clamp(((keys.Space||keys.ArrowUp)?1:0)-((keys.ShiftLeft||keys.ShiftRight||keys.ArrowDown)?1:0)+(PLANE_INV?tv.y:-tv.y),-1,1):0;
  /* empuxo, arrasto quadrático e gravidade ao longo da trajetória */
  const thrust=c.thr*22,drag=.0045*c.v*c.v*(1+Math.abs(c.roll)*.35),grav=9.8*Math.sin(c.pit)*(air?1:.3);
  const brake=!air?((pl&&keys.KeyS&&c.thr<.02)?9:.6):0;
  c.v=Math.max(0,c.v+(thrust-drag-grav-brake)*dt);
  /* arfagem: resposta proporcional à pressão dinâmica; auto-nivela com o analógico solto */
  const q=clamp(c.v/42,0,1.2);
  if(air){c.pit+=(pIn*.95*q-(c.pit-.03)*(.3*(1-Math.abs(pIn))))*dt*1.5;if(c.v<27)c.pit-=dt*(27-c.v)*.04}
  else if(c.v>36&&pIn>0)c.pit+=(pIn*.5-c.pit)*Math.min(1,1.5*dt);else c.pit+=(0-c.pit)*Math.min(1,5*dt);
  c.pit=clamp(c.pit,-.7,.62);
  /* rolamento -> curva coordenada */
  c.roll+=(rIn*.95-c.roll)*Math.min(1,2.2*dt);
  if(air)c.h-=(9.8*Math.tan(c.roll)/Math.max(c.v,25))*dt;
  else if(c.v>2)c.h-=rIn*dt*.7*clamp(c.v/12,0,1)*(c.v<35?1:.35);
  /* sustentação: v² e inclinação lateral; estol abaixo de ~27 m/s */
  const lift=clamp(c.v*c.v/(46*46),0,1.3)*Math.cos(c.roll);
  c.vy=(air||(c.v>36&&c.pit>.05))?Math.sin(c.pit)*c.v+(lift-1)*6-(c.fail?5:0):0;
  const cp=Math.cos(c.pit);c.x+=Math.sin(c.h)*cp*c.v*dt;c.z+=Math.cos(c.h)*cp*c.v*dt;c.y+=c.vy*dt;
  if(pl){
    const far=farSea(c.x,c.z);
    if(far>1150&&!c.w1){c.w1=1;say('Combustível baixo! Você está longe demais da ilha!')}
    if(far>1300&&!c.fail){c.fail=1;say('O motor falhou! O avião está caindo!')}
    if(c.y<60)for(const q2 of solidsAt(c.x,c.z))if(c.x>q2.x0-2&&c.x<q2.x1+2&&c.z>q2.z0-2&&c.z<q2.z1+2&&c.y<q2.h+1){planeCrash(c);return}
  }
  if(c.y<=gw+.02){
    if(g0<SEA){c.y=SEA;c.sink=.01;c.dead=1;c.kind='parked';ejectWater(c,'O avião caiu no mar!');hurtPlayer(15);if(window.onVehicleLost)onVehicleLost(c);return}
    if(air&&(c.vy<-9||c.pit<-.4||Math.abs(c.roll)>.45)){planeCrash(c);return}
    c.y=gw;c.vy=0;
  }
  m.position.set(c.x,c.y,c.z);m.rotation.set(-c.pit,c.h,c.roll);m.prop.rotation.z+=dt*(8+c.thr*50);
  for(const w of m.wheels)w.rotation.x+=c.v*dt/.3;
}
const _updCar=updCar;
function tiltCalc(c,dt){
  const out=Math.abs(c.x)>HALF-8||Math.abs(c.z)>HALF-8,f=2.2,s=Math.sin(c.h),co=Math.cos(c.h);let pitch=0,roll=0;
  if(out&&!c.dead){
    const hf=gh(c.x+s*f,c.z+co*f),hb=gh(c.x-s*f,c.z-co*f),hl=gh(c.x+co,c.z-s),hr=gh(c.x-co,c.z+s);
    pitch=Math.atan2(hf-hb,2*f);roll=Math.atan2(hl-hr,2);
    if(c.kind==='player'){c.v-=9.8*Math.sin(pitch)*dt;if(pitch>.75&&c.v>0)c.v*=Math.max(0,1-6*dt)}
    else if(c.kind==='parked'&&Math.abs(pitch)>.5)c.v-=9.8*Math.sin(pitch)*dt;
  }
  c.pt=(c.pt||0)+(pitch-(c.pt||0))*Math.min(1,8*dt);c.rl=(c.rl||0)+(roll-(c.rl||0))*Math.min(1,8*dt);
}
P.seatT=1;P.exitT=1;P.camBlend=0;
updCar=function(c,dt){
  const t=c.t;
  if(c.kind==='player')c.steer=clamp((keys.KeyD?1:0)-(keys.KeyA?1:0)+tv.x,-1,1);
  const lock=c.kind==='player'&&P.seatT<.5;
  if(lock)c.kind='parked';
  if(t.boat)updBoat(c,dt);
  else if(t.plane)updPlane(c,dt);
  else if(t.moto&&c.kind==='player'&&!c.dead)updMoto(c,dt);
  else{
    _updCar(c,dt);
    if(c.kind!=='traffic'&&c.kind!=='police'){
      tiltCalc(c,dt);const m=c.mesh;m.rotation.order='YXZ';
      if(t.moto){m.rotation.x=-(c.pt||0);m.rotation.z=(c.lean||0)+(c.rl||0)}else{m.rotation.x=-c.pt;m.rotation.z=c.rl}
    }
  }
  if(lock)c.kind='player';
};
const _enter=enterCar;
enterCar=function(c){
  if(c.fall){c.fall=0;c.lean=0;c.mesh.rotation.z=0}
  if(P.exitCar&&P.exitCar.mesh.door)P.exitCar.mesh.door.rotation.y=0;P.exitT=1;
  const from={x:P.x,y:P.y,z:P.z};_enter(c);P.seatT=0;P.seatFrom=from;P.camBlend=.5;
};
const _exit=exitCar;
exitCar=function(f){
  const c=P.car;if(c&&c.t.plane&&!f&&c.y>gh(c.x,c.z)+2){say('Não dá para sair em pleno voo!');return}
  let from=null;if(c&&c.mesh.seat){const s=c.mesh.seat,co=Math.cos(c.h),si=Math.sin(c.h);from={x:c.x+co*s.x+si*s.z,y:c.y+s.y-.68,z:c.z-si*s.x+co*s.z}}
  _exit(f);if(c&&c.t.moto)c.lean=0;
  if(c&&c.mesh.door)c.mesh.door.rotation.y=0;
  if(f)resetPose(P.mesh);
  if(from&&!f){P.exitT=0;P.exitFrom=from;P.exitCar=c;P.camBlend=.5}
};
const _up=updPlayer;
updPlayer=function(dt){
  _up(dt);
  if(P.exitT<1&&!P.car){
    P.exitT=Math.min(1,P.exitT+dt/.5);const k=P.exitT*P.exitT*(3-2*P.exitT),F=P.exitFrom;
    P.mesh.position.set(F.x+(P.x-F.x)*k,F.y+(P.y-F.y)*k,F.z+(P.z-F.z)*k);
    const m=P.mesh,bend=Math.sin(k*Math.PI);m.l1.rotation.x=-1.35*(1-k);m.l2.rotation.x=-1.35*(1-k);m.l1.low.rotation.x=1.45*(1-k);m.l2.low.rotation.x=1.45*(1-k);m.a1.rotation.x=-.7*bend;m.a2.rotation.x=-.7*bend;m.body.position.y=-.12*bend;
    const d=P.exitCar&&P.exitCar.mesh&&P.exitCar.mesh.door;if(d)d.rotation.y=-Math.sin(P.exitT*Math.PI)*1.15;
    if(P.exitT>=1&&d)d.rotation.y=0;
  }
};
/* ---------- veículos fixos: aviões na pista e lanchas na marina ---------- */
const FIXED=[];
function initFixed(){
  for(const p of AIRPORT.parking.slice(0,5))FIXED.push({id:'plane',x:p.x,z:p.z,h:p.h});
  if(window.MARINA)for(const b of MARINA.boats)FIXED.push({id:'boat',x:b.x,z:b.z,h:b.h});
}
let fixT=0;
HOOKS.push(dt=>{
  if((fixT-=dt)>0)return;fixT=3;
  for(const f of FIXED){
    if(dist2(f,P)<60||cars.some(c=>c.spot===f&&!c.dead&&!c.gone))continue;
    const c=spawnCar(f.id,f.x,f.z,f.h,'parked');c.spot=f;c.fixed=1;
  }
});
/* ---------- mar: afogamento e tubarão ---------- */
let shark=null;
const nearLand=()=>{for(let a=0;a<8;a++){const an=a*.785;for(const r of[35,70])if(gh(P.x+Math.cos(an)*r,P.z+Math.sin(an)*r)>SEA)return true}return false};
function makeShark(){const g=new THREE.Group();partM([[.9,.7,3.4,0x6a7a8a,0,0,0],[.6,.5,1,0x6a7a8a,0,0,2.1],[.25,.9,.6,0x556070,0,.5,-.1],[.16,1.1,.5,0x556070,0,.1,-1.9],[1.5,.1,.6,0x556070,0,-.2,.5]],g,hmat);scene.add(g);return g}
HOOKS.push(dt=>{
  const w=!P.car&&gh(P.x,P.z)<SEA,far=farSea(P.x,P.z),nl=w?nearLand():true;
  if(w&&!nl){P.air=(P.air??30)-dt;if(P.air<10&&!P.wa){P.wa=1;say('Você está se afogando! Volte para a ilha!')}if(P.air<=0){S.hp-=12*dt;window.deathCause='Morreu afogado'}}
  else{P.air=30;P.wa=0}
  if(w&&(far>650||(!nl&&far>380))&&!shark){shark={mesh:makeShark(),x:P.x+rnd(-45,45),z:P.z+rnd(-45,45),t:0,out:0};say('Algo está nadando em sua direção...')}
  if(shark){
    if(!w){if((shark.out+=dt)>6){scene.remove(shark.mesh);shark=null;return}}else shark.out=0;
    const dx=P.x-shark.x,dz=P.z-shark.z,d=Math.hypot(dx,dz)||1,sp=d>12?9:5;shark.t+=dt;
    shark.x+=dx/d*sp*dt;shark.z+=dz/d*sp*dt;shark.mesh.position.set(shark.x,SEA-.18+Math.sin(shark.t*3)*.05,shark.z);shark.mesh.rotation.y=Math.atan2(dx,dz);
    if(w&&d<2.4&&S.hp>0){S.hp=0;window.deathCause='Devorado por um tubarão';nb(.4,.6,200,.6)}
  }
  /* marolas ao nadar */
  rippleT-=dt;if(w&&!P.car&&rippleT<=0){rippleT=.45;makeRipple(P.x,P.z)}
  for(const r of ripples.slice()){r.t+=dt;const k=r.t/1.4;r.m.scale.setScalar(1+k*5);r.m.material.opacity=.5*(1-k);if(k>=1){scene.remove(r.m);ripples.splice(ripples.indexOf(r),1)}}
});

/* ---------- animação humana melhorada: andar, correr, pular, parado e nadar ---------- */
const ripples=[];let rippleT=0;
const rippleG=new THREE.RingGeometry(.35,.55,24).rotateX(-Math.PI/2);
function makeRipple(x,z){const m=new THREE.Mesh(rippleG,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}));m.position.set(x,SEA+.04,z);scene.add(m);ripples.push({m,t:0})}
animHuman=function(o,mv,dt){
  const m=o.mesh,tt=performance.now()/1000,lg=(r,v,k)=>r.x+=(v-r.x)*Math.min(1,dt*(k||13));
  o.swim=(o===P)&&!P.car&&gh(o.x,o.z)<SEA;
  if(o.swim){
    o.ph+=(mv>.5?4.4:1.3)*dt*2.2;const ph=o.ph;
    m.l1.rotation.x=Math.sin(ph*2)*.4;m.l2.rotation.x=-Math.sin(ph*2)*.4;m.l1.low.rotation.x=Math.sin(ph*2+.8)*.35+.2;m.l2.low.rotation.x=-Math.sin(ph*2+.8)*.35+.2;
    m.a1.rotation.x=ph;m.a2.rotation.x=ph+Math.PI;m.a1.low.rotation.x=m.a2.low.rotation.x=-.35;m.body.position.y=0;m.body.rotation.set(0,0,0);
    m.position.set(o.x,SEA-.5+Math.sin(tt*3)*.04,o.z);m.rotation.set(-1.3,o.h,Math.sin(ph)*.14);o._py=null;return;
  }
  /* transição suave de velocidade (parado <-> andar <-> correr) */
  if(o._mvs==null)o._mvs=mv;
  o._mvs+=(mv-o._mvs)*Math.min(1,dt*8);const mvS=o._mvs;
  o.gait=(o.gait||0)+(Math.min(1,mvS/1.5)-(o.gait||0))*(1-Math.exp(-dt*9));
  const a=o.gait,walk=clamp(mvS/4.6,0,1),run=clamp((mvS-4.6)/4.5,0,1);
  if(mvS>.05)o.ph+=dt*mvS*(1.62+.26*run);
  const s=Math.sin(o.ph)*a,c=Math.cos(o.ph)*a,amp=.62*walk+.5*run,k=1.25+.65*run;
  const l1=s*amp*1.35,l2=-s*amp*1.35;
  lg(m.l1,l1,18);lg(m.l2,l2,18);
  lg(m.l1.low,Math.max(0,l2)*k+run*.2+.04*a,18);lg(m.l2.low,Math.max(0,l1)*k+run*.2+.04*a,18);
  const armed=!!o.armed,idle=1-a,swA=-s*amp*(1.25+.35*run);
  /* braços opostos às pernas; armado aponta a arma; parado respira e olha em volta */
  if(armed){
    lg(m.a1,-.55+swA*.25+Math.sin(tt*1.9)*.03,12);lg(m.a2,-1.25+Math.sin(tt*2.3)*.035,15);
    lg(m.a1.low,-1.25,13);lg(m.a2.low,-.42+Math.sin(tt*1.6)*.02,15);
  }else{
    lg(m.a1,swA+Math.sin(tt*1.4)*.04*idle,13);lg(m.a2,-swA-Math.sin(tt*1.4+.6)*.04*idle,13);
    lg(m.a1.low,-.22-run*.9-Math.max(0,-s)*.5,15);lg(m.a2.low,-.22-run*.9-Math.max(0,s)*.5,15);
  }
  /* salto: encolhe as pernas ao subir e estica ao cair */
  if(o===P&&!P.car&&P.y>gh(P.x,P.z)+.35){
    const up=clamp(P.vy/6,-1,1);
    lg(m.l1,-.7-up*.25,16);lg(m.l2,.3-up*.15,16);lg(m.l1.low,1.1+up*.2,16);lg(m.l2.low,.55,16);
    lg(m.a1,up>0?-2.3:-1.2,11);if(!armed)lg(m.a2,up>0?-2.3:-1.5,11);
    lg(m.a1.low,-.4,13);lg(m.a2.low,-.4,13);
  }
  /* celular na mão */
  if(o.phone){m.a2.rotation.x=o.phone===2?-1.5:-2.3;m.a2.low.rotation.x=o.phone===2?-.1:-1.3;m.a1.rotation.x=Math.min(m.a1.rotation.x,.25)}
  /* tronco: inclinação, torção, respiração e balanço lateral */
  const lean=run*.2+clamp(mvS/12,0,1)*.05;
  m.body.rotation.x+=(lean-(m.body.rotation.x||0))*Math.min(1,dt*8);
  m.body.rotation.y+=((Math.sin(o.ph)*.16+Math.sin(tt*.65)*.03)*a-(m.body.rotation.y||0))*Math.min(1,dt*8);
  m.body.rotation.z+=((c*.045+.02*idle*Math.sin(tt*.9))-(m.body.rotation.z||0))*Math.min(1,dt*8);
  /* aterrissagem com leve agachamento */
  if(o===P&&!P.car){const gy=gh(o.x,o.z);if(o._py!=null&&o._py>o.y+.05&&P.vy<=0&&o.y<=gy+.02&&o._py-gy>.35)o.land=.16;o._py=o.y}
  if(o.land>0)o.land=Math.max(0,o.land-dt);
  const landOff=o.land>0?.09*Math.sin((o.land/.16)*Math.PI):0;
  m.body.position.y=Math.abs(Math.sin(o.ph))*(.03+.06*run)*a+Math.sin(tt*1.7)*.016*idle-landOff;
  m.position.set(o.x,o.y,o.z);m.rotation.set(0,o.h,0);
};
/* ---------- efeitos visuais de veículo: rodas que esterçam, luzes, suspensão ---------- */
function updCarFx(c,dt,t){
  const m=c.mesh;if(!m||c.dead||c.gone||!m.wheels)return;
  if(t.moto){const tgt=clamp(c.steer||0,-1,1);c._vst=(c._vst||0)+(tgt-(c._vst||0))*Math.min(1,8*dt);if(m.bars)m.bars.rotation.y=-(c._vst||0)*.45;return}
  let tgt=0;
  if(c.kind==='player')tgt=clamp(c.steer||0,-1,1);
  else{const dh=c.h-(c._ph0==null?c.h:c._ph0);c._ph0=c.h;tgt=clamp(dh*2.4,-.55,.55)}
  c._vst=(c._vst||0)+(tgt-(c._vst||0))*Math.min(1,6.5*dt);
  for(let i=0;i<m.wheels.length;i++)if(i<2)m.wheels[i].rotation.y=-(c._vst||0)*.48;
  if(!m.lM)return;
  const sp=Math.abs(c.v||0),gfxOn=(typeof window.GFX==='undefined'||window.GFX>=2);
  const nightOn=night>.42;
  for(const q of m.lHead){q.visible=gfxOn;q.material.color.setHex(nightOn?0xfff2c0:0x6a6555)}
  const br=!!c.brake||(c.kind==='player'&&(keys.Space||keys.KeyS)&&sp>1.2);
  for(const q of m.lBrake){q.visible=gfxOn;q.material.color.setHex(br?0xff2f2f:0x661414)}
  const rv=(c.v||0)<-.4;for(const q of m.lRev){q.visible=gfxOn&&rv;q.material.color.setHex(0xffffff)}
  const blink=(performance.now()/320|0)%2===0,ind=Math.abs(c._vst||0)>.32&&Math.abs(c.v||0)>.6;
  for(const q of m.lInd)q.visible=gfxOn&&blink&&ind;
  /* suspensão: pitch de aceleração/frenagem e roll em curva */
  const dv=((c.v||0)-(c._pv==null?c.v:c._pv))/Math.max(dt,.001);c._pv=c.v||0;
  const tp=clamp(dv*.0024,-.05,.05);
  c._ap=(c._ap||0)+(tp-(c._ap||0))*Math.min(1,dt*6);
  if(!t.plane&&!t.boat){m.rotation.order='YXZ';m.rotation.x=-(c.pt||0)-c._ap;m.rotation.z=(c.rl||0)-(c._vst||0)*clamp(sp/24,0,1)*.055}
  else if(t.boat)m.rotation.z=(c.mesh.rotation.z||0);
}
const _fxBase=updCar;
updCar=function(c,dt){_fxBase(c,dt);updCarFx(c,dt,c.t)};

/* ---------- veículos adicionais dirigíveis (ônibus, trator, jet ski) ----------
   Criados como estacionados e marcados como próprios para não serem removidos. */
try{
  const _sp=(id,x,z,h)=>{const c=spawnCar(id,x,z,h,'parked');if(c){c.own=1;if(c.mesh)c.mesh.rotation.y=h;return c}};
  _sp('bus',120,80,Math.PI/2);
  _sp('bus',-90,-60,0);
  _sp('tractor',-260,40,Math.PI);
  _sp('tractor',300,-120,Math.PI/2);
  _sp('jetski',985,-260,Math.PI/2);
  _sp('jetski',995,-285,Math.PI);
}catch(e){console.warn('spawn extra vehicles',e)}

try{
  const _sp2=(id,x,z,h)=>{const c=spawnCar(id,x,z,h,'parked');if(c){c.own=1;if(c.mesh)c.mesh.rotation.y=h;return c}};
  _sp2('dumptruck',-40,200,Math.PI/2);
  _sp2('dumptruck',60,-180,0);
  _sp2('harvester',780,120,Math.PI);
  _sp2('harvester',760,-80,Math.PI/2);
}catch(e){console.warn('spawn extra vehicles 2',e)}

try{
  const _sp3=(id,x,z,h)=>{const c=spawnCar(id,x,z,h,'parked');if(c){c.own=1;if(c.mesh)c.mesh.rotation.y=h;return c}};
  _sp3('ambulance',-80,120,Math.PI/2);
  _sp3('firetruck',-80,140,Math.PI/2);
  _sp3('ambulance',200,-100,0);
  _sp3('firetruck',220,-100,0);
}catch(e){console.warn('spawn extra vehicles 3',e)}

'use strict';
/* ---------- modelos 3D estilizados: jatos, aviões, helicópteros, tanques e caminhões militares ---------- */
/* Usados pela aviação, base militar, helicóptero policial e aeroporto. Formas com cilindros, cones e asas varridas. */
const M3_MATS=new Map(),M3_BOX=new THREE.BoxGeometry(1,1,1),M3_DOME=new THREE.SphereGeometry(.5,12,6,0,Math.PI*2,0,Math.PI/2);
function m3mat(c,side,transp,op){const k=c+'|'+(side?1:0)+'|'+(transp?1:0)+'|'+(op||0);let m=M3_MATS.get(k);if(!m){m=new THREE.MeshLambertMaterial({color:c,side:side?THREE.DoubleSide:THREE.FrontSide});if(transp){m.transparent=true;opacity:0;m.opacity=op||.55;m.depthWrite=false}M3_MATS.set(k,m)}return m}
function m3(geo,c,p,x,y,z,sx,sy,sz,opt){
  opt=opt||{};const m=new THREE.Mesh(geo,opt.flat?new THREE.MeshBasicMaterial({color:c,transparent:!!opt.trans,opacity:opt.trans?(opt.op||.8):1}):m3mat(c,opt.ds,opt.trans,opt.op));
  m.position.set(x||0,y||0,z||0);if(sx!=null)m.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);
  if(opt.rx)m.rotation.x=opt.rx;if(opt.ry)m.rotation.y=opt.ry;if(opt.rz)m.rotation.z=opt.rz;
  m.castShadow=!mobile&&!opt.flat&&!opt.trans;p.add(m);return m;
}
/* cilindro ao longo de Z: frente (+Z) com raio rF, traseira com raio rB */
function fz(rF,rB,len,p,c,x,y,z,seg){const g=new THREE.CylinderGeometry(rF,rB,len,seg||12);g.rotateX(Math.PI/2);return m3(g,c,p,x,y,z)}
/* cone ao longo de Z: ponta para +Z */
function cz(r,len,p,c,x,y,z,seg){const g=new THREE.ConeGeometry(r,len,seg||12);g.rotateX(Math.PI/2);return m3(g,c,p,x,y,z)}
/* cone ao longo de Z: ponta para -Z */
function czBack(r,len,p,c,x,y,z,seg){const g=new THREE.ConeGeometry(r,len,seg||12);g.rotateX(-Math.PI/2);return m3(g,c,p,x,y,z)}
function ball(r,p,c,x,y,z,sx,sy,sz,opt){const g=new THREE.SphereGeometry(r,12,8);return m3(g,c,p,x,y,z,sx==null?1:sx,sy==null?1:sy,sz==null?1:sz,opt)}
function wheelX(r,w,p,c,x,y,z){const g=new THREE.CylinderGeometry(r,r,w,12);g.rotateZ(Math.PI/2);return m3(g,c,p,x,y,z)}
/* prisma a partir de um polígono em XZ, extrudado em Y */
function prismGeo(pts,thick){
  const n=pts.length,pos=[],t=thick/2;
  const top=pts.map(q=>[q[0],t,q[1]]),bot=pts.map(q=>[q[0],-t,q[1]]);
  const tri=(a,b,c)=>pos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
  for(let i=1;i<n-1;i++){tri(top[0],top[i+1],top[i]);tri(bot[0],bot[i],bot[i+1])}
  for(let i=0;i<n;i++){const j=(i+1)%n;tri(top[i],top[j],bot[j]);tri(top[i],bot[j],bot[i])}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g;
}
/* asa varrida com os dois lados (span = meia envergadura) */
function wingGeo(span,c0,c1,sweep,thick){
  const le=c0/2,te=-c0/2,zL=le-sweep,zT=zL-c1;
  return prismGeo([[0,le],[span,zL],[span,zT],[0,te],[-span,zT],[-span,zL]],thick);
}
function addWing(p,c,span,c0,c1,sweep,thick,x,y,z,opt){return m3(wingGeo(span,c0,c1,sweep,thick),c,p,x||0,y||0,z||0,1,1,1,Object.assign({ds:1},opt))}
/* empena vertical: base em (x,y,z), cresce para +Y, varre para -Z */
function addFin(p,c,h,c0,c1,sweep,thick,x,y,z,tilt){
  const g=prismGeo([[0,c0/2],[h,c0/2-sweep],[h,c0/2-sweep-c1],[0,-c0/2]],thick);
  return m3(g,c,p,x,y,z,1,1,1,{ds:1,rz:Math.PI/2+(tilt||0)});
}
function jetLights(g,xs,ys,zs,extra){
  const tip=(mt,x,y,z,s)=>{const q=new THREE.Mesh(M3_BOX,mt);q.scale.set(s,s,s);q.position.set(x,y,z);g.add(q);return q};
  const R=new THREE.MeshBasicMaterial({color:0xff3030}),G=new THREE.MeshBasicMaterial({color:0x30ff60}),W=new THREE.MeshBasicMaterial({color:0xffffff});
  const l={r:[],g:[],w:[]};
  for(const q of xs)l.r.push(tip(R,-q,ys[0],zs[0],ys[1]));
  for(const q of xs)l.g.push(tip(G,q,ys[0],zs[0],ys[1]));
  l.w.push(tip(W,0,ys[2]||1,0,.4));if(extra)l.w.push(tip(W,0,0,zs[1],.36));
  g.lights=l;return l;
}

/* ---------- jato de caça (base militar e patrulha aérea) ---------- */
function makeFighterJet(col,accent){
  col=col||0x6a7660;accent=accent||0x3d4936;
  const g=new THREE.Group();g.rotation.order='YXZ';
  fz(.52,1.0,8.6,g,col,0,0,.2);cz(.52,2.3,g,col,0,0,5.55);
  /* cabine e nariz */
  ball(.16,g,0x151a20,0,.5,4.6,.9,.8,2.2);
  m3(M3_DOME,0x7fc4ee,g,0,.32,2.1,1.05,.8,2.9,{trans:1,op:.55,flat:1});
  ball(.12,g,0x0b0f14,0,.68,.6,1.2,.7,2.2);
  /* asas, canards e empenas */
  addWing(g,col,4.7,3.3,1.0,2.7,.16,0,-.08,-.7);
  addWing(g,accent,4.74,.55,.3,2.25,.12,0,-.02,-1.65);
  addWing(g,col,1.55,1.5,.5,.95,.12,0,0,3.35);
  addWing(g,col,2.6,1.8,.7,1.1,.12,0,.04,-3.75);
  addFin(g,col,2.35,2.1,.8,1.3,.13,-.86,.5,-2.95,.17);
  addFin(g,col,2.35,2.1,.8,1.3,.13,.86,.5,-2.95,-.17);
  /* entradas de ar e motores */
  m3(M3_BOX,accent,g,-.8,-.18,1.7,.42,.46,2.3);m3(M3_BOX,accent,g,.8,-.18,1.7,.42,.46,2.3);
  m3(M3_BOX,0x20252a,g,-.8,-.18,2.86,.36,.38,.06);m3(M3_BOX,0x20252a,g,.8,-.18,2.86,.36,.38,.06);
  fz(.4,.44,1.5,g,0x22262c,-.36,-.05,-4.5);fz(.4,.44,1.5,g,0x22262c,.36,-.05,-4.5);
  /* chama do pós-combustor (ligada em voo) */
  g.flames=[];
  for(const sx of[-.36,.36]){
    const fl=cz(.3,2.8,g,0xffb040,sx,-.05,-6.55,8);fl.material=new THREE.MeshBasicMaterial({color:0xffb040,transparent:true,opacity:.8});fl.visible=false;g.flames.push(fl);
  }
  /* mísseis sob as asas */
  for(const sx of[-2.7,2.7]){fz(.07,.07,1.8,g,0xf0f0f0,sx,-.24,-.4,6);cz(.07,.5,g,0xd02020,sx,-.24,.7,6)}
  /* trem de pouso */
  for(const [sx,z,r,y] of[[0,2.7,.3,-1.0],[-1.05,-.9,.34,-.95],[1.05,-.9,.34,-1.0]]){
    m3(M3_BOX,0x3a3f45,g,sx,y+.35,z,.1,.75,.1);wheelX(r,.18,g,0x15171a,sx,y-.08,z);
  }
  g.lights=jetLights(g,[4.7,2.6],[0,-.08,-.3],[-1.6,-4.6],0xffffff);
  g.kind3d='jet';scene.add(g);return g;
}

/* ---------- avião comercial / cargueiro militar / jato executivo ---------- */
function makeAirlinerModel(col,accent){
  col=col||0xf4f4f8;accent=accent||0x2f6fd0;
  const g=new THREE.Group();g.rotation.order='YXZ';
  fz(1.5,1.5,27,g,col,0,0,0,14);cz(1.5,4.4,g,col,0,0,15.7,14);czBack(1.5,4.8,g,col,0,.15,-15.9,14);
  fz(1.53,1.53,1.3,g,accent,0,.15,10.4,14);fz(1.53,1.53,1.0,g,accent,0,.15,-9.8,14);
  m3(M3_BOX,0x16222e,g,0,1.05,15.4,2.1,.5,1.3);
  for(const sx of[-1.48,1.48])m3(M3_BOX,0x2a3a52,g,sx,.4,-1.5,.06,.26,23);
  addWing(g,col,16.5,5.6,1.7,5.4,.32,0,-.9,-2.2);
  addFin(g,col,4.8,1.2,.5,.9,.18,-16.4,-.85,-2.9,.2);addFin(g,col,4.8,1.2,.5,.9,.18,16.4,-.85,-2.9,-.2);
  for(const sx of[-5.4,5.4,-9.6,9.6]){fz(.66,.66,3.6,g,0xdfe3ea,sx,-1.45,.6,12);cz(.66,.2,g,0x22262c,sx,-1.45,2.5,12);m3(M3_BOX,0x9aa2ae,g,sx,-.85,.6,.35,.5,2.2);m3(M3_BOX,g===null?col:accent,g,sx,-1.45,1.1,.7,.1,1.4)}
  addFin(g,col,5.4,5.4,2.0,3.5,.36,0,1.25,-11.4);
  addWing(g,col,6.2,3.0,1.1,.9,.2,0,1.35,-13.5);
  /* trem de pouso */
  m3(M3_BOX,0x555a62,g,0,-2,g,11,.12,1.2,.12);wheelX(.42,.24,g,0x15171a,0,-2.35,11);wheelX(.42,.24,g,0x15171a,0,-2.35,11.5);
  for(const sx of[-2.7,2.7]){m3(M3_BOX,0x555a62,g,sx,-2.1,-2.6,.14,1.4,.14);for(const dz of[-.35,.35])wheelX(.62,.4,g,0x15171a,sx+dz,-3.05,-2.6)}
  g.lights=jetLights(g,[16.6,6.2],[0,-.9,-.3],[-3.2,-15],0xffffff);g.kind3d='airliner';scene.add(g);return g;
}
function makeCargoModel(col,accent){
  col=col||0xd8d2b8;accent=accent||0xb8a02a;
  const g=new THREE.Group();g.rotation.order='YXZ';
  fz(1.95,1.7,27,g,col,0,0,0,14);cz(1.95,4.2,g,col,0,0,15.6,14);czBack(1.7,4.6,g,col,0,.75,-15.8,14);
  fz(1.98,1.98,1.4,g,accent,0,.2,9.4,14);
  m3(M3_BOX,0x16222e,g,0,1.35,15.4,2.6,.55,1.3);
  addWing(g,col,19.5,6.0,2.2,1.9,.42,0,1.9,-1.4);
  for(const sx of[-6.0,6.0,-10.4,10.4]){fz(.75,.75,4.2,g,0x707a72,sx,1.45,1.4,12);cz(.75,.2,g,0x22262c,sx,1.45,3.6,12);m3(M3_BOX,accent,g,sx,1.45,1.9,.95,.12,1.6);m3(M3_BOX,0x8a9490,g,sx,1.85,1.4,.3,.6,2.4)}
  addFin(g,col,5.8,6.2,2.2,4.0,.42,0,1.75,-11.4);
  addWing(g,col,6.6,3.2,1.2,1.0,.22,0,7.5,-13.5);
  for(const sx of[-4.4,4.4]){m3(M3_BOX,0x5b6458,g,sx,-2.15,-3.2,.16,1.2,.16);wheelX(.6,.38,g,0x15171a,sx,-2.8,-3.2)}
  m3(M3_BOX,0x555a62,g,0,-1.75,11,.12,1.1,.12);wheelX(.4,.22,g,0x15171a,0,-2.4,11);
  g.lights=jetLights(g,[19.6,10.4],[1.6,1.4,6.2],[-3.2,-15],0xffffff);g.kind3d='cargo';scene.add(g);return g;
}
function makeBizJetModel(col,accent){
  col=col||0xffffff;accent=accent||0xd02030;
  const g=new THREE.Group();g.rotation.order='YXZ';
  fz(.86,.96,12.4,g,col,0,0,0,12);cz(.86,2.7,g,col,0,0,7.55,12);czBack(.96,3.0,g,col,0,.2,-7.7,12);
  fz(.89,.89,.9,g,accent,0,.12,5.2,12);fz(.98,.98,.5,g,accent,0,.12,-5.4,12);
  m3(M3_BOX,0x16222e,g,0,.58,8.0,1.15,.28,.8);
  for(const sx of[-.84,.84])m3(M3_BOX,0x2a3a52,g,sx,.22,-.4,.05,.16,6.2);
  addWing(g,col,7.3,2.9,1.0,2.2,.16,0,-.2,-.9);
  addFin(g,col,.75,.9,.4,.5,.1,-7.25,-.17,-1.4,.25);addFin(g,col,.75,.9,.4,.5,.1,7.25,-.17,-1.4,-.25);
  for(const sx of[-.9,.9]){fz(.4,.42,2.5,g,0xa2a8b0,sx,.42,-5.4,10);m3(M3_BOX,0x22262c,g,sx,.42,-6.68,.65,.65,.08);m3(M3_BOX,col,g,sx,.2,-5.5,.2,.45,1.6)}
  addFin(g,col,3.1,3.0,1.1,2.0,.2,0,.75,-5.9);
  addWing(g,col,3.9,1.9,.8,.7,.14,0,3.82,-6.8);
  for(const [sx,z,r,y] of[[0,4.6,.26,-.95],[-.85,-1.2,.3,-.9],[.85,-1.2,.3,-.9]]){m3(M3_BOX,0x555a62,g,sx,y+.3,z,.1,.6,.1);wheelX(r,.18,g,0x15171a,sx,y-.07,z)}
  g.lights=jetLights(g,[7.3,3.9],[0,-.2,.5],[-2,-6.6],0xffffff);g.kind3d='biz';scene.add(g);return g;
}

/* ---------- helicóptero (TV, polícia e militar) ---------- */
function makeHeliModel(col,opt){
  opt=opt||{};col=col||0x2f6fd0;const accent=opt.accent==null?0xffffff:opt.accent;
  const g=new THREE.Group();g.rotation.order='YXZ';
  fz(.78,.62,3.4,g,col,0,0,.5,12);ball(.78,g,col,0,0,2.2,.96,.9,1.02);
  fz(.2,.5,5.2,g,col,0,.18,-4.1,10);addFin(g,col,2.0,1.8,.7,1.1,.14,0,.45,-6.5);
  addWing(g,col,1.1,.9,.4,.4,.12,0,.2,-6.2);
  ball(.16,g,0x7fc4ee,0,.2,2.7,.95,.9,1.5,{trans:1,op:.55,flat:1});
  for(const sx of[-.72,.72])m3(M3_BOX,0x1e2a36,g,sx,.25,1.4,.06,.45,1.2);
  m3(M3_BOX,accent,g,0,-.05,.3,1.62,.18,2.8);
  /* patins */
  for(const sx of[-.8,.8]){
    fz(.085,.085,4.2,g,0x2a2e36,sx,-1.12,.4,8);
    for(const z of[-.9,1.4])m3(new THREE.CylinderGeometry(.05,.05,1.1,6),0x2a2e36,g,sx,-.6,z,1,1,1,{rx:z>0?.25:-.25});
  }
  /* rotores */
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(.1,.13,.7,8),m3mat(0x2a2e36));mast.position.set(0,.95,.5);g.add(mast);
  const mkRotor=()=>{const r=new THREE.Group();r.position.set(0,1.3,.5);g.add(r);
    for(const rot of[0,Math.PI/2]){const b=new THREE.Mesh(M3_BOX,m3mat(0x22262a));b.scale.set(11.5,.06,.42);b.rotation.y=rot;r.add(b)}
    return r};
  const tailRotor=new THREE.Group();tailRotor.position.set(.26,.95,-6.5);g.add(tailRotor);
  for(const rot of[0,Math.PI/2]){const b=new THREE.Mesh(M3_BOX,m3mat(0x22262a));b.scale.set(.1,1.9,.28);b.rotation.x=rot;tailRotor.add(b)}
  g.rot=[mkRotor(),tailRotor];
  /* refletores, câmera e luzes */
  if(opt.cam){ball(.3,g,0x1e2228,0,-.75,1.8,1,1,1);m3(M3_BOX,0x111111,g,0,-.75,2.15,.24,.24,.14)}
  if(opt.police){m3(M3_BOX,0x181c26,g,0,.8,.5,.9,.25,.5);m3(M3_BOX,0xff3030,g,-.45,.98,.5,.35,.2,.4);m3(M3_BOX,0x3060ff,g,.45,.98,.5,.35,.2,.4)}
  g.lights=jetLights(g,[.95],[.2,-.2,-.3],[-6.6,2.2],0xffffff);
  g.kind3d='heli';scene.add(g);return g;
}

/* ---------- tanque de guerra ---------- */
function makeTankModel(col,accent){
  col=col||0x55604a;accent=accent||0x3d4538;
  const g=new THREE.Group();g.rotation.order='YXZ';
  for(const sx of[-1.18,1.18]){
    m3(M3_BOX,0x24281f,g,sx,.55,0,.72,.95,5.9);
    for(let i=0;i<5;i++)wheelX(.4,.2,g,0x3a4034,sx,.48,-2.2+i*1.1);
    m3(M3_BOX,accent,g,sx,.92,0,.76,.18,5.6);
  }
  m3(M3_BOX,col,g,0,1.25,-.1,2.5,.95,5.4);
  m3(M3_BOX,col,g,0,1.5,2.25,2.4,.5,1.2,{rx:-.62});
  m3(M3_BOX,accent,g,0,1.05,2.7,2.6,.3,.5);
  m3(new THREE.CylinderGeometry(.5,.5,1,12),col,g,0,2.05,-.35,1.95,.85,2.2);
  m3(new THREE.CylinderGeometry(.5,.5,1,10),accent,g,-.35,2.55,-.4,.55,.18,.55);
  fz(.12,.15,4.6,g,accent,0,2.15,2.6,10);m3(new THREE.CylinderGeometry(.5,.5,1,10),0x2a2e24,g,0,2.15,4.9,.4,.4,.12,{rx:Math.PI/2});
  m3(M3_BOX,0x2a2e24,g,.45,2.8,-.8,.14,.14,.9);m3(new THREE.CylinderGeometry(.03,.03,3,6),0x2a2e24,g,-.75,3.1,-1.8,1,1,1);
  for(const sx of[-1.28,1.28])m3(M3_BOX,accent,g,sx,1.45,-.4,.24,.5,1.6);
  g.kind3d='tank';scene.add(g);return g;
}

/* ---------- caminhão militar ---------- */
function makeMilTruckModel(col,accent){
  col=col||0x4a5540;accent=accent||0x5f6b52;
  const g=new THREE.Group();g.rotation.order='YXZ';
  m3(M3_BOX,0x343a2e,g,0,.85,0,2.5,.3,6.4);
  m3(M3_BOX,accent,g,0,2.0,2.0,2.4,1.7,2.0);
  m3(M3_BOX,0x2a3a48,g,0,2.4,3.02,2.0,.65,.08);
  m3(M3_BOX,accent,g,0,1.55,3.15,2.3,.7,1.2);
  m3(M3_BOX,0x9aa2a8,g,-1.3,.85,3.85,.5,.2,.1);m3(M3_BOX,0x9aa2a8,g,1.3,.85,3.85,.5,.2,.1);
  m3(M3_BOX,0x343a2e,g,0,1.25,-1.5,2.5,.6,4.6);
  const cover=new THREE.CylinderGeometry(.5,.5,1,12,1,false,0,Math.PI);cover.rotateX(Math.PI/2);
  m3(cover,0x68745c,g,0,1.55,-1.5,2.5,1.9,4.6,{ds:1});
  for(const sx of[-1.2,1.2])for(const z of[2.2,-1.7,-2.5])wheelX(.55,.34,g,0x15171a,sx,.55,z);
  g.kind3d='truck';scene.add(g);return g;
}

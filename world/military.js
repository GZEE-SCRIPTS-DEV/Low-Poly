'use strict';
/* ---------- Base militar fictícia Fort Lowliad (nordeste da ilha) ---------- */
/* Área restrita: invasão gera 5 estrelas, soldados e viaturas militares. */
const MILB={soldiers:[],alarmT:0,cars:[]};
{
  const M=mkBuf(),cx=717,cz=-350;
  const B=(w,h,d,x,y,z,c)=>addBox(M,x,y,z,w,h,d,c,8,8);
  /* pátio, pista, taxiway e estrada de acesso */
  B(288,.1,314,cx,.05,cz,0x6f7468);
  B(70,.06,12,538,.03,MIL.gateZ,0x3b3b40);
  B(210,.1,26,cx,.12,-462,0x2e2e33);
  B(210,.08,10,cx,.1,-436,0x45474c);
  for(let x=628;x<810;x+=22)B(12,.03,.5,x,.19,-462,0xf0f0f0);
  B(13,.04,20,cx-96,.15,-450,0xf0f0f0);B(13,.04,20,cx+96,.15,-450,0xf0f0f0);
  /* faixas de estacionamento */
  for(let i=0;i<6;i++)B(.35,.03,10,cx-70+i*28,.12,-414,0xe8e8e8);
  /* hangares */
  for(const [i,hx] of [[1,655],[2,745]]){
    B(46,16,34,hx,8,-350,0x6e7a62);B(49,1.2,37,hx,16.4,-350,0x4f5a48);
    B(40,12,.5,hx,6,-332.8,0x2a2e28);B(46,.8,1,hx,13,-332.5,0x8a8f7a);
    solids.push({x0:hx-23,x1:hx+23,z0:-367,z1:-333,h:16.5});
    rSign('HANGAR '+i,hx,12.2,-332.3,0,14,2.6,0x1c1f18,0xd8d0a0);
  }
  /* torre de controle */
  B(6,28,6,600,14,-250,0x9aa290);B(11,4.5,11,600,29.5,-250,0x4a6a7a);B(12,1,12,600,32.3,-250,0x6a7260);
  B(1.2,.2,1.2,600,33.2,-250,0xff4040);
  solids.push({x0:594,x1:606,z0:-256,z1:-244,h:33});
  /* torres de vigia nos cantos */
  for(const [tx,tz] of [[584,-202],[850,-202],[850,-496]]){
    for(const [ax,az] of [[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]])B(.45,9,.45,tx+ax,4.5,tz+az,0x3d4538);
    B(3.8,2.6,3.8,tx,10.2,tz,0x55604a);B(4.4,.5,4.4,tx,11.7,tz,0x3d4538);
    const lamp=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:0xfff2b0}));lamp.scale.set(.9,.5,.9);lamp.position.set(tx+.6,11.2,tz+.9);scene.add(lamp);
    solids.push({x0:tx-2,x1:tx+2,z0:tz-2,z1:tz+2,h:12});
  }
  /* tanques de combustível */
  for(let i=0;i<3;i++){const x=840,z=-474+i*24,m=new THREE.Mesh(CYL,mat(0xd8d8d0));m.scale.set(18,10,18);m.position.set(x,5,z);m.castShadow=!mobile;scene.add(m);
    const t=new THREE.Mesh(BOX,mat(0xb8a02a));t.scale.set(18.2,.8,18.2);t.position.set(x,10.2,z);scene.add(t);
    solids.push({x0:x-9,x1:x+9,z0:z-9,z1:z+9,h:10});}
  /* guarita e portão */
  B(3.6,3.2,3.6,579,1.6,-335,0x8a9078);B(4.4,.5,4.4,579,3.5,-335,0x4f5a48);
  solids.push({x0:577,x1:581,z0:-337,z1:-333,h:3.6});
  for(const gz of [MIL.gateZ-12.4,MIL.gateZ+12.4]){B(.5,4,.5,571,2,gz,0x3d4538);B(.5,.4,1.2,573.2,3.6,gz,0xd02020)}
  /* holofotes do pátio */
  for(const [lx,lz] of [[612,-400],[700,-300],[790,-400],[630,-236]]){
    B(.35,11,.35,lx,5.5,lz,0x3d4538);B(1.4,.5,1,lx,11.1,lz,0x2e332c);
    const lp=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:0xfff4c8}));lp.scale.set(1.1,.25,.8);lp.position.set(lx,10.9,lz-.4);scene.add(lp);
    solids.push({x0:lx-.5,x1:lx+.5,z0:lz-.5,z1:lz+.5,h:11});
  }
  bufMesh(M,imat,true);
  /* faixas de pista e luzes (instâncias) */
  const rl=[];for(let x=624;x<=812;x+=16)rl.push({p:[x,.32,-449],s:[.5,.4,.5]},{p:[x,.32,-475],s:[.5,.4,.5]});
  inst(new THREE.MeshBasicMaterial({color:0xffe070}),rl,false);

  /* jatos caças */
  function fighter(x,z,ry){
    const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;
    const add=(w,h,d,c,px,py,pz,rx,rz)=>{const m=new THREE.Mesh(BOX,mat(c));m.scale.set(w,h,d);m.position.set(px,py,pz);if(rx)m.rotation.x=rx;if(rz)m.rotation.z=rz;m.castShadow=!mobile;g.add(m);return m};
    add(2.1,1.2,10,0x6a7660,0,2.2,0);add(1.5,.5,3,0x6a7660,0,2.2,5.6);
    add(.9,.7,2.2,0x88b8d8,0,2.9,2.2);
    add(13,.22,3.6,0x5d6956,0,2.2,-1.4);add(4.6,.22,2.4,0x5d6956,0,2.2,-4.6);
    add(.22,2.4,2.6,0x5d6956,0,3.6,-4.8);add(.5,1.4,.5,0x5d6956,-1.6,2.9,-4.4);add(.5,1.4,.5,0x5d6956,1.6,2.9,-4.4);
    add(.6,.6,2.6,0x2a2e28,0,1.9,-4.9);
    const gl=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:0x7dffb0}));gl.scale.set(.3,.2,.3);gl.position.set(0,3.0,3.4);g.add(gl);
    scene.add(g);return g;
  }
  for(const [x,z] of [[648,-405],[696,-405],[744,-405]]){fighter(x,z,0);solids.push({x0:x-2.4,x1:x+2.4,z0:z-5.4,z1:z+4.8,h:3.6});}
  /* cargueiro militar */
  {
    const g=new THREE.Group();g.position.set(800,0,-318);g.rotation.y=Math.PI/2;
    const add=(w,h,d,c,px,py,pz)=>{const m=new THREE.Mesh(BOX,mat(c));m.scale.set(w,h,d);m.position.set(px,py,pz);m.castShadow=!mobile;g.add(m);return m};
    add(3.4,3.4,28,0x6a7660,0,3.4,0);add(2.6,1.4,9,0x6a7660,0,2.4,17.5);add(.4,6,5,0x6a7660,0,7.6,-12.4);
    add(34,.4,4.6,0x5d6956,0,5.8,-.5);add(11,.4,3,0x5d6956,0,6,-12.6);
    for(const sx of [-12,-6,6,12])add(1.6,1.6,3.6,0x2e332c,sx,4.6,1.8);
    for(const sx of [-1.2,1.2])for(const pz of [10,-9])add(1.1,1.1,4,0x151515,sx,1.4,pz);
    scene.add(g);solids.push({x0:797,x1:803,z0:-335,z1:-301,h:6});
  }
  /* helicóptero militar estacionado */
  {
    const g=new THREE.Group();g.position.set(790,0,-402);
    const add=(w,h,d,c,px,py,pz)=>{const m=new THREE.Mesh(BOX,mat(c));m.scale.set(w,h,d);m.position.set(px,py,pz);g.add(m);return m};
    add(2.4,2,4.6,0x5d6956,0,1.8,0);add(.5,.5,4.2,0x5d6956,0,2.2,-4.2);add(.16,1.4,.16,0x5d6956,0,3,-5.8);
    add(2.2,1.2,1.8,0x88b8d8,0,2.4,1.6);add(.12,1.1,.12,0x2e332c,0,3.2,0);
    const r1=add(10,.08,.5,0x2a2a2e,0,3.9,0),r2=add(.5,.08,10,0x2a2a2e,0,3.9,0);
    for(const sx of [-1,1])add(.25,.25,3,0x2e332c,sx,1.1,-.4);
    scene.add(g);solids.push({x0:788.4,x1:791.6,z0:-407,z1:-396,h:4});
  }
  /* tanques de guerra (veículos fictícios) */
  for(let i=0;i<4;i++){
    const x=636+i*13,z=-250;
    const g=new THREE.Group();g.position.set(x,0,z);
    const add=(w,h,d,c,px,py,pz)=>{const m=new THREE.Mesh(BOX,mat(c));m.scale.set(w,h,d);m.position.set(px,py,pz);m.castShadow=!mobile;g.add(m);return m};
    add(.8,.9,5.6,0x2a2e24,-1.5,.55,0);add(.8,.9,5.6,0x2a2e24,1.5,.55,0);
    add(4,1.2,5.2,0x55604a,0,1.5,0);add(2.6,1,2.8,0x4a5540,0,2.6,-.2);add(.32,.32,3.6,0x3d4538,0,2.7,2.2);
    add(.5,.5,.6,0x3d4538,0,2.7,-1.6);
    scene.add(g);solids.push({x0:x-2.2,x1:x+2.2,z0:z-2.9,z1:z+2.9,h:3.2});
  }
  /* caminhões militares */
  for(const [x,z,ry] of [[600,-236,0],[620,-236,0],[596,-300,Math.PI/2]]){
    const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;
    const add=(w,h,d,c,px,py,pz)=>{const m=new THREE.Mesh(BOX,mat(c));m.scale.set(w,h,d);m.position.set(px,py,pz);g.add(m);return m};
    add(2.4,1.5,2.2,0x5f6b52,0,1.9,2.4);add(2.2,.7,1.6,0x88a8c0,0,2.5,2.6);add(2.5,1.6,4.6,0x4a5540,0,1.8,-1.5);
    add(2.6,.3,6.4,0x3d4538,0,1,0);
    for(const sx of [-1.1,1.1])for(const pz of [2.2,-1.6])add(.5,.9,.9,0x151515,sx,.55,pz);
    scene.add(g);solids.push({x0:x-2.6,x1:x+2.6,z0:z-3.3,z1:z+3.3,h:2.8});
  }
  /* cerca perimetral com portão a oeste */
  const fp=[],fr=[];
  const fence=(ax,az,bx,bz,gateZ)=>{
    const len=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.round(len/7)),ux=(bx-ax)/len,uz=(bz-az)/len;
    for(let k=0;k<=n;k++){const x=ax+ux*len*k/n,z=az+uz*len*k/n;
      if(gateZ!=null&&Math.abs(z-gateZ)<13)continue;
      fp.push({p:[x,1.5,z],s:[.22,3,.22],c:0x555a50});}
    for(const y of [.7,1.6,2.5]){
      if(gateZ!=null){fr.push({p:[ax,y,(az+gateZ-13)/2],s:[.12,.1,Math.abs(gateZ-13-az)],c:0x9a9e8a},{p:[ax,y,(bz+gateZ+13)/2],s:[.12,.1,Math.abs(bz-(gateZ+13))],c:0x9a9e8a});}
      else if(az===bz)fr.push({p:[(ax+bx)/2,y,az],s:[Math.abs(bx-ax),.1,.12],c:0x9a9e8a});
      else fr.push({p:[ax,y,(az+bz)/2],s:[.12,.1,Math.abs(bz-az)],c:0x9a9e8a});
    }
    if(gateZ!=null){
      solids.push({x0:ax-.35,x1:ax+.35,z0:az,z1:gateZ-13,h:3},{x0:ax-.35,x1:ax+.35,z0:gateZ+13,z1:bz,h:3});
    }else if(az===bz)solids.push({x0:Math.min(ax,bx),x1:Math.max(ax,bx),z0:az-.35,z1:az+.35,h:3});
    else solids.push({x0:ax-.35,x1:ax+.35,z0:Math.min(az,bz),z1:Math.max(az,bz),h:3});
  };
  fence(MIL.x0,MIL.z0,MIL.x1,MIL.z0);fence(MIL.x0,MIL.z1,MIL.x1,MIL.z1);
  fence(MIL.x0,MIL.z0,MIL.x0,MIL.z1,MIL.gateZ);fence(MIL.x1,MIL.z0,MIL.x1,MIL.z1);
  inst(mat(0xffffff),fp,false);inst(mat(0xffffff),fr,false);
  /* placas de aviso */
  rSign('FORT LOWLIAD',571,6.2,MIL.gateZ-11,Math.PI/2*3,16,3,0x1c1f18,0xd8d0a0);
  rSign('ÁREA MILITAR RESTRITA · PROIBIDA A ENTRADA',571,3.4,MIL.gateZ-11,Math.PI/2*3,16,2.2,0xb8a02a,0x151515);
  for(const [sx,sz,ry] of [[600,-330,0],[720,-300,0],[840,-300,Math.PI/2]])rSign('PROIBIDO PASSAR',sx,2.8,sz,ry,8,1.6,0xb8a02a,0x151515);
}

function spawnSoldier(x,z){
  const o=spawnCop(x,z,0);o.hp=110;o.leave=-1e9;o.military=1;o.cd=rnd(.4,1.2);
  scene.remove(o.mesh);
  o.mesh=makeHuman({shirt:0x4a5a3a,pants:0x34402e,hat:4,skin:pick(SKIN)});
  holdWeapon(o.mesh,'rifle');o.mesh.gun.visible=true;
  MILB.soldiers.push(o);return o;
}
/* guarnição fixa do portão (criada no primeiro quadro, depois de main.js) */
let milSpawned=false;
function milInit(){
  if(milSpawned)return;milSpawned=true;
  spawnSoldier(576.5,MIL.gateZ-16);spawnSoldier(576.5,MIL.gateZ+16);spawnSoldier(586,MIL.gateZ+3);
}
/* resposta à invasão: soldados e viaturas militares */
function milRespond(){
  const n=Math.min(5,MILB.soldiers.filter(s=>cops.includes(s)&&!s.dead).length);
  for(let i=n;i<6;i++)spawnSoldier(576,MIL.gateZ-6+i*3);
  const c=spawnCar('truck',588,MIL.gateZ-4,Math.PI/2,'police',0x4a5a3a);
  c.v=0;c.military=1;
  const c2=spawnCar('truck',588,MIL.gateZ+4,-Math.PI/2,'police',0x4a5a3a);
  c2.v=0;c2.military=1;MILB.cars.push(c,c2);
}
let milArmed=false;
window.MILB=MILB;
function milHook(dt){
  if(!milSpawned)milInit();
  if(!started||paused||(typeof CINE!=='undefined'&&CINE))return;
  const inside=P.x>MIL.ix0&&P.x<MIL.ix1&&P.z>MIL.iz0&&P.z<MIL.iz1;
  if(inside){
    MILB.alarmT-=dt;
    if(S.wanted<5&&MILB.alarmT<=0){
      MILB.alarmT=2.5;applyCrime(5,'Invasão de área militar restrita');
      say('ÁREA MILITAR RESTRITA! Você foi flagrado.');beep(900,.25,'square',.06);
      if(!milArmed){milArmed=true;milRespond()}
    }
  }else if(!inside&&S.wanted>=5){/* mantém a resposta ativa enquanto procurado */}
  if(S.wanted<3&&milArmed)milArmed=false;
}
if(typeof HOOKS!=='undefined')HOOKS.push(milHook);else window.addEventListener('load',()=>HOOKS.push(milHook));

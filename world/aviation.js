'use strict';
/* ---------- aviação: aeronaves no pátio, tráfego aéreo NPC, trem retrátil e câmera de asa ---------- */
/* --- aeronaves estáticas no pátio do aeroporto + caminhões de bagagem --- */
{
  const B=mkBuf();
  const AB=(w,h,d,c,x,y,z)=>addBox(B,x,y,z,w,h,d,c,8,8);
  /* jato comercial estacionado (modelo detalhado) */
  {const g=makeAirlinerModel(0xf4f4f8,0x2f6fd0);g.position.set(-62,3.68,686);solids.push({x0:-79,x1:-45,z0:669,z1:703,h:7.2})}
  /* jato executivo */
  {const g=makeBizJetModel(0xffffff,0xd02030);g.position.set(-136,1.3,686);solids.push({x0:-144,x1:-128,z0:679,z1:694,h:5})}
  /* faixa de bagagem e caminhões de bagagem */
  AB(2.4,1.6,1.2,0x777c84,-59.4,1.0,699.4);
  for(const [x,z] of [[-22,662],[6,668],[-100,678]]){
    AB(2,1.5,2,0xe0c040,x,1.4,z+1.4);AB(1.7,.7,1.2,0x334,x,1.9,z+1.8);
    AB(2.2,.35,3.2,0x9a9ea6,x,1.05,z-.8);for(const sx of [-.9,.9])AB(.4,.6,.6,0x151515,x+sx,.5,z+1.3);
  }
  bufMesh(B,imat,true);
}

/* --- modelos de aeronaves NPC --- */
const aviRed=new THREE.MeshBasicMaterial({color:0xff3030}),aviGreen=new THREE.MeshBasicMaterial({color:0x30ff60}),aviWhite=new THREE.MeshBasicMaterial({color:0xffffff});
function aviPart(list,parent){const B=mkBuf();for(const q of list)addBox(B,q[4],q[5],q[6],q[0],q[1],q[2],q[3],4,4);const m=new THREE.Mesh(bufGeo(B),hmat);m.castShadow=!mobile;parent.add(m);return m}
function makeNPCPlane(kind){
  if(kind==='airliner')return makeAirlinerModel(0xf4f4f8,0x2f6fd0);
  if(kind==='cargo')return makeCargoModel(0xd8d2b8,0xb8a02a);
  if(kind==='jet')return makeFighterJet(0x6a7660,0x3d4936);
  return makeBizJetModel(0xffffff,0xd02030);
}
function makeTVHeli(){return makeHeliModel(0x2f6fd0,{accent:0xffffff,cam:1});}
/* --- tráfego aéreo NPC --- */
const NPC_AIR=[
  {kind:'airliner',mesh:makeNPCPlane('airliner'),mode:'ellipse',cx:-120,cz:80,rx:760,rz:440,alt:128,w:.038,ph:0},
  {kind:'cargo',mesh:makeNPCPlane('cargo'),mode:'line',x0:-1500,z0:-420,x1:1150,z1:620,alt:148,sp:52,s:0},
  {kind:'biz',mesh:makeNPCPlane('biz'),mode:'ellipse',cx:150,cz:-60,rx:520,rz:300,alt:172,w:-.055,ph:2.1},
  {kind:'heli',mesh:makeTVHeli(),mode:'ellipse',cx:0,cz:0,rx:230,rz:190,alt:96,w:.085,ph:0},
  {kind:'jet',mesh:makeNPCPlane('jet'),mode:'ellipse',cx:-120,cz:-60,rx:760,rz:460,alt:152,w:.054,ph:3.6},
  {kind:'jet',mesh:makeNPCPlane('jet'),mode:'ellipse',cx:-120,cz:-60,rx:760,rz:460,alt:152,w:.054,ph:3.6+.035}
];
for(const a of NPC_AIR){
  if(a.mode==='line'){const dx=a.x1-a.x0,dz=a.z1-a.z0;a.len=Math.hypot(dx,dz);a.ux=dx/a.len;a.uz=dz/a.len}
}
function aviTick(dt){
  const strobe=(performance.now()%1300)<95;
  for(const a of NPC_AIR){
    const g=a.mesh;let x,z,y=a.alt,roll=0;
    if(a.mode==='ellipse'){
      a.ph+=a.w*dt;
      const dx=-Math.sin(a.ph)*a.rx*Math.sign(a.w),dz=Math.cos(a.ph)*a.rz*Math.sign(a.w);
      x=a.cx+Math.cos(a.ph)*a.rx;z=a.cz+Math.sin(a.ph)*a.rz;
      g.rotation.set(-.03,a.w>0?Math.atan2(dx,dz):Math.atan2(dx,dz),-Math.sign(a.w)*.16);roll=0;
      if(a.kind==='heli'){g.rotation.set(0,a.ph*Math.sign(a.w)+Math.PI,0);for(const r of g.rot)r.rotation.y+=dt*26;y=a.alt+Math.sin(a.ph*3)*4}
      else y=a.alt+Math.sin(a.ph*2.3)*3;
    }else{
      a.s+=a.sp*dt;const total=a.len*2;if(a.s>total)a.s-=total;
      if(a.s<a.len){x=a.x0+a.ux*a.s;z=a.z0+a.uz*a.s;g.rotation.set(-.02,Math.atan2(a.ux,a.uz),0)}
      else{const s=a.s-a.len;x=a.x1-a.ux*s;z=a.z1-a.uz*s;g.rotation.set(-.02,Math.atan2(-a.ux,-a.uz),0)}
    }
    g.position.set(x,y,z);
    if(g.flames)for(const f of g.flames){f.visible=true;f.scale.set(1,.85+((performance.now()/70|0)%2)*.3,1)}
    if(g.lights){
      for(const l of g.lights.w)l.visible=strobe;
      for(const l of g.lights.r)l.visible=Math.sin(performance.now()/420+a.ph)>.2;
      for(const l of g.lights.g)l.visible=true;
    }
  }
}

/* --- trem de pouso retrátil e câmera de asa no avião do jogador --- */
function gearTick(dt){
  const c=P.car;if(!c||!c.t.plane||!c.mesh||!c.mesh.wheels||!c.mesh.wheels.length)return;
  const m=c.mesh;if(!m._g0)m._g0=m.wheels.map(w=>({x:w.position.x,y:w.position.y,z:w.position.z}));
  const alt=c.y-Math.max(0,gh(c.x,c.z)),want=alt>7?1:0;
  c.gearUp=(c.gearUp||0)+(want-(c.gearUp||0))*Math.min(1,dt*2.2);
  const k=clamp(c.gearUp,0,1);
  m.wheels.forEach((w,i)=>{const o=m._g0[i];w.position.set(o.x*(1-k*.72),o.y+k*.26,o.z-k*.1);w.rotation.z=k*Math.PI*.5;w.scale.setScalar(Math.max(.06,1-k*.95));w.visible=k<.97});
}
const _uwAvi=updWorld;
updWorld=function(dt){_uwAvi(dt);aviTick(dt);gearTick(dt)};
const _ucAvi=updCam;
updCam=function(dt){
  _ucAvi(dt);
  const c=P.car;
  if(started&&c&&c.t.plane&&!c.dead&&c.camMode===1&&!fp){
    const h=c.h,sx=Math.sin(h),cz=Math.cos(h),rx=Math.cos(h),rz=-Math.sin(h);
    camera.position.set(c.x+rx*3.4+sx*.6,c.y+1.5,c.z+rz*3.4+cz*.6);
    camera.lookAt(c.x+sx*25,c.y+1.0,c.z+cz*25);
  }
};
addEventListener('keydown',e=>{
  if(e.code!=='KeyC'||!started||paused||(typeof CINE!=='undefined'&&CINE))return;
  const c=P.car;if(!c||!c.t.plane||c.dead)return;
  c.camMode=c.camMode?0:1;say(c.camMode?'Câmera: asa do avião':'Câmera: padrão');
});
window.NPC_AIR=NPC_AIR;

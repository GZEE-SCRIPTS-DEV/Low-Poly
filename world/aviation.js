'use strict';
/* ---------- aviação: aeronaves no pátio, tráfego aéreo NPC, trem retrátil e câmera de asa ---------- */
/* --- aeronaves estáticas no pátio do aeroporto + caminhões de bagagem --- */
{
  const B=mkBuf();
  const AB=(w,h,d,c,x,y,z)=>addBox(B,x,y,z,w,h,d,c,8,8);
  /* jato comercial estacionado */
  {
    const cx=-62,cz=688;
    AB(2.6,2.6,30,0xf2f2f6,cx,4.0,cz);AB(2.2,2.0,3.2,0xf2f2f6,cx,3.9,cz+16.2);AB(1.9,1.7,2,0x2f6fd0,cx,3.9,cz+17.8);
    AB(.4,4.4,3.4,0xf2f2f6,cx,6.6,cz-14.6);AB(12,.4,3,0xf2f2f6,cx,7.0,cz-14.6);
    AB(30,.45,4.6,0xe8e8ee,cx,3.6,cz-.4);AB(30,.2,1.2,0x2f6fd0,cx,3.85,cz-.4);
    AB(8,.45,2.6,0xe8e8ee,cx,3.6,cz-12.6);
    for(const sx of [-12,-6,6,12])AB(1.5,1.4,3.4,0x3a3f4a,cx,3.0,cz+.4+sx*0+0),AB(1.5,1.4,3.4,0x2a2e36,cx+sx,2.9,cz+1.0);
    for(const sx of [-3.4,3.4])AB(1.2,1.2,4,0x151515,cx+sx,1.4,cz+9);
    AB(1.6,1.6,1.6,0x151515,cx,1.2,cz-11.4);
    /* faixa de bagagem */
    AB(2.4,1.6,1.2,0x777c84,cx+2.6,1.0,cz+13.4);
  }
  /* jato executivo */
  {
    const cx=-136,cz=686;
    AB(1.9,1.9,14,0xffffff,cx,3.0,cz);AB(1.6,1.5,2.4,0xffffff,cx,2.9,cz+8);AB(1.2,1.1,1.2,0x15171c,cx,2.9,cz+9);
    AB(15,.35,3.2,0xffffff,cx,2.8,cz-.3);AB(15,.18,.8,0xd02030,cx,2.95,cz-.3);
    AB(.3,3.2,2.2,0xffffff,cx,4.8,cz-6.8);AB(6,.3,1.6,0xffffff,cx,6.2,cz-6.8);
    for(const sx of [-1.6,1.6])AB(.9,.9,2.2,0x2a2e36,cx+sx,3.3,cz-6.4);
    for(const sx of [-1,1])for(const pz of [4.2,-4])AB(.7,.7,1.6,0x151515,cx+sx*.9,1.1,cz+pz);
  }
  /* caminhões de bagagem */
  for(const [x,z] of [[-22,662],[6,668],[-100,678]]){
    AB(2,1.5,2,0xe0c040,x,1.4,z+1.4);AB(1.7,.7,1.2,0x334,x,1.9,z+1.8);
    AB(2.2,.35,3.2,0x9a9ea6,x,1.05,z-.8);for(const sx of [-.9,.9])AB(.4,.6,.6,0x151515,x+sx,.5,z+1.3);
  }
  bufMesh(B,imat,true);
  solids.push({x0:-78,x1:-46,z0:684,z1:692,h:7},{x0:-144,x1:-128,z0:683,z1:689,h:5});
}

/* --- modelos de aeronaves NPC --- */
const aviRed=new THREE.MeshBasicMaterial({color:0xff3030}),aviGreen=new THREE.MeshBasicMaterial({color:0x30ff60}),aviWhite=new THREE.MeshBasicMaterial({color:0xffffff});
function aviPart(list,parent){const B=mkBuf();for(const q of list)addBox(B,q[4],q[5],q[6],q[0],q[1],q[2],q[3],4,4);const m=new THREE.Mesh(bufGeo(B),hmat);m.castShadow=!mobile;parent.add(m);return m}
function makeNPCPlane(kind){
  const g=new THREE.Group();g.rotation.order='YXZ';const K=[],W=[],C=[],R=[],G=[];
  const A=(w,h,d,c,x,y,z)=>K.push([w,h,d,c,x,y,z]);
  if(kind==='airliner'){
    A(2.6,2.6,30,0xf4f4f8,0,2,0);A(2.4,2.2,3.4,0xf4f4f8,0,1.9,16.6);A(1.9,1.6,1.4,0x2f6fd0,0,1.9,16.6);
    K.push([30,.45,4.8,0xe8e8ee,0,1.2,-.4],[30,.18,1.2,0x2f6fd0,0,1.45,-.4],[9,.45,2.6,0xe8e8ee,0,1.4,-12.8]);
    A(.4,4.6,3.6,0xf4f4f8,0,4.8,-14.8);A(10,.4,2.8,0xf4f4f8,0,5.1,-14.8);
    A(.9,.9,3.2,0x8a94a8,-6.5,.6,1.8);A(.9,.9,3.2,0x8a94a8,6.5,.6,1.8);A(.9,.9,3.2,0x8a94a8,-12.5,.6,1.8);A(.9,.9,3.2,0x8a94a8,12.5,.6,1.8);
    W.push([1.2,.7,2.6,0x9fc8ee,-1,2.6,14.4],[1.2,.4,2.6,0x9fc8ee,1,2.3,16.4],[1.2,.4,2.6,0x9fc8ee,-1,2.3,16.4]);
  }else if(kind==='cargo'){
    A(3.6,3.6,32,0xd8d2b8,0,2.6,0);A(3.0,2.6,4,0xd8d2b8,0,2.2,17.6);
    K.push([38,.5,5.4,0xc8c2a8,0,5.2,-1],[38,.22,1.4,0xb8a02a,0,5.5,-1],[11,.5,3,0xc8c2a8,0,5.2,-14.2]);
    A(.5,5.4,3.6,0xd8d2b8,0,8.0,-15.4);A(11,.5,3.2,0xd8d2b8,0,8.6,-15.4);
    for(const sx of [-14,-7,7,14])A(1.2,1.2,4,0x5a6050,sx,4.4,1.2);
    W.push([1.2,.8,2.4,0x9fc8ee,1.0,3.4,16.6]);
  }else{
    A(1.9,1.9,14,0xffffff,0,2.4,0);A(1.5,1.4,2.2,0xffffff,0,2.3,8);A(1.1,1,1,0x15171c,0,2.3,8.8);
    K.push([15,.35,3.2,0xffffff,0,2.2,-.3],[15,.18,.8,0xd02030,0,2.35,-.3],[6,.3,1.6,0xffffff,0,5.0,-6.6]);
    A(.3,3.0,2.2,0xffffff,0,3.8,-6.8);A(.9,.9,2,0x8a8ea0,-1.6,2.7,-6.2);A(.9,.9,2,0x8a8ea0,1.6,2.7,-6.2);
    W.push([1.0,.6,2.4,0x9fc8ee,0,3.0,6.4],[1.0,.6,2.4,0x9fc8ee,-1,3.0,5.0],[1.0,.6,2.4,0x9fc8ee,1,3.0,5.0]);
  }
  aviPart(K,g);
  if(W.length)aviPart(W,g);
  const tip=(mt,x,y,z)=>{const m=new THREE.Mesh(BOX,mt);m.scale.set(.5,.5,.5);m.position.set(x,y,z);g.add(m);return m};
  R.push(tip(aviRed,-8,2.2,0),tip(aviRed,0,6,-15));G.push(tip(aviGreen,8,2.2,0));C.push(tip(aviWhite,0,4.2,2),tip(aviWhite,0,4.2,-15));
  g.lights={r:R,g:G,w:C};
  scene.add(g);return g;
}
function makeTVHeli(){
  const g=new THREE.Group();const K=[[2.4,2,4.6,0x2f6fd0,0,1.8,0],[.5,.5,4.4,0x2f6fd0,0,2.2,-4.2],[.16,1.4,.16,0x2f6fd0,0,3,-6],[2.2,1.2,1.8,0x9fd0ee,0,2.4,1.6],[.12,1.1,.12,0x2a2e36,0,3.1,0],[.25,.25,3.2,0x2a2e36,-1,1,-.4],[.25,.25,3.2,0x2a2e36,1,1,-.4]];
  aviPart(K,g);
  const r1=new THREE.Mesh(BOX,mat(0x222222));r1.scale.set(11,.09,.55);r1.position.set(0,3.9,0);g.add(r1);
  const r2=new THREE.Mesh(BOX,mat(0x222222));r2.scale.set(.55,.09,11);r2.position.set(0,3.9,0);g.add(r2);
  g.rot=[r1,r2];
  const lamp=new THREE.Mesh(BOX,aviRed);lamp.scale.set(.4,.4,.4);lamp.position.set(0,1.2,2.4);g.add(lamp);
  scene.add(g);return g;
}
/* --- tráfego aéreo NPC --- */
const NPC_AIR=[
  {kind:'airliner',mesh:makeNPCPlane('airliner'),mode:'ellipse',cx:-120,cz:80,rx:760,rz:440,alt:128,w:.038,ph:0},
  {kind:'cargo',mesh:makeNPCPlane('cargo'),mode:'line',x0:-1500,z0:-420,x1:1150,z1:620,alt:148,sp:52,s:0},
  {kind:'biz',mesh:makeNPCPlane('biz'),mode:'ellipse',cx:150,cz:-60,rx:520,rz:300,alt:172,w:-.055,ph:2.1},
  {kind:'heli',mesh:makeTVHeli(),mode:'ellipse',cx:0,cz:0,rx:230,rz:190,alt:96,w:.085,ph:0}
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

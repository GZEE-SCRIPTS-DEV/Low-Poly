'use strict';
/* ===== CINEMÁTICAS: motor de cutscenes (letterbox, legendas, títulos, câmera, atores, pulo) ===== */
let CINE=null;
const cineUI={};
function cineInitUI(){
  if(cineUI.fade)return;
  const add=(id,cls)=>{const d=document.createElement('div');d.id=id;if(cls)d.className=cls;document.body.appendChild(d);cineUI[id]=d;return d};
  add('cineBarTop');add('cineBarBot');add('cineFlash');add('cineFade');
  const t=add('cineTitle');t.innerHTML='<b></b><small></small>';
  add('cineSub');const s=add('cineSkip');s.textContent='Pular cena ▶';
  s.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();cineSkip()});
  /* atalhos usados pelo motor */
  cineUI.barTop=cineUI.cineBarTop;cineUI.barBot=cineUI.cineBarBot;cineUI.flash=cineUI.cineFlash;cineUI.fade=cineUI.cineFade;cineUI.title=cineUI.cineTitle;cineUI.sub=cineUI.cineSub;cineUI.skip=cineUI.cineSkip;
}
const CINE_LOOK={
  juan:{shirt:0xd04a2a,pants:0x2a3a6a,skin:0xe0b090,hair:0x2a1a10,hairStyle:0},
  matheus:{shirt:0x62794a,pants:0x2a2a3a,skin:0xd8a878,hair:0x3a2414,hairStyle:1},
  davi:{shirt:0x914b45,pants:0x2a2a32,skin:0xc08860,hair:0x1a120c,hairStyle:0,hat:1},
  pedro:{shirt:0x355e91,pants:0x23272e,skin:0xe0b090,hair:0x2a1a10,hairStyle:0},
  tiao:{shirt:0x8b7049,pants:0x3a3a42,skin:0xc08860,hair:0x2a1a10,hairStyle:2,hat:2},
  agent:{shirt:0x1a2a5a,pants:0x151a2a,skin:0xe0b090,hair:0x111111,hairStyle:0,hat:4},
  agent2:{shirt:0x24344e,pants:0x151a2a,skin:0xc08860,hair:0x2a1a10,hairStyle:0,hat:4}
};
function cineActor(stage,key,opts){
  const o=Object.assign({},CINE_LOOK[key]||CINE_LOOK.juan,opts||{});
  const mesh=makeHuman(o);scene.remove(mesh);stage.group.add(mesh);
  const a={mesh,x:0,y:NV.y,z:0,h:0,ph:0,armed:!!o.armed,phone:0};
  if(opts&&opts.armed)mesh.gun.visible=true;
  stage.actors[key]=a;return a;
}
function cinePlace(a,x,z,h,y){a.x=x;a.z=z;a.h=h||0;a.y=y==null?gh(x,z):y;a.mesh.position.set(x,a.y,z);a.mesh.rotation.set(0,a.h,0);a.mesh.visible=true;return a}
function cineAnim(a,mv,dt){animHuman(a,mv,dt);a.mesh.position.set(a.x,a.y,a.z);}
function cineWalk(a,x0,z0,x1,z1,u,dt,mul){
  a.x=x0+(x1-x0)*u;a.z=z0+(z1-z0)*u;const dx=x1-x0,dz=z1-z0;if(Math.abs(dx)+Math.abs(dz)>.001)a.h=Math.atan2(dx,dz);
  a.y=gh(a.x,a.z);cineAnim(a,5*(mul||1),dt);
}
function cineProp(stage,obj){stage.group.add(obj);stage.props.push(obj);return obj}
/* helicóptero low-poly de cena (com rotores animados) */
function cineHeli(stage,color){
  const g=new THREE.Group(),c=color||0x2a3442,m=(w,h,d,col,x,y,z)=>{const q=new THREE.Mesh(BOX,mat(col));q.scale.set(w,h,d);q.position.set(x,y,z);g.add(q);return q};
  m(2.6,2,5.4,c,0,0,0);m(2,1.3,2.2,0x88aacc,0,.3,2.4);m(1.6,1.2,1.8,c,0,.2,-2.2);m(.5,.5,4.2,c,0,.4,-4.6);
  m(.22,1.8,.22,c,0,1.5,-6.4);m(.1,1.1,.1,c,0,1.1,0);
  for(const x of[-1.3,1.3])m(.14,.14,4.4,0x22262c,x,-1.15,0),m(.14,.9,.14,0x22262c,x,-.75,1.2),m(.14,.9,.14,0x22262c,x,-.75,-1.2);
  const rotor=new THREE.Group();rotor.position.set(0,1.9,0);const rb=new THREE.Mesh(BOX,mat(0x1e2126));rb.scale.set(8.5,.09,.45);rotor.add(rb);g.add(rotor);
  const tr=new THREE.Group();tr.position.set(.34,1.5,-6.4);const tb=new THREE.Mesh(BOX,mat(0x1e2126));tb.scale.set(.12,1.9,.4);tr.add(tb);g.add(tr);
  const nav=new THREE.Mesh(BOX,new THREE.MeshBasicMaterial({color:0xff3030}));nav.scale.set(.2,.2,.2);nav.position.set(0,.5,-6.9);g.add(nav);
  g.rotor=rotor;g.tailRotor=tr;g.nav=nav;cineProp(stage,g);return g;
}
/* carro de cena (reaproveita o modelo do jogo) */
function cineCar(stage,id,police,col){
  const g=(typeof makeCarModel==='function'?makeCarModel:makeCar2)(col!=null?col:(police?0xf4f4f4:(CARS[id]?CARS[id].c:0x3b6fd0)),!!police,id||'sedan');
  scene.remove(g);stage.group.add(g);stage.props.push(g);return g;
}
function cineCarAt(g,x,z,h,y){g.position.set(x,y==null?gh(x,z):y,z);g.rotation.set(0,h||0,0);return g}
/* fogo e fumaça de cena */
function cineFire(stage,x,y,z,scale){
  const grp=new THREE.Group();grp.position.set(x,y,z);const fl=[];
  for(let i=0;i<7;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(.5,1.8,5),new THREE.MeshBasicMaterial({color:i%2?0xffb03a:0xff5a1e,transparent:true,opacity:.85}));f.position.set((i%3-1)*.5,.5,(i%2?.3:-.3));fl.push(f);grp.add(f)}
  grp.userData.fl=fl;grp.userData.scale=scale||1;grp.scale.setScalar(scale||1);cineProp(stage,grp);return grp;
}
function cineFireTick(grp,t){const fl=grp.userData.fl;if(!fl)return;fl.forEach((f,i)=>{const s=.7+.4*Math.sin(t*9+i*1.7);f.scale.set(s,s*1.15+.2*Math.sin(t*13+i),s);f.rotation.y+=.04})}
function cineSmoke(stage,x,y,z,scale){
  const grp=new THREE.Group();grp.position.set(x,y,z);const ps=[];
  for(let i=0;i<8;i++){const s=new THREE.Mesh(new THREE.IcosahedronGeometry(.7,0),new THREE.MeshLambertMaterial({color:0x2e3238,transparent:true,opacity:.55}));s.userData.t=i/8;ps.push(s);grp.add(s)}
  grp.userData.ps=ps;grp.userData.scale=scale||1;cineProp(stage,grp);return grp;
}
function cineSmokeTick(grp,dt){const ps=grp.userData.ps;if(!ps)return;const sc=grp.userData.scale||1;for(const s of ps){s.userData.t+=dt*.22;if(s.userData.t>1)s.userData.t-=1;const k=s.userData.t;s.position.set(Math.sin(k*9+s.id)*k*2.2,k*9*sc,k*1.2);const sz=(.5+k*2.4)*sc;s.scale.setScalar(sz);s.material.opacity=.5*(1-k)}}
function cineFlash(a,white){cineInitUI();const el=white?(cineUI.flash||cineUI.fade):cineUI.flash;el.style.background=white?'#fff':'#fff';el.style.opacity=a==null?.85:a;if(CINE)CINE.flash=Math.max(CINE.flash||0,a==null?.85:a);setTimeout(()=>{if(!CINE||(CINE.flash||0)<=0)el.style.opacity=0},120)}
const cineLerp3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
function cineEase(t){return t*t*(3-2*t)}
function cineSetCam(cam,u,e,st){
  if(!cam)return;
  let p,l;
  if(typeof cam==='function'){const r=cam(u,e,st)||{};p=r.p;l=r.l;}
  else if(cam.p0||cam.p1){const e=cineEase(u);p=cineLerp3(cam.p0||cam.p1,cam.p1||cam.p0,e);l=cineLerp3(cam.l0||cam.l1,cam.l1||cam.l0,e)}
  else{p=cam.p;l=cam.l}
  if(!p)return;
  let sh=0;if(CINE){CINE.shake=Math.max(0,(CINE.shake||0)-dtLast*.9);sh=CINE.shake}
  camera.position.set(p[0]+(Math.random()-.5)*sh*.5,p[1]+(Math.random()-.5)*sh*.5,p[2]+(Math.random()-.5)*sh*.5);
  camera.lookAt(l[0]+(Math.random()-.5)*sh*.35,l[1]+(Math.random()-.5)*sh*.35,l[2]);
  if(cam.fov&&camera.fov!==cam.fov){camera.fov=cam.fov;camera.updateProjectionMatrix()}
}
let dtLast=.016;
function cineShake(a){if(CINE)CINE.shake=Math.max(CINE.shake||0,a||1)}
function playCutscene(def,onDone){
  if(CINE)return false;
  cineInitUI();cineResetUI();
  const stage={group:new THREE.Group(),actors:{},props:[]};scene.add(stage.group);
  CINE={def,shots:def.shots||[],idx:-1,shotT:0,stage,actors:stage.actors,props:stage.props,group:stage.group,onDone,phase:'in',fade:1,flash:0,shake:0,elapsed:0,skipped:false,_pv:P.mesh?P.mesh.visible:true};
  document.body.classList.add('cine');
  if(typeof storyMarker!=='undefined'){storyMarker.visible=false;storyBeacon.visible=false}
  if(P.mesh)P.mesh.visible=false;
  if(document.pointerLockElement&&document.exitPointerLock)try{document.exitPointerLock()}catch(_){}
  cineUI.fade.style.opacity=1;cineUI.barTop.classList.add('on');cineUI.barBot.classList.add('on');
  if(def.time!=null&&typeof setTime==='function'){try{setTime(def.time,NV.x,NV.z)}catch(_){}}
  cineNextShot();
  return true;
}
function cineResetUI(){if(!cineUI.fade)return;cineUI.fade.style.opacity=0;cineUI.flash.style.opacity=0;cineUI.barTop.classList.remove('on');cineUI.barBot.classList.remove('on');cineUI.title.style.opacity=0;cineUI.sub.textContent='';cineUI.skip.classList.remove('on')}
function cineNextShot(){
  const c=CINE;if(!c)return;
  const prev=c.shots[c.idx];
  if(prev&&prev.exit)try{prev.exit(c)}catch(e){console.warn('cine exit',e)}
  c.idx++;c.shotT=0;
  const shot=c.shots[c.idx];
  if(!shot){cineStartOut();return}
  if(shot.enter)try{shot.enter(c)}catch(e){console.warn('cine enter',e)}
  if(shot.title){cineUI.title.querySelector('b').textContent=shot.title.big||'';cineUI.title.querySelector('small').textContent=shot.title.small||'';}
  else{cineUI.title.querySelector('b').textContent='';cineUI.title.querySelector('small').textContent=''}
  if(CINE)cineUI.skip.classList.toggle('on',c.def.skippable!==false);
}
function cineStartOut(){if(!CINE)return;CINE.phase='out';cineUI.sub.textContent='';cineUI.title.style.opacity=0;cineUI.skip.classList.remove('on')}
function cineSkip(){if(!CINE||CINE.phase==='out')return;const c=CINE;if(c.def.skippable===false&&c.elapsed<1.2)return;c.skipped=true;const shot=c.shots[c.idx];if(shot&&shot.exit)try{shot.exit(c)}catch(_){}cineStartOut()}
function cineFinish(){
  const c=CINE;if(!c)return;CINE=null;
  if(c.def.onEnd)try{c.def.onEnd(c)}catch(e){console.warn('cine end',e)}
  scene.remove(c.stage.group);
  for(const k in c.stage.actors){const a=c.stage.actors[k];if(a.mesh){a.mesh.visible=false;a.mesh.parent&&a.mesh.parent.remove(a.mesh)}}
  document.body.classList.remove('cine');cineResetUI();
  if(camera.fov!==65){camera.fov=65;camera.updateProjectionMatrix()}
  if(P.mesh)P.mesh.visible=!P.car&&!fp&&!paused;
  const done=c.onDone;c.onDone=null;
  if(done)done(c);
}
function cineTick(dt){
  if(!CINE)return;dtLast=dt;
  const c=CINE;c.elapsed+=dt;
  if(c.phase==='in'){c.fade=Math.max(0,c.fade-dt*2.8);cineUI.fade.style.opacity=c.fade;if(c.fade<=0)c.phase='run'}
  if(c.phase==='out'){c.fade=Math.min(1,c.fade+dt*3.4);cineUI.fade.style.opacity=c.fade;if(c.fade>=1)cineFinish();return}
  if(c.phase!=='run')return;
  const shot=c.shots[c.idx];
  if(!shot){cineStartOut();return}
  c.shotT+=dt;
  const u=clamp(c.shotT/shot.dur,0,1),e=cineEase(u);
  try{cineSetCam(shot.cam,u,e,c)}catch(err){console.warn('cine cam',err)}
  /* legendas */
  let sub='';const S=shot.sub;
  if(typeof S==='string')sub=S;
  else if(Array.isArray(S)){if(S.length&&typeof S[0]==='object'){for(const q of S)if(c.shotT>=q.at)sub=q.text}else if(S.length)sub=S[Math.min(S.length-1,Math.floor(c.shotT/(shot.dur/S.length)))]}
  if(cineUI.sub.textContent!==sub)cineUI.sub.textContent=sub;
  cineUI.sub.style.opacity=sub?clamp(Math.min(c.shotT*4,(shot.dur-c.shotT)*4),0,1):0;
  /* cartão de título */
  if(shot.title){cineUI.title.style.opacity=clamp(Math.min(c.shotT*2,(shot.dur-c.shotT)*2),0,1)}
  /* flash */
  if((c.flash||0)>0){c.flash=Math.max(0,c.flash-dt*2.6);cineUI.flash.style.opacity=c.flash}
  if(shot.tick)try{shot.tick(u,dt,c,e)}catch(err){console.warn('cine tick',err)}
  if(c.shotT>=shot.dur)cineNextShot();
}
/* câmera: durante a cena o controle normal fica suspenso */
const _cinePrevUpdCam=updCam;
updCam=function(dt){if(CINE)return;_cinePrevUpdCam(dt)};
/* pulo e bloqueio de entrada durante a cena */
addEventListener('keydown',e=>{
  if(!CINE)return;
  if(e.code==='Enter'||e.code==='Escape'||e.code==='Space'||e.code==='KeyP'){e.preventDefault();e.stopImmediatePropagation();if(e.code!=='KeyP'||!e.repeat)cineSkip();return}
  e.stopImmediatePropagation();e.preventDefault();
},true);
addEventListener('keyup',e=>{if(CINE){e.stopImmediatePropagation()}},true);
addEventListener('mousedown',e=>{if(CINE){e.stopImmediatePropagation();e.preventDefault();if(!e.target||!e.target.closest||!e.target.closest('#cineSkip'))cineSkip()}},true);
addEventListener('pointerdown',e=>{if(CINE&&(!e.target||!e.target.closest||!e.target.closest('#cineSkip'))){e.stopImmediatePropagation()}},true);
addEventListener('wheel',e=>{if(CINE)e.stopImmediatePropagation()},{capture:true,passive:true});

'use strict';
/* ===== CAMPANHA: prólogo em Northvale, traição, fuga de avião, resgate de Pedro e acerto de contas ===== */
const STORY_KEY='lpc.story2';
const chapters=[
  ['Prólogo — Ouro Branco','Fuja de Northvale e alcance o avião na pista.'],
  ['Low City — Recomeço','Encontre Tião na Mecânica do Tião.'],
  ['O Resgate de Pedro','Invada a Delegacia Central e liberte Pedro Santiago.'],
  ['Acerto de Contas','Encontre Matheus no Ponto de Encontro.']
];
let story={ch:0,step:0,pedro:false};
try{const s=JSON.parse(localStorage.getItem(STORY_KEY)||'null');if(s&&Number.isFinite(s.ch)){story={ch:clamp(s.ch|0,0,chapters.length),step:Math.max(0,s.step|0),pedro:!!s.pedro}}}catch(_){}
let chapter=story.ch;
const storyHUD=document.createElement('div');storyHUD.id='storyHUD';storyHUD.hidden=true;document.body.append(storyHUD);
const storyMarker=new THREE.Mesh(new THREE.CylinderGeometry(2,2,.25,24),new THREE.MeshBasicMaterial({color:0x45d9ff,transparent:true,opacity:.7}));scene.add(storyMarker);storyMarker.visible=false;
const storyBeacon=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,36,12,1,true),new THREE.MeshBasicMaterial({color:0x45d9ff,transparent:true,opacity:.18,side:THREE.DoubleSide,depthWrite:false}));scene.add(storyBeacon);storyBeacon.visible=false;
let storyActive=false;
const cs={agents:[],guards:[],targetKey:'',pedroPlaced:false};
const placeByN=n=>places.find(p=>p.n===n);
function storySave(){try{localStorage.setItem(STORY_KEY,JSON.stringify(story));localStorage.setItem('lpc.story',String(story.ch))}catch(_){}}
function castUnlocked(){return 1+(story.ch>=1&&!isPrologue()?1:0)+(story.pedro?1:0)}
function isPrologue(){return storyActive&&story.ch===0}
function storyTarget(){
  if(story.ch===0)return story.step===2?{x:NV.strip.planeX,z:NV.strip.planeZ}:{x:NV.station.x,z:NV.station.z-2};
  if(story.ch===1)return placeByN('Mecânica do Tião')||{x:XS[5],z:ZS[5]};
  if(story.ch===2){const d=placeByN('Delegacia Central')||{x:XS[12],z:ZS[11]};if(story.step>=3){const t=placeByN('Mecânica do Tião');return t||d}return{x:d.x,z:d.z}}
  if(story.ch===3)return placeByN('Ponto de Encontro')||{x:XS[8],z:ZS[8]};
  return null;
}
function storyGPS(){const t=storyTarget();if(!t)return;if(!GPS||Math.hypot(GPS.x-t.x,GPS.z-t.z)>=14)setGPS(t.x,t.z)}
function storyStepText(){
  if(story.ch>=chapters.length)return '';
  if(story.ch===0){
    if(story.step<=0)return 'Assista ao prólogo de Northvale';
    return story.step===1?'Corra com Matheus até a estação de Northvale':'Alcance o avião na pista de Northvale';
  }
  if(story.ch===1)return 'Encontre Tião na Mecânica do Tião';
  if(story.ch===2){
    if(story.step===0)return 'Vá até a Delegacia Central';
    if(story.step===1)return 'Derrote os agentes federais ('+cs.guards.filter(g=>!g.dead).length+' restantes)';
    if(story.step===2)return 'Liberte Pedro Santiago na Delegacia';
    return 'Leve Pedro até a oficina do Tião';
  }
  if(story.ch===3)return 'Encontre Matheus no Ponto de Encontro';
  return '';
}
function storyRefresh(){
  const on=storyActive&&story.ch<chapters.length;storyHUD.hidden=!storyActive;
  if(!storyActive)return;
  if(story.ch>=chapters.length){storyHUD.textContent='Campanha concluída — exploração livre · troque de personagem com J';storyMarker.visible=false;storyBeacon.visible=false;return}
  const t=storyTarget();storyMarker.visible=!!t&&!CINE;storyBeacon.visible=!!t&&!CINE;
  if(t){const y=gh(t.x,t.z);storyMarker.position.set(t.x,y+.4,t.z);storyBeacon.position.set(t.x,y+18,t.z)}
  storyHUD.innerHTML='<b>'+chapters[story.ch][0]+'</b> · '+storyStepText()+(story.ch>0?'':' · Prólogo');
}
function placeCityStart(){
  const n=nodePos(6,6);P.x=n.x+RWX[6]/2+1.6;P.z=n.z+RWZ[6]/2+1.6;P.y=gh(P.x,P.z);P.vy=0;if(P.car){P.car.kind='parked';P.car=null;P.mesh.visible=true}
}
function placeNV(x,z){P.x=x;P.z=z;P.y=gh(x,z);P.vy=0;P.h=0;look.yaw=Math.PI;if(P.car){P.car.kind='parked';P.car=null;P.mesh.visible=true}}
function clearAgents(){for(const o of cs.agents)if(o&&cops.includes(o))removeEnt(cops,o);cs.agents=[];for(const c of cars.slice())if(c.kind==='police'||c.ev){removeCar(c)}S.wanted=0;searching=false;RAP=null;if(heli){heli.dead=1}}
function spawnFedAgent(x,z){const o=spawnCop(x,z,0);o.fed=1;o.chase=P;cs.agents.push(o);holdWeapon(o.mesh,'pistol');return o}
function onChapterChange(){
  chapter=story.ch;storyStepRefresh();
  if(story.ch<chapters.length){say('Capítulo '+(story.ch+1)+': '+chapters[story.ch][0]);toast('Novo capítulo: '+chapters[story.ch][0])}
  else{toast('Campanha concluída! Explore Low City em paz.');say('Campanha concluída — exploração livre')}
  storySave();recordCheckpoint();save();castRefresh();storyGPS();
}
function storyStepRefresh(){storyRefresh();const t=storyTarget();if(t){const k=story.ch+':'+story.step;if(cs.targetKey!==k){cs.targetKey=k;storyGPS()}}}

/* ============ CENAS ============ */
const A=(st,key,opts)=>st.actors[key]||cineActor(st,key,opts);
const lookAt=(ax,ay,az,bx,by,bz)=>[[ax,ay,az],[bx,by,bz]];
function skinPoseTalk(a,dt,seed){
  const m=a.mesh,t=performance.now()/1000,sp=(Math.sin(t*2.2+seed)>0);cineAnim(a,0,dt);
  m.a2.rotation.x=-.35-(sp?Math.sin(t*5.5+seed)*.28:0);m.a2.low.rotation.x=-1.1-(sp?Math.sin(t*4.7+seed)*.25:0);
  m.a1.rotation.x=-.1+Math.sin(t*1.6+seed)*.06;m.a1.low.rotation.x=-.25;
}
function kneel(m){m.l1.rotation.x=-1.25;m.l1.low.rotation.x=1.55;m.l2.rotation.x=-.35;m.l2.low.rotation.x=1.25;m.a1.rotation.x=-.3;m.a1.low.rotation.x=-.5;m.a2.rotation.x=-.9;m.a2.low.rotation.x=-.8;m.body.position.y=-.36;m.body.rotation.x=-.08;}
function clampA(a){a.mesh.rotation.set(0,a.h,0)}

/* --- Prólogo: assalto ao Banco de Northvale, helicóptero atingido, queda --- */
const CUT_PROLOGUE={id:'prologue',time:17.6*60,shots:[
  {dur:4.2,title:{big:'NORTHVALE',small:'ILHA DE GELO · INVERNO'},sub:'O maior assalto da história da ilha.',
   enter(st){const bx=NV.bank.x,bz=NV.bank.z;
     const j=A(st,'juan',{armed:true,pack:true});cinePlace(j,bx-12.5,bz,0);
     const mt=A(st,'matheus',{armed:true,pack:true});cinePlace(mt,bx-12.5,bz-1.6,0);
     const dv=A(st,'davi',{armed:true,pack:true});cinePlace(dv,bx-12.5,bz+1.6,0);
     st.heli=cineHeli(st);cineCarAt(st.heli,bx-32,bz-9,0);
     st.p1=cineCarAt(cineCar(st,'police',true),bx-40,bz+12,Math.PI/2);
     st.p2=cineCarAt(cineCar(st,'police',true),bx-46,bz+17,Math.PI/2);
   },
   cam(u,e){const bx=NV.bank.x,bz=NV.bank.z;const p=cineLerp3([bx-31,NV.y+14,bz+27],[bx-25,NV.y+5.2,bz+12],e);return{p,l:[bx-12,NV.y+3.2,bz]}},
   tick(u,dt,st){const h=st.heli;h.rotor.rotation.y+=dt*(8+u*18);h.tailRotor.rotation.x+=dt*22;st.p1.mesh.red.visible=Math.sin(performance.now()/180)>0;st.p1.mesh.blu.visible=!st.p1.mesh.red.visible;st.p2.mesh.red.visible=!st.p1.mesh.red.visible;st.p2.mesh.blu.visible=st.p1.mesh.red.visible;}
  },
  {dur:5.2,sub:['Juan: Cofre aberto! Todo mundo pro helicóptero!','Matheus: A polícia chegou rápido demais!'],
   enter(st){st.start=performance.now()/1000;st.heli.position.set(NV.bank.x-32,NV.y,NV.bank.z-9);},
   cam(u,e,st){const bx=NV.bank.x,bz=NV.bank.z,t=Math.min(1,u/.9),tx=bx-12.5-7.5*t;return{p:[bx-25.5-u*3,NV.y+2.7+u*.5,bz+8.6-u*1.2],l:[tx,NV.y+2.0,bz-7.5*t]}},
   tick(u,dt,st){const bx=NV.bank.x,bz=NV.bank.z,t=Math.min(1,u/.9);
     for(const [k,off] of [['juan',0],['matheus',-1.6],['davi',1.6]]){const a=st.actors[k];cineWalk(a,bx-12.5,bz+off,bx-20,bz-9+off*.4,cineEase(t),dt,1.25);a.armed=true}
     const h=st.heli;h.rotor.rotation.y+=dt*30;h.tailRotor.rotation.x+=dt*30;
     hudHideCheck(st);
     st.p1.mesh.red.visible=Math.sin(performance.now()/160)>0;st.p1.mesh.blu.visible=!st.p1.mesh.red.visible;st.p2.mesh.red.visible=!st.p1.mesh.red.visible;st.p2.mesh.blu.visible=st.p1.mesh.red.visible;
     st.p1.position.x=NV.bank.x-40+u*10;st.p2.position.x=NV.bank.x-46+u*9;
   }
  },
  {dur:4.6,sub:['Matheus: Até que enfim! Adeus, Northvale!','Juan: Segura firme, Davi!'],
   enter(st){for(const k of ['juan','matheus','davi'])st.actors[k].mesh.visible=false;st.hp0=st.heli.position.clone();st.hy0=st.heli.position.y;},
   cam(u,e,st){const h=st.heli.position;const a=u*Math.PI*.85;return{p:[h.x+Math.cos(a)*17,h.y+3.5+u*3,h.z+Math.sin(a)*17],l:[h.x,h.y+1,h.z]}},
   tick(u,dt,st){const h=st.heli;h.position.set(NV.bank.x-32-u*26,NV.y+Math.sin(u*Math.PI*.5)*24,NV.bank.z-9-u*30);h.rotation.set(-.12*Math.min(1,u*3),.5+u*.35,Math.sin(u*6)*.08);h.rotor.rotation.y+=dt*34;h.tailRotor.rotation.x+=dt*34;if(h.rotor.children[0])h.rotor.children[0].rotation.y+=dt*34;}
  },
  {dur:5,sub:[{at:0,text:'Juan: O helicóptero foi atingido!'},{at:2.4,text:'Davi: Eu não vou conseguir... vão sem mim...'}],
   enter(st){st.hit=false;st.fire=cineFire(st,0,0,0,1.6);st.fire.visible=false;st.fall0=performance.now()/1000;},
   cam(u,e,st){const t=e,px=NV.x-48-(t*30),pz=NV.z+30+(t*55);return{p:[px+18,NV.y+10+t*8,pz+22],l:[px,NV.y+10-t*7,pz]}},
   tick(u,dt,st){const h=st.heli,t=u;const px=NV.x-48-t*34,pz=NV.z+24+t*72,py=NV.y+26+Math.sin(t*3)*2-t*t*30;h.position.set(px,py,pz);h.rotation.set(t*.5,.8+t*7,t*2.6);h.rotor.rotation.y+=dt*(u<.16?30:Math.max(0,30-(u-.16)*120));h.tailRotor.rotation.x+=dt*22;
     if(!st.hit&&u>.16){st.hit=true;cineFlash(.9,true);boom();nb(.6,.8,160,.5);cineShake(2.2);st.fire.visible=true}
     if(st.hit){st.fire.position.set(px,py+1.2,pz);st.fire.rotation.set(t*2,t*3,0);cineFireTick(st.fire,performance.now()/1000)}
   }
  },
  {dur:6.4,sub:[{at:0,text:'Juan: Davi! Fala comigo!'},{at:2.3,text:'Davi: ...não vai dar, Juan... saiam da ilha...'},{at:4.6,text:'Matheus: Ele se foi... precisamos correr. Agora.'}],
   enter(st){if(st.heli)st.heli.visible=false;if(st.fire)st.fire.visible=false;for(const k of ['juan','matheus','davi'])if(st.actors[k])st.actors[k].mesh.visible=false;
     const cx=NV.crash.x,cz=NV.crash.z;
     st.j=A(st,'juan',{armed:false,pack:false});cinePlace(st.j,cx-3.2,cz+3.4,1.5);st.j.h=2.2;
     st.m=A(st,'matheus',{armed:false,pack:false});cinePlace(st.m,cx-4.6,cz+5.6,1.9);st.m.h=2.0;
     st.d=A(st,'davi',{armed:false,pack:false});cinePlace(st.d,cx-1.6,cz+2.6,1.2);st.d.y=gh(st.d.x,st.d.z)+.28;st.d.mesh.rotation.set(-1.45,1.2,0);st.d.mesh.position.y=st.d.y;
     st.effect=cineSmoke(st,cx,NV.y+2.2,cz,1);st.effect.visible=true;
   },
   cam(u,e){const cx=NV.crash.x,cz=NV.crash.z;const a=-.4+e*1.15;return{p:[cx+Math.cos(a)*(15-e*2.2),NV.y+4.2-e*.9,cz+Math.sin(a)*(15-e*2.2)],l:[cx-1.4,NV.y+1.4,cz+2.4]}},
   tick(u,dt,st){cinEase(u);
     if(st.j.mesh.visible){cinEase(u);st.j.mesh.rotation.set(0,2.2,0);st.j.mesh.position.set(st.j.x,st.j.y,st.j.z);const m=st.j.mesh,t=performance.now()/1000;m.l1.rotation.x=-1.25;m.l1.low.rotation.x=1.55;m.l2.rotation.x=-.35;m.l2.low.rotation.x=1.25;m.a1.rotation.x=-.6+Math.sin(t*1.5)*.08;m.a1.low.rotation.x=-.7;m.a2.rotation.x=-.5;m.a2.low.rotation.x=-.6;m.body.position.y=-.36;}
     if(st.d.mesh.visible){st.d.mesh.position.set(st.d.x,st.d.y,st.d.z);}
     st.m.mesh.rotation.set(0,2.05+Math.sin(u*4)*.04,0);st.m.mesh.position.set(st.m.x,st.m.y,st.m.z);const mm=st.m.mesh;mm.a1.rotation.x=-.2;mm.a2.rotation.x=-.15;mm.l1.rotation.x=0;mm.l2.rotation.x=0;mm.body.position.y=Math.sin(performance.now()/900)*.012;
     cineSmokeTick(st.effect,dt);if(window.NVWRECK)cineFireTick({userData:{fl:[]}},0);
   }
  }
]};
function hudHideCheck(){}

/* --- Traição de Matheus na estação --- */
const CUT_BETRAYAL={id:'betrayal',time:18.2*60,shots:[
  {dur:4.6,sub:[{at:0,text:'Juan: A estação fica logo ali! Corre!'},{at:2.2,text:'Matheus: Ai! Minha perna! Não consigo mais correr!'}],
   enter(st){const x=NV.betray.x,z=NV.betray.z;
     st.j=A(st,'juan',{armed:true});cinePlace(st.j,x-3,z+16,Math.PI);
     st.m=A(st,'matheus',{armed:true});cinePlace(st.m,x-2,z+18,Math.PI);
     st.a1=A(st,'agent',{armed:true});cinePlace(st.a1,x+2,z+26,Math.PI);
     st.a2=A(st,'agent2',{armed:true});cinePlace(st.a2,x+4,z+28,Math.PI);
   },
   cam(u,e){const x=NV.betray.x,z=NV.betray.z;return{p:[x+9-u*2,NV.y+2.4,z+10-u*3],l:[x-2,NV.y+1.5,z+12-u*3]}},
   tick(u,dt,st){const x=NV.betray.x,z=NV.betray.z,t=cineEase(Math.min(1,u/.95));
     st.j.h=Math.PI;st.m.h=Math.PI;
     st.j.x=x-3-t*6;st.j.z=z+16-t*8;st.j.y=gh(st.j.x,st.j.z);st.j.ph+=0;cineAnim(st.j,5,dt);
     if(u<.62){st.m.x=x-2-t*4.4;st.m.z=z+18-t*5.8;st.m.y=gh(st.m.x,st.m.z);cineAnim(st.m,5,dt)}
     else{cineAnim(st.m,0,dt);kneel(st.m.mesh)}
     for(const a of [st.a1,st.a2]){a.h=Math.PI;a.z-=dt*3.4;a.x+=(x+(a===st.a1?2:4)-a.x)*Math.min(1,dt*2);a.y=gh(a.x,a.z);cineAnim(a,4.5,dt)}
   }
  },
  {dur:5.2,sub:[{at:0,text:'Juan: Levanta, Matheus! Eu te carrego!'},{at:1.8,text:'Matheus: Você não vai longe comigo assim. Corre sozinho!'},{at:3.8,text:'Juan: Eu volto pra te buscar. Prometo!'}],
   enter(st){st.j.mesh.visible=true;},
   cam(u,e){const x=NV.betray.x,z=NV.betray.z;return{p:[x+4.2-e*1.2,NV.y+1.7,z+2.2+e*1.4],l:[x-1.4,NV.y+1.2,z-1.6]}},
   tick(u,dt,st){const x=NV.betray.x,z=NV.betray.z;
     if(u<.58){st.j.x=x-6;st.j.z=z-1.6;st.j.y=gh(st.j.x,st.j.z);st.j.h=0;cineAnim(st.j,0,dt);const m=st.j.mesh,t=performance.now()/1000;m.a1.rotation.x=-.5-Math.max(0,Math.sin(t*5))*.6;m.a1.low.rotation.x=-.8;m.a2.rotation.x=-.4;m.a2.low.rotation.x=-.7;m.l1.rotation.x=0;m.l2.rotation.x=0}
     else{st.j.h=0;cineWalk(st.j,x-6,z-1.6,x-14,z-13,(u-.58)/.42,dt,1.35)}
     st.m.x=x-2.6;st.m.z=z-2.4;st.m.y=gh(st.m.x,st.m.z);cineAnim(st.m,0,dt);kneel(st.m.mesh);
     for(const a of [st.a1,st.a2]){a.mesh.visible=true;a.x=x-1+(a===st.a1?-1:1);a.z=z+7;cineAnim(a,0,dt);a.mesh.rotation.set(0,Math.PI,0)}
   }
  },
  {dur:5,sub:[{at:0,text:'Matheus: ...me desculpa, Juan.'},{at:2.2,text:'Matheus: Era eu ou você.'}],
   enter(st){st.j.mesh.visible=false;for(const a of [st.a1,st.a2])a.mesh.visible=false;},
   cam(u,e){const x=NV.betray.x,z=NV.betray.z;return{p:[x+5.5+e*1.6,NV.y+2.1,z-5.5+e*2],l:[x-1.6,NV.y+1.5,z-2]}},
   tick(u,dt,st){const x=NV.betray.x,z=NV.betray.z;st.m.x=x-2.6;st.m.z=z-2.4;st.m.y=gh(st.m.x,st.m.z);
     if(u<.25){cineAnim(st.m,0,dt);kneel(st.m.mesh)}
     else if(u<.45){cineAnim(st.m,0,dt);const m=st.m.mesh,k=(u-.25)/.2;m.l1.rotation.x=-1.25*(1-k);m.l1.low.rotation.x=1.55*(1-k);m.l2.rotation.x=-.35*(1-k);m.l2.low.rotation.x=1.25*(1-k);m.a1.rotation.x=-.3*(1-k);m.a2.rotation.x=-.9*(1-k);m.body.position.y=-.36*(1-k);m.body.rotation.x=-.08*(1-k)}
     else{st.m.h=0.4;cineWalk(st.m,x-2.6,z-2.4,x+4,z-16,(u-.45)/.55,dt,.9)}
   }
  }
]};

/* --- Fuga de avião de Northvale para Low City --- */
const CUT_ESCAPE={id:'escape',time:19*60,shots:[
  {dur:5,sub:[{at:0,text:'Juan: Vamos, vamos, vamos...'},{at:2.4,text:'Rádio: Alvo na pista! Pare a aeronave!'}],
   enter(st){const sx=NV.strip.x;
     st.p=cineProp(st,makePlaneGlobal());st.p.position.set(sx,NV.y+ .02,NV.strip.planeZ);st.p.rotation.set(0,0,0);
     st.j=A(st,'juan',{});cinePlace(st.j,sx,NV.strip.planeZ,0);st.j.mesh.visible=false;
     st.c1=cineCarAt(cineCar(st,'police',true),sx+2,NV.strip.planeZ-14,0);st.c2=cineCarAt(cineCar(st,'police',true),sx+3,NV.strip.planeZ-22,0);
     st.tr=[];for(const k of ['agent','agent2'])st.tr.push(A(st,k,{armed:true}));
   },
   cam(u,e){const sx=NV.strip.x,z=NV.strip.planeZ+22*u;return{p:[sx+14,NV.y+2.6,z+7],l:[sx,NV.y+1.4,z]}},
   tick(u,dt,st){const sx=NV.strip.x,z=NV.strip.planeZ+u*22;st.p.position.z=z;st.p.position.y=NV.y+.02;
     st.p.prop.rotation.z+=dt*(14+u*40);for(const w of st.p.wheels)w.rotation.x+=dt*u*22/.3;
     for(const [i,c] of [st.c1,st.c2].entries()){c.position.z=z-12-i*9;c.mesh.red.visible=Math.sin(performance.now()/150+i)>0;c.mesh.blu.visible=!c.mesh.red.visible}
     st.tr.forEach((a,i)=>{a.x=sx+5+i*2;a.z=z-9-i*3;a.y=NV.y;a.h=0;a.mesh.rotation.set(0,0,0);a.mesh.visible=true;cineAnim(a,4.5,dt)});
   }
  },
  {dur:4.8,sub:[{at:0,text:'Juan: Northvale... uma hora eu volto.'}],
   enter(st){st.z0=NV.strip.planeZ+18;},
   cam(u,e){const sx=NV.strip.x,z=NV.strip.planeZ+40+u*24;return{p:[sx+8-u*3,NV.y+1.8,z-16],l:[sx,NV.y+2+u*14,z]}},
   tick(u,dt,st){const sx=NV.strip.x,z=NV.strip.planeZ+40+u*24,y=NV.y+.02+Math.pow(Math.max(0,u-.25)/.75,2)*26;st.p.position.set(sx,y,z);st.p.rotation.set(-Math.min(.32,Math.max(0,u-.25)*.7),0,0);
     st.p.prop.rotation.z+=dt*58;for(const w of st.p.wheels)w.rotation.x+=dt*24/.3;
     for(const [i,c] of [st.c1,st.c2].entries()){c.position.z=NV.strip.z1-2-i*3;c.mesh.red.visible=Math.sin(performance.now()/150+i)>0;c.mesh.blu.visible=!c.mesh.red.visible}
     st.tr.forEach((a,i)=>{a.x=NV.strip.x+5+i*2;a.z=NV.strip.z1-5-i*2;a.y=NV.y;a.mesh.visible=true;a.mesh.rotation.set(0,0,0);cinAnimIdle(a,dt)});
   }
  },
  {dur:4.2,title:{big:'LOW CITY',small:'ALGUNS MESES DEPOIS'},sub:'Agora é recomeçar.',
   enter(st){st.p.visible=false;for(const a of st.tr)a.mesh.visible=false;st.c1.visible=false;st.c2.visible=false;
     for(const h of scene.children)if(h.type==='Group')void h;
     if(typeof setTime==='function')setTime(17.4*60,XS[9],ZS[9]);
   },
   cam(u,e){const a=u*Math.PI*.55-.8;return{p:[Math.cos(a)*330,150-u*30,Math.sin(a)*330],l:[0,12,0]}},
   tick(u,dt){updWorld(dt)}
  }
]};
function cinAnimIdle(a,dt){cineAnim(a,0,dt)}
function makePlaneGlobal(){return makePlane(CARS.plane.c)}

/* --- Tião apresenta o resgate --- */
function placeScene(placeKey,offset){const p=placeByN(placeKey)||{x:XS[6],z:ZS[6]};return{x:p.x+(offset?offset[0]:0),z:p.z+(offset?offset[1]:0),px:p.x,pz:p.z}}
const CUT_TIAO={id:'tiao',shots:[
  {dur:5,sub:[{at:0,text:'Tião: Então você é o Juan. O cara de Northvale.'},{at:2.6,text:'Juan: Ouvi dizer que você tem trabalho.'}],
   enter(st){const q=st.q=placeScene('Mecânica do Tião',[-10,0]);const y=gh(q.x-1,q.z+1);
     st.t=A(st,'tiao',{});cinePlace(st.t,q.x+1.4,q.z-1.0,Math.atan2(-2.6,2.4));
     st.j=A(st,'juan',{});cinePlace(st.j,q.x-2.0,q.z+5.5,Math.atan2(1.2,-3.6));
   },
   cam(u,e,st){const q=st.q;const y=gh(q.x-1,q.z+1);return{p:[q.x-5.9+e*1.4,y+1.85,q.z+4.2-e*.6],l:[q.x-.35,y+1.45,q.z+.45]}},
   tick(u,dt,st){const q=st.q,y=gh(st.j.x,st.j.z);if(u<.6)cineWalk(st.j,q.x-2.0,q.z+5.5,q.x-1.2,q.z+1.4,cineEase(u/.6),dt,.9);else{st.j.x=q.x-1.2;st.j.z=q.z+1.4;st.j.h=Math.atan2(2.6,-2.4);cineAnim(st.j,0,dt)}
     st.t.h=Math.atan2(-2.6,2.4);skinPoseTalk(st.t,dt,1);st.t.mesh.position.set(st.t.x,st.t.y,st.t.z);st.t.mesh.rotation.set(0,st.t.h,0);
   }
  },
  {dur:6.6,sub:[{at:0,text:'Tião: Tenho um serviço especial. Pedro Santiago, meu compadre, tá preso na Delegacia Central.'},{at:3.4,text:'Tião: Tira ele de lá e eu te devo uma. E te apresento o resto da equipe.'},{at:5.4,text:'Juan: Pode deixar. Vou buscá-lo.'}],
   cam(u,e,st){const q=st.q;const y=gh(q.x-1,q.z+1);return{p:[q.x-5.5+e*1.2,y+1.75,q.z+3.9-e*.5],l:[q.x-.35,y+1.45,q.z+.45]}},
   tick(u,dt,st){skinPoseTalk(st.t,dt,1);const m=st.j.mesh,t=performance.now()/1000;cineAnim(st.j,0,dt);m.a1.rotation.x=-.15+Math.sin(t*1.4)*.05;m.a1.low.rotation.x=-.3;if(u>.82){m.a2.rotation.x=-.5;m.a2.low.rotation.x=-.9}else{m.a2.rotation.x=0;m.a2.low.rotation.x=-.3}}
  }
]};

/* --- Resgate de Pedro na Delegacia Central --- */
const CUT_PEDRO_RESCUE={id:'pedro_rescue',shots:[
  {dur:3.2,sub:'',enter(st){const q=st.q=placeScene('Delegacia Central',[-10,0]);const y=gh(q.x-.4,q.z+1.8);
     st.pd=A(st,'pedro',{});cinePlace(st.pd,q.x+1.0,q.z+.6,Math.atan2(-3.2,3.6));
     st.j=A(st,'juan',{});cinePlace(st.j,q.x-2.2,q.z+4.2,Math.atan2(3.2,-3.6));
   },
   cam(u,e,st){const q=st.q,y=gh(q.x-.4,q.z+1.8);return{p:[q.x-6.6+e*1.0,y+2.0,q.z+6.6-e*.6],l:[q.x-.4,y+1.6,q.z+2]}},
   tick(u,dt,st){const q=st.q,y=gh(q.x-.4,q.z+1.8);const p=st.pd;p.x=q.x+1.0-(u*.9);p.z=q.z+.6+(u*1.6);p.y=y;p.h=Math.atan2(p.x-st.j.x,p.z-st.j.z);cineAnim(p,u<.7?3.2:0,dt);st.j.h=Math.atan2(p.x-st.j.x,p.z-st.j.z);cineAnim(st.j,0,dt)}
  },
  {dur:5.6,sub:[{at:0,text:'Pedro: Você veio mesmo... Tião te mandou?'},{at:2.2,text:'Juan: Vim te tirar daqui. O nome é Juan.'},{at:4,text:'Pedro: Pedro Santiago. Acho que te devo uma.'}],
   cam(u,e,st){const q=st.q,y=gh(q.x-.4,q.z+1.8);return{p:[q.x-5.8+e*1.2,y+1.8,q.z+5.6-e*.6],l:[q.x-.9,y+1.55,q.z+2.6]}},
   tick(u,dt,st){const q=st.q,y=gh(q.x-.4,q.z+1.8);st.pd.x=q.x+.1;st.pd.z=q.z+2.3;st.pd.y=y;st.pd.h=Math.atan2(-1.9,1.7);st.j.x=q.x-1.8;st.j.z=q.z+4.0;st.j.y=y;st.j.h=Math.atan2(1.9,-1.7);cineAnim(st.pd,0,dt);cineAnim(st.j,0,dt);const m=st.j.mesh,t=performance.now()/1000;m.a2.rotation.x=-.2+Math.sin(t*1.6)*.05}
  }
]};

/* --- Reencontro com Tião --- */
const CUT_PEDRO_SAFE={id:'pedro_safe',shots:[
  {dur:6.4,sub:[{at:0,text:'Tião: Compadre! Tá inteiro!'},{at:2,text:'Pedro: Custou, mas tô aqui. E o Juan é dos nossos.'},{at:4,text:'Tião: Aqui tem serviço pra vocês três. (+ $3.000)'}],
   enter(st){const q=st.q=placeScene('Mecânica do Tião',[-10,0]);const y=gh(q.x-1,q.z+1);
     st.t=A(st,'tiao',{});cinePlace(st.t,q.x+1.3,q.z-.8,Math.atan2(-2.3,1.6));
     st.pd=A(st,'pedro',{});cinePlace(st.pd,q.x-1.0,q.z+.8,Math.atan2(2.3,-1.6));
     st.j=A(st,'juan',{});cinePlace(st.j,q.x-1.9,q.z+2.8,Math.atan2(3.2,-3.6));
   },
   cam(u,e,st){const q=st.q,y=gh(q.x-1,q.z+1);return{p:[q.x-7+e*1.5,y+1.9,q.z+4.2-e*.8],l:[q.x+.0,y+1.5,q.z+.3]}},
   tick(u,dt,st){skinPoseTalk(st.t,dt,1);skinPoseTalk(st.pd,dt,2);cineAnim(st.j,0,dt);const m=st.j.mesh;m.a1.rotation.x=-.15;m.a1.low.rotation.x=-.3;m.a2.rotation.x=Math.sin(u*7)*.15-.2;m.a2.low.rotation.x=-.8}
  }
]};

/* --- Confronto com Matheus --- */
const CUT_TRUTH={id:'truth',shots:[
  {dur:10.6,sub:[{at:0,text:'Matheus: Você veio. Achei que ia me dar um tiro.'},{at:2.2,text:'Juan: Você me deixou sozinho em Northvale.'},{at:4.2,text:'Matheus: Eles pegaram minha família, Juan. Eu não tive escolha.'},{at:6.8,text:'Juan: Uma última chance. Não me decepcione de novo.'},{at:8.6,text:'Matheus: Então somos nós três contra o resto do mundo.'}],
   enter(st){const q=st.q=placeScene('Ponto de Encontro',[0,0]);const y=gh(q.x,q.z);
     st.m=A(st,'matheus',{});cinePlace(st.m,q.x+1.4,q.z-1.2,Math.atan2(-2.8,2.4));
     st.j=A(st,'juan',{});cinePlace(st.j,q.x-1.4,q.z+1.2,Math.atan2(2.8,-2.4));
   },
   cam(u,e,st){const q=st.q,y=gh(q.x,q.z);const a=.5+u*.9;return{p:[q.x+Math.cos(a)*6.4,y+1.9,q.z+Math.sin(a)*6.4],l:[q.x,y+1.6,q.z]}},
   tick(u,dt,st){const talkA=Math.floor(u*4)%2===0;if(talkA){skinPoseTalk(st.j,dt,1);cineAnim(st.m,0,dt)}else{skinPoseTalk(st.m,dt,2);cineAnim(st.j,0,dt)}}
  }
]};

/* ============ CONTROLE DA CAMPANHA ============ */
function removeGuards(){for(const g of cs.guards)if(g&&cops.includes(g))removeEnt(cops,g);cs.guards=[]}
function spawnGuards(){
  removeGuards();const d=placeByN('Delegacia Central');if(!d)return;
  const offs=[[-9,7],[9,7],[-10,-6],[10,-6]];
  for(const [dx,dz] of offs){const o=spawnCop(d.x+dx,d.z+dz,1);o.hold=o.hold||0;o.patrol=1;cs.guards.push(o)}
  for(const g of cs.guards){g.hp=85;g.mesh.visible=true}
}
function enterCh0Step1(){
  clearAgents();if(cops.filter(c=>c.fed).length===0){}
  const px=P.x>NV.x-80?P.x:NV.crash.x,pz=P.z>NV.z-80?P.z:NV.crash.z;
  spawnFedAgent(px+14,pz+9);spawnFedAgent(px-9,pz+13);spawnFedAgent(px+6,pz+18);
  S.wanted=Math.max(S.wanted,3);wantedT=0;searching=false;LKP={x:P.x,z:P.z};
  speak('Atenção, todas as unidades federais. Suspeitos em fuga na ilha de Northvale.',true);
  say('Agentes federais atrás de você! Corra para a estação!');
  storyStepRefresh();
}
function completePrologue(){
  clearAgents();story.ch=1;story.step=0;storySave();chapter=story.ch;
  S.money+=2500;P.arrest=0;placeCityStart();castRefresh();
  toast('Prólogo concluído! +$2.500');say('Low City — um novo começo');
  onChapterChange();
}
function completeCh2(){
  S.money+=3000;story.ch=3;story.step=0;storySave();chapter=story.ch;
  onChapterChange();
}
function startStory(){
  storyActive=true;chapter=story.ch;castRefresh();storyRefresh();
  const s=story.step;
  if(story.ch===0){
    if(s===0){placeNV(NV.crash.x-4,NV.crash.z+7);P.h=Math.PI;look.yaw=Math.PI;storyRefresh();
      playCutscene(CUT_PROLOGUE,()=>{story.step=1;storySave();placeNV(NV.crash.x-4,NV.crash.z+7);recordCheckpoint();enterCh0Step1();save();castRefresh()});
    }else if(s===1){placeNV(NV.crash.x-4,NV.crash.z+7);P.h=Math.PI;look.yaw=Math.PI;enterCh0Step1();storyStepRefresh()}
    else{placeNV(NV.station.x+1,NV.station.z+6);P.h=0;look.yaw=0;storyStepRefresh()}
    return;
  }
  if(story.ch>=chapters.length){storyRefresh();return}
  storyStepRefresh();
  if(story.ch===2&&story.step===1&&cs.guards.filter(g=>!g.dead).length===0){enterRescueStep1()}
}
function enterRescueStep1(){
  if(cs.guards.filter(g=>!g.dead).length===0)spawnGuards();
  S.wanted=Math.max(S.wanted,2);wantedT=0;searching=false;LKP={x:P.x,z:P.z};
  speak('Alerta! Invasão na Delegacia Central. Agentes federais autorizados a usar força.',true);say('Derrote os agentes federais para libertar Pedro');
  storyStepRefresh();
}
function resetRescue(){removeGuards();S.wanted=0;searching=false;RAP=null;if(heli)heli.dead=1;story.step=0;storySave();storyStepRefresh()}

const _storyRespawn=respawn;
respawn=function(id){
  if(storyActive&&story.ch===0){
    clearAgents();S.hp=100;S.wanted=0;P.arrest=0;P.rag=0;S.money=Math.floor(S.money*.9);
    for(const o of cops.slice())removeEnt(cops,o);
    if(story.step>=2)placeNV(NV.station.x+1,NV.station.z+6);else placeNV(NV.crash.x-4,NV.crash.z+7);
    say('Checkpoint de Northvale restaurado');save();return;
  }
  if(storyActive&&story.ch===2&&story.step>=1&&story.step<=2){resetRescue()}
  _storyRespawn(id);
};

let ch0T=0,ch1T=0;
HOOKS.push(dt=>{
  if(!storyActive||panel)return;
  storyRefreshThrottle(dt);
  if(CINE)return;
  const st=story,ch=st.ch,s=st.step,t=storyTarget();
  if(t){storyMarker.material.opacity=.55+.2*Math.sin(performance.now()/250);storyBeacon.material.opacity=.12+.06*Math.sin(performance.now()/400)}
  if(ch>=chapters.length)return;
  if(ch===0){
    if(s===1){cs.agents=cs.agents.filter(a=>a&&!a.dead&&cops.includes(a));if(Math.hypot(P.x-NV.station.x,P.z-(NV.station.z-2))<6.5){
      for(const a of cs.agents)if(cops.includes(a))removeEnt(cops,a);cs.agents=[];S.wanted=0;searching=false;
      placeNV(NV.betray.x-1,NV.betray.z+1);P.h=0;look.yaw=0;
      playCutscene(CUT_BETRAYAL,()=>{story.step=2;storySave();recordCheckpoint();storyStepRefresh();save()});
    }}
    else if(s===2){if(Math.hypot(P.x-NV.strip.planeX,P.z-NV.strip.planeZ)<7.5){
      for(const a of cs.agents)if(cops.includes(a))removeEnt(cops,a);cs.agents=[];
      playCutscene(CUT_ESCAPE,()=>completePrologue());
    }}
  }else if(ch===1){
    if(t&&Math.hypot(P.x-t.x,P.z-t.z)<9&&!P.car){
      playCutscene(CUT_TIAO,()=>{story.ch=2;story.step=0;storySave();chapter=2;onChapterChange();});
    }
  }else if(ch===2){
    if(s===0){const d=placeByN('Delegacia Central');if(d&&Math.hypot(P.x-d.x,P.z-d.z)<12){story.step=1;storySave();enterRescueStep1()}}
    else if(s===1){cs.guards=cs.guards.filter(g=>g&&cops.includes(g)&&!g.gone);if(cs.guards.length&&cs.guards.every(g=>g.dead)){story.step=2;storySave();removeGuards();S.wanted=0;searching=false;for(const o of cops.slice())if(!o.patrol)removeEnt(cops,o);say('Pedro está na delegacia! Vá até ele');storyStepRefresh();}}
    else if(s===2){const d=placeByN('Delegacia Central');if(d&&Math.hypot(P.x-d.x,P.z-d.z)<8){
      playCutscene(CUT_PEDRO_RESCUE,()=>{S.wanted=0;searching=false;RAP=null;for(const c of cars.slice())if(c.kind==='police')removeCar(c);if(heli)heli.dead=1;story.pedro=true;story.step=3;storySave();recordCheckpoint();castRefresh();say('Pedro Santiago desbloqueado! Troque de personagem com J');storyStepRefresh();save()});
    }}
    else if(s===3){const m=placeByN('Mecânica do Tião');if(m&&Math.hypot(P.x-m.x,P.z-m.z)<9){playCutscene(CUT_PEDRO_SAFE,()=>completeCh2())}}
  }else if(ch===3){
    if(t&&Math.hypot(P.x-t.x,P.z-t.z)<9&&!P.car){playCutscene(CUT_TRUTH,()=>{story.ch=4;story.step=0;storySave();chapter=4;onChapterChange();})}
  }
});
let hudT=0;
function storyRefreshThrottle(dt){if((hudT-=dt)>0)return;hudT=.4;storyRefresh()}
function recordCheckpoint(){try{localStorage.setItem('lpc.checkpoint',JSON.stringify({chapter:story.ch,step:story.step,x:P.x,z:P.z}))}catch(_){}}

$('play').addEventListener('click',()=>{setTimeout(startStory,60)});
addEventListener('keydown',e=>{if(e.code==='KeyR'&&e.shiftKey&&started&&!CINE){/* nada */}});

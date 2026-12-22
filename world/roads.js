'use strict';
/* ---------- vias: asfalto, faixas, faixas de pedestre, diagonais, rotatórias, semáforos e posto ---------- */
const RD=mkBuf(),dashes=[],zebra=[],ZW=XS[N]-XS[0]+RWX[N]+4;
for(let i=0;i<=N;i++){addBox(RD,XS[i],.03,0,RWX[i],.04,ZS[N]-ZS[0]+RWZ[N]+8,0xffffff,8,8);addBox(RD,0,.03,ZS[i],ZW,.04,RWZ[i],0xffffff,8,8)}
const inCross=(arr,w,v)=>{for(let k=0;k<=N;k++)if(Math.abs(v-arr[k])<w[k]/2+3)return true;return false};
/* faixa central dupla amarela (em vez de tracejado branco no meio) */
const yline=[];
for(let i=0;i<=N;i++)for(let s=ZS[0]-8;s<ZS[N]+8;s+=9)if(!inCross(ZS,RWZ,s)&&!inCross(ZS,RWZ,s+3.2)){
  yline.push({p:[XS[i]-.2,.072,s+1.6],s:[.14,.02,3.2]},{p:[XS[i]+.2,.072,s+1.6],s:[.14,.02,3.2]});
}
for(let j=0;j<=N;j++)for(let s=XS[0]-8;s<XS[N]+8;s+=9)if(!inCross(XS,RWX,s)&&!inCross(XS,RWX,s+3.2)){
  yline.push({p:[s+1.6,.072,ZS[j]-.2],s:[3.2,.02,.14]},{p:[s+1.6,.072,ZS[j]+.2],s:[3.2,.02,.14]});
}
const zs=mobile?3:2;
for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){
  const wx=RWX[i],wz=RWZ[j];
  for(const sx of[-1,1]){const px=XS[i]+sx*(wx/2+2.4);for(let k=-wz/2+1;k<wz/2-.5;k+=zs)zebra.push({p:[px,.07,ZS[j]+k],s:[2.6,.02,.8]})}
  for(const sz of[-1,1]){const pz=ZS[j]+sz*(wz/2+2.4);for(let k=-wx/2+1;k<wx/2-.5;k+=zs)zebra.push({p:[XS[i]+k,.07,pz],s:[.8,.02,2.6]})}
}
/* linhas de retenção antes das faixas de pedestre */
const stops=[];
for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){
  const wx=RWX[i],wz=RWZ[j],x=XS[i],z=ZS[j],off=4.6;
  stops.push({p:[x-wx/4,.072,z-(wz/2+off)],s:[wx/2-.9,.02,.32]},{p:[x+wx/4,.072,z+(wz/2+off)],s:[wx/2-.9,.02,.32]});
  stops.push({p:[x-(wx/2+off),.072,z+wz/4],s:[.32,.02,wz/2-.9]},{p:[x+(wx/2+off),.072,z-wz/4],s:[.32,.02,wz/2-.9]});
}
bufMesh(RD,rmat,false);
inst(new THREE.MeshBasicMaterial({color:0xf0c020}),yline,false);inst(new THREE.MeshBasicMaterial({color:0xe8e8e8}),dashes,false);inst(new THREE.MeshBasicMaterial({color:0xf2f2f2}),zebra,false);inst(new THREE.MeshBasicMaterial({color:0xf2f2f2}),stops,false);
for(const d of DIAGS){
  const t=asphT.clone();t.needsUpdate=true;t.repeat.set(d.len/8,d.w/8);
  const m=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({map:t}));m.scale.set(d.len,.3,d.w);m.position.set((d.x0+d.x1)/2,.16,(d.z0+d.z1)/2);m.rotation.y=-d.ang;m.receiveShadow=true;scene.add(m);
  const dl=[],cb=[];for(let s=6;s<d.len-6;s+=10)dl.push({p:[d.x0+d.ux*s,.33,d.z0+d.uz*s],s:[4,.02,.3],r:-d.ang});
  for(const sg of[-1,1])cb.push({p:[(d.x0+d.x1)/2-d.uz*sg*(d.w/2+.6),.3,(d.z0+d.z1)/2+d.ux*sg*(d.w/2+.6)],s:[d.len,.2,1.2],r:-d.ang,c:0xb8b8be});
  inst(new THREE.MeshBasicMaterial({color:0xeeeeee}),dl,false);inst(mat(0xffffff),cb,false);
}

/* placa com texto (usada pelo posto, pela base militar e por avisos) */
function rSign(text,x,y,z,ry,w,h,bg,fg){
  const c=document.createElement('canvas');c.width=512;c.height=Math.max(64,Math.round(512*h/w));const g=c.getContext('2d');
  const hx=n=>'#'+(n>>>0&0xffffff).toString(16).padStart(6,'0');
  g.fillStyle=hx(bg);g.fillRect(0,0,c.width,c.height);
  g.strokeStyle=hx(fg);g.lineWidth=4;g.strokeRect(4,4,c.width-8,c.height-8);
  g.fillStyle=hx(fg);g.textAlign='center';g.textBaseline='middle';
  let fs=Math.round(c.height*.42);g.font='bold '+fs+'px sans-serif';
  const words=text.split(' ');let l1=text,l2='';
  if(g.measureText(text).width>c.width-30){const half=Math.ceil(words.length/2);l1=words.slice(0,half).join(' ');l2=words.slice(half).join(' ');fs=Math.round(c.height*.3);g.font='bold '+fs+'px sans-serif'}
  g.fillText(l1,c.width/2,l2?c.height*.32:c.height*.5);if(l2)g.fillText(l2,c.width/2,c.height*.68);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));
  m.position.set(x,y,z);m.rotation.y=ry;scene.add(m);return m;
}
window.rSign=rSign;

/* ---------- rotatórias em cruzamentos largos (ilha central, canteiro e árvore) ---------- */
const ROUNDABOUTS=[];
for(let i=1;i<N&&ROUNDABOUTS.length<2;i++)for(let j=1;j<N&&ROUNDABOUTS.length<2;j++){
  if(RWX[i]<19||RWZ[j]<19)continue;
  const x=XS[i],z=ZS[j];
  if(DIAGS.some(d=>diagDist(x,z,d)<d.w/2+12))continue;
  if(ROUNDABOUTS.some(r=>Math.hypot(r.x-x,r.z-z)<260))continue;
  const cy=new THREE.Mesh(new THREE.CylinderGeometry(3.1,3.3,.34,28),mat(0xd4d4d8));cy.position.set(x,.32,z);cy.receiveShadow=true;scene.add(cy);
  const gr=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,.42,24),mat(0x4a8a44));gr.position.set(x,.38,z);gr.receiveShadow=true;scene.add(gr);
  const tt=new THREE.Mesh(CYL,mat(0x6b4a2b));tt.scale.set(.9,2.8,.9);tt.position.set(x,1.9,z);tt.castShadow=!mobile;scene.add(tt);
  const cr=new THREE.Mesh(CONE,mat(0x2f7a3a));cr.scale.set(6,5,6);cr.position.set(x,5.4,z);cr.castShadow=!mobile;scene.add(cr);
  for(let k=0;k<6;k++){const a=k*Math.PI/3+.3,fl=new THREE.Mesh(new THREE.SphereGeometry(.28,6,4),mat(pick([0xf0d040,0xf06060,0xf0f0f0])));fl.position.set(x+Math.cos(a)*2.7,.72,z+Math.sin(a)*2.7);scene.add(fl)}
  solids.push({x0:x-2.3,x1:x+2.3,z0:z-2.3,z1:z+2.3,h:.8});
  ROUNDABOUTS.push({x,z,i,j});
}

/* ---------- semáforos sincronizados (ciclo global de 16 s), em quatro cantos com cabeças legíveis ---------- */
const LIGHT_C=[],POSTES=[],CXS=[],SIG={ns:[],ew:[]};
for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){
  if(RWX[i]<15&&RWZ[j]<15)continue;
  LIGHT_C.push({i,j});
  const hx=RWX[i]/2+1.1,hz=RWZ[j]/2+1.1,x=XS[i],z=ZS[j];
  const corners=[
    {x:x-hx,z:z-hz,nx:0,nz:-1,axis:'ns'}, /* tráfego no sentido +Z */
    {x:x+hx,z:z+hz,nx:0,nz:1,axis:'ns'},  /* sentido -Z */
    {x:x-hx,z:z+hz,nx:-1,nz:0,axis:'ew'}, /* sentido +X */
    {x:x+hx,z:z-hz,nx:1,nz:0,axis:'ew'}   /* sentido -X */
  ];
  for(const c of corners){
    POSTES.push({p:[c.x,3.2,c.z],s:[.16,6.4,.16],c:0x2a3038});
    POSTES.push({p:[c.x+c.nx*.35,5.95,c.z+c.nz*.35],s:[c.nx?.7:.14,.14,c.nz?.7:.14],c:0x2a3038});
    CXS.push({p:[c.x+c.nx*.55,5.35,c.z+c.nz*.55],s:[c.nx?.42:1.05,1.5,c.nz?.42:1.05],c:0x15171c});
    SIG[c.axis].push(c);
  }
}
const lampCol={R:[0xff3030,0x2a0808],Y:[0xffc030,0x2a1e06],G:[0x30ff70,0x0a2a14]};
const TL={ns:'g',ew:'r',cols:{ns:{},ew:{}}};
for(const axis of ['ns','ew'])for(const c of ['R','Y','G']){
  const arr=[],oy=[.42,0,-.42][{R:0,Y:1,G:2}[c]];
  for(const cc of SIG[axis]){
    arr.push({p:[cc.x+cc.nx*.79,5.35+oy,cc.z+cc.nz*.79],s:[cc.nx?.06:.28,.28,cc.nz?.06:.28],c:0xffffff});
  }
  const m=inst(new THREE.MeshBasicMaterial({color:lampCol[c][1]}),arr,false);
  TL.cols[axis][c]=m&&m.material;
}
inst(mat(0xffffff),POSTES,false);inst(mat(0xffffff),CXS,false);
function lightState(){
  const f=(performance.now()/1000)%16;
  if(f<7)return{ns:'g',ew:'r'};
  if(f<8.5)return{ns:'y',ew:'r'};
  if(f<15.5)return{ns:'r',ew:'g'};
  return{ns:'r',ew:'y'};
}
/* usado pelo trânsito: o eixo está vermelho/amarelo? */
function lightStops(dx,dz){
  const s=lightState();
  return Math.abs(dz)>=Math.abs(dx)?s.ns!=='g':s.ew!=='g';
}
function updLights(){
  const s=lightState();if(s.ns===TL.ns&&s.ew===TL.ew)return;TL.ns=s.ns;TL.ew=s.ew;
  for(const [axis,st] of [['ns',s.ns],['ew',s.ew]])for(const c of ['R','Y','G']){
    const on=(c==='R'?'r':c==='Y'?'y':'g')===st,m=TL.cols[axis][c];if(m)m.color.setHex(lampCol[c][on?0:1]);
  }
}
const _updWorldRoads=updWorld;
updWorld=function(dt){_updWorldRoads(dt);updLights()};
window.lightStops=lightStops;window.lightState=lightState;

/* ---------- Posto LowFuel na rodovia do aeroporto ---------- */
{
  const px=-142,pz=556,b=mkBuf();
  addBox(b,px,.06,pz,36,.12,26,0x8a8c92,8,8);
  addBox(b,px,6.0,pz-1,32,.6,15,0xe8e8ee,8,8);
  addBox(b,px,6.35,pz-1,32,.12,15,0xf06a28,8,8);
  for(const cx of [px-14.5,px+14.5])for(const cz of [pz-7.2,pz+5.2]){addBox(b,cx,2.9,cz,.5,5.8,.5,0xd8d8e0,8,8);solids.push({x0:cx-.35,x1:cx+.35,z0:cz-.35,z1:cz+.35,h:5.8})}
  for(let i=0;i<4;i++){const bx=px-12+i*8;
    addBox(b,bx,.95,pz-1,1.5,1.8,.9,0xf0f0f0,8,8);addBox(b,bx,1.95,pz-1,1.6,.3,1,0xf06a28,8,8);addBox(b,bx,1.25,pz-1+.47,.8,.5,.06,0x1c1c22,8,8);
    solids.push({x0:bx-.85,x1:bx+.85,z0:pz-1.5,z1:pz-.5,h:2.1});}
  addBox(b,px-16,2.1,pz+10,10,4.2,7,0xd8d2c4,8,8);addBox(b,px-16,4.4,pz+10,11,.4,8,0x50545b,8,8);
  addBox(b,px-16.06,2.2,pz+10,10.2,1.5,.15,0x57758c,8,8);
  solids.push({x0:px-21,x1:px-11,z0:pz+6.5,z1:pz+13.5,h:4.6});
  bufMesh(b,imat,true);
  const pl={id:'conv',ic:'bag',n:'Posto LowFuel',c:0xf06a28,x:px-4,z:pz+1,sx:px-4,sz:pz+1,bi:0,bj:0};places.push(pl);
  rSign('POSTO LOWFUEL',px,8.5,pz-9,Math.PI,22,3.4,0xf06a28,0xffffff);
  rSign('POSTO LOWFUEL',px,8.5,pz+7.5,0,22,3.4,0xf06a28,0xffffff);
  const lampMatP=new THREE.MeshBasicMaterial({color:0xfff4c8});
  for(const xx of [px-10,px-2,px+6])for(const zz of [pz-6.5,pz+3.5]){const l=new THREE.Mesh(BOX,lampMatP);l.scale.set(2.4,.16,.7);l.position.set(xx,5.65,zz);scene.add(l)}
}

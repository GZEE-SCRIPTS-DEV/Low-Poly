'use strict';
// Região independente, fora da ilha principal: ilha nevada de Northvale.
const NV={x:1750,z:-1200,r:180,y:7};let nvFlames=[];
NV.bank={x:NV.x+40,z:NV.z+2,doorX:NV.x+27.2,doorZ:NV.z+2};
NV.strip={x:NV.x-72,z0:NV.z-98,z1:NV.z+8,planeX:NV.x-72,planeZ:NV.z-58,hangar:{x:NV.x-72,z:NV.z+22}};
NV.crash={x:NV.x-28,z:NV.z+42};
NV.station={x:NV.x-25,z:NV.z-35};
NV.betray={x:NV.x-30,z:NV.z-22};
function northHeight(x,z){const d=Math.hypot(x-NV.x,z-NV.z);return d<NV.r?2+5*(1-sstep(125,180,d)):null}
const nvGroup=new THREE.Group();scene.add(nvGroup);
function nvMesh(geo,color,x,y,z){const m=new THREE.Mesh(geo,mat(color));m.position.set(x,y,z);nvGroup.add(m);return m}
function nvRegister(from){for(const q of solids.slice(from))for(let i=Math.floor((q.x0-3)/GC);i<=Math.floor((q.x1+3)/GC);i++)for(let j=Math.floor((q.z0-3)/GC);j<=Math.floor((q.z1+3)/GC);j++){const k=(i+80)*300+j+80;let a=grid.get(k);if(!a)grid.set(k,a=[]);a.push(q)}}
const nvGround=new THREE.PlaneGeometry(360,360,64,64);nvGround.rotateX(-Math.PI/2);const nvPos=nvGround.attributes.position;for(let i=0;i<nvPos.count;i++){const x=nvPos.getX(i),z=nvPos.getZ(i);nvPos.setY(i,northHeight(NV.x+x,NV.z+z)??-3)}nvGround.computeVertexNormals();nvMesh(nvGround,0xe1edf4,NV.x,0,NV.z);
// Plano superior acompanha exatamente a altura de caminhada na área central.
nvMesh(new THREE.BoxGeometry(12,.12,115),0x687783,NV.x,NV.y+.06,NV.z);
const nvRandom=mulberry(710);for(let i=0;i<65;i++){const a=nvRandom()*Math.PI*2,r=45+nvRandom()*105,x=NV.x+Math.cos(a)*r,z=NV.z+Math.sin(a)*r;if(Math.abs(x-NV.x)<12)continue;const y=northHeight(x,z);if(y==null)continue;nvMesh(new THREE.CylinderGeometry(.3,.45,3,5),0x655747,x,y+1.5,z);nvMesh(new THREE.ConeGeometry(2.7,7,6),0x496c68,x,y+5,z);nvMesh(new THREE.ConeGeometry(2,4,6),0xe7f2f8,x,y+6.5,z)}
for(let i=0;i<5;i++){if(i===2)continue;/* vaga livre para a fachada do banco */const x=NV.x+22,z=NV.z-45+i*22;nvMesh(new THREE.BoxGeometry(10,6,12),0x8b9eac,x,NV.y+3,z);nvMesh(new THREE.ConeGeometry(8,4,4),0xf4f8fa,x,NV.y+8,z).rotation.y=Math.PI/4;solids.push({x0:x-5,x1:x+5,z0:z-6,z1:z+6,h:NV.y+6})}
nvRegister(solids.length-4);
const nvSnowGeo=new THREE.BufferGeometry(),nvSnow=new Float32Array(180*3);for(let i=0;i<nvSnow.length;i+=3){nvSnow[i]=NV.x+(nvRandom()-.5)*220;nvSnow[i+1]=NV.y+1+nvRandom()*40;nvSnow[i+2]=NV.z+(nvRandom()-.5)*220}nvSnowGeo.setAttribute('position',new THREE.BufferAttribute(nvSnow,3));const nvFlakes=new THREE.Points(nvSnowGeo,new THREE.PointsMaterial({color:0xffffff,size:.35}));nvGroup.add(nvFlakes);
HOOKS.push(dt=>{if(Math.hypot(P.x-NV.x,P.z-NV.z)>220)return;for(let i=1;i<nvSnow.length;i+=3){nvSnow[i]-=dt*3;if(nvSnow[i]<NV.y+1)nvSnow[i]=NV.y+41}nvSnowGeo.attributes.position.needsUpdate=true});

// Cartografia da ilha, compartilhada entre mapa e minimapa.
{const g=MB.getContext('2d'),x=(NV.x+MAPR)*MS,z=(NV.z+MAPR)*MS;g.fillStyle='#e1edf4';g.beginPath();g.arc(x,z,NV.r*MS,0,Math.PI*2);g.fill();g.fillStyle='#687783';g.fillRect(x-6*MS,z-57.5*MS,12*MS,115*MS);g.fillStyle='#647889';for(let i=0;i<5;i++)g.fillRect(x+17*MS,z+(-51+i*22)*MS,10*MS,12*MS);g.font='bold 12px sans-serif';g.textAlign='center';g.fillStyle='#263c50';g.fillText('Northvale',x,z-65*MS)}

// Estação de Northvale: abrigo aberto e praça de chegada.
{
 const x=NV.station.x,z=NV.station.z;
 const start=solids.length;
 const block=(w,h,d,dx,dy,dz,c)=>nvMesh(new THREE.BoxGeometry(w,h,d),c,x+dx,NV.y+dy,z+dz);
 block(18,.12,16,0,.06,0,0x8999a4);
 block(18,4,.5,0,2,-7.5,0x536674);
 for(const dx of [-8.5,8.5]){block(.5,4,15,dx,2,0,0x536674);solids.push({x0:x+dx-.25,x1:x+dx+.25,z0:z-7.5,z1:z+7.5,h:NV.y+4});}
 solids.push({x0:x-9,x1:x+9,z0:z-7.75,z1:z-7.25,h:NV.y+4});
 block(19,.5,17,0,4.25,0,0xeaf4fa);
 for(const dx of [-5,5]){block(4,.25,1.2,dx,.65,-5,0x856c50);block(4,.9,.2,dx,1,-5.5,0x856c50);solids.push({x0:x+dx-2,x1:x+dx+2,z0:z-5.7,z1:z-4.4,h:NV.y+1.5});}
 nvRegister(start);
 for(let i=0;i<5;i++){const zz=NV.z-50+i*23;nvMesh(new THREE.CylinderGeometry(.15,.2,4,6),0x47545e,NV.x-8,NV.y+2,zz);nvMesh(new THREE.BoxGeometry(.9,.3,.9),0xffe5a3,NV.x-8,NV.y+4,zz);}
 const g=MB.getContext('2d');g.fillStyle='#536674';g.fillRect((x-9+MAPR)*MS,(z-8+MAPR)*MS,18*MS,16*MS);
}

// Banco de Northvale: palco do prólogo, explorável no mundo aberto.
{
 const bx=NV.bank.x,bz=NV.bank.z,from=solids.length;
 nvMesh(new THREE.BoxGeometry(24,10,14),0x9aa6b4,bx,NV.y+5,bz);
 nvMesh(new THREE.BoxGeometry(25,.6,15),0x5a6674,bx,NV.y+10.3,bz);
 nvMesh(new THREE.BoxGeometry(3,4,.5),0x2a3038,bx-12.05,NV.y+2,bz);
 nvMesh(new THREE.BoxGeometry(1,3.4,1),0xcfd6de,bx-12.6,NV.y+1.7,bz-5.5);
 nvMesh(new THREE.BoxGeometry(1,3.4,1),0xcfd6de,bx-12.6,NV.y+1.7,bz+5.5);
 nvMesh(new THREE.BoxGeometry(2,.35,6),0xb8c0c8,bx-13.2,NV.y+.17,bz);
 for(const z of [bz-3.4,bz+3.4])nvMesh(new THREE.BoxGeometry(.12,2.4,1.6),0x1c222c,bx-12.1,NV.y+3.2,z);
 const cv=document.createElement('canvas');cv.width=512;cv.height=96;{const g=cv.getContext('2d');g.fillStyle='#132033';g.fillRect(0,0,512,96);g.fillStyle='#ffd23f';g.fillRect(0,0,512,8);g.fillRect(0,88,512,8);g.font='bold 38px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('BANCO DE NORTHVALE',256,50)}
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(15,2.8),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));sg.position.set(bx-12.12,NV.y+7.2,bz);sg.rotation.y=-Math.PI/2;nvGroup.add(sg);
 // porta iluminada da agência
 nvMesh(new THREE.BoxGeometry(.2,2.6,2.2),0x5a4a32,bx-12.15,NV.y+1.55,bz);
 nvMesh(new THREE.BoxGeometry(.18,.4,2.6),0xffe0a0,bx-12.25,NV.y+3.1,bz);
 solids.push({x0:bx-12,x1:bx+12,z0:bz-7,z1:bz+7,h:NV.y+10});
 nvRegister(from);
 const g=MB.getContext('2d');g.fillStyle='#2b3a55';g.fillRect((bx-12+MAPR)*MS,(bz-7+MAPR)*MS,24*MS,14*MS);
}

// Pista de pouso de Northvale: gelo compactado, faixas, luzes e hangar.
{
 const sx=NV.strip.x,z0=NV.strip.z0,z1=NV.strip.z1,len=z1-z0,cz=(z0+z1)/2,from=solids.length;
 nvMesh(new THREE.BoxGeometry(12,.08,len),0x343a44,sx,NV.y+.04,cz);
 const marks=[];for(let z=z0+6;z<z1-4;z+=9)marks.push({p:[sx,NV.y+.1,z],s:[.35,.02,4]});
 inst(new THREE.MeshBasicMaterial({color:0xe8eef4}),marks,false);
 for(const dx of [-5.6,5.6]){for(let z=z0+2;z<z1;z+=8)marks.push({p:[sx+dx,NV.y+.2,z],s:[.28,.28,.28]});}
 const rl=[];for(let z=z0+2;z<z1;z+=10)rl.push({p:[sx-6.4,NV.y+.25,z],s:[.34,.34,.34]},{p:[sx+6.4,NV.y+.25,z],s:[.34,.34,.34]});
 inst(new THREE.MeshBasicMaterial({color:0x6ad0ff}),rl,false);
 const hx=NV.strip.hangar.x,hz=NV.strip.hangar.z;
 nvMesh(new THREE.BoxGeometry(16,7.5,1),0x8b9eac,hx,NV.y+3.75,hz+6);
 for(const dx of [-7.5,7.5])nvMesh(new THREE.BoxGeometry(1,7.5,12),0x8b9eac,hx+dx,NV.y+3.75,hz);
 nvMesh(new THREE.BoxGeometry(17,.7,13),0x5f6f7e,hx,NV.y+7.85,hz);
 nvMesh(new THREE.BoxGeometry(14,.08,10),0x2c323b,hx,NV.y+.06,hz-.5);
 solids.push({x0:hx-8,x1:hx+8,z0:hz+5.5,z1:hz+6.5,h:NV.y+7.5},{x0:hx-8,x1:hx-7,z0:hz-6,z1:hz+6,h:NV.y+7.5},{x0:hx+7,x1:hx+8,z0:hz-6,z1:hz+6,h:NV.y+7.5});
 nvMesh(new THREE.CylinderGeometry(.1,.14,6,6),0x55606c,hx+11,NV.y+3,hz+4);
 nvMesh(new THREE.ConeGeometry(.7,1.8,6),0xff7a2a,hx+11,NV.y+6.4,hz+5).rotation.x=Math.PI/2;
 nvRegister(from);
 const g=MB.getContext('2d');g.fillStyle='#2c323b';g.fillRect((sx-6+MAPR)*MS,(z0+MAPR)*MS,12*MS,len*MS);g.fillStyle='#7f8c99';g.fillRect((hx-8+MAPR)*MS,(hz-6+MAPR)*MS,16*MS,12*MS);
}

// Local da queda do helicóptero: cratera, destroços e fogo.
{
 const cx=NV.crash.x,cz=NV.crash.z;
 nvMesh(new THREE.CylinderGeometry(5.5,6.5,.16,14),0x5b6470,cx,NV.y+.08,cz);
 nvMesh(new THREE.CylinderGeometry(3.2,3.8,.14,12),0x2d3138,cx,NV.y+.12,cz);
 const wreck=new THREE.Group();wreck.position.set(cx,NV.y+.4,cz);wreck.rotation.set(.25,.6,.42);nvGroup.add(wreck);
 const wm=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(BOX,mat(c));m.scale.set(w,h,d);m.position.set(x,y,z);wreck.add(m);return m};
 wm(2.4,1.8,4.6,0x1e2126,0,1,0);wm(.8,.8,3.4,0x1e2126,0,.7,-3.6);wm(.4,1.8,.4,0x26292e,0,1.5,-5);
 wm(1.8,1,1.8,0x2a3138,0,1.1,2.4);wm(7,.16,.5,0x22262b,1.2,.3,2.8);wm(2.2,.5,.5,0x1a1c20,-2.4,.5,-2.2);
 window.NVWRECK={x:cx,z:cz,group:wreck};
 solids.push({x0:cx-2.6,x1:cx+2.6,z0:cz-2.6,z1:cz+2.6,h:NV.y+2.4});
 // labaredas animadas
 const flames=[];for(let i=0;i<5;i++){const f=new THREE.Mesh(new THREE.ConeGeometry(.5,1.6,5),new THREE.MeshBasicMaterial({color:i%2?0xffb03a:0xff5a1e,transparent:true,opacity:.85}));f.position.set(cx+(i-2)*.5,NV.y+2.2,cz+(i%2?.4:-.3));nvGroup.add(f);flames.push(f)}
 nvFlames=flames;
 HOOKS.push(dt=>{if(!nvFlames.length||Math.hypot(P.x-cx,P.z-cz)>150)return;const t=performance.now()/1000;nvFlames.forEach((f,i)=>{const s=.75+.35*Math.sin(t*9+i*1.7);f.scale.set(s,s*1.1+ .15*Math.sin(t*13+i),s);f.rotation.y+=dt*2})});
 const g=MB.getContext('2d');g.fillStyle='#3c4550';g.beginPath();g.arc((cx+MAPR)*MS,(cz+MAPR)*MS,5*MS,0,7);g.fill();
}

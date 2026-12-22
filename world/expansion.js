'use strict';
// Bairro costeiro: via curva, passeio e residências em terreno nivelado.
const coastPath=[];
for(let i=0;i<=80;i++){const t=i/80;coastPath.push({x:504+230*t,z:ZS[9]+95*Math.sin(t*Math.PI/2)})}
const coastBuildings=[];
{
 const roadMaterial=new THREE.MeshLambertMaterial({map:asphT});const b=mkBuf(),marks=[],trees=[],leaves=[];
 for(let i=1;i<coastPath.length;i++){
  const a=coastPath[i-1],p=coastPath[i],dx=p.x-a.x,dz=p.z-a.z,L=Math.hypot(dx,dz),r=-Math.atan2(dz,dx);
  const m=new THREE.Mesh(BOX,roadMaterial);m.position.set((a.x+p.x)/2,.04,(a.z+p.z)/2);m.scale.set(L+.5,.08,12);m.rotation.y=r;scene.add(m);
  if(i%3===0)marks.push({p:[p.x,.1,p.z],s:[3,.02,.18],r});
 }
 for(let i=0;i<8;i++)for(const side of [-1,1]){
  const x=545+i*22,z=ZS[9]+95*Math.sin((x-504)/230*Math.PI/2)+side*23,h=5+i%3;
  addBox(b,x,h/2,z,12,h,10,side>0?0xc4b8a1:0xa6bdc9);addBox(b,x,h+.3,z,13,.6,11,0x50545b);
  addBox(b,x,h*.6,z-5.05,5,1.5,.1,0x57758c);
  solids.push({x0:x-6,x1:x+6,z0:z-5,z1:z+5,h});coastBuildings.push({x,z});
  trees.push({p:[x+8,1.5,z],s:[.6,3,.6]});leaves.push({p:[x+8,3.5,z],s:[3,3,3]});
 }
 bufMesh(b,imat,true);inst(mat(0xffffff),marks,false);inst(mat(0x705037),trees,false);inst(mat(0x397c49),leaves,false,CONE);
}

/* ---------- região desértica/rochosa a oeste (platô nivelado) ---------- */
{
  const cx=-760,cz=0;
  /* solo arenoso */
  const ground=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0xc9b88a}));
  ground.scale.set(280,.08,520);ground.position.set(cx,.04,cz);scene.add(ground);
  /* estrada de terra */
  const road=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x8a7a5a}));
  road.scale.set(14,.06,520);road.position.set(cx,.07,cz);scene.add(road);
  /* rochas instanciadas */
  const rocks=[],bush=[];
  for(let i=0;i<60;i++){const x=cx+rnd(-120,120),z=cz+rnd(-240,240);rocks.push({p:[x,1.2+rnd(0,1.2),z],s:[rnd(1.2,3.2),rnd(1,2.4),rnd(1.2,3.2)],r:rnd(0,6.28)});solids.push({x0:x-1.8,x1:x+1.8,z0:z-1.8,z1:z+1.8,h:2.4})}
  for(let i=0;i<25;i++){const x=cx+rnd(-120,120),z=cz+rnd(-240,240);bush.push({p:[x,.6,z],s:[.8,1.2,.8]})}
  inst(mat(0x7a6a52),rocks,true);
  inst(mat(0x5a6a3a),bush,false,CONE);
  /* pequeno posto / abrigo */
  const b=new THREE.BufferGeometry();
  /* abrigo de pedra */
  for(const [x,z] of [[-720,-120],[-800,90]]){addBox(b,x,1.6,z,8,3.2,8,0x8a7a6a);solids.push({x0:x-4,x1:x+4,z0:z-4,z1:z+4,h:3.2})}
  bufMesh(b,imat,true);
}

/* ---------- região rural/fazenda a leste (platô nivelado) ---------- */
{
  const cx=760,cz=0;
  const ground=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x7fa06a}));
  ground.scale.set(300,.08,520);ground.position.set(cx,.04,cz);scene.add(ground);
  const road=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x8a7a5a}));
  road.scale.set(12,.06,520);road.position.set(cx,.07,cz);scene.add(road);
  const barns=new THREE.BufferGeometry();
  for(const [x,z] of [[700,-150],[820,100],[740,200]]){addBox(barns,x,2.5,z,14,5,10,0x8a5a3a);addBox(barns,x,5.2,z,15,.6,11,0x5a3a2a);solids.push({x0:x-7,x1:x+7,z0:z-5,z1:z+5,h:5.5})}
  bufMesh(barns,imat,true);
  const fences=[],trees=[];
  for(let i=0;i<40;i++){const x=cx+rnd(-130,130),z=cz+rnd(-240,240);trees.push({p:[x,2,z],s:[.5,4,.5]});fences.push({p:[x+.6,.6,z],s:[.1,1.2,.1]})}
  inst(mat(0x705037),trees,false);inst(mat(0x9a8a60),fences,false);
  /* plantações (linhas) */
  const crops=[];
  for(let r=-4;r<=4;r++)for(let c=-6;c<=6;c++)crops.push({p:[cx-80+r*18,.15,cz-180+c*22],s:[14,.3,1.2]});
  inst(mat(0x4a8a3a),crops,false);
}

/* ---------- região industrial ao norte (platô nivelado) ---------- */
{
  const cx=0,cz=-760;
  const ground=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x6a6a70}));
  ground.scale.set(520,.08,280);ground.position.set(cx,.04,cz);scene.add(ground);
  const road=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x4a4a50}));
  road.scale.set(520,.06,14);road.position.set(cx,.07,cz);scene.add(road);
  const fabs=new THREE.BufferGeometry();
  for(const [x,z] of [[-180,-720],[0,-780],[180,-740],[-120,-800]]){addBox(fabs,x,4,z,22,8,16,0x5a5a62);addBox(fabs,x,8.5,z,23,.8,17,0x4a4a52);solids.push({x0:x-11,x1:x+11,z0:z-8,z1:z+8,h:9})}
  bufMesh(fabs,imat,true);
  /* chaminés */
  const chim=new THREE.BufferGeometry();
  for(const [x,z] of [[-180,-720],[0,-780],[180,-740]]){addBox(chim,x,12,z,1.4,8,1.4,0x8a4a3a);solids.push({x0:x-.7,x1:x+.7,z0:z-.7,z1:z+.7,h:16})}
  bufMesh(chim,imat,true);
  /* contêineres */
  const cont=[];
  for(let i=0;i<20;i++)cont.push({p:[cx+rnd(-200,200),1.3,cz+rnd(-100,100)],s:[2.4,2.6,6],r:Math.random()<.5?0:Math.PI/2});
  inst(mat(0xc03030),cont,true);
}

/* ---------- região portuária ao sul (platô nivelado) ---------- */
{
  const cx=0,cz=760;
  const ground=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x5a5a60}));
  ground.scale.set(520,.08,280);ground.position.set(cx,.04,cz);scene.add(ground);
  const water=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x1a3a6a,transparent:true,opacity:.85}));
  water.scale.set(200,.05,260);water.position.set(cx+180,.02,cz);scene.add(water);
  const road=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x4a4a50}));
  road.scale.set(520,.06,14);road.position.set(cx,.07,cz-60);scene.add(road);
  const cranes=new THREE.BufferGeometry();
  for(const x of [-180,-60,60,180]){addBox(cranes,x,6,cz-40,3,12,3,0xd0a020);addBox(cranes,x,13,cz-40,18,.8,2,0xd0a020);solids.push({x0:x-1.5,x1:x+1.5,z0:cz-42,z1:cz-38,h:14})}
  bufMesh(cranes,imat,true);
  const containers=[];
  for(let i=0;i<30;i++)containers.push({p:[cx+rnd(-220,120),1.3,cz+rnd(-60,60)],s:[2.4,2.6,6],r:Math.random()<.5?0:Math.PI/2});
  inst(mat(0x2f6fd0),containers,true);
  /* navio */
  const ship=new THREE.BufferGeometry();
  addBox(ship,120,2,cz+40,80,4,20,0x8a8a90);addBox(ship,120,4.5,cz+40,60,1,16,0x6a6a72);solids.push({x0:80,x1:160,z0:cz+30,z1:cz+50,h:5});
  bufMesh(ship,imat,true);
}

/* ---------- bairro residencial rico ao noroeste (platô nivelado) ---------- */
{
  const cx=-760,cz=-760;
  const ground=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x8fa07a}));
  ground.scale.set(280,.08,280);ground.position.set(cx,.04,cz);scene.add(ground);
  const road=new THREE.Mesh(BOX,new THREE.MeshLambertMaterial({color:0x6a6a70}));
  road.scale.set(280,.06,12);road.position.set(cx,.07,cz);scene.add(road);
  const mans=new THREE.BufferGeometry();
  for(const [x,z] of [[-820,-820],[-700,-780],[-760,-700],[-840,-700]]){addBox(mans,x,2,z,16,4,14,0xd8d0b8);addBox(mans,x,4.5,z,17,.6,15,0x5a5a5a);addBox(mans,x+6,1.5,z+5,3,3,4,0x9a8a6a);solids.push({x0:x-8,x1:x+8,z0:z-7,z1:z+7,h:5})}
  bufMesh(mans,imat,true);
  const trees=[];
  for(let i=0;i<30;i++)trees.push({p:[cx+rnd(-120,120),3,cz+rnd(-120,120)],s:[.6,6,.6]});
  inst(mat(0x705037),trees,false);
  const leaves=[];
  for(let i=0;i<30;i++)leaves.push({p:[cx+rnd(-120,120),6,cz+rnd(-120,120)],s:[4,4,4]});
  inst(mat(0x3a8a4a),leaves,false,CONE);
}

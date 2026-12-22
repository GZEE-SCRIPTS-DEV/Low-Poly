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

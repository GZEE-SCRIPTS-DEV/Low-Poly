'use strict';
/* ---------- marina na costa leste ---------- */
{
  const a=-.28,cs=Math.cos(a),sn=Math.sin(a);let r=700;while(r<1450&&terrainH(cs*r,sn*r)>SEA+.5)r+=4;
  const sx=cs*r,sz=sn*r,px=-sn,pz=cs;
  const mp={id:'marina',ic:'boat',n:'Marina Porto Azul',c:0x40a0d0,x:cs*(r-16),z:sn*(r-16),out:1};places.push(mp);pad(mp,mp.x,mp.z,terrainH(mp.x,mp.z)+.25);
  inst(mat(0xffffff),[{p:[cs*(r+14),.5,sn*(r+14)],s:[70,.4,8],r:-a,c:0x8a6a4a},{p:[cs*(r-30),terrainH(cs*(r-30),sn*(r-30))+2,sn*(r-30)],s:[10,4,8],r:-a,c:0xd8d2c4}],true);
  window.MARINA={x:sx,z:sz,ang:a,boats:[{x:sx+cs*28+px*9,z:sz+sn*28+pz*9,h:Math.PI/2-a},{x:sx+cs*28-px*9,z:sz+sn*28-pz*9,h:Math.PI/2-a}]};
}
inst(mat(0xffffff),trunks,true);inst(mat(0xffffff),crowns,true);
/* floresta nas montanhas */
{const FT=[],FC=[],cap=mobile?700:1700;let tr=0;
  while(FT.length<cap&&tr++<16000){const x=rnd(-1400,1400),z=rnd(-1400,1400);if(Math.max(Math.abs(x),Math.abs(z))<PLAT+10||(x>AP.x0-30&&x<AP.x1+30&&z>AP.z0-30&&z<AP.z1+30))continue;const h=terrainH(x,z);if(h<1.5||h>95||fbm(x*.02,z*.02)<.38)continue;
    const t=rnd(2.4,4.2);FT.push({p:[x,h+t*.6,z],s:[.7,t*1.2,.7],c:0x5a3a22});FC.push({p:[x,h+t*1.9,z],s:[t*1.5,t*1.8,t*1.5],c:pick([0x2a6a34,0x1f5a2a,0x34763a])})}
  inst(mat(0xffffff),FT,false);inst(mat(0xffffff),FC,false,CONE)}
/* postes, árvores de rua e placas */
const poles=[],heads=[],stT=[],stC=[],brk=[];
for(let bi=0;bi<N;bi++)for(let bj=0;bj<N;bj++){
  const x0=BX0[bi],x1=BX1[bi],z0=BZ0[bj],z1=BZ1[bj];
  for(let x=x0+14;x<x1-8;x+=34)for(const z of[z0+1.1,z1-1.1]){
    if(!mobile||(x|0)%2===0){poles.push({p:[x,3.5,z],s:[.25,7,.25],c:0x444a50});heads.push({p:[x,7.1,z],s:[.9,.3,.9]})}
    const tx=x+17;if(tx<x1-6){stT.push({p:[tx,1.4,z],s:[.5,2.8,.5],c:0x5a3a22});stC.push({p:[tx,3.8,z],s:[2.8,3,2.8],c:lp([0x3a8a44,0x2f7a3a,0x4a9a3a])})}}
  for(let z=z0+14;z<z1-8;z+=34)for(const x of[x0+1.1,x1-1.1]){poles.push({p:[x,3.5,z],s:[.25,7,.25],c:0x444a50});heads.push({p:[x,7.1,z],s:[.9,.3,.9]});const tz=z+17;if(tz<z1-6){stT.push({p:[x,1.4,tz],s:[.5,2.8,.5],c:0x5a3a22});stC.push({p:[x,3.8,tz],s:[2.8,3,2.8],c:lp([0x3a8a44,0x2f7a3a])})}}
}
/* placas de rua: duas faces legíveis (sem espelhar) em cada cruzamento */
const sgn={p:[],u:[],i:[]};
{const W=512,H=1024,cw=256,ch=32,cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d');
  g.textBaseline='middle';g.textAlign='center';g.font='bold 15px sans-serif';
  for(let r=0;r<=N;r++)for(let k=0;k<2;k++){g.fillStyle='#0b6a3a';g.fillRect(k*cw,r*ch,cw,ch);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(k*cw+2,r*ch+2,cw-4,ch-4);g.fillStyle='#fff';g.fillText((k?EW:NS)[r],k*cw+cw/2,r*ch+ch/2+1)}
  const quad=(c,k,r,flip)=>{const b=sgn.p.length/3,u0=k*cw/W,u1=(k+1)*cw/W,vt=1-r*ch/H,vb=1-(r+1)*ch/H;for(const q of c)sgn.p.push(q[0],q[1],q[2]);if(flip)sgn.u.push(u1,vb,u0,vb,u0,vt,u1,vt);else sgn.u.push(u0,vb,u1,vb,u1,vt,u0,vt);sgn.i.push(b,b+1,b+2,b,b+2,b+3)};
  const hw=1.7,y0=5.35,y1=5.8,y2=5.9,y3=6.35;
  for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){
    const x=XS[i]+RWX[i]/2+1.2,z=ZS[j]+RWZ[j]/2+1.2;
    /* placa A: normal ±z, mostra a rua que cruza (EW[j]); frente +z e verso -z (texto legível dos dois lados) */
    quad([[x-hw,y2,z+.07],[x+hw,y2,z+.07],[x+hw,y3,z+.07],[x-hw,y3,z+.07]],1,j);
    quad([[x+hw,y2,z-.07],[x-hw,y2,z-.07],[x-hw,y3,z-.07],[x+hw,y3,z-.07]],1,j,1);
    /* placa B: normal ±x, mostra NS[i]; frente +x e verso -x */
    quad([[x+.07,y0,z+hw],[x+.07,y0,z-hw],[x+.07,y1,z-hw],[x+.07,y1,z+hw]],0,i);
    quad([[x-.07,y0,z-hw],[x-.07,y0,z+hw],[x-.07,y1,z+hw],[x-.07,y1,z-hw]],0,i,1);
    brk.push({p:[x,6.1,z],s:[.08,.5,.08],c:0x333333},{p:[x,5.6,z],s:[.08,.5,.08],c:0x333333});
    poles.push({p:[x,3.3,z],s:[.055,6.6,.055],c:0x3a4048});
    const sx=XS[i]-RWX[i]/2-1.2,sz=ZS[j]-RWZ[j]/2-1.2;poles.push({p:[sx,3.5,sz],s:[.25,7,.25],c:0x444a50});heads.push({p:[sx,7.1,sz],s:[.9,.3,.9]});
  }
  const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.Float32BufferAttribute(sgn.p,3));gm.setAttribute('uv',new THREE.Float32BufferAttribute(sgn.u,2));gm.setIndex(sgn.i);
  scene.add(new THREE.Mesh(gm,new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)})));}
inst(mat(0xffffff),poles,false);inst(mat(0xffffff),brk,false);inst(mat(0xffffff),stT,false);inst(mat(0xffffff),stC,false,CONE);
const lampMat=new THREE.MeshBasicMaterial({color:0x777777});inst(lampMat,heads,false);
const lgray=new THREE.Color(0x777777),lwarm=new THREE.Color(0xffe6a0);

/* ---------- semáforos nos cruzamentos ---------- */
const tlPoles=[],tlRed=[],tlYel=[],tlGrn=[];
for(let i=1;i<N;i++)for(let j=1;j<N;j++){
  if(RWX[i]<15||RWZ[j]<15)continue;
  const x=XS[i],z=ZS[j];
  tlPoles.push({p:[x+RWX[i]/2+1.2,3.5,z+RWZ[j]/2+1.2],s:[.18,7,.18],c:0x2a2a2a});
  tlRed.push({p:[x+RWX[i]/2+1.2,6.6,z+RWZ[j]/2+1.2],s:[.5,.35,.2],c:0xff3030});
  tlYel.push({p:[x+RWX[i]/2+1.2,6.0,z+RWZ[j]/2+1.2],s:[.5,.35,.2],c:0xffd030});
  tlGrn.push({p:[x+RWX[i]/2+1.2,5.4,z+RWZ[j]/2+1.2],s:[.5,.35,.2],c:0x30d030});
}
inst(mat(0xffffff),tlPoles,false);inst(mat(0xffffff),tlRed,false);inst(mat(0xffffff),tlYel,false);inst(mat(0xffffff),tlGrn,false);

/* ---------- ponte sobre o lago central ---------- */
{
  const bx0=-200,bx1=250,bz=-280,by=4.5,bw=14;
  const b=mkBuf();
  addBox(b,(bx0+bx1)/2,by,bz,bx1-bx0,bw,.6,0x8a8c92,8,8);
  /* guarda-corpos */
  addBox(b,(bx0+bx1)/2,by+1.2,bz-bw/2+0.3,bx1-bx0,.9,.25,0xb8bcc4,8,8);
  addBox(b,(bx0+bx1)/2,by+1.2,bz+bw/2-0.3,bx1-bx0,.9,.25,0xb8bcc4,8,8);
  /* pilares */
  for(let x=bx0+20;x<bx1;x+=40){addBox(b,x,by/2,bz,1.6,by,1.6,0x6a6a72,8,8);solids.push({x0:x-.8,x1:x+.8,z0:bz-.8,z1:bz+.8,h:by})}
  bufMesh(b,imat,true);
  /* faixas na ponte */
  for(let x=bx0+5;x<bx1;x+=9)addBox(b,x,by+.31,bz,3.2,.02,.18,0xffffff,8,8);
}

/* ---------- viaduto sobre o vale ao norte ---------- */
{
  const x0=-380,x1=380,z=-480,by=38,bw=16;
  const b=mkBuf();
  addBox(b,(x0+x1)/2,by,z,x1-x0,bw,.8,0x8a8c92,8,8);
  addBox(b,(x0+x1)/2,by+1.3,z-bw/2+0.3,x1-x0,.9,.25,0xb8bcc4,8,8);
  addBox(b,(x0+x1)/2,by+1.3,z+bw/2-0.3,x1-x0,.9,.25,0xb8bcc4,8,8);
  for(let x=x0+30;x<x1;x+=50){addBox(b,x,by/2,z,2.2,by,2.2,0x6a6a72,8,8);solids.push({x0:x-1.1,x1:x+1.1,z0:z-1.1,z1:z+1.1,h:by})}
  bufMesh(b,imat,true);
}

/* ---------- túnel ao norte ---------- */
{
  const z=-600,x0=-180,x1=180,by=2,bw=16,bh=8;
  const b=mkBuf();
  /* paredes laterais */
  addBox(b,(x0+x1)/2,by+bh/2,z-bw/2,.5,bh,x1-x0,0x6a6a72,8,8);
  addBox(b,(x0+x1)/2,by+bh/2,z+bw/2,.5,bh,x1-x0,0x6a6a72,8,8);
  /* teto */
  addBox(b,(x0+x1)/2,by+bh,z,bw,.6,x1-x0,0x5a5a62,8,8);
  /* iluminação interna */
  for(let x=x0+20;x<x1;x+=40)addBox(b,x,by+bh-0.5,z,0.3,0.2,0.3,0xffd080,8,8);
  bufMesh(b,imat,true);
}


/* ---------- ponte sobre o lago sul ---------- */
{
  const x=-200,bz0=180,bz1=420,by=3.5,bw=14;
  const b=mkBuf();
  addBox(b,x,by,(bz0+bz1)/2,bw,bz1-bz0,.6,0x8a8c92,8,8);
  addBox(b,x,by+1.2,(bz0+bz1)/2-bw/2+0.3,.25,bz1-bz0,.9,0xb8bcc4,8,8);
  addBox(b,x,by+1.2,(bz0+bz1)/2+bw/2-0.3,.25,bz1-bz0,.9,0xb8bcc4,8,8);
  for(let z=bz0+20;z<bz1;z+=40){addBox(b,x,by/2,z,1.6,by,1.6,0x6a6a72,8,8);solids.push({x0:x-.8,x1:x+.8,z0:z-.8,z1:z+.8,h:by})}
  bufMesh(b,imat,true);
}

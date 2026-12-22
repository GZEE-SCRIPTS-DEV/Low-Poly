'use strict';
/* ---------- vida na cidade: mobiliário urbano, carros estacionados, viaturas nas delegacias, mais trânsito e pedestres ---------- */
(function streetFurniture(){
  const bins=[],bench=[],hyd=[],bus=[],busG=[];
  for(let bi=0;bi<N;bi++)for(let bj=0;bj<N;bj++){
    const x0=BX0[bi]+.9,x1=BX1[bi]-.9,z0=BZ0[bj]+.9,z1=BZ1[bj]-.9,cx=(x0+x1)/2,cz=(z0+z1)/2;
    if(DIAGS.some(d=>diagDist(cx,cz,d)<d.w/2+18))continue;
    const h=Math.abs((bi*53+bj*97)|0);
    const corners=[[x0,z0],[x1,z0],[x0,z1],[x1,z1]];
    if(h%3===0){const c=corners[(h>>2)%4];if(!onDiag(c[0],c[1]))bins.push({p:[c[0],.75,c[1]],s:[.42,1,.42],c:0x2a4a3a},{p:[c[0]+.5,.7,c[1]+.3],s:[.36,.86,.36],c:0x3a5a48})}
    if(h%4===1){const bx=cx+((h%7)-3)*3,bz=z1;
      if(!onDiag(bx,bz)&&!onDiag(bx,bz-1))bench.push(
        {p:[bx,.7,bz-.4],s:[1.9,.1,.55],c:0x9a6a3a},{p:[bx,1.1,bz-.68],s:[1.9,.55,.1],c:0x9a6a3a},
        {p:[bx-.75,.47,bz-.4],s:[.12,.44,.5],c:0x2a2e33},{p:[bx+.75,.47,bz-.4],s:[.12,.44,.5],c:0x2a2e33});
    }
    if(h%5===2){const hx=x0+((h%5)+1)*3,hz=cz;
      if(!onDiag(hx,hz))hyd.push({p:[hx,.6,hz],s:[.28,.7,.28],c:0xd03030},{p:[hx,1.0,hz],s:[.42,.14,.42],c:0xd03030});
    }
    if(h%9===3&&(bi%3===1||bj%3===1)){const bx=cx,bz=z0+1;
      if(!onDiag(bx,bz)&&!onDiag(bx,bz+2)&&!onDiag(bx+2,bz)&&!onDiag(bx-2,bz)){
        bus.push({p:[bx,1.65,bz+1],s:[5.2,.16,1.7],c:0x2f6fd0},{p:[bx+2.5,1.45,bz+1],s:[.1,2.4,1.6],c:0x8a949e},{p:[bx-2.5,1.45,bz+1],s:[.1,2.4,1.6],c:0x8a949e},{p:[bx,.7,bz+.3],s:[3.2,.1,.5],c:0x8a6a4a},{p:[bx+3.3,1.6,bz+1.4],s:[.09,2.7,.09],c:0x2a2e33},{p:[bx+3.3,2.7,bz+1.4],s:[.7,.7,.1],c:0x2f6fd0});
        busG.push({p:[bx,1.45,bz+1.85],s:[4.6,1.2,.08],c:0xd8e4ee});
      }
    }
  }
  const white=mat(0xffffff);
  inst(white,bins,true,CYL);inst(white,bench,true);inst(white,hyd,true,CYL);inst(white,bus,true);
  const glass=new THREE.MeshLambertMaterial({color:0xb8d4e8,transparent:true,opacity:.5,depthWrite:false});
  inst(glass,busG,false);
})();

/* ---------- carros estacionados nas calçadas e viaturas nas delegacias ---------- */
let parkT=2.5;
const STREET_COL=[0xe8e8e8,0x2a2a2a,0xc03030,0x3070c0,0xe0b030,0x40a060,0x888888,0xf0f0f0,0x8a4ad0];
function addParkedNear(){
  if(cars.filter(c=>c.own==='street').length>=7)return;
  for(let k=0;k<24;k++){
    const i=Math.random()*(N+1)|0,j=Math.random()*(N+1)|0;
    if(Math.hypot(XS[i]-P.x,ZS[j]-P.z)<40||Math.hypot(XS[i]-P.x,ZS[j]-P.z)>125)continue;
    let x,z,h;
    if(Math.random()<.5){
      const j2=j+1<=N?j+1:j-1;if(j2<0||j2>N)continue;
      const z0=Math.min(ZS[j],ZS[j2]),z1=Math.max(ZS[j],ZS[j2]),side=Math.random()<.5?1:-1;
      x=XS[i]+side*(RWX[i]/2-1.7);z=rnd(z0+13,z1-13);h=side>0?Math.PI:0;
    }else{
      const i2=i+1<=N?i+1:i-1;if(i2<0||i2>N)continue;
      const x0=Math.min(XS[i],XS[i2]),x1=Math.max(XS[i],XS[i2]),side=Math.random()<.5?1:-1;
      z=ZS[j]+side*(RWZ[j]/2-1.7);x=rnd(x0+13,x1-13);h=side>0?-Math.PI/2:Math.PI/2;
    }
    if(gh(x,z)!==0||inSolid(x,z)||onDiag(x,z))continue;
    if(cars.some(c=>Math.hypot(c.x-x,c.z-z)<9))continue;
    const c=spawnCar(pick(['hatch','sedan','truck','van','old','sport']),x,z,h,'parked',pick(STREET_COL));
    c.own='street';return;
  }
}
const POLST=places.filter(p=>p.id==='pol'),polStationDone=new Set();
function stationLife(){
  for(const pl of POLST){
    if(polStationDone.has(pl)||dist2(pl,P)>125)continue;
    polStationDone.add(pl);
    const q=sidewalkPoint(pl.x,pl.z,9,20);spawnCop(q.x,q.z,1);
    const c=spawnCar('police',pl.x+10,pl.z+4,Math.atan2(-10,-4),'parked');pushOut(c,1.8);c.own='station';c.hp=130;
    if(polStationDone.size>=POLST.length)break;
  }
}
HOOKS.push(dt=>{
  if(!started||paused)return;
  stationLife();
  if((parkT-=dt)<=0){
    parkT=2.4;addParkedNear();
    for(const c of cars.slice())if(c.own==='street'&&dist2(c,P)>175)removeCar(c);
  }
  /* batedores policiais extras em perseguições mais vivas */
  if(S.wanted>=1&&cops.filter(o=>!o.dead&&!o.patrol).length<Math.min(2+S.wanted,7)&&(window._copT=(window._copT||0)-dt)<=0){
    window._copT=2.2;const tg=P.car||P;const c=spawnCar('police',0,0,0,'police');if(placeTraffic(c,55,120)){c.kind='police';c.v=12;c.chase=tg}else removeCar(c);
  }
});
/* mais pedestres e veículos para a cidade parecer viva (GTA-like), mantendo o celular leve */
const _initLife=init;
init=function(){
  _initLife();
  for(let i=0;i<(mobile?3:10);i++)spawnPed();
  if(!mobile)for(let i=0;i<5;i++)spawnTraffic();
};

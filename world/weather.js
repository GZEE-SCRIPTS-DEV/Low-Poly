'use strict';
/* ---------- clima dinâmico: nuvens em movimento, chuva, neblina, relâmpagos e previsão ---------- */
const WX={type:'clear',w:{clear:1,cloudy:0,rain:0,fog:0},dur:rnd(70,120),flash:0,nextFlash:5,wind:1};
const WLABEL={clear:'Ensolarado',cloudy:'Nublado',rain:'Chuva',fog:'Neblina',snow:'Neve'};
const WICON={clear:'☀️',cloudy:'☁️',rain:'🌧️',fog:'🌫️',snow:'❄️'};
/* nuvens low-poly em InstancedMesh (1 draw call) */
const CLD_N=42,cldData=[],cldMesh=(()=>{
  const im=new THREE.InstancedMesh(BOX,new THREE.MeshLambertMaterial({color:0xffffff}),CLD_N);im.frustumCulled=false;im.castShadow=false;im.receiveShadow=false;
  for(let i=0;i<CLD_N;i++){const g=i/3|0;cldData.push({x:rnd(-950,950)+(i%3)*14,y:rnd(125,185),z:rnd(-950,950),w:rnd(34,64),h:rnd(7,12),d:rnd(28,52),sp:rnd(3,6)});}
  scene.add(im);return im;
})();
const _cm=new THREE.Matrix4();
function cldTick(dt,px,pz){
  for(let i=0;i<CLD_N;i++){const c=cldData[i];c.x+=c.sp*WX.wind*dt;if(c.x>px+980)c.x-=1960;if(c.x<px-980)c.x+=1960;if(c.z>pz+980)c.z-=1960;if(c.z<pz-980)c.z+=1960;
    _cm.makeScale(c.w*(1+WX.w.cloudy*.25),c.h,c.d);_cm.setPosition(c.x,c.y+(WX.w.cloudy*18),c.z);cldMesh.setMatrixAt(i,_cm);}
  cldMesh.instanceMatrix.needsUpdate=true;
}
/* chuva em partículas (Points) */
const RAIN_N=1500,rainPos=new Float32Array(RAIN_N*3),rainGeo=new THREE.BufferGeometry();
for(let i=0;i<RAIN_N;i++){rainPos[i*3]=rnd(-70,70);rainPos[i*3+1]=rnd(5,55);rainPos[i*3+2]=rnd(-70,70);}
rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPos,3));
const rainMat=new THREE.PointsMaterial({color:0xa8c8f0,size:.32,transparent:true,opacity:0,depthWrite:false});
const rainMesh=new THREE.Points(rainGeo,rainMat);rainMesh.frustumCulled=false;rainMesh.visible=false;scene.add(rainMesh);
/* neblina: mantém base do fog definida pelos presets gráficos */
let fogBaseN=null,fogBaseF=null,lastFogN=0,lastFogF=0;
function weatherFog(){
  const curN=scene.fog.near,curF=scene.fog.far;
  if(curN!==lastFogN)fogBaseN=curN;if(curF!==lastFogF)fogBaseF=curF;
  if(fogBaseN==null)return;
  const f=WX.w.fog,r=WX.w.rain,c=WX.w.cloudy;
  const n=Math.max(12,fogBaseN*(1-f*.55-r*.22-c*.08)),far=Math.max(100,fogBaseF*(1-f*.7-r*.38-c*.12));
  scene.fog.near=n;scene.fog.far=far;lastFogN=n;lastFogF=far;
}
/* cores do céu/iluminação depois do ciclo dia/noite */
const _setTimeW=setTime;
setTime=function(min,px,pz){
  const n=_setTimeW(min,px,pz);
  const r=WX.w.rain,f=WX.w.fog,c=WX.w.cloudy,dim=Math.max(r*.38,f*.28,c*.16);
  if(dim>0){sky.c.multiplyScalar(1-dim*.5);scene.fog.color.copy(sky.c)}
  if(WX.flash>0){const k=Math.min(1,WX.flash/.16);sky.c.lerp(_whiteC,k*.75);scene.fog.color.copy(sky.c);hemi.intensity+=k*.85;sun.intensity+=k*.4}
  weatherFog();
  return n;
};
const _whiteC=new THREE.Color(0xffffff);
function weatherTick(dt){
  const px=(P.car||P).x,pz=(P.car||P).z;
  WX.dur-=dt;
  if(WX.dur<=0){
    const r=Math.random();
    WX.type=r<.34?'clear':r<.58?'cloudy':r<.84?'rain':'fog';
    WX.dur=rnd(65,130);WX.wind=rnd(.7,1.5);
    const msg={clear:'O tempo abriu.',cloudy:'O céu ficou nublado.',rain:'Começou a chover.',fog:'A neblina chegou à cidade.'}[WX.type];
    if(typeof started!=='undefined'&&started&&typeof say==='function'&&(typeof panel==='undefined'||!panel)&&(typeof CINE==='undefined'||!CINE))say(msg);
  }
  for(const k in WX.w){const tgt=WX.type===k?1:0;WX.w[k]+=(tgt-WX.w[k])*Math.min(1,dt*.35)}
  if(WX.w.rain>.15){WX.nextFlash-=dt;if(WX.nextFlash<=0){WX.flash=.18;WX.nextFlash=rnd(5,15);if((typeof night!=='undefined')&&night>.2&&typeof nb==='function')setTimeout(()=>nb(1.2,.12,120,.4),40)}}
  if(WX.flash>0)WX.flash=Math.max(0,WX.flash-dt);
  cldTick(dt,px,pz);
  const rw=WX.w.rain;
  rainMesh.visible=rw>.03;
  if(rainMesh.visible){
    rainMat.opacity=rw*.75;rainMesh.position.set(px,0,pz);
    for(let i=0;i<RAIN_N;i++){const o=i*3;rainPos[o+1]-=(38+WX.wind*6)*dt;rainPos[o]+=WX.wind*2.2*dt;
      if(rainPos[o+1]<6){rainPos[o]=rnd(-75,75);rainPos[o+2]=rnd(-75,75);rainPos[o+1]=rnd(40,60)}else if(rainPos[o]>75)rainPos[o]-=150;}
    rainGeo.attributes.position.needsUpdate=true;
  }
  weatherFog();
}
const _uwW=updWorld;
updWorld=function(dt){_uwW(dt);weatherTick(dt)};
function weatherTemp(){
  const n=(typeof night==='number')?night:0,t=(typeof tod==='number')?tod:480;
  return Math.round(24-7*n-6*WX.w.rain-2*WX.w.cloudy-3*WX.w.fog+3*Math.sin(t/1439*Math.PI*2));
}
function weatherForecast(){
  const day=Math.floor(((typeof tod==='number')?tod:0)/1440),r=mulberry(777+day*31),types=['clear','clear','cloudy','rain','fog'],out=[];
  for(let i=0;i<5;i++){
    const ty=i===0?WX.type:types[r()*types.length|0];
    const hi=Math.round(26+r()*6-(ty==='rain'?5:ty==='cloudy'||ty==='fog'?2:0)),lo=Math.round(hi-rnd(7,11));
    out.push({d:i,type:ty,label:WLABEL[ty],icon:WICON[ty],hi,lo});
  }
  return out;
}
window.WEATHER={get type(){return WX.type},get label(){return WLABEL[WX.type]},get icon(){return WICON[WX.type]},get temp(){return weatherTemp()},get wind(){return Math.round(WX.wind*12)},get rain(){return WX.w.rain},get fog(){return WX.w.fog},forecast:weatherForecast,WLABEL,WICON};
window.WX=WX;

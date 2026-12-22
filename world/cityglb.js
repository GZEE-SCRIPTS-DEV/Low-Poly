'use strict';
/* ---------- prédios com modelos 3D do Kenney City Kit (Commercial, CC0) ---------- */
/* Cada modelo é mesclado numa geometria única e desenhado por InstancedMesh (1 chamada por modelo). */
const CITY_MODELS={
  low:['building-a','building-b','building-c','building-d','building-e','building-h'],
  mid:['building-f','building-g','building-i','building-j','building-k','building-l','building-n'],
  sky:['building-m','building-skyscraper-a','building-skyscraper-b','building-skyscraper-c','building-skyscraper-d','building-skyscraper-e']
};
const CITY_BASE='assets/city/';
const CITY_GEO={};
function mergeCityRoot(root){
  root.updateMatrixWorld(true);
  const pos=[],nor=[],uv=[];
  root.traverse(o=>{
    if(!o.isMesh||!o.geometry)return;
    const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
    g.applyMatrix4(o.matrixWorld);
    const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;
    for(let i=0;i<p.count;i++){
      pos.push(p.getX(i),p.getY(i),p.getZ(i));
      nor.push(n?n.getX(i):0,n?n.getY(i):1,n?n.getZ(i):0);
      uv.push(u?u.getX(i):0,u?u.getY(i):0);
    }
    g.dispose();
  });
  if(!pos.length)return null;
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.computeBoundingBox();
  return g;
}
(function loadCityModels(){
  if(typeof THREE.GLTFLoader!=='function'||typeof CITY_GLB==='undefined'||!CITY_GLB.length)return;
  if(!CITY_GLB.length)return;
  const loader=new THREE.GLTFLoader(),all=[];
  for(const k in CITY_MODELS)for(const n of CITY_MODELS[k])all.push(n);
  let pending=all.length,done=false;
  const finish=()=>{if(done||--pending>0)return;done=true;placeCityModels()};
  for(const name of all){
    loader.load(CITY_BASE+name+'.glb',gltf=>{
      try{
        const root=gltf.scene,geo=mergeCityRoot(root);
        if(geo){
          let map=null,side=THREE.FrontSide;
          root.traverse(o=>{if(o.isMesh&&o.material){if(!map&&o.material.map)map=o.material.map;if(o.material.side)side=o.material.side}});
          if(map)map.encoding=THREE.LinearEncoding;
          const material=new THREE.MeshLambertMaterial({map:map||null,color:map?0xffffff:0xcfd6e2,side:side});
          CITY_GEO[name]={geo,material,box:geo.boundingBox.clone()};
        }
      }catch(e){}
      finish();
    },undefined,finish);
  }
})();
function placeCityModels(){
  const slots=CITY_GLB,groups=new Map();
  const avail=k=>CITY_MODELS[k].filter(n=>CITY_GEO[n]);
  let assigned=0;
  for(const s of slots){
    let list=avail(s.kind);if(!list.length)list=avail('low')||avail('mid')||avail('sky');
    if(!list.length)continue;
    const hsh=Math.abs((Math.round(s.x*31)+Math.round(s.z*17)+Math.round(s.w*7))|0);
    const name=list[hsh%list.length],mdl=CITY_GEO[name],b=mdl.box;
    const sx=b.max.x-b.min.x,sy=b.max.y-b.min.y,sz=b.max.z-b.min.z;
    const rot90=Math.abs(Math.sin(s.rot))>.7;
    const fx=rot90?sz:sx,fz=rot90?sx:sz;
    let sc=Math.min((s.w-.8)/fx,(s.d-.8)/fz);
    if(s.kind!=='sky')sc=Math.min(sc,Math.max(9,s.h*1.25)/sy);
    if(!isFinite(sc)||sc<=0)continue;
    let g=groups.get(name);if(!g)groups.set(name,g=[]);
    g.push({s,sc,ymin:b.min.y});assigned++;
  }
  const m=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0),v=new THREE.Vector3(),sv=new THREE.Vector3(),col=new THREE.Color();
  const tint=mulberry(77123);
  for(const [name,list] of groups){
    const mdl=CITY_GEO[name];
    const im=new THREE.InstancedMesh(mdl.geo,mdl.material,list.length);
    im.frustumCulled=false;im.receiveShadow=true;im.castShadow=!mobile;
    list.forEach((it,i)=>{
      q.setFromAxisAngle(Y,it.s.rot);
      m.compose(v.set(it.s.x,Y0-it.ymin*it.sc,it.s.z),q,sv.set(it.sc,it.sc,it.sc));
      im.setMatrixAt(i,m);
      /* leve variação de cor para a cidade não ficar toda igual */
      col.setHSL(.05+tint()*.55,.06+tint()*.14,.80+tint()*.18);
      im.setColorAt(i,col);
      it.s.sol.h=Y0+(mdl.box.max.y-mdl.box.min.y)*it.sc;
    });
    im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;
    scene.add(im);
  }
  if(assigned===slots.length&&window.CITY_FALLBACK_MESH){scene.remove(window.CITY_FALLBACK_MESH);window.CITY_FALLBACK_MESH=null}
}

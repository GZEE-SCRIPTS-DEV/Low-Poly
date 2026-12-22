'use strict';
/* ---------- chunks (corte de visão) ---------- */
let E,I,L,SW;const CHK=new Map();
function chunk(i,j){const k=((i/3)|0)+','+((j/3)|0);let c=CHK.get(k);if(!c)CHK.set(k,c={E:mkBuf(),I:mkBuf(),L:mkBuf(),SW:mkBuf()});return c}

/* ---------- prédios (com interior, caixa eletrônico e câmera nas lojas) ---------- */
const Y0=.25,T=.6,DW=3.4,DH=3.6,CH=4.6,SIDES=[[1,0],[-1,0],[0,1],[0,-1]],ATMTYPES=['loja','lanche','banco','roupas'];
let BID=0;
/* prédios genéricos (sem interior) viram modelos 3D do Kenney City Kit; guardamos o espaço e uma caixa de reserva */
const CITY_GLB=[];let CITY_FB=null;
function glbFacing(px,pz){
  const bk=blockAt(px,pz);if(!bk)return 0;
  const o=[[px-bk.x0,-Math.PI/2],[bk.x1-px,Math.PI/2],[pz-bk.z0,Math.PI],[bk.z1-pz,0]];
  return o.sort((a,b)=>a[0]-b[0])[0][1];
}
function makeBuilding(px,pz,w,d,h,col,door,type,sign){
  const bid=BID++;foots.push({x:px,z:pz,w,d});
  const sol=(x0,x1,z0,z1,hh)=>solids.push({x0,x1,z0,z1,h:hh});
  if(!sign&&(door<0||type==='casa'||type==='escritorio')){
    const ss={x0:px-w/2,x1:px+w/2,z0:pz-d/2,z1:pz+d/2,h:h+Y0};solids.push(ss);
    addBox(CITY_FB||(CITY_FB=mkBuf()),px,Y0+h/2,pz,w,h,d,col,8,8);
    CITY_GLB.push({x:px,z:pz,w,d,h,kind:h>30?'sky':h>17?'mid':'low',rot:glbFacing(px,pz),sol:ss});
    return bid;
  }
  if(h>14&&LR()<.6)addBox(I,px+lr(-3,3),Y0+h+(door<0?0:.4)+.6,pz+lr(-3,3),2.2,1.2,2.2,0x777b82);
  if(h>28){const ch=lr(6,14);addBox(E,px,Y0+h+ch/2+.4,pz,w*.6,ch,d*.6,col);addBox(I,px,Y0+h+ch+2,pz,.3,4,.3,0x333333)}
  if(door<0){addBox(E,px,Y0+h/2,pz,w,h,d,col);sol(px-w/2,px+w/2,pz-d/2,pz+d/2,h+Y0);return bid}
  const wall=(cx,cz,sx,sz)=>{addBox(E,cx,Y0+h/2,cz,sx,h,sz,col);sol(cx-sx/2,cx+sx/2,cz-sz/2,cz+sz/2,h+Y0)};
  SIDES.forEach(([sx,sz],k)=>{
    const along=sx?d:w-2*T,cx=px+sx*(w/2-T/2),cz=pz+sz*(d/2-T/2);
    if(k!==door){wall(cx,cz,sx?T:along,sx?along:T);return}
    const seg=(along-DW)/2;
    for(const sg of[-1,1]){const off=sg*(DW/2+seg/2);wall(sx?cx:px+off,sx?pz+off:cz,sx?T:seg,sx?seg:T)}
    addBox(E,cx,Y0+DH+(h-DH)/2,cz,sx?T:DW,h-DH,sx?DW:T,col);
  });
  const iw=w-2*T,id=d-2*T;
  /* acabamento externo: faixas entre andares, parapeito no telhado e degrau na porta */
  const trim=(c,y,hh)=>{for(const sg of[-1,1]){addBox(E,px+sg*(w/2+.04),y,pz,.16,hh,d+.2,c,8,8);addBox(E,px,y,pz+sg*(d/2+.04),w+.2,hh,.16,c,8,8)}};
  const dc=new THREE.Color(col).multiplyScalar(.78).getHex(),lc=new THREE.Color(col).multiplyScalar(1.12).getHex();
  for(let fy=Y0+CH;fy<Y0+h-2;fy+=CH*2)trim(dc,fy,.35);
  trim(dc,Y0+h+.35,.7);
  trim(lc,Y0+.3,.35);
  {const[ddx,ddz]=SIDES[door>=0?door:0];addBox(E,px+ddx*(w/2+.5),Y0+.12,pz+ddz*(d/2+.5),ddx?1.2:DW+1.4,.24,ddx?DW+1.4:1.2,0xb8b8be,8,8)}
  if(type==='delegacia'){
    const[fdx,fdz]=SIDES[door>=0?door:0];
    trim(0x1d4ed8,Y0+3.5,.55);
    rSign('POLÍCIA CIVIL',px+fdx*(w/2+.25),Y0+DH+2.6,pz+fdz*(d/2+.25),Math.atan2(fdx,fdz),7.5,1.5,0x1e3a8a,0xffffff);
    addBox(E,px+fdx*(w/2+.35),Y0+DH+.35,pz+fdz*(d/2+.35),fdx?.5:DW+2,.45,fdx?DW+2:.5,0x1e3a8a,8,8);
  }
  addBox(I,px,Y0+.05,pz,iw,.1,id,pick([0x8a6a4a,0xb8b0a0,0x6a7078,0x9a8a7a]));
  addBox(I,px,Y0+CH+.15,pz,iw,.3,id,0xe8e4dc);addBox(I,px,Y0+h+.2,pz,w,.4,d,0x77797e);
  addBox(L,px,Y0+CH-.05,pz,1.4,.1,1.4,0xfff2c0);
  /* tapete central e quadro na parede */
  addBox(I,px,Y0+.08,pz,Math.min(w-4,8),.06,Math.min(d-4,6),pick([0x8a3a3a,0x3a5a8a,0x3a7a5a,0x6a4a2a]));
  addBox(I,px,Y0+CH*1.5,pz-d/2+T+.05,3,.04,2.2,pick([0x5a4a3a,0x4a5a6a,0x6a5a4a]));
  rooms.push({x0:px-w/2+T,x1:px+w/2-T,z0:pz-d/2+T,z1:pz+d/2-T});
  const[dx,dz]=SIDES[door],bx=-dx,bz=-dz,sx_=-bz,sz_=bx,ra=(bx?w:d)/2-T,rs=(bx?d:w)/2-T;
  const wp=(a,s)=>[px+a*bx+s*sx_,pz+a*bz+s*sz_];
  const fb=(a,s,la,ls,hg,c,sl)=>{const[x,z]=wp(a,s),X=bx?la:ls,Z=bx?ls:la;addBox(I,x,Y0+.1+hg/2,z,X,hg,Z,c);if(sl)sol(x-X/2,x+X/2,z-Z/2,z+Z/2,Y0+.1+hg)};
  const fy=(a,s,la,ls,y0,hg,c)=>{const[x,z]=wp(a,s),X=bx?la:ls,Z=bx?ls:la;addBox(I,x,Y0+y0+hg/2,z,X,hg,Z,c)};
  if(type==='loja'){fb(ra-2.2,0,1.2,Math.min(rs*1.3,9),1.1,0x7a5230,1);for(const s of[-1,1]){fb(ra*.2,s*(rs-.6),ra*1.1,.8,2.2,0x5a4a3a,1);for(let k=0;k<5;k++)fy(ra*.2+(k-2)*ra*.2,s*(rs-.9),.4,.3,1.2+(k%2)*.6,.3,pick([0xd04a2a,0x3a6ad0,0xe0c040,0x3a9a5a]))}fb(ra-1,0,.5,.5,1.5,0xb04040,0);fb(-ra*.3,-rs*.5,1.2,.9,.8,0x2a8ad0,1)}
  else if(type==='casa'){
    fb(ra*.2,rs*.45,2.6,.9,.9,0x3a5a8a,1);fb(0,-rs*.3,1.5,1.5,.8,0x6a4a2a,1);fb(ra-1.6,rs*.35,2.4,1.5,.6,0xa04a4a,1);fb(ra-.6,-rs*.6,.8,1.6,1.8,0x6a5a4a,1);
    fy(-ra*.2,0,3,2,0,.04,pick([0x8a3a3a,0x3a5a8a,0x3a7a5a]));fb(ra*.5,-rs+.7,.6,.6,1.1,0x2f7a3a,0);fy(ra-.1,rs*.6,.05,1,1.6,.7,0x445566)}
  else if(type==='banco'){fb(ra-3,0,1.2,rs*1.6,1.2,0x6a5a3a,1);fb(ra-.8,0,.8,rs*.9,2.4,0x888e98,1);fb(ra-.8,rs*.3,.4,.4,2.7,0xe0c040,0);fb(-ra*.6,rs*.8,.8,.8,1.2,0x2f7a3a,0)}
  else if(type==='roupas'){for(const s of[-1,1]){fb(ra*.1,s*rs*.55,ra*1.2,.6,1.6,0x8a5a7a,1);fb(ra*.1,s*rs*.55,ra*1.1,.7,.5,pick([0xd04a2a,0x3a6ad0,0xe0c040,0x3a9a5a]),0)}fb(ra-1,0,.5,.5,1.7,0xddd2c0,0)}
  else if(type==='oficina'){fb(ra*.3,rs*.5,3.8,1.9,.5,0x555a62,1);fb(ra*.3,-rs*.5,3.8,1.9,.5,0x555a62,1);fb(ra-.8,0,.6,rs*1.4,1.8,0x884422,1);fb(-ra*.4,rs*.6,.7,.7,.9,0xd04a2a,0)}
  else if(type==='lanche'){fb(ra-2,0,1.2,rs*1.3,1.1,0xd0a040,1);for(const s of[-1,1]){fb(-ra*.2,s*rs*.6,1.3,1.3,.8,0xc0c0c8,1);fb(-ra*.2+1.1,s*rs*.6,.5,.5,.5,0xb03030,0)}fb(ra-.6,-rs*.7,.6,1.2,1.9,0x2a8ad0,1)}
  else{for(const a of[-ra*.15,ra*.45])for(const s of[-rs*.5,rs*.5]){fb(a,s,1.7,.9,.8,0x8a8a90,1);fb(a-.9,s,.5,.5,.5,0x333a48,0)}fy(ra-.1,0,.05,rs*1.2,1.8,1.2,0xcfd6e0)}
  if(ATMTYPES.includes(type)){ /* caixa eletrônico no fundo + câmera de segurança no teto */
    const as=-(rs-1.3),[ax,az]=wp(ra-.45,as);
    fb(ra-.45,as,.55,.95,1.9,0x3e444e,1);fy(ra-.74,as,.06,.55,1.15,.4,0x6ad0ff);fy(ra-.74,as,.06,.35,.7,.12,0x222222);
    ATMS.push({x:ax,z:az,fx:dx,fz:dz,bid,type,hp:1});
    const[cx2,cz2]=wp(-ra+.6,rs-.6);CAMS.push({x:cx2,z:cz2,y:Y0+CH-.45,tx:ax,tz:az,bid,type});
  }
  if(door>=0&&(type==='loja'||type==='lanche'||type==='roupas'||type==='banco')){
    const awc=pick([0xd04a2a,0x2a7ad0,0x2a9a5a,0xe0a030]);
    addBox(I,px+dx*(w/2+.9),Y0+DH+.15,pz+dz*(d/2+.9),dx?1.8:DW+1.6,.18,dx?DW+1.6:1.8,awc);
  }
  if(sign){const m=new THREE.Mesh(new THREE.PlaneGeometry(5.6,2.1),new THREE.MeshBasicMaterial({map:signTex(sign)}));m.position.set(px+dx*(w/2+.2),Y0+DH+1.5,pz+dz*(d/2+.2));m.rotation.y=Math.atan2(dx,dz);scene.add(m)}
  if(!sign&&type==='loja')shops.push({x:px,z:pz,w,d,dx,dz,bid});
  return bid;
}
function pad(pl,x,z,y){
  const p=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,.3,16),mat(pl.c));p.position.set(x,y,z);scene.add(p);
  const pil=new THREE.Mesh(new THREE.CylinderGeometry(2.6,2.6,16,12,1,true),new THREE.MeshBasicMaterial({color:pl.c,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));
  pil.position.set(x,y+8,z);scene.add(pil);
}
/* ---------- lugares (cada loja tem um nome único) ---------- */
const PLACES=[
  {id:'deal',ic:'car',n:'Low Motors Concessionária',c:0x2f8fff,bx:8,bz:8,brand:'LMOT'},{id:'used',ic:'car',n:'AutoLow Usados',c:0xe0a030,bx:11,bz:5,brand:'SPDW'},
  {id:'gun',ic:'gun',n:'Ammu-Low Armaria',c:0xff9030,bx:13,bz:4,brand:'AMMO'},{id:'gun',ic:'gun',n:'Gunlord Armas',c:0xff9030,bx:4,bz:8,brand:'GNLD'},{id:'gun',ic:'gun',n:'Arsenal Central',c:0xff9030,bx:15,bz:13},{id:'gun',ic:'gun',n:'Armas Falcão',c:0xff9030,bx:6,bz:14},
  {id:'hosp',ic:'hosp',n:'Hospital Santa Luzia',c:0xe03040,bx:3,bz:3},{id:'hosp',ic:'hosp',n:'Pronto-Socorro Central',c:0xe03040,bx:14,bz:10},
  {id:'pol',ic:'pol',n:'Delegacia Central',c:0x4060ff,bx:12,bz:9},{id:'pol',ic:'pol',n:'2º Distrito Policial',c:0x4060ff,bx:5,bz:12},
  {id:'pol',ic:'pol',n:'3ª Delegacia — Centro Norte',c:0x4060ff,bx:4,bz:4},{id:'pol',ic:'pol',n:'4ª Delegacia — Zona Sul',c:0x4060ff,bx:15,bz:15},
  {id:'pol',ic:'pol',n:'5ª Delegacia — Orla Leste',c:0x4060ff,bx:17,bz:6},{id:'pol',ic:'pol',n:'6ª Delegacia — Vila Oeste',c:0x4060ff,bx:2,bz:12},
  {id:'pol',ic:'pol',n:'7ª Delegacia — Jardim Central',c:0x4060ff,bx:11,bz:2},
  {id:'mall',ic:'bag',n:'Shopping Low City',c:0xc050d0,bx:9,bz:9},
  {id:'uni',ic:'star',n:'Universidade Low',c:0x4060ff,bx:3,bz:3},
  {id:'arena',ic:'star',n:'Arena Low City',c:0xff9030,bx:15,bz:15},
  {id:'cinema',ic:'star',n:'Cinema Low',c:0x8a4ad0,bx:7,bz:7},
  {id:'hotel',ic:'star',n:'Hotel Low City',c:0x2f8fff,bx:10,bz:10},
  {id:'museum',ic:'star',n:'Museu Low City',c:0x9a6a3a,bx:5,bz:5},
  {id:'rest',ic:'food',n:'Restaurante Low',c:0xe0902a,bx:8,bz:8},
  {id:'pharm',ic:'hosp',n:'Farmácia Low',c:0x30b890,bx:6,bz:6},
  {id:'barber',ic:'cloth',n:'Barbearia Low',c:0x9aa0aa,bx:5,bz:5},
  {id:'library',ic:'star',n:'Biblioteca Central',c:0x6a5a3a,bx:9,bz:9},
  {id:'church',ic:'star',n:'Igreja Low City',c:0xe8e0d0,bx:7,bz:7},
  {id:'carwash',ic:'wrench',n:'Lava-Jato Low',c:0x30b8d0,bx:6,bz:6},
  {id:'postoffice',ic:'bag',n:'Correios Low',c:0xffd030,bx:5,bz:5},
  {id:'petshop',ic:'star',n:'Pet Shop Low',c:0xff80c0,bx:4,bz:4},
  {id:'bakery',ic:'food',n:'Padaria Low',c:0xd0a040,bx:5,bz:5},
  {id:'florist',ic:'star',n:'Floricultura Low',c:0x40c040,bx:4,bz:4},
  {id:'gym',ic:'star',n:'Academia Low',c:0xff6040,bx:7,bz:7},
  {id:'salon',ic:'cloth',n:'Salão de Beleza Low',c:0xff80c0,bx:5,bz:5},
  {id:'laundry',ic:'cloth',n:'Lavanderia Low',c:0x40a0d0,bx:5,bz:5},
  {id:'bar',ic:'food',n:'Bar Low',c:0x8a4a2a,bx:6,bz:6},
  {id:'nightclub',ic:'star',n:'Boate Low',c:0x8a2a8a,bx:8,bz:8},
  {id:'bookstore',ic:'star',n:'Livraria Low',c:0x6a4a2a,bx:5,bz:5},
  {id:'jewelry',ic:'star',n:'Joalheria Low',c:0xffd040,bx:4,bz:4},
  {id:'toy',ic:'star',n:'Loja de Brinquedos',c:0xff4080,bx:5,bz:5},
  {id:'electronics',ic:'star',n:'Loja de Eletrônicos',c:0x4080ff,bx:5,bz:5},
  {id:'sports',ic:'star',n:'Loja de Esportes',c:0x40c040,bx:6,bz:6},
  {id:'furniture',ic:'star',n:'Loja de Móveis',c:0x8a6a4a,bx:7,bz:7},
  {id:'hardware',ic:'wrench',n:'Loja de Ferragens',c:0x6a6a6a,bx:6,bz:6},
  {id:'supermarket',ic:'food',n:'Supermercado Low',c:0x40c040,bx:12,bz:12},
  {id:'garage',ic:'wrench',n:'Garagem Low',c:0x6a6a6a,bx:8,bz:8},
  {id:'busstation',ic:'star',n:'Estação de Ônibus',c:0x2f8fff,bx:8,bz:8},
  {id:'trainstation',ic:'star',n:'Estação de Trem',c:0x8a4a2a,bx:10,bz:10},
  {id:'airport',ic:'star',n:'Aeroporto Low',c:0x2f8fff,bx:20,bz:20},
  {id:'port',ic:'star',n:'Porto Low',c:0x8a6a4a,bx:14,bz:14},
  {id:'factory',ic:'star',n:'Fábrica Low',c:0x8a8a8a,bx:12,bz:12},
  {id:'warehouse',ic:'star',n:'Armazém Low',c:0x6a6a6a,bx:10,bz:10},
  {id:'militarybase',ic:'star',n:'Base Militar Low',c:0x4a6a4a,bx:18,bz:18},
  {id:'firestation',ic:'star',n:'Corpo de Bombeiros',c:0xe03040,bx:8,bz:8},
  {id:'medicalcenter',ic:'hosp',n:'Centro Médico',c:0x30b890,bx:9,bz:9},
  {id:'veterinary',ic:'hosp',n:'Veterinária Low',c:0x40c040,bx:5,bz:5},
  {id:'dental',ic:'hosp',n:'Clínica Odontológica',c:0x80c0ff,bx:5,bz:5},
  {id:'optical',ic:'star',n:'Ótica Low',c:0x4080ff,bx:4,bz:4},
  {id:'grocery',ic:'food',n:'Mercadinho Low',c:0x40c040,bx:5,bz:5},
  {id:'butcher',ic:'food',n:'Açougue Low',c:0xc04040,bx:5,bz:5},
  {id:'confectionery',ic:'food',n:'Confeitaria Low',c:0xff80c0,bx:5,bz:5},
  {id:'pizzeria',ic:'food',n:'Pizzaria Low',c:0xe0902a,bx:6,bz:6},
  {id:'sushi',ic:'food',n:'Sushi Bar Low',c:0x40a0d0,bx:5,bz:5},
  {id:'steakhouse',ic:'food',n:'Churrascaria Low',c:0x8a4a2a,bx:8,bz:8},
  {id:'seafood',ic:'food',n:'Frutos do Mar Low',c:0x40a0d0,bx:7,bz:7},
  {id:'vegan',ic:'food',n:'Restaurante Vegano',c:0x40c040,bx:6,bz:6},
  {id:'fastfood',ic:'food',n:'Fast Food Low',c:0xff8040,bx:6,bz:6},
  {id:'cafe',ic:'food',n:'Café Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'teahouse',ic:'food',n:'Casa de Chá Low',c:0x40c0a0,bx:4,bz:4},
  {id:'juicebar',ic:'food',n:'Suco Bar Low',c:0xffc040,bx:4,bz:4},
  {id:'smoothie',ic:'food',n:'Smoothie Bar Low',c:0xff80c0,bx:4,bz:4},
  {id:'yogurt',ic:'food',n:'Iogurteria Low',c:0xc0c0ff,bx:4,bz:4},
  {id:'icecream',ic:'food',n:'Sorveteria Low',c:0xffc0c0,bx:4,bz:4},
  {id:'candystore',ic:'food',n:'Loja de Doces',c:0xff80c0,bx:4,bz:4},
  {id:'donutshop',ic:'food',n:'Donut Shop Low',c:0xff80c0,bx:4,bz:4},
  {id:'cupcake',ic:'food',n:'Cupcake Shop Low',c:0xffc0c0,bx:4,bz:4},
  {id:'cookieshop',ic:'food',n:'Cookie Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'pieshop',ic:'food',n:'Pie Shop Low',c:0xd0a040,bx:4,bz:4},
  {id:'cakeshop',ic:'food',n:'Cake Shop Low',c:0xffc0c0,bx:4,bz:4},
  {id:'muffinshop',ic:'food',n:'Muffin Shop Low',c:0xffc0c0,bx:4,bz:4},
  {id:'brownieshop',ic:'food',n:'Brownie Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'macaronshop',ic:'food',n:'Macaron Shop Low',c:0xffc0c0,bx:4,bz:4},
  {id:'croissantshop',ic:'food',n:'Croissant Shop Low',c:0xd0a040,bx:4,bz:4},
  {id:'bagelshop',ic:'food',n:'Bagel Shop Low',c:0xd0a040,bx:4,bz:4},
  {id:'pretzelshop',ic:'food',n:'Pretzel Shop Low',c:0xd0a040,bx:4,bz:4},
  {id:'waffleshop',ic:'food',n:'Waffle Shop Low',c:0xd0a040,bx:4,bz:4},
  {id:'crepeshop',ic:'food',n:'Crepe Shop Low',c:0xd0a040,bx:4,bz:4},
  {id:'pancakeshop',ic:'food',n:'Pancake Shop Low',c:0xd0a040,bx:4,bz:4},
  {id:'frenchtoastshop',ic:'food',n:'French Toast Shop Low',c:0xd0a040,bx:4,bz:4},
  {id:'milkshakeshop',ic:'food',n:'Milkshake Shop Low',c:0xff80c0,bx:4,bz:4},
  {id:'bubbleteashop',ic:'food',n:'Bubble Tea Shop Low',c:0xff80c0,bx:4,bz:4},
  {id:'hotchocolateshop',ic:'food',n:'Hot Chocolate Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'chaishop',ic:'food',n:'Chai Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'matchashop',ic:'food',n:'Matcha Shop Low',c:0x40c040,bx:4,bz:4},
  {id:'latteshop',ic:'food',n:'Latte Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'espressoshop',ic:'food',n:'Espresso Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'cappuccinoshop',ic:'food',n:'Cappuccino Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'mochashop',ic:'food',n:'Mocha Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'americanoshop',ic:'food',n:'Americano Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'ristrettoshop',ic:'food',n:'Ristretto Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'macchiatoshop',ic:'food',n:'Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'cortadoshop',ic:'food',n:'Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'flatwhiteshop',ic:'food',n:'Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longblackshop',ic:'food',n:'Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortblackshop',ic:'food',n:'Short Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortmacchiatoshop',ic:'food',n:'Short Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longmacchiatoshop',ic:'food',n:'Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortcortadoshop',ic:'food',n:'Short Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longcortadoshop',ic:'food',n:'Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortflatwhiteshop',ic:'food',n:'Short Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longflatwhiteshop',ic:'food',n:'Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlongblackshop',ic:'food',n:'Short Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlongblackshop',ic:'food',n:'Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlongmacchiatoshop',ic:'food',n:'Short Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlongmacchiatoshop',ic:'food',n:'Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlongcortadoshop',ic:'food',n:'Short Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlongcortadoshop',ic:'food',n:'Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlongflatwhiteshop',ic:'food',n:'Short Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlongflatwhiteshop',ic:'food',n:'Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglongblackshop',ic:'food',n:'Short Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglongblackshop',ic:'food',n:'Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglongmacchiatoshop',ic:'food',n:'Short Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglongmacchiatoshop',ic:'food',n:'Long Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglongcortadoshop',ic:'food',n:'Short Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglongcortadoshop',ic:'food',n:'Long Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglongflatwhiteshop',ic:'food',n:'Short Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglongflatwhiteshop',ic:'food',n:'Long Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglongblackshop',ic:'food',n:'Short Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglongblackshop',ic:'food',n:'Long Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglongmacchiatoshop',ic:'food',n:'Short Long Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglongmacchiatoshop',ic:'food',n:'Long Long Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglongcortadoshop',ic:'food',n:'Short Long Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglongcortadoshop',ic:'food',n:'Long Long Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglongflatwhiteshop',ic:'food',n:'Short Long Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglongflatwhiteshop',ic:'food',n:'Long Long Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglongblackshop',ic:'food',n:'Short Long Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglongblackshop',ic:'food',n:'Long Long Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglongmacchiatoshop',ic:'food',n:'Short Long Long Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglongmacchiatoshop',ic:'food',n:'Long Long Long Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglongcortadoshop',ic:'food',n:'Short Long Long Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglongcortadoshop',ic:'food',n:'Long Long Long Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglongflatwhiteshop',ic:'food',n:'Short Long Long Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglongflatwhiteshop',ic:'food',n:'Long Long Long Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglonglongblackshop',ic:'food',n:'Short Long Long Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglonglongblackshop',ic:'food',n:'Long Long Long Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglonglongmacchiatoshop',ic:'food',n:'Short Long Long Long Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglonglongmacchiatoshop',ic:'food',n:'Long Long Long Long Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglonglongcortadoshop',ic:'food',n:'Short Long Long Long Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglonglongcortadoshop',ic:'food',n:'Long Long Long Long Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglonglongflatwhiteshop',ic:'food',n:'Short Long Long Long Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglonglongflatwhiteshop',ic:'food',n:'Long Long Long Long Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglonglonglongblackshop',ic:'food',n:'Short Long Long Long Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglonglonglongblackshop',ic:'food',n:'Long Long Long Long Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglonglonglongmacchiatoshop',ic:'food',n:'Short Long Long Long Long Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglonglonglongmacchiatoshop',ic:'food',n:'Long Long Long Long Long Long Long Macchiato Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglonglonglongcortadoshop',ic:'food',n:'Short Long Long Long Long Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglonglonglongcortadoshop',ic:'food',n:'Long Long Long Long Long Long Long Cortado Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglonglonglongflatwhiteshop',ic:'food',n:'Short Long Long Long Long Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglonglonglongflatwhiteshop',ic:'food',n:'Long Long Long Long Long Long Long Flat White Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'shortlonglonglonglonglonglonglongblackshop',ic:'food',n:'Short Long Long Long Long Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'longlonglonglonglonglonglonglongblackshop',ic:'food',n:'Long Long Long Long Long Long Long Long Black Shop Low',c:0x8a6a4a,bx:4,bz:4},
  {id:'bank',ic:'bank',n:'Banco Low',c:0x2fa860,bx:10,bz:6,brand:'BLOW'},{id:'bank',ic:'bank',n:'CredBank',c:0x2fa860,bx:2,bz:14,brand:'CRBK'},
  {id:'cloth',ic:'cloth',n:'Moda Urbana',c:0xc050d0,bx:7,bz:11},{id:'cloth',ic:'cloth',n:'Estilo & Cia',c:0xc050d0,bx:13,bz:2},{id:'cloth',ic:'cloth',n:'Closet Low',c:0xc050d0,bx:3,bz:9},
  {id:'food',ic:'food',n:'Burger Low',c:0xe0902a,bx:9,bz:9,brand:'BRGR'},{id:'food',ic:'food',n:'Grill King',c:0xe0902a,bx:4,bz:4,brand:'GRLK'},{id:'food',ic:'food',n:'Lanchonete da Vovó',c:0xe0902a,bx:15,bz:6},
  {id:'conv',ic:'bag',n:'Low Soda Express',c:0x30b890,bx:6,bz:6,brand:'LSOD'},{id:'conv',ic:'bag',n:'Fizz Mercado',c:0x30b890,bx:11,bz:11,brand:'FIZZ'},{id:'conv',ic:'bag',n:'Strite Mart',c:0x30b890,bx:2,bz:11,brand:'STRT'},{id:'conv',ic:'bag',n:'Crunchy 24h',c:0x30b890,bx:16,bz:9,brand:'CRCH'},
  {id:'work',ic:'wrench',n:'Oficina Pit Stop',c:0x9aa0aa,bx:9,bz:13},{id:'work',ic:'wrench',n:'Mecânica do Tião',c:0x9aa0aa,bx:5,bz:2},
  {id:'seg',ic:'shield',n:'Low Motors Seguros',c:0x2f8fff,bx:7,bz:15,brand:'LMOT'},
  {id:'m',ic:'star',n:'Contato Dudu',c:0xffd400,bx:2,bz:7,out:1},{id:'m',ic:'star',n:'Contato Mari',c:0xffd400,bx:9,bz:16,out:1},{id:'m',ic:'star',n:'Contato Tião',c:0xffd400,bx:14,bz:5,out:1},{id:'m',ic:'star',n:'Ponto de Encontro',c:0xffd400,bx:16,bz:15,out:1}
];
const PTYPE={deal:'loja',used:'loja',gun:'loja',bank:'banco',seg:'banco',cloth:'roupas',food:'lanche',conv:'lanche',work:'oficina',hosp:'escritorio',pol:'delegacia',mall:'loja',uni:'escritorio',arena:'escritorio',cinema:'escritorio',hotel:'escritorio',museum:'escritorio',rest:'lanche',pharm:'loja',barber:'roupas',library:'escritorio',church:'escritorio',carwash:'oficina',postoffice:'escritorio',petshop:'loja',bakery:'lanche',florist:'loja',gym:'escritorio',salon:'roupas',laundry:'roupas',bar:'lanche',nightclub:'escritorio',bookstore:'loja',jewelry:'loja',toy:'loja',electronics:'loja',sports:'loja',furniture:'loja',hardware:'oficina',supermarket:'lanche',garage:'oficina',busstation:'escritorio',trainstation:'escritorio',airport:'escritorio',port:'escritorio',factory:'oficina',warehouse:'oficina',militarybase:'escritorio',firestation:'escritorio',medicalcenter:'escritorio',veterinary:'escritorio',dental:'escritorio',optical:'loja',grocery:'lanche',butcher:'lanche',confectionery:'lanche',pizzeria:'lanche',sushi:'lanche',steakhouse:'lanche',seafood:'lanche',vegan:'lanche',fastfood:'lanche',cafe:'lanche',teahouse:'lanche',juicebar:'lanche',smoothie:'lanche',yogurt:'lanche',icecream:'lanche',candystore:'lanche',donutshop:'lanche',cupcake:'lanche',cookieshop:'lanche',pieshop:'lanche',cakeshop:'lanche',muffinshop:'lanche',brownieshop:'lanche',macaronshop:'lanche',croissantshop:'lanche',bagelshop:'lanche',pretzelshop:'lanche',waffleshop:'lanche',crepeshop:'lanche',pancakeshop:'lanche',frenchtoastshop:'lanche',milkshakeshop:'lanche',bubbleteashop:'lanche',hotchocolateshop:'lanche',chaishop:'lanche',matchashop:'lanche',latteshop:'lanche',espressoshop:'lanche',cappuccinoshop:'lanche',mochashop:'lanche',americanoshop:'lanche',ristrettoshop:'lanche',macchiatoshop:'lanche',cortadoshop:'lanche',flatwhiteshop:'lanche',longblackshop:'lanche',shortblackshop:'lanche',shortmacchiatoshop:'lanche',longmacchiatoshop:'lanche',shortcortadoshop:'lanche',longcortadoshop:'lanche',shortflatwhiteshop:'lanche',longflatwhiteshop:'lanche',shortlongblackshop:'lanche',longlongblackshop:'lanche',shortlongmacchiatoshop:'lanche',longlongmacchiatoshop:'lanche',shortlongcortadoshop:'lanche',longlongcortadoshop:'lanche',shortlongflatwhiteshop:'lanche',longlongflatwhiteshop:'lanche',shortlonglongblackshop:'lanche',longlonglongblackshop:'lanche',shortlonglongmacchiatoshop:'lanche',longlonglongmacchiatoshop:'lanche',shortlonglongcortadoshop:'lanche',longlonglongcortadoshop:'lanche',shortlonglongflatwhiteshop:'lanche',longlonglongflatwhiteshop:'lanche',shortlonglonglongblackshop:'lanche',longlonglonglongblackshop:'lanche',shortlonglonglongmacchiatoshop:'lanche',longlonglonglongmacchiatoshop:'lanche',shortlonglonglongcortadoshop:'lanche',longlonglonglongcortadoshop:'lanche',shortlonglonglongflatwhiteshop:'lanche',longlonglonglongflatwhiteshop:'lanche',shortlonglonglonglongblackshop:'lanche',longlonglonglonglongblackshop:'lanche',shortlonglonglonglongmacchiatoshop:'lanche',longlonglonglonglongmacchiatoshop:'lanche',shortlonglonglonglongcortadoshop:'lanche',longlonglonglonglongcortadoshop:'lanche',shortlonglonglonglongflatwhiteshop:'lanche',longlonglonglonglongflatwhiteshop:'lanche',shortlonglonglonglonglongblackshop:'lanche',longlonglonglonglonglongblackshop:'lanche',shortlonglonglonglonglongmacchiatoshop:'lanche',longlonglonglonglonglongmacchiatoshop:'lanche',shortlonglonglonglonglongcortadoshop:'lanche',longlonglonglonglonglongcortadoshop:'lanche',shortlonglonglonglonglongflatwhiteshop:'lanche',longlonglonglonglonglongflatwhiteshop:'lanche',shortlonglonglonglonglonglongblackshop:'lanche',longlonglonglonglonglonglongblackshop:'lanche',shortlonglonglonglonglonglongmacchiatoshop:'lanche',longlonglonglonglonglonglongmacchiatoshop:'lanche',shortlonglonglonglonglonglongcortadoshop:'lanche',longlonglonglonglonglonglongcortadoshop:'lanche',shortlonglonglonglonglonglongflatwhiteshop:'lanche',longlonglonglonglonglonglongflatwhiteshop:'lanche',shortlonglonglonglonglonglonglongblackshop:'lanche',longlonglonglonglonglonglonglongblackshop:'lanche'};
const usedB=new Set();
function bigBlock(bx,bz,minW){
  let best=null,bd=1e9;
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
    if(usedB.has(i+','+j))continue;
    const w=BX1[i]-BX0[i],d=BZ1[j]-BZ0[j];if(w<minW||d<minW)continue;
    let bad=false;for(const dg of DIAGS){if(diagDist(BX0[i]+11,BZ0[j]+11,dg)<dg.w/2+16)bad=true}if(bad)continue;
    const q=Math.hypot(i-bx,j-bz);if(q<bd){bd=q;best=[i,j]}
  }
  usedB.add(best[0]+','+best[1]);return best;
}
const PLZ=bigBlock(9,9,44),PMAP=new Map();
for(const p of PLACES){const b=bigBlock(p.bx,p.bz,40);PMAP.set(b[0]+','+b[1],p)}
const trunks=[],crowns=[],palette=[0xc9b99a,0x9fb4c7,0xd7c7c0,0xb7c4a8,0xe0d4a8,0x9aa0b0,0xc98a7a,0xb59a8a,0xa8b8c8,0xd8c0a0];
function park(lx,lz,w,d,fountain){
  addBox(I,lx,.27,lz,w,.04,d,0x4a8a44);addBox(I,lx,.3,lz,1.6,.03,d,0xc8b88a);addBox(I,lx,.3,lz,w,.03,1.6,0xc8b88a);
  const nt=Math.max(3,Math.round(w*d/60));
  for(let k=0;k<nt;k++){const tx=lx+lr(-w/2+2,w/2-2),tz=lz+lr(-d/2+2,d/2-2);if(Math.abs(tx-lx)<1.5||Math.abs(tz-lz)<1.5)continue;
    trunks.push({p:[tx,1.5,tz],s:[.7,2.6,.7],c:0x6b4a2b});crowns.push({p:[tx,4.2,tz],s:[3.2,3.4,3.2],c:lp([0x2f7a3a,0x3a8a44,0x2a6e35,0x4a9a3a])});solids.push({x0:tx-.5,x1:tx+.5,z0:tz-.5,z1:tz+.5,h:6})}
  addBox(I,lx+3,.65,lz+3,1.8,.4,.5,0x8a5a32);addBox(I,lx-3,.65,lz-3,1.8,.4,.5,0x8a5a32);
  if(fountain){addBox(I,lx,.6,lz,5,.7,5,0x9aa0a8);addBox(I,lx,.95,lz,4.2,.1,4.2,0x4aa8e0);addBox(I,lx,1.6,lz,1,1.6,1,0xb8bcc4);solids.push({x0:lx-2.5,x1:lx+2.5,z0:lz-2.5,z1:lz+2.5,h:2.5})}
}
for(let bi=0;bi<N;bi++)for(let bj=0;bj<N;bj++){
  const x0=BX0[bi],x1=BX1[bi],z0=BZ0[bj],z1=BZ1[bj],bw=x1-x0,bd=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2,k=chunk(bi,bj);
  E=k.E;I=k.I;L=k.L;SW=k.SW;
  addBox(SW,cx,.125,cz,bw,.25,bd,0xdddddd,8,8);
  const key=bi+','+bj;
  if(PLZ[0]===bi&&PLZ[1]===bj){park(cx,cz,bw-4,bd-4,true);continue}
  const nx=Math.max(1,Math.round((bw-4)/22)),nz=Math.max(1,Math.round((bd-4)/22)),lw=(bw-4)/nx,ld=(bd-4)/nz,pl=PMAP.get(key);
  for(let ix=0;ix<nx;ix++)for(let iz=0;iz<nz;iz++){
    const lx=x0+2+lw*(ix+.5),lz=z0+2+ld*(iz+.5);
    if(pl&&ix===0&&iz===0){
      const o={...pl,x:lx,z:lz,sx:XS[bi],sz:lz,bi,bj};places.push(o);
      if(pl.out)pad(o,lx,lz,.35);else{const s=Math.min(pl.id==='hosp'?20:pl.id==='mall'?24:pl.id==='uni'?22:pl.id==='arena'?26:pl.id==='cinema'?18:pl.id==='hotel'?20:pl.id==='museum'?20:pl.id==='rest'?16:15,lw-2.5,ld-2.5);const bh=pl.id==='hosp'?14:pl.id==='mall'?8:pl.id==='uni'?12:pl.id==='arena'?10:pl.id==='cinema'?12:pl.id==='hotel'?18:pl.id==='museum'?14:pl.id==='rest'?10:11;makeBuilding(lx,lz,s,s,bh,pl.id==='hosp'?0xf0f0f4:pl.id==='mall'?0xd0c0e0:pl.id==='uni'?0xe0e0f4:pl.id==='arena'?0xe0d0c0:pl.id==='cinema'?0x4a3a6a:pl.id==='hotel'?0xc0d0e8:pl.id==='museum'?0xd8c8a8:pl.id==='rest'?0xe0a040:0xd8d2c4,1,PTYPE[pl.id]||'loja',o);pad(o,lx,lz,.5);if(pl.id==='hosp'){addBox(I,lx,bh+Y0+1,lz,6,.4,1.2,0xe03040);addBox(I,lx,bh+Y0+1,lz,1.2,.4,6,0xe03040)}if(pl.id==='church'){addBox(I,lx,bh+Y0+4,lz,1.2,8,1.2,0xe8e0d0);addBox(I,lx,bh+Y0+8.5,lz,3.5,1,3.5,0xe8e0d0);addBox(I,lx,bh+Y0+9.5,lz,.3,2,.3,0xc0a060)}if(pl.id==='uni'){addBox(I,lx,bh+Y0+1,lz,1.2,3,1.2,0xe03040);addBox(I,lx-1.5,bh+Y0+3,lz,.1,1.5,2,0x2f8fff);addBox(I,lx+1.5,bh+Y0+3,lz,.1,1.5,2,0x2f8fff)}if(pl.id==='cinema'){addBox(L,lx,bh+Y0+1,lz,s*.9,.3,1.2,0xff40a0);addBox(L,lx,bh+Y0+1.4,lz,s*.9,.3,1.2,0x40a0ff)}if(pl.id==='mall'){addBox(L,lx,bh+Y0+1,lz,4,.4,4,0xffd040)}if(pl.id==='hotel'){addBox(L,lx,bh+Y0+.5,lz,2,.6,2,0x2f8fff);addBox(L,lx,bh+Y0+1.2,lz,1.4,.4,1.4,0xffffff)}if(pl.id==='arena'){addBox(L,lx,bh+Y0+1,lz,s*.8,.5,s*.8,0xff9030)}if(pl.id==='museum'){addBox(L,lx,bh+Y0+.5,lz,1.2,3,1.2,0x9a6a3a);addBox(L,lx,bh+Y0+3.5,lz,4,.3,2,0xd8c8a8)}}
      continue;
    }
    let near=false;for(const dg of DIAGS)if(diagDist(lx,lz,dg)<dg.w/2+Math.min(lw,ld)*.55+3)near=true;
    if(near){if(LR()<.6){const tx=lx+lr(-3,3),tz=lz+lr(-3,3);trunks.push({p:[tx,1.5,tz],s:[.7,2.6,.7],c:0x6b4a2b});crowns.push({p:[tx,4.2,tz],s:[3.2,3.4,3.2],c:0x3a8a44})}continue}
    if(LR()<.1){park(lx,lz,lw-3,ld-3,false);continue}
    let w=lw-lr(2.4,5),d=ld-lr(2.4,5);if(w<9)w=Math.max(8,lw-2);if(d<9)d=Math.max(8,ld-2);
    /* distritos: centro financeiro, residencial de luxo (oeste), popular (sul), comercial (leste), industrial (norte), suburbano (periferia) */
    const ang=Math.atan2(cz,cx);
    let district='central';
    if(dist<.35)district='financial';
    else if(Math.abs(cx)>Math.abs(cz)&&cx<0)district='luxury';
    else if(cz>0&&Math.abs(cz)>Math.abs(cx))district='popular';
    else if(cx>0&&cz<0)district='industrial';
    else if(cx>0&&cz>0)district='commercial';
    else district='suburban';
    const distFactor=Math.max(0,1-dist*1.1);
    let h=lr(8,16)+distFactor*lr(10,30);
    if(district==='financial')h=lr(40,95);
    else if(district==='luxury')h=lr(12,32);
    else if(district==='industrial')h=lr(6,14);
    else if(district==='commercial')h=lr(10,26);
    else if(district==='popular')h=lr(6,14);
    else h=lr(6,12);
    const ed=[];if(ix===0)ed.push(1);if(ix===nx-1)ed.push(0);if(iz===0)ed.push(3);if(iz===nz-1)ed.push(2);
    const door=ed.length&&LR()<.72?lp(ed):-1;
    const typesByDistrict={financial:['escritorio','escritorio','loja'],luxury:['casa','casa','escritorio'],industrial:['escritorio','loja'],commercial:['loja','roupas','lanche'],popular:['casa','casa','loja'],suburban:['casa','casa','casa'],central:['escritorio','loja','casa']};
    const type=lp(typesByDistrict[district]||['casa','escritorio']);
    const palByDistrict={financial:[0x9aa0b0,0x8a94a4,0xb0b8c4],luxury:[0xd8c8a8,0xc8b898,0xe0d0b0],industrial:[0x8a8a8a,0x7a7a7a,0x9a9a9a],commercial:[0xc9b99a,0xb7c4a8,0xe0d4a8],popular:[0xc98a7a,0xb59a8a,0xd8a090],suburban:[0x9fb4c7,0xa8b8c8,0xb8c8d8],central:[0xd7c7c0,0xc9b99a,0xe0d0c0]};
    makeBuilding(lx,lz,w,d,h,lp(palByDistrict[district]||palette),door,type,null);
  }
}
for(const c of CHK.values()){bufMesh(c.E,wmat,true);bufMesh(c.I,imat,true);bufMesh(c.L,lmat,false);bufMesh(c.SW,smat,false)}
if(CITY_FB)window.CITY_FALLBACK_MESH=bufMesh(CITY_FB,imat,true);
/* rotatórias nas avenidas largas */
{const R=[];let cnt=0;for(let i=0;i<=N&&cnt<5;i++)for(let j=0;j<=N&&cnt<5;j++)if(RWX[i]>=20&&RWZ[j]>=20&&i>0&&i<N&&j>0&&j<N&&(i+j)%3===0){cnt++;
    R.push({p:[XS[i],.4,ZS[j]],s:[6.4,.7,6.4],c:0x3a8a44},{p:[XS[i],1.2,ZS[j]],s:[1.2,2,1.2],c:0xb8bcc4});solids.push({x0:XS[i]-3.2,x1:XS[i]+3.2,z0:ZS[j]-3.2,z1:ZS[j]+3.2,h:2})}
  inst(mat(0xffffff),R,true,CYL)}

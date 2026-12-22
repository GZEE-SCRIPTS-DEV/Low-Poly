'use strict';
/* ---------- Navegador de verdade: o celular vira e abre um browser ---------- */
let webPage=null,liSel=null,liQ='',wasWeb=false,feedShown=6;
const spark=s=>{const mn=Math.min(...s.h),mx=Math.max(...s.h),sc=mx-mn||1;return`<svg width="80" height="26" viewBox="0 0 80 26"><polyline fill="none" stroke="${s.p>=s.h[0]?'#16c784':'#ea3943'}" stroke-width="1.6" points="${s.h.map((v,i)=>(i/(s.h.length-1||1)*80).toFixed(1)+','+(24-(v-mn)/sc*22).toFixed(1)).join(' ')}"/></svg>`};
const SITES={bolsa:['lowstreet.lc/mercado','LowStreet','#16c784'],li:['lifeinvader.lc','Life Invader','#4a7aff'],seg:['lowmotors.lc/seguros','Low Motors','#2f8fff'],cars:['lowcars.lc/terrestres','Lowcars Terrestres','#e0902a'],nauticos:['lowcars.lc/nauticos-aereos','Lowcars Náuticos & Aéreos','#0aa6a6']};
/* loja de veículos: fotos reais dos modelos 3D (assets/thumbs) e dois sites separados */
const VEH_LAND=['hatch','sedan','sport','truck','van','old','moto','scooter'];
const VEH_SEA=['boat','boat2','plane'];
function vehThumb(id,cls){return `<img class="vthumb ${cls||''}" src="assets/thumbs/${id}.png" alt="${CARS[id]?CARS[id].n:''}" loading="lazy" onerror="this.style.display='none'">`}
function vehStoreHTML(list,kind){
  return `<div class="grid2">${Object.entries(CARS).filter(([k])=>list.includes(k)).map(([k,c])=>{
    const tag=c.boat?'aquático':c.plane?'aéreo':c.moto?'moto':'';
    return `<div class="sc car vcard"><div class="cimg photo">${vehThumb(k)}</div><b>${c.n}</b><small>${Math.round(c.max*3.6)} km/h · casco ${c.hp}${tag?' · '+tag:''}</small><button data-w="carbuy:${k}">${money(Math.round(c.price*1.15))}</button></div>`;
  }).join('')}</div>`;
}
/* ---------- novos sites fictícios com integração real ao jogo ---------- */
S.props=S.props||[];S.ads=S.ads||[];S.prefs=S.prefs||{};S.tx=S.tx||[];S.rentDay=(typeof S.rentDay==='number')?S.rentDay:Math.floor((typeof tod!=='undefined'?tod:0)/1440);
Object.assign(SITES,{
  news:['lowcitynews.lc','LowCity News','#c0392b'],weather:['tempo.lc','Tempo Low','#2f8fff'],
  realty:['lowlar.lc','LowLar Imóveis','#7a5af5'],classificados:['classificados.lc','Classificados','#e0902a'],
  travel:['lowtrip.lc','LowTrip','#0aa6a6'],bank:['bancolow.lc','Banco Low Online','#2fa860'],
  tech:['lowtech.lc','LowTech','#5a5ad0'],comedy:['zuera.lc','Zuera LowCity','#e052b0'],corp:['lowcorp.lc','LowCorp','#44506a']
});
const REALTY=[
  {id:'kit',n:'Kitnet na Orla',d:'Perto da praia · ideal para começar',p:45000,rent:220,ico:'🏠'},
  {id:'apto',n:'Apartamento no Centro',d:'2 quartos · vista para a avenida',p:85000,rent:420,ico:'🏢'},
  {id:'casa',n:'Casa na Bela Vista',d:'3 quartos · quintal e garagem',p:160000,rent:780,ico:'🏡'},
  {id:'sitio',n:'Sítio na Serra Lowliad',d:'Ar puro · a 2 km da cidade',p:240000,rent:900,ico:'🌄'},
  {id:'cobertura',n:'Cobertura Low Tower',d:'Cobertura com piscina e vista 360º',p:420000,rent:2100,ico:'🏙️'}
];
const ADS=[
  {id:'old',n:'Sedan Antigo 2015',d:'Roda bem, precisa de um trato',p:700,act:'car'},
  {id:'hatch',n:'Compacto econômico',d:'Único dono, bem cuidado',p:1100,act:'car'},
  {id:'med',n:'Kit médico',d:'Novo, lacrado',p:80,act:'med'},
  {id:'snack',n:'Mochila de lanches',d:'5 lanches variados',p:55,act:'snack'},
  {id:'vest',n:'Colete Médio',d:'Pouco uso',p:520,act:'vest'}
];
const TRIPS=[
  {id:'northvale',n:'Northvale — Ilha de Gelo',d:'Passagem para a ilha nevada: você desembarca perto da estação',p:300},
  {id:'airport',n:'Tour no Aeroporto de Low City',d:'Leva você até o pátio do aeroporto',p:80},
  {id:'marina',n:'Passeio na Marina',d:'Leva você até a Marina Porto Azul',p:60}
];
const TECHS=[
  {id:'pro',n:'Lowphone Pro',d:'Borda dourada e acabamento premium no celular',p:1200},
  {id:'wp_ocean',n:'Papel de parede: Oceano',d:'Fundo azul do mar de Low City',p:60},
  {id:'wp_sunset',n:'Papel de parede: Pôr do sol',d:'Fundo quente para a tela do celular',p:60},
  {id:'wp_neon',n:'Papel de parede: Neon',d:'Fundo roxo com luzes neon',p:60}
];
const WPS={wp_ocean:'linear-gradient(160deg,#0a3a6a,#1f78b4 55%,#9fd0f0)',wp_sunset:'linear-gradient(160deg,#3a1430,#c0502a 55%,#ffb060)',wp_neon:'linear-gradient(160deg,#140a2a,#5a1a8a 55%,#e040b0)'};
function applyPhoneLook(){const ph=$('phone');if(!ph)return;ph.classList.toggle('pro',!!S.prefs.pro);ph.style.background=WPS[S.prefs.wp]||''}
function addTx(t,a){S.tx.unshift({t,a,day:Math.floor((typeof tod!=='undefined'?tod:0)/1440)+1,h:clockStr()});if(S.tx.length>20)S.tx.pop()}
function buyProp(id){
  const q=REALTY.find(r=>r.id===id);if(!q||S.props.includes(id))return;
  if(!pay(q.p))return;S.props.push(id);toast('Imóvel comprado: '+q.n+' (+'+money(q.rent)+'/dia)');beep(700,.2,'triangle',.07);save();
}
function buyAd(id){
  const a=ADS.find(x=>x.id===id);if(!a||S.ads.includes(id))return;
  if(a.act==='vest'&&S.vests.length>=5){say('Mochila cheia (máx. 5 coletes)');return}
  if(!pay(a.p))return;
  if(a.act==='car'){const p=deliverPos(id);spawnOwned(newEntry(id),p.x,p.z,p.h);toast(a.n+' entregue perto de você!')}
  else if(a.act==='med'){S.med++}
  else if(a.act==='snack'){for(const sn of SNACKS)S.bag[sn[0]]=(S.bag[sn[0]]||0)+1}
  else if(a.act==='vest'){S.vests.push(1)}
  S.ads.push(id);beep(650,.15,'triangle',.06);save();
}
function buyTrip(id){
  const t=TRIPS.find(x=>x.id===id);if(!t)return;
  if(P.car){say('Saia do veículo para viajar');return}
  if(!pay(t.p))return;
  let ok=false;
  if(id==='northvale'){P.x=NV.x-14;P.z=NV.z+14;ok=true}
  else if(id==='airport'){P.x=-22;P.z=676;ok=true}
  else if(typeof MARINA!=='undefined'){P.x=MARINA.x-6;P.z=MARINA.z+2;ok=true}
  if(ok){pushOut(P,.5);P.y=Math.max(gh(P.x,P.z),SEA);P.vy=0;closePanel();toast('Boa viagem! '+t.n);beep(600,.18,'triangle',.07)}
}
function bankAct(op,amt){
  const v=amt==='all'?null:+amt;let a=0;
  if(op==='dep'){a=amt==='all'?S.money:Math.min(v,S.money);if(a<=0)return;S.money-=a;S.bank+=a;addTx('Depósito',a)}
  else{a=amt==='all'?S.bank:Math.min(v,S.bank);if(a<=0)return;S.bank-=a;S.money+=a;addTx('Saque',-a)}
  beep(600,.08,'triangle',.05);save();
}
function buyTech(id){
  const t=TECHS.find(x=>x.id===id);if(!t)return;
  if(id==='pro'&&S.prefs.pro){say('Você já tem o Lowphone Pro');return}
  if(id.indexOf('wp_')===0&&S.prefs.wp===id){say('Este papel de parede já está ativo');return}
  if(!pay(t.p))return;
  if(id==='pro')S.prefs.pro=1;else S.prefs.wp=id;
  applyPhoneLook();toast(t.n+' instalado!');beep(700,.15,'triangle',.06);save();
}
const JOKES=[
  'Por que o policial de Low City nunca fica perdido? Porque ele sempre segue o GPS do procurado.',
  'Qual é o carro mais rápido de Low City? O Sedan Antigo com o tanque vazio e a polícia atrás.',
  'Notícia de última hora: o trânsito da Av. Diagonal Norte decidiu morar no mesmo lugar.',
  'Minha dieta começa amanhã. Igual ao meu novo jogo.',
  'O Banco Low cobra taxa até para o ar-condicionado da agência.',
  'Cuidado ao entrar em Fort Lowliad: eles dão 5 estrelas de avaliação (e de procurado).',
  'Lowgram: a única rede onde todo mundo tem a vida perfeita e ninguém sabe estacionar.',
  'Chefe do Tião: "Relaxa, é rapidinho". Três horas depois...'
];
let jokeIdx=Math.random()*100%JOKES.length|0;
function jokeHTML(){
  const extra=[];
  if(typeof WEATHER!=='undefined')extra.push('Previsão do tempo: '+WEATHER.label+', '+WEATHER.temp+'°C. Recomendação: sair de casa na fé.');
  if(S.wanted>=5)extra.push('Com 5 estrelas de procurado, o melhor app de transporte de Low City é o seu próprio tênis.');
  if(S.garage&&S.garage.length)extra.push('Você tem '+S.garage.length+' veículo(s) na garagem. Ela agradece.');
  const all=JOKES.concat(extra);
  return all[((jokeIdx%all.length)+all.length)%all.length];
}
HOOKS.push(()=>{
  const day=Math.floor(tod/1440);
  if(typeof S.rentDay!=='number')S.rentDay=day;
  if(day>S.rentDay){
    const days=Math.min(7,day-S.rentDay);let total=0;
    for(const id of S.props){const q=REALTY.find(r=>r.id===id);if(q)total+=q.rent*days}
    if(total>0){S.bank+=total;addTx('Aluguel de imóveis',total);toast('Aluguéis recebidos: +'+money(total)+' no Banco Low')}
    S.rentDay=day;save();
  }
});
function bust(c,p){const g=c.getContext('2d');g.fillStyle='#223';g.fillRect(0,0,72,72);g.fillStyle=hex(p.shirt);g.fillRect(14,52,44,20);g.fillStyle=hex(p.skin);g.beginPath();g.arc(36,34,18,0,7);g.fill();g.fillStyle=hex(p.hair);if(p.hs!==2)g.fillRect(18,14,36,10);if(p.hs===1){g.fillRect(16,20,6,30);g.fillRect(50,20,6,30)}g.fillStyle='#222';g.fillRect(28,32,4,4);g.fillRect(40,32,4,4);g.fillRect(31,43,10,2)}
function pageHTML(){
  if(!webPage)return `<div class="sp"><div class="logo">Lowgle</div><div class="sbox">Pesquisar na web ou digitar endereço</div><div class="tiles">${Object.entries(SITES).map(([k,v])=>`<button class="tile" data-w="site:${k}"><i style="background:${v[2]}">${v[1][0]}</i><span>${v[1]}</span></button>`).join('')}</div></div>`;
  if(webPage==='bolsa'){
    const tot=STOCKS.reduce((a,x)=>a+(S.stocks[x.id]||0)*x.p,0);
    return `<div class="hero"><div><small>Valor da carteira</small><h1>${money(Math.round(tot))}</h1></div><div><small>Saldo</small><b>${money(S.money)}</b></div></div>
    <div class="grid2">${STOCKS.map(x=>{const ch=(x.p/x.base-1)*100;return`<div class="sc"><div class="sh"><b>${x.id}</b><small>${x.n}</small></div>${spark(x)}<div class="sp"><b>${money(Math.round(x.p*100)/100)}</b><span class="${ch>=0?'up':'dn'}">${ch>=0?'▲':'▼'} ${Math.abs(ch).toFixed(1)}%</span></div><small>${S.stocks[x.id]||0} ações</small><div class="bs"><button data-w="buy:${x.id}:1">Comprar</button><button data-w="buy:${x.id}:10">+10</button><button data-w="sell:${x.id}:1" class="sell">Vender</button></div></div>`}).join('')}</div>
    <h3>Últimas notícias</h3>${NEWS.length?NEWS.map(n=>`<div class="news"><small>Dia ${n.day} · ${n.h}</small><br>${n.t}</div>`).join(''):'<div class="dim">Sem notícias por enquanto.</div>'}`;
  }
  if(webPage==='li'){
    if(liSel!=null){
      const q=ROSTER[liSel],live=personLive(q);
      return `<div class="lib"><b>Life Invader</b></div><div class="prof"><canvas class="av2" data-av="${q.id}" width="72" height="72"></canvas><div><h2>${q.name}</h2><small>${q.handle} · ${q.age} anos · ${q.job}</small></div></div>
      <div class="row2"><span>Status</span><b style="color:${q.dead?'#ea3943':'#16c784'}">${q.dead?'Falecido(a)':q.isYou&&S.wanted?'Procurado(a) pela polícia':'Ativo(a)'}</b></div>
      ${q.dead?`<div class="news">${q.cause} na ${q.where}, no dia ${q.day}.</div>`:live?`<div class="row2"><span>Localização</span><small>${live}</small></div>`:''}
      <div class="row2"><span>Relacionamento</span><small>${q.rel}</small></div><div class="news">${q.isYou?'Novo(a) por aqui. Mantém a ficha limpa... ou quase.':q.bio}</div>
      <h3>Amigos</h3><div class="grid2">${q.friends.map(f=>`<button class="pc" data-w="li:open:${f}"><b>${ROSTER[f].name}</b><small>${ROSTER[f].job}</small></button>`).join('')}</div>`;
    }
    const rs=searchPeople(liQ);
    return `<div class="lib"><b>Life Invader</b><div class="srch"><input id="liq" placeholder="Buscar pessoas ou profissões..." value="${liQ.replace(/"/g,'')}"><button data-w="li:search">Buscar</button></div></div>
    <div class="grid2">${rs.length?rs.map(q=>`<button class="pc ${q.dead?'dead':''}" data-w="li:open:${q.id}"><b>${q.name}</b><small>${q.job} · ${q.age} anos${q.dead?' · falecido(a)':''}</small></button>`).join(''):'<div class="empty">Ninguém encontrado.</div>'}</div>`;
  }
  if(webPage==='seg')return `<div class="hero seg"><div><h1>Low Motors Seguros</h1><small>Proteção para o seu veículo, na estrada ou no mar</small></div></div>
    <div class="grid2"><div class="sc"><b>Colisão</b><small>Cobre danos de batidas e capotamentos</small></div><div class="sc"><b>Explosão</b><small>Incêndio e destruição total</small></div><div class="sc"><b>Afundamento</b><small>Lanchas e aviões que caírem no mar</small></div><div class="sc"><b>Rastreador</b><small>Instalado nas oficinas parceiras</small></div></div>
    <h3>Seus veículos</h3>${S.garage.length?S.garage.map(e=>`<div class="row2"><span>${CARS[e.id].n} · ${e.plate}</span><small>${e.tracker?'rastreador ✓':'sem rastreador'} · ${e.ins?'seguro ✓':'sem seguro'} · ${e.status==='ok'?'ok':e.status==='wreck'?'destruído':'perdido'}</small></div>`).join(''):'<div class="dim">Nenhum veículo registrado.</div>'}
    <div class="news">Para contratar ou recuperar um veículo, fale com a seguradora pelo Lowzap.<br><button data-w="open:zap:seguro" class="primary">Abrir conversa</button></div>`;
  if(webPage==='cars')return `<div class="hero"><div><h1>Lowcars Terrestres</h1><small>Carros, picapes, vans e motos · entrega no seu local (+15%)</small></div><div><small>Saldo</small><b>${money(S.money)}</b></div></div>${vehStoreHTML(VEH_LAND,'cars')}<div class="news" style="margin-top:10px">Também compramos e vendemos na concessionária Low Motors e na AutoLow Usados.</div>`;
  if(webPage==='nauticos')return `<div class="hero" style="background:linear-gradient(135deg,#0aa6a6,#065a5a)"><div><h1>Lowcars Náuticos & Aéreos</h1><small>Lanchas e aviões · entrega na marina ou no aeroporto</small></div><div><small>Saldo</small><b>${money(S.money)}</b></div></div>${vehStoreHTML(VEH_SEA,'nauticos')}<div class="news" style="margin-top:10px">Lanchas ficam na Marina Porto Azul. Aviões ficam no Aeroporto de Low City. Use o app de viagens para ir até lá.</div>`;
  if(webPage==='news'){
    const hl=[];
    if(S.wanted>=3)hl.push('Cidade em alerta: foragido com '+S.wanted+' estrela(s) é procurado pela polícia');
    if(typeof EV!=='undefined'&&EV)hl.push(EV.type==='chase'?'Perseguição policial em andamento nas ruas de Low City':'Assalto a loja mobiliza a polícia');
    if(typeof WEATHER!=='undefined')hl.push('Tempo em Low City: '+WEATHER.icon+' '+WEATHER.label+', '+WEATHER.temp+'°C');
    for(const n of NEWS.slice(0,5))hl.push(n.t);
    hl.push('Fort Lowliad reforça a segurança após novas tentativas de invasão','Northvale abre a temporada de neve para turistas','Low Motors anuncia carros elétricos para o ano que vem','Moradores reclamam do trânsito na Av. Diagonal Norte');
    return `<div class="hero nhero"><div><h1>LowCity News</h1><small>As notícias da ilha, atualizadas em tempo real</small></div><div><small>Dia ${Math.floor(tod/1440)+1}</small><br><b>${clockStr()}</b></div></div>
    <div class="lead"><b>${hl[0]}</b><small>Última hora · ${clockStr()}</small></div>
    ${hl.slice(1).map(t=>`<div class="news"><small>${clockStr()} · Dia ${Math.floor(tod/1440)+1}</small><br>${t}</div>`).join('')}`;
  }
  if(webPage==='weather'){
    if(typeof WEATHER==='undefined')return '<div class="dim">Sem dados de clima.</div>';
    const w=WEATHER,fc=w.forecast();
    return `<div class="whero"><div><small>Tempo agora em Low City</small><h1>${w.icon} ${w.temp}°C</h1><b>${w.label}</b><br><small>Vento ${w.wind} km/h${w.type==='rain'?' · leve o guarda-chuva':w.type==='fog'?' · visibilidade reduzida':''}</small></div></div>
    <h3>Próximos dias</h3><div class="wgrid">${fc.map(d=>`<div class="wday"><small>${d.d===0?'Hoje':d.d===1?'Amanhã':'Dia +'+d.d}</small><b>${d.icon}</b><span>${d.hi}° / ${d.lo}°</span><small>${d.label}</small></div>`).join('')}</div>
    <div class="news">Em Northvale, a ilha nevada, o tempo segue frio com neve.</div>`;
  }
  if(webPage==='realty'){
    return `<div class="hero lhero"><div><h1>LowLar Imóveis</h1><small>Realize o sonho da casa própria em Low City</small></div><div><small>Seu dinheiro</small><b>${money(S.money)}</b></div></div>
    <h3>Seus imóveis (aluguel diário)</h3>${S.props.length?S.props.map(id=>{const q=REALTY.find(r=>r.id===id);return `<div class="row2"><span>${q.ico} ${q.n}</span><b>+${money(q.rent)}/dia</b></div>`}).join(''):'<div class="dim">Nenhum imóvel ainda.</div>'}
    <h3>À venda</h3><div class="grid2">${REALTY.map(q=>{const has=S.props.includes(q.id);return `<div class="sc prop"><div class="pico">${q.ico}</div><b>${q.n}</b><small>${q.d}</small><small>Aluguel: +${money(q.rent)}/dia</small><button data-w="buyprop:${q.id}" ${has?'disabled style="opacity:.5"':''}>${has?'Comprado':money(q.p)}</button></div>`}).join('')}</div>`;
  }
  if(webPage==='classificados')return `<div class="hero chero"><div><h1>Classificados LowCity</h1><small>Compre e venda com os vizinhos</small></div></div><div class="grid2">${ADS.map(a=>{const got=S.ads.includes(a.id);return `<div class="sc ad"><small>${a.d}</small><b>${a.n}</b><button data-w="buyad:${a.id}" ${got?'disabled style="opacity:.5"':''}>${got?'Comprado':money(a.p)}</button></div>`}).join('')}</div>`;
  if(webPage==='travel')return `<div class="hero thero"><div><h1>LowTrip</h1><small>Passagens e passeios pela ilha</small></div><div><small>Saldo</small><b>${money(S.money)}</b></div></div><div class="grid2">${TRIPS.map(t=>`<div class="sc trip"><div class="pico">✈️</div><b>${t.n}</b><small>${t.d}</small><button data-w="gobuy:${t.id}">${money(t.p)}</button></div>`).join('')}</div>`;
  if(webPage==='bank'){
    return `<div class="hero bhero"><div><small>Conta corrente · Banco Low</small><h1>${money(S.bank)}</h1></div><div><small>Dinheiro em mãos</small><b>${money(S.money)}</b></div></div>
    <h3>Depositar</h3>${[100,500,'all'].map(v=>`<button data-w="bk:dep:${v}">${v==='all'?'Tudo':money(v)}</button>`).join(' ')}
    <h3>Sacar</h3>${[100,500,'all'].map(v=>`<button data-w="bk:wd:${v}">${v==='all'?'Tudo':money(v)}</button>`).join(' ')}
    <h3>Extrato</h3>${S.tx.length?S.tx.map(e=>`<div class="row2"><span>${e.t}<br><small>Dia ${e.day} · ${e.h}</small></span><b style="color:${e.a>=0?'#16c784':'#ea3943'}">${e.a>=0?'+':''}${money(Math.abs(e.a))}</b></div>`).join(''):'<div class="dim">Sem movimentos ainda.</div>'}`;
  }
  if(webPage==='tech')return `<div class="hero xhero"><div><h1>LowTech</h1><small>Celulares, acessórios e personalização</small></div><div><small>Saldo</small><b>${money(S.money)}</b></div></div><div class="grid2">${TECHS.map(t=>{const has=t.id==='pro'?S.prefs.pro:S.prefs.wp===t.id;return `<div class="sc tech"><b>${t.n}</b><small>${t.d}</small><button data-w="tech:${t.id}" ${has?'disabled style="opacity:.5"':''}>${has?'Instalado':money(t.p)}</button></div>`}).join('')}</div>`;
  if(webPage==='comedy')return `<div class="hero zhero"><div><h1>Zuera LowCity</h1><small>Memes e piadas para passar o tempo</small></div></div><div class="joke">${jokeHTML()}</div><button data-w="joke" class="primary">Gerar outra piada 😂</button>`;
  if(webPage==='corp')return `<div class="hero ohero"><div><h1>LowCorp</h1><small>O grupo que move a economia de Low City</small></div></div><div class="news">A LowCorp reúne as maiores empresas da ilha: alimentos, bancos, montadoras, seguros e tecnologia. Acompanhe o desempenho de cada uma na bolsa LowStreet.</div><div class="grid2">${STOCKS.map(x=>`<div class="sc corp"><b>${x.n}</b><small>${x.id} · ${money(Math.round(x.p*100)/100)}</small><button data-w="site:bolsa">Ver na bolsa</button></div>`).join('')}</div>`;
  return '';
}
function browserHTML(){
  const st=webPage?SITES[webPage]:['start.lc','Nova guia','#8a94a8'];
  return `<div class="br"><div class="br-tabs"><span class="tab"><i style="background:${st[2]}"></i>${st[1]}</span><span class="tab ghost">+</span><button class="x" data-p="close">×</button></div>
  <div class="br-bar"><button data-p="back">‹</button><button data-w="reload">↻</button><div class="url"><svg class="ic sm"><use href="#i-lock"/></svg><b>https://</b>${st[0]}</div><button data-p="home">⌂</button></div>
  <div class="br-page th-${webPage||'start'}">${pageHTML()}</div></div>`;
}
function mechHTML(){
  return '<h2>Mecânico</h2><div class="dim">Com rastreador, o mecânico leva o veículo até você ($150). Seguro e recuperação: Lowzap.</div>'+(S.garage.length?S.garage.map(e=>`<div class="row"><span>${CARS[e.id].n} · ${e.plate}<br><small>${e.tracker?'rastreador ✓':'sem rastreador'} · ${e.ins?'seguro ✓':'sem seguro'} · ${e.status==='ok'?'ok':e.status==='wreck'?'destruído':'perdido'}</small></span>${e.status==='ok'&&e.tracker?`<button data-w="mech:${e.k}">Chamar</button>`:''}</div>`).join(''):'<div class="empty">Você ainda não tem veículos registrados.</div>');
}
function gramHTML(){
  const users=[...new Set(POSTS.map(p=>p.user))].slice(0,8);
  const feed=POSTS.slice(0,feedShown);
  let h='<div class="gr-top"><b class="grl">Lowgram</b><svg class="ic"><use href="#i-heart"/></svg></div>';
  h+='<div class="stories"><div class="st you"><i><b>+</b></i><small>Seu story</small></div>'+users.map(u=>`<div class="st"><i style="background:linear-gradient(135deg,#f9a03c,#e1306c,#833ab4)"><b>${u[1].toUpperCase()}</b></i><small>${u.slice(1,9)}</small></div>`).join('')+'</div>';
  if(!POSTS.length){h+='<div class="empty">Nenhuma publicação ainda.</div>';return h}
  h+='<div class="feed-list">';
  for(let i=0;i<feed.length;i++){
    const p=feed[i],likes=p.likes+Math.floor((tod-p.t)*p.rate)+(p.liked?1:0);
    h+='<div class="post"><div class="ph"><span class="av ring" style="background:'+p.col+'">'+p.user[1].toUpperCase()+'</span><div><b>'+p.user+(p.ver?'<em class="ver">✔</em>':'')+'</b><small>'+p.street+(p.video?' · vídeo':'')+'</small></div></div>';
    h+='<canvas class="ph" data-i="'+i+'" data-v="'+(p.video?1:0)+'" width="280" height="175"></canvas>';
    h+='<div class="acts"><button data-w="like:'+i+'" class="'+(p.liked?'on':'')+'"><svg class="ic"><use href="#i-heart"/></svg></button><svg class="ic"><use href="#i-chat"/></svg></div>';
    h+='<div class="likes" data-likes="'+i+'">'+likes+' curtidas</div>';
    h+='<div class="cap"><b>'+p.user+'</b> '+p.cap+'</div>';
    h+=p.comments.map(c=>'<div class="cm"><b>'+HANDLES[(c.length+i)%HANDLES.length]+'</b> '+c+'</div>').join('');
    h+='<small class="when">há '+Math.max(1,Math.round(tod-p.t))+' min</small></div>';
  }
  h+='</div>';
  if(POSTS.length>feedShown)h+='<button class="loadmore" data-w="moreposts">Carregar mais publicações ('+(POSTS.length-feedShown)+')</button>';
  else h+='<div class="dim feedend">Você está em dia com o Lowgram.</div>';
  return h;
}
renderPhone=function(){
  const ph=$('phone'),web=phoneApp==='web';
  ph.classList.toggle('land',web);
  if(web&&!wasWeb){ph.classList.add('turn');setTimeout(()=>ph.classList.remove('turn'),600)}wasWeb=web;
  let h=`<div class="ph-top"><span>${clockStr()}</span><span>Lowphone</span></div><div class="ph-body ${web?'webb':''}">`;
  const badge=n=>n?`<em>${n}</em>`:'';
  if(!phoneApp){
    h+=`<div class="apps"><button data-p="gram" class="app"><i class="ai gram"><svg class="ic"><use href="#i-cam"/></svg></i><b>Lowgram</b>${badge(unread.gram)}</button><button data-p="zap" class="app"><i class="ai zap"><svg class="ic"><use href="#i-chat"/></svg></i><b>Lowzap</b>${badge(unread.zap)}</button><button data-p="web" class="app"><i class="ai web"><svg class="ic"><use href="#i-globe"/></svg></i><b>Navegador</b></button><button data-p="mech" class="app"><i class="ai mech"><svg class="ic"><use href="#i-wrench"/></svg></i><b>Mecânico</b></button></div>`;
  }else if(phoneApp==='gram')h+=gramHTML();
  else if(web)h+=browserHTML();
  else if(phoneApp==='mech')h+=mechHTML();
  else if(!phoneChat){
    h+='<h2 class="zp">Lowzap</h2>'+(THREADS.length?THREADS.map(t=>{const c=CONTACTS[t.cid],l=t.msgs[t.msgs.length-1];return`<button class="thr" data-p="t:${t.cid}"><span class="av" style="background:${c.c}">${c.n[0]}</span><span><b>${c.n}</b><small>${l?l.t:''}</small></span>${t.unread?`<em>${t.unread}</em>`:''}</button>`}).join(''):'<div class="empty">Nenhuma conversa ainda.</div>');
  }else{
    const t=thread(phoneChat),c=CONTACTS[phoneChat];
    h+=`<h2 class="zp">${c.n}</h2><div class="chat" id="chat">`+t.msgs.map(m=>`<div class="b ${m.f}">${m.t}</div>`).join('')+(t.typing?'<div class="b n typing">digitando…</div>':'')+'</div><div class="opts">'+(t.opts&&!t.typing?t.opts.map((o,i)=>`<button data-o="${i}">${o.t}</button>`).join(''):'')+'</div>';
  }
  h+='</div>'+(web?'':'<div class="ph-nav"><button data-p="back">Voltar</button><button data-p="home">Início</button><button data-p="close">Fechar</button></div>');
  ph.innerHTML=h;applyPhoneLook();const ch=$('chat');if(ch)ch.scrollTop=ch.scrollHeight;
  document.querySelectorAll('#phone canvas.av2').forEach(c=>bust(c,ROSTER[+c.dataset.av]));
  if(phoneApp==='gram')paintFeed();else if(typeof stopFeed==='function')stopFeed();
};
$('phone').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;e.stopPropagation();
  const p=b.dataset.p,w=b.dataset.w,o=b.dataset.o;
  if(o!==undefined)zapReply(phoneChat,+o);
  else if(p==='gram'){phoneApp='gram';unread.gram=0;feedShown=6}
  else if(p==='zap'){phoneApp='zap';phoneChat=null}
  else if(p==='web'){phoneApp='web';webPage=null;liSel=null}
  else if(p==='mech')phoneApp='mech';
  else if(p&&p.startsWith('t:')){phoneChat=p.slice(2);const t=thread(phoneChat);unread.zap=Math.max(0,unread.zap-t.unread);t.unread=0;if(phoneChat==='seguro'||phoneChat==='mec')svcMenu(phoneChat)}
  else if(p==='back'){if(phoneApp==='web'){if(liSel!=null)liSel=null;else if(webPage)webPage=null;else phoneApp=null}else if(phoneChat)phoneChat=null;else phoneApp=null}
  else if(p==='home'){phoneApp=null;phoneChat=null;webPage=null;liSel=null}
  else if(p==='close'){closePanel();return}
  else if(w){
    const a=w.split(':');
    if(a[0]==='site'){webPage=a[1];liSel=null}
    else if(a[0]==='moreposts'){feedShown+=6}
    else if(a[0]==='buy')buyStock(a[1],+a[2]);else if(a[0]==='sell')sellStock(a[1],+a[2]);
    else if(a[0]==='li'){if(a[1]==='search'){const i=$('liq');liQ=i?i.value:''}else liSel=+a[2]}
    else if(a[0]==='mech'){const en=S.garage.find(x=>String(x.k)===a[1]);if(en)callMechanic(en)}
    else if(a[0]==='carbuy'){const id=a[1],pr=Math.round(CARS[id].price*1.15);if(pay(pr)){const en=newEntry(id);toast('Pedido confirmado. Entrega em instantes...');setTimeout(()=>deliverNear(en),6000);save()}}
    else if(a[0]==='buyprop')buyProp(a[1]);
    else if(a[0]==='buyad')buyAd(a[1]);
    else if(a[0]==='gobuy')buyTrip(a[1]);
    else if(a[0]==='bk')bankAct(a[1],a[2]);
    else if(a[0]==='tech')buyTech(a[1]);
    else if(a[0]==='joke')jokeIdx++;
    else if(a[0]==='like'){const idx=+a[1],q=POSTS[idx];if(q){q.liked=!q.liked;b.classList.toggle('on',!!q.liked);const lk=document.querySelector(`#phone .likes[data-likes="${idx}"]`);if(lk)lk.textContent=(q.likes+Math.floor((tod-q.t)*q.rate)+(q.liked?1:0))+' curtidas'}return}
    else if(a[0]==='open'){phoneApp='zap';phoneChat=a[2];svcMenu(a[2])}
  }
  renderPhone();
},true);
$('phone').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='liq'){liQ=e.target.value;renderPhone()}});
svcInit();

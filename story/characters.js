'use strict';
/* ===== PERSONAGENS JOGÁVEIS: Juan, Matheus (pós-prólogo) e Pedro (pós-resgate) ===== */
const storyCast=[['Juan Santos',0],['Matheus Ferreira',1],['Pedro Santiago',2]];
let activeCast=0;try{activeCast=clamp(Number(localStorage.getItem('lpc.cast'))||0,0,2)|0}catch(_){}
const castButton=document.createElement('button');castButton.id='castSwitch';castButton.hidden=true;document.body.append(castButton);
function castCount(){return Math.max(1,Math.min(storyCast.length,typeof castUnlocked==='function'?castUnlocked():1))}
function castRefresh(){
  if((typeof storyActive!=='undefined'&&storyActive)&&activeCast>=castCount())activeCast=0;
  castButton.hidden=!(typeof storyActive!=='undefined'&&storyActive&&castCount()>1);
  castButton.textContent=storyCast[activeCast][0]+' · Trocar (J)';
}
function castApply(){
  S.outfit.shirt=storyCast[activeCast][1];if(!S.own.shirt.includes(S.outfit.shirt))S.own.shirt.push(S.outfit.shirt);
  applyOutfit();try{localStorage.setItem('lpc.cast',String(activeCast))}catch(_){}
}
function switchCast(){
  if(typeof storyActive==='undefined'||!storyActive||P.car||paused||(typeof CINE!=='undefined'&&CINE))return;
  const n=castCount();
  if(n<2){say('Outros personagens serão liberados conforme a história');return}
  activeCast=(activeCast+1)%n;castApply();save();castRefresh();
  say('Agora você está com '+storyCast[activeCast][0]);beep(520,.1,'triangle',.06);
}
castButton.addEventListener('click',switchCast);
addEventListener('keydown',e=>{if(e.code==='KeyJ'&&!e.repeat)switchCast()});
$('play').addEventListener('click',()=>{if(activeCast>=castCount())activeCast=0;if(storyCast[activeCast][1]!==S.outfit.shirt)castApply();setTimeout(castRefresh,120)});

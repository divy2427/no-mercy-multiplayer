/* Visual-only card motion. Opponent faces come only from the public discard. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.CardMotion=factory();})(typeof globalThis!=='undefined'?globalThis:this,function(){
 'use strict';
 function plan(before,after,initialDeal=false){
  if(!after||after.status==='lobby')return {kind:'none',draws:[]};
  if(!before)return {kind:initialDeal?'deal':'none',draws:[]};
  if(before.code!==after.code)return {kind:'none',draws:[]};
  if(after.handNumber!==before.handNumber)return {kind:after.status==='playing'?'deal':'none',draws:[]};
  if(before.revision===after.revision||after.revision-before.revision>1)return {kind:'none',draws:[]};
  if(after.top?.id!==before.top?.id)return {kind:'play',actor:before.currentPlayerId,card:after.top,draws:[]};
  const draws=after.players.flatMap(p=>{const old=before.players.find(q=>q.id===p.id);if(!old||old.eliminated)return [];const count=p.eliminated?Math.max(0,after.rules.mercyLimit-old.count):Math.max(0,p.count-old.count);return count?[{id:p.id,count}]:[];});
  return {kind:draws.length?'draw':'none',draws};
 }
 function stagePoint(point,rect,rotated){return rotated?{x:point.y-rect.top,y:rect.right-point.x}:{x:point.x-rect.left,y:point.y-rect.top};}
 function path(from,to){const dx=to.x-from.x,dy=to.y-from.y;return [{x:from.x,y:from.y},{x:from.x+dx*.34,y:from.y+dy*.32-Math.min(42,Math.hypot(dx,dy)*.12)},{x:to.x-dx*.035,y:to.y-3},{x:to.x,y:to.y}];}
 let previous=null,active=new Set(),enabled=true;
 const browser=typeof document!=='undefined';
 if(browser){try{enabled=localStorage.getItem('no-mercy-motion')!=='off';}catch{}}
 function permitted(){return browser&&enabled&&!document.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&typeof Element.prototype.animate==='function';}
 function clear(){for(const cleanup of [...active])cleanup();document.querySelector('.card-motion-layer')?.remove();}
 function reset(){if(browser)clear();previous=null;}
 function geometry(element){
  if(!element)return null;const r=element.getBoundingClientRect(),stage=document.getElementById('game').getBoundingClientRect(),center=stagePoint({x:r.left+r.width/2,y:r.top+r.height/2},stage,document.body.classList.contains('virtual-landscape'));
  let scale=1,angle=parseFloat(element.style.getPropertyValue('--tilt'))||0;
  if(element.id==='deck'||element.id==='topcard'){const matrix=new DOMMatrixReadOnly(getComputedStyle(element.parentElement).transform);scale=Math.hypot(matrix.a,matrix.b);angle=Math.atan2(matrix.b,matrix.a)*180/Math.PI;}
  return {...center,width:(element.offsetWidth||46)*scale,height:(element.offsetHeight||67)*scale,angle};
 }
 function cards(){return new Map([...document.querySelectorAll('#hand [data-card-id]')].map(e=>[e.dataset.cardId,{element:e,point:geometry(e)}]));}
 function seats(){const m=new Map([...document.querySelectorAll('#players [data-player-id]')].map(e=>[e.dataset.playerId,geometry(e.querySelector('.avatar'))]));const self=document.getElementById('selfBadge');if(self?.dataset.playerId)m.set(self.dataset.playerId,geometry(self));return m;}
 function capture(next,initialDeal=false){
  if(!browser)return null;clear();const before=previous;previous=next;
  return {before,event:plan(before,next,initialDeal),hand:cards(),seats:seats(),deck:geometry(document.getElementById('deck')),top:geometry(document.getElementById('topcard')),focused:document.activeElement?.dataset.cardId};
 }
 function play(snapshot,next,myId,decorate){
  if(!snapshot||!permitted())return;
  const event=snapshot.event;if(event.kind==='none')return;
  const hand=cards(),destinations=seats(),deck=geometry(document.getElementById('deck')),top=geometry(document.getElementById('topcard'));
  const layer=document.createElement('div');layer.className='card-motion-layer';layer.setAttribute('aria-hidden','true');document.getElementById('game').append(layer);
  const effects=[];let flights=0;
  function track(animation,cleanup){let done=false;const finish=()=>{if(done)return;done=true;animation.cancel();cleanup();active.delete(finish);if(!layer.childNodes.length)layer.remove();};active.add(finish);animation.finished.then(finish,finish);effects.push(finish);}
  function flight(from,to,face,target,delay=0,kind='draw'){
   if(!from||!to||flights++>=72)return;
   const ghost=document.createElement('div');
   if(face)decorate(ghost,face);else {ghost.className='card back';const label=document.createElement('span');label.textContent='NM';ghost.append(label);}
   ghost.classList.add('motion-card');ghost.dataset.motionKind=kind;ghost.style.width=to.width+'px';ghost.style.height=to.height+'px';ghost.style.setProperty('--motion-h',to.height+'px');ghost.style.left='0';ghost.style.top='0';layer.append(ghost);
   let revealAnimation;const turning=!!face&&(kind==='draw'||kind==='deal');
   if(turning){const back=document.createElement('div');back.className='motion-back';back.textContent='NM';ghost.append(back);revealAnimation=back.animate([{opacity:1,offset:0},{opacity:1,offset:.35},{opacity:0,offset:.38},{opacity:0,offset:1}],{duration:410,delay,fill:'both'});}
   const points=path(from,to),startX=from.width/to.width,startY=from.height/to.height;
   const rotate=kind==='play'?[-14,-7,-2,0]:[9,-6,2,0];
   const frames=points.map((p,i)=>({transform:'translate('+p.x+'px,'+p.y+'px) translate(-50%,-50%) rotate('+((i===3?to.angle||0:(from.angle||0)+rotate[i]))+'deg) rotateY('+(turning&&i===1?85:0)+'deg) scale('+(i===0?startX:i===1?Math.max(.85,startX):i===2?1.015:1)+','+(i===0?startY:i===1?Math.max(.85,startY):i===2?.985:1)+')',opacity:i===3?1:.98,boxShadow:i===1?'0 18px 22px #00151e66':'0 3px 5px #00151e55',offset:[0,.36,.86,1][i]}));
   if(target)target.classList.add('motion-arriving');
   const animation=ghost.animate(frames,{duration:kind==='play'?430:kind==='discard'?260:410,delay,easing:'cubic-bezier(.22,.68,.26,1)',fill:'both'});
   track(animation,()=>{revealAnimation?.cancel();ghost.remove();target?.classList.remove('motion-arriving');});
  }
  // FLIP retained cards into their newly sorted fan positions.
  for(const [id,dest] of hand){const old=snapshot.hand.get(id);if(!old)continue;const delta={x:old.point.x-dest.point.x,y:old.point.y-dest.point.y};if(Math.abs(delta.x)+Math.abs(delta.y)<2)continue;const tilt=dest.point.angle;const animation=dest.element.animate([{transform:'translate('+delta.x+'px,'+delta.y+'px) rotate('+old.point.angle+'deg)'},{transform:'rotate('+tilt+'deg)'}],{duration:300,easing:'cubic-bezier(.22,.68,.26,1)'});track(animation,()=>{});}
  if(event.kind==='play'&&event.card){
   const seatSource=snapshot.seats.get(event.actor);const source=snapshot.hand.get(event.card.id)?.point||(seatSource?{...seatSource,width:29,height:43}:null);
   flight(source,top,event.card,document.getElementById('topcard'),0,'play');
   if(event.card.value==='discardAll'&&event.actor===myId){let i=0;for(const [id,old] of snapshot.hand)if(id!==event.card.id&&!hand.has(id)&&i++<8){const face=snapshot.before.hand.find(c=>c.id===id);flight(old.point,top,face,null,i*18,'discard');}}
   // Hand swaps/passes must never look like drawing from the deck.
   for(const [id,dest] of hand)if(!snapshot.hand.has(id)){const animation=dest.element.animate([{opacity:.2,transform:'translateY(9px) rotate('+dest.point.angle+'deg)'},{opacity:1,transform:'rotate('+dest.point.angle+'deg)'}],{duration:300,delay:180});track(animation,()=>{});}
  }
  if(event.kind==='deal'){
   let seat=0;for(const p of next.players){const destination=destinations.get(p.id);if(p.id===myId){let i=0;for(const c of next.hand){const dest=hand.get(c.id);if(dest)flight(deck,dest.point,c,dest.element,i++*48+seat*18,'deal');}}else for(let i=0;i<Math.min(p.count,7);i++)flight(deck,{...destination,width:29,height:43,angle:(i-3)*3},null,null,i*48+seat*18,'deal');seat++;}
  }
  if(event.kind==='draw')for(const draw of event.draws){
   if(draw.id===myId){const additions=next.hand.filter(c=>!snapshot.hand.has(c.id));additions.forEach((c,i)=>{const dest=hand.get(c.id);if(!dest)return;if(i<12)flight(deck,dest.point,c,dest.element,i*35,'draw');else {const animation=dest.element.animate([{opacity:0},{opacity:1}],{duration:180,delay:500});track(animation,()=>{});}});
    if(!additions.length)for(let i=0;i<Math.min(draw.count,12);i++)flight(deck,{...destinations.get(myId),width:34,height:50},null,null,i*35,'draw');
   }else for(let i=0;i<Math.min(draw.count,12);i++)flight(deck,{...destinations.get(draw.id),width:29,height:43,angle:(i%3-1)*5},null,null,i*35,'draw');
  }
  if(!layer.childNodes.length)layer.remove();
  if(snapshot.focused)hand.get(snapshot.focused)?.element.focus({preventScroll:true});
 }
 function install(){const button=document.getElementById('motionToggle');if(!button)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>{button.textContent=reduced.matches?'Card animations: Reduced':enabled?'Card animations: On':'Card animations: Off';button.setAttribute('aria-pressed',String(enabled&&!reduced.matches));};button.onclick=()=>{enabled=!enabled;try{localStorage.setItem('no-mercy-motion',enabled?'on':'off');}catch{}clear();update();};reduced.addEventListener('change',()=>{clear();update();});document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});update();}
 if(browser)install();
 return {plan,stagePoint,path,capture,play,reset};
});

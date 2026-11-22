/* A deterministic practice course using the same legal-move engine as real matches. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./engine'));else root.GuidedPractice=factory(root.NoMercy);})(typeof globalThis!=='undefined'?globalThis:this,function(G){
 'use strict';
 const lessons=[
 {id:'color',title:'Match the colour',text:'The pile is red. Tap your red 2: its colour matches, even though its number is different.',top:['5','red'],hand:[['2','red'],['9','blue'],['4','green']],play:['2','red'],success:'Exactly! Matching the colour makes a card playable.'},
 {id:'number',title:'Match the number',text:'The pile is a blue 5. Your red 5 matches its number. Tap it.',top:['5','blue'],hand:[['5','red'],['9','yellow'],['3','green']],play:['5','red'],success:'A matching number works across different colours. You now choose the colour of play by playing that card.'},
 {id:'draw',title:'No match? Draw',text:'Neither card matches the red 5. Tap the draw pile or Draw until playable.',top:['5','red'],hand:[['2','blue'],['9','yellow']],draw:[['4','green'],['8','red']],success:'You drew past a non-matching card, then played the red 8. After drawing, only that newly found playable card can be used.'},
 {id:'skip',title:'Skip a turn',text:'Play the green Skip. In this two-player lesson, Nova misses a turn and it is your turn again.',top:['5','green'],hand:[['skip','green'],['3','blue'],['2','red']],play:['skip','green'],success:'Nova was skipped. With two players, Reverse also gives you another turn. Skip Everyone gives another turn at any player count.'},
 {id:'stack',title:'Stack a draw penalty',text:'A +2 is waiting. Play your blue +4: a stack accepts an equal or higher draw value, regardless of colour.',top:['draw2','red'],hand:[['draw4','blue'],['1','red'],['8','yellow']],play:['draw4','blue'],pending:2,success:'The penalty is now +6. Nova must stack +4 or higher, or draw all 6 cards and miss the turn.'},
 {id:'wild',title:'Choose with a Wild',text:'Play Wild +6, then pick any colour in the colour picker. Wild cards work on any colour.',top:['5','blue'],hand:[['draw6','wild'],['2','red'],['9','green']],play:['draw6','wild'],success:'Your chosen colour is active. Wild +6 also starts a six-card penalty; Wild +10 starts ten.'},
 {id:'discard',title:'Discard your matching colour',text:'Play the red Discard All. It also removes the other red cards from YOUR hand.',top:['5','red'],hand:[['discardAll','red'],['2','red'],['9','red'],['3','blue']],play:['discardAll','red'],success:'All your red cards went under Discard All, leaving it on top. Your blue card stayed in your hand.'},
 {id:'swap',title:'7 swaps hands',text:'Play the red 7 and choose Nova. You swap your remaining hand with that player.',top:['5','red'],hand:[['7','red'],['2','blue'],['9','yellow']],play:['7','red'],success:'You received Nova’s hand. The target received your remaining cards. This rule can be switched off in custom rooms.'},
 {id:'pass',title:'0 passes every hand',text:'Play the green 0. All active players pass their whole hand in the direction of play.',top:['5','green'],hand:[['0','green'],['2','red'],['9','blue']],play:['0','green'],players:3,success:'Every active hand moved clockwise. A reversed direction would pass hands the other way. This rule can also be customised.'},
 {id:'roulette',title:'Colour Roulette',text:'Nova has played Roulette against you. Choose a colour in the picker; wilds do not count as a colour match.',top:['roulette','wild'],hand:[['2','red'],['9','blue'],['3','yellow']],success:'All revealed cards, including wilds and the matching card, joined your hand. Roulette then ends your turn.'},
 {id:'uno',title:'Call UNO!',text:'You have two cards. Tap UNO! before playing the red 3, so your last card is declared.',top:['5','red'],hand:[['3','red'],['7','blue']],play:['3','red'],success:'One card left, and UNO declared! Without a call, another player can catch you for two cards before the next valid turn action.'},
 {id:'mercy',title:'Know the Mercy limit',text:'You have 24 cards and a +2 penalty, with nothing to stack. Take the penalty and watch what happens at 25.',top:['draw2','red'],hand:[],pending:2,success:'At 25 cards, Mercy eliminates you immediately. Drawing stops there. Empty your hand first, or be the last player standing, to win.'}
 ];
 class Course{
  constructor(name='You'){this.name=G.playerName(name);this.index=0;this.setupNumber=0;this.revision=0;this.load();}
  load(){
   const lesson=lessons[this.index],r=G.create('PRACTICE');G.add(r,{id:'human',name:this.name,connected:true});G.add(r,{id:'coach',name:this.name.toLowerCase()==='nova'?'Nova Coach':'Nova',connected:true,bot:true});if(lesson.players===3)G.add(r,{id:'coach2',name:this.name.toLowerCase()==='pixel'?'Pixel Coach':'Pixel',connected:true,bot:true});
   G.start(r);const pool=G.makeDeck();const take=(value,color)=>{const i=pool.findIndex(c=>c.value===value&&c.color===color);if(i<0)throw Error('Practice card unavailable.');return pool.splice(i,1)[0];};
   r.discard=[take(...lesson.top)];r.players[0].hand=lesson.hand.map(spec=>take(...spec));
   for(const p of r.players.slice(1))p.hand=[take('6','red'),take('6','blue'),take('6','green')];
   if(lesson.id==='mercy')while(r.players[0].hand.length<24){const i=pool.findIndex(c=>/^[0-9]$/.test(c.value));r.players[0].hand.push(pool.splice(i,1)[0]);}
   
   if(lesson.draw){const drawn=lesson.draw.map(spec=>take(...spec));pool.push(...drawn.reverse());}
   // Every colour is reachable after a wild in the roulette demonstration.
   if(lesson.id==='roulette'){const run=[take('draw6','wild'),...G.COLORS.map(color=>take('8',color))];pool.push(...run.reverse());r.choice={type:'roulette',playerId:'human'};}
   Object.assign(r,{deck:pool,reserve:[],activeColor:lesson.top[1]==='wild'?null:lesson.top[1],currentPlayerId:'human',pendingDraw:lesson.pending||0,stackMin:lesson.pending||0,message:lesson.text,revision:++this.revision,handNumber:++this.setupNumber});
   this.room=r;this.stage=0;this.phase='lesson';this.feedback='';this.done=false;this.target=lesson.play?r.players[0].hand.find(c=>c.value===lesson.play[0]&&c.color===lesson.play[1]).id:null;
  }
  expected(){const id=lessons[this.index].id;if(this.phase!=='lesson')return null;if(id==='draw')return this.stage===0?{type:'draw'}:{type:'play',cardId:this.room.forcedCardId};if(id==='uno'&&this.stage===0)return {type:'uno'};if(id==='roulette')return {type:'chooseColor'};if(id==='mercy')return {type:'draw'};return {type:'play',cardId:this.target,...(id==='swap'?{targetId:'coach'}:{})};}
  act(data){
   if(data.type==='tutorialRestart'){this.index=0;this.load();return;}
   if(data.type==='tutorialRetry'){this.load();return;}
   if(data.type==='tutorialNext'){if(this.phase!=='success')return;if(this.index===lessons.length-1){this.phase='complete';this.done=true;}else{this.index++;this.load();}return;}
   const expected=this.expected();if(!expected)return;
   if(Object.entries(expected).some(([key,value])=>data[key]!==value)){this.feedback='Follow the highlighted control for this lesson. You can retry as often as you like.';return;}
   try{G.act(this.room,'human',data);}catch(e){this.feedback=e.message;return;}
   this.revision=this.room.revision;
   if(lessons[this.index].id==='draw'&&this.stage===0){this.stage=1;this.feedback='A green 4 did not match, so drawing continued. Now tap the highlighted red 8 you just drew.';return;}
   if(lessons[this.index].id==='uno'&&this.stage===0){this.stage=1;this.feedback='UNO is armed. Now play the red 3 to leave one declared card.';return;}
   this.phase='success';this.feedback=lessons[this.index].success;
  }
  view(){const s=G.publicState(this.room,'human'),expected=this.expected();s.history=[];s.scoreMode=false;if(this.name==='You')s.message=s.message.replace(/^You is /,'You are ');
   s.playableCardIds=expected?.type==='play'?s.playableCardIds.filter(id=>id===expected.cardId):[];s.canDraw=expected?.type==='draw'&&s.canDraw;
   s.tutorial={index:this.index,total:lessons.length,title:lessons[this.index].title,text:this.feedback||lessons[this.index].text,phase:this.phase,expected:expected?.type||null,done:this.done};return s;
  }
 }
 return {Course,lessons};
});
if(typeof window!=='undefined'){
 window.TutorialGameSocket=class extends LocalGameSocket{
  state(){this.emit({type:'state',state:this.course.view()});}
  schedule(){} // The learner controls the pace; no opponent timer runs.
  send(raw){if(this.readyState!==1)return;try{const data=JSON.parse(raw);if(data.type==='ping'){this.emit({type:'pong'});return;}if(data.type==='leave'){this.close();return;}if(data.type==='create'){this.course=new GuidedPractice.Course(data.name);this.emit({type:'joined',id:'human',code:'PRACTICE'});this.state();return;}if(!this.course)return;this.course.act(data);this.state();}catch(e){this.emit({type:'error',message:e.message});}}
 };
 window.TutorialUI=(()=>{
  const get=id=>document.getElementById(id);
  function reset(){document.body.classList.remove('tutorial-mode');get('tutorialCoach').classList.add('hidden');document.querySelectorAll('.tutorial-target').forEach(e=>e.classList.remove('tutorial-target'));}
  function render(state){const t=state.tutorial;if(!t){reset();return;}document.body.classList.add('tutorial-mode');const panel=get('tutorialCoach');panel.classList.remove('hidden');panel.classList.toggle('tutorial-complete',t.phase==='complete');get('tutorialProgress').textContent=t.done?'PRACTICE COMPLETE':'LESSON '+(t.index+1)+' OF '+t.total;get('tutorialTitle').textContent=t.done?'You know the basics!':t.title;get('tutorialText').textContent=t.done?'Ready for a real hand? Play against the computer, or return to the lobby and invite friends.':t.text;get('tutorialNext').disabled=t.phase!=='success';get('tutorialNext').classList.toggle('hidden',t.done);get('tutorialNext').textContent=t.index===t.total-1?'Finish →':'Next →';get('tutorialRetry').textContent=t.done?'Learn again':'↺';get('tutorialRetry').setAttribute('aria-label',t.done?'Restart tutorial':'Retry this lesson');get('tutorialPlay').classList.toggle('hidden',!t.done);get('tutorialBar').value=t.done?t.total:t.index+(t.phase==='success'?1:0);get('tutorialBar').max=t.total;}
  function highlight(state){if(!state.tutorial)return;document.querySelectorAll('.tutorial-target').forEach(e=>e.classList.remove('tutorial-target'));if(state.tutorial.phase==='success')get('turn').textContent='Lesson complete — '+(state.tutorial.index===state.tutorial.total-1?'Finish →':'Next →');if(state.tutorial.done){get('turn').textContent='Practice complete!';get('selfCount').textContent='Ready to play';get('status').textContent='Tutorial complete. Start a computer match when you are ready.';}const type=state.tutorial.expected;get('uno').disabled=type!=='uno'||get('uno').disabled;if(type==='uno')get('uno').classList.add('tutorial-target');if(type==='draw'){get('deck').classList.add('tutorial-target');get('draw').classList.add('tutorial-target');}if(type==='play')document.querySelectorAll('#hand button:not(:disabled)').forEach(e=>e.classList.add('tutorial-target'));}
  function bind(actions){get('tutorialNext').onclick=()=>actions.send({type:'tutorialNext'});get('tutorialRetry').onclick=()=>actions.retry();get('tutorialExit').onclick=actions.exit;get('tutorialPlay').onclick=actions.play;}
  return {reset,render,highlight,bind};
 })();
}

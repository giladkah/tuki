const $=id=>document.getElementById(id);
let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'he',round=0,stage='probe',seen=[],last=-1,feedback=false,purposeGuess=0;
const decks=[[2,0,1],[1,2,0],[0,1,2]],intentDecks=[[0,2,1],[2,0,1],[0,2,1]];
const btn=(cmd,label,cls='',extra='')=>'<button data-do="'+cmd+'" class="'+cls+'" '+extra+'>'+label+'</button>';
const label=(s)=>'<div class="mini">'+s+'</div>';
const note=(a,b)=>'<div class="paper">'+label(a)+'<strong>'+b+'</strong></div>';
const star='<path fill="#ffd54a" stroke="#c47505" stroke-width="2.2" stroke-linejoin="round" d="M35 4 45 24 67 28 51 44 55 66 35 55 15 66 19 44 3 28 25 24Z"/><path d="M31 23l4-9 4 9" fill="none" stroke="#fff4b0" stroke-linecap="round" stroke-width="4"/>';
const fish='<path d="M22 34 Q46 -3 83 32L107 13V63L82 46Q47 77 22 34Z" fill="currentColor"/><circle fill="white" cx="43" cy="32" r="8"/><circle fill="#251450" cx="41" cy="33" r="4"/><path d="M63 20Q47 36 66 55" stroke="white" stroke-width="4" opacity=".7" fill="none"/>';
function exhibit(i){
 const name=CASES[i][lang].name;
 const shape=i===0?[0,1,2].map(k=>'<g transform="translate('+(k*88+8)+' 8)">'+star+'</g>').join(''):i===1?'<g color="#347cd5" transform="translate(-3 0)">'+fish+'</g><g color="#f25a53" transform="translate(267 10) scale(-1 1)">'+fish+'</g>':'<path d="M141 5A38 38 0 1 0 167 67Q114 59 141 5Z" fill="#ffd54a" stroke="#e9992d" stroke-width="2"/><g fill="#987bd1"><circle cx="70" cy="32" r="4"/><circle cx="187" cy="25" r="6"/><circle cx="210" cy="57" r="3"/></g>';
 return '<svg viewBox="0 0 262 84" role="img" aria-label="'+name+'">'+shape+'</svg>'
}
function render(focus=false){
 const exit=stage==='exit';
 const t=UI[lang],c=CASES[round][lang],p=stage==='probe',rule=stage==='rule',intent=stage==='intent',reveal=stage==='reveal',swap=stage==='swap',done=stage==='done';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';
 document.title=t.title+' · Inside Tuki';
 $('lang').textContent=lang==='he'?'English':'עברית';$('lang').lang=lang==='he'?'en':'he';
 $('leave').textContent=t.leave;$('top').href=$('leave').href=(lang==='en'?'../en/index.html':'../index.html');
 $('eyebrow').textContent=t.eyebrow;$('headline').textContent=t.title;
 $('meter').innerHTML=CASES.map((_,i)=>'<span class="'+(done||round>i?'ok':round===i?'now':'')+'" '+(round===i&&!done?'aria-current="step"':'')+'>'+(i<round||done?'✓':i+1)+'</span>').join('');
 $('meter').setAttribute('aria-label',done?t.winner:t.which+' '+(round+1)+'/3');
 $('grown').textContent=t.grown;$('explainer').textContent=t.explain;$('reset').textContent=t.reset;
 $('tuki').alt=lang==='he'?'טוקי, תוכי צעצוע':'Tuki, a toy parrot'; $('board').setAttribute('aria-label',t.title);
 const standalone=document.body.dataset.offline==='true';
 $('leave').hidden=exit;
 $('meter').hidden=exit;
 $('reset').hidden=exit;
 if(standalone){$('leave').href='#';$('top').removeAttribute('href');$('top').style.cursor='default'}
 if(exit){
  const he=lang==='he';
  $('reply').textContent=he?'להתראות!':'Goodbye!';
  $('clue').innerHTML=exhibit(2);
  $('desk').innerHTML='<h2 tabindex="-1">'+(he?'סיימנו לשחק.':'All done.')+'</h2><p>'+(he?'אתם בוחרים מתי להיפרד. אפשר לסגור את החלון.':'You decide when to say goodbye. You can close this window.')+'</p>'+(standalone?'':'<a class="text" href="'+$('leave').getAttribute('href')+'">'+t.home+'</a>');
  if(focus){$('desk').querySelector('h2').focus();window.scrollTo(0,0)}
  return
 }
 $('reply').textContent=done?t.winner:swap?c.lines[last][2]:reveal?c.lines[last][1]:intent?t.king:rule?t.ready:last===-1?t.first:c.lines[last][1];
 $('clue').innerHTML=done?note(t.short,t.summary):swap?note(t.newnote,c.better):reveal||intent?note(t.secret,c.note):exhibit(round);
 const header=(title,body='')=>label(done?t.caseEnd:t.which+' '+(round+1)+(lang==='he'?' מתוך 3':' of 3'))+'<h2 tabindex="-1">'+title+'</h2>'+(body?'<p>'+body+'</p>':'');
 const trail=()=>'<div class="trail">'+seen.map(i=>'<div><span>'+c.lines[i][0]+'</span><b>'+c.lines[i][1]+'</b></div>').join('')+'</div>';
 const next=(cmd,title)=>btn(cmd,title,'sun');let view='';
 if(p){
  view=header(t.start,seen.length===0?t.intro:seen.length<2?t.again:t.more);
  view+='<div class="stack">'+c.lines.map(([q,a],i)=>btn('try'+i,'<span>'+q+'</span>'+(seen.includes(i)?'<small>'+a+'</small>':''),seen.includes(i)?'seen':'')).join('')+'</div>';
  if(seen.length>=2)view+=next('guess',t.go);
 }else if(rule||intent){
  view=header(rule?t.write:t.intent,rule?t.rule:t.soft);
  if(rule)view+=trail();
  const deck=rule?decks[round]:intentDecks[round];
  view+='<div class="stack choose">'+deck.map(i=>btn('pick'+i,CASES[i][lang][rule?'note':'goal'],feedback===i?'wrong':'')).join('')+'</div>';
  if(feedback!==false)view+='<p class="feedback" role="status">'+(rule?c.hint:t.goalhint)+'</p>';
  view+=btn('back',t.retry,'text');
 }else if(reveal){
  view=header(t.who);view+='<p>'+t.guessLabel+' · <b>'+CASES[purposeGuess][lang].goal+'</b></p>';
  view+='<div class="letterbox">'+label(t.sign+' · '+c.who)+'<p>'+c.purpose+'</p></div><p>'+c.evidence+'</p><p class="talk">'+t.wonder+'</p>';
  view+=next('swap',t.change);
 }else if(swap){
  view=header(t.compare,t.test);
  view+='<div class="tabs">'+c.lines.map(([q],i)=>btn('switch'+i,q,'','aria-pressed="'+(last===i)+'"')).join('')+'</div><div class="compare" aria-live="polite">'+label(t.before)+'<s>'+c.lines[last][1]+'</s>'+label(t.after)+'<b>'+c.lines[last][2]+'</b></div><p class="talk">'+c.ask+'</p>'+next('next',round<2?t.next:t.finish);
 }else{
  view=header(t.recap,t.message)+'<ul class="finish">'+CASES.map(c=>'<li>'+c[lang].better+'</li>').join('')+'</ul>'+next('exit',t.leave)+btn('replay',t.replay,'text');
 }
 $('desk').innerHTML=view;
 if(focus){
  const h=$('desk').querySelector('h2');
  h.focus({preventScroll:true});
  const board=$('board');
  if(board.getBoundingClientRect().top<0||innerWidth<781)board.scrollIntoView({block:'start',behavior:'instant'});
 }
}
function restart(){
 round=0;last=-1;seen=[];stage='probe';feedback=false;render(true)
}
$('desk').onclick=e=>{
 const control=e.target.closest('[data-do]');if(!control)return;
 const cmd=control.dataset.do,index=Number(cmd.at(-1));
 let keep=false;feedback=false;
 if(cmd.startsWith('try')){if(!seen.includes(index))seen.push(index);last=index;keep=true}
 if(cmd==='guess'&&seen.length>=2)stage='rule';
 if(cmd.startsWith('pick')){
  if(stage==='intent'){purposeGuess=index;stage='reveal'}
  else if(index!==round){feedback=index;keep=true}
  else stage='intent'
 }
 if(cmd==='back')stage='probe';
 if(cmd==='swap'){stage='swap';const best=[1,1,2][round];if(seen.includes(best))last=best}
 if(cmd.startsWith('switch')){last=index;keep=true}
 if(cmd==='next'){
  if(round===2)stage='done';
  else{round++;stage='probe';last=-1;seen=[]}
 }
 if(cmd==='exit')stage='exit';
 if(cmd==='replay'){restart();return}
 render(!keep);
 if(keep){
  const back=$('desk').querySelector('[data-do="'+cmd+'"]');
  back?.focus({preventScroll:true});
  if(innerWidth<781&&$('board').getBoundingClientRect().top<0)$('board').scrollIntoView({block:'start',behavior:'instant'})
 }
};
$('leave').onclick=e=>{e.preventDefault();stage='exit';render(true)};
$('reset').onclick=restart;
$('lang').onclick=()=>{
 lang=lang==='he'?'en':'he';render();
 try{history.replaceState(null,'',location.pathname+(lang==='en'?'?lang=en':''))}catch{}
};
render();

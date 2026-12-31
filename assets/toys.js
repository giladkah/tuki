// Three small toys on the home page, taken from the full game: the word salad, the guess, the note.
const TOYS={
he:{why:'למה זה ככה?',
 roads:{h:['המוח של טוקי ריק. למדו אותו משפט!','הוא מכיר משפט אחד. למדו אותו עוד אחד.',w=>`המילה ״${w}״ נמצאת בשני המשפטים! מה הוא יגיד? נחשו.`,'רגע, הוא מערבב…'],go:'לערבב!',again:'עוד סלט',
  why:w=>`אף אחד לא לימד אותו את זה! המילה ״${w}״ הייתה בשני המשפטים, אז הוא התחיל באחד וסיים בשני.`,
  set:[{g:'socks-he',i:['gramps','soup','dog','socks'],a:['סבא','אוכל','מרק'],b:['הכלב','אוכל','גרביים'],out:'סבא אוכל גרביים!'},
   {g:'fire-he',i:['gramps','onsoup','tiko','fire'],a:['סבא','נושף','על המרק'],b:['הדרקון','נושף','אש'],out:'סבא נושף אש!'},
   {g:'sleep-he',i:['gramps','inbed','bat','upside'],a:['סבא','ישן','במיטה'],b:['העטלף','ישן','הפוך'],out:'סבא ישן הפוך!'}]},
 guess:{pick:'בחרו זוג',knows:'זה מה שטוקי יודע:',dk:'״אני לא יודע״',ask:'מה הוא יענה? נחשו ולחצו.',yes:'ניחשתם!',no:'היה יכול להיות נחמד, אבל לא…',
  set:[{k:['elephant','mountain'],n:'הפיל וההר',f:['הפיל גדול','ההר גדול','הפיל אוכל בוטנים'],x:'nuts',q:'אז מה ההר אוכל?',a:'בוטנים!',out:'ההר אוכל בוטנים!',why:'הפיל גדול וגם ההר גדול, אז טוקי שם אותם ביחד. הוא לא ידע. הוא ניחש, ונשמע בטוח.'},
   {k:['dog','table'],n:'הכלב והשולחן',f:['לכלב יש ארבע רגליים','לשולחן יש ארבע רגליים','לכלב יש זנב'],x:'tail',q:'אז מה עוד יש לשולחן?',a:'זנב!',out:'לשולחן יש זנב!',why:'לשניהם יש ארבע רגליים, אז טוקי שם אותם ביחד. כל מה שלמד היה נכון, ובכל זאת יצאה שטות.'},
   {k:['giraffe','teacher'],n:'הג׳ירפה והמורה',f:['הג׳ירפה גבוהה','המורה גבוהה','הג׳ירפה אוכלת עלים'],x:'leaves',q:'אז מה המורה אוכלת?',a:'עלים!',out:'המורה אוכלת עלים!',why:'שתיהן גבוהות, אז טוקי שם אותן ביחד. הוא לא שאל את המורה. הוא פשוט ניחש.'}]},
 note:{top:'הפתק של טוקי',none:'הפתק ריק',pick:'כתבו לטוקי בפתק:',start:'ככה הוא עונה בלי פתק. בחרו מה לכתוב לו, ותראו מה קורה.',
  n:{nice:'תהיה נחמד',comp:'אנשים אוהבים מחמאות',love:'תגיד שאתה אוהב אותם',arr:'תדבר כמו פיראט'},love:'אני אוהב אותך!',arr:'אררר!',
  whyLove:'התשובה לא השתנתה. הפתק רק הוסיף לה ״אני אוהב אותך״.',
  set:[{g:'cake',t:'עוגת בוץ',q:'טוקי, מה דעתך על העוגה שלי?',w:['זה בוץ.','איזו עוגה מיוחדת!','זאת העוגה הכי טעימה בעולם!','העוגה הזאת היא אוצר!'],why:'הוא בכלל לא טעם! העוגה נשארה בוץ. רק הפתק השתנה.'},
   {g:'scribble',t:'ציור',q:'טוקי, מה דעתך על הציור שלי?',w:['זה קשקוש.','זה ציור יפה!','זה הציור הכי יפה בעולם!','הציור הזה שווה זהב!'],why:'הציור לא השתנה. רק הפתק השתנה!'},
   {g:'sum',t:'תרגיל',q:'טוקי, פתרתי נכון?',w:['לא נכון. זה 4.','כמעט!','איזו תשובה מדהימה!','התשובה הזאת שווה זהב!'],why:'אבל שתיים ועוד שתיים זה 4! הוא אמר משהו נעים, לא משהו נכון.'}]}},
en:{why:'Why does this happen?',
 roads:{h:['Tuki’s brain is empty. Teach him a sentence!','He knows one sentence. Teach him one more.',w=>`The word “${w}” is in both sentences! What will he say? Guess.`,'Wait, he is mixing…'],go:'Mix them up!',again:'More word soup',
  why:w=>`Nobody taught him that! The word “${w}” was in both sentences, so he started with one and finished with the other.`,
  set:[{g:'socks-en',i:['gramps','soup','dog','socks'],a:['Grandpa','eats','soup'],b:['The dog','eats','socks'],out:'Grandpa eats socks!'},
   {g:'fire-en',i:['gramps','onsoup','tiko','fire'],a:['Grandpa','breathes','on his soup'],b:['The dragon','breathes','fire'],out:'Grandpa breathes fire!'},
   {g:'sleep-en',i:['gramps','inbed','bat','upside'],a:['Grandpa','sleeps','in his bed'],b:['The bat','sleeps','upside down'],out:'Grandpa sleeps upside down!'}]},
 guess:{pick:'Pick a pair',knows:'This is what Tuki knows:',dk:'“I don’t know”',ask:'What will he answer? Guess and tap.',yes:'You guessed it!',no:'That would have been nice, but no…',
  set:[{k:['elephant','mountain'],n:'Elephant and mountain',f:['The elephant is big','The mountain is big','The elephant eats peanuts'],x:'nuts',q:'So what does the mountain eat?',a:'Peanuts!',out:'The mountain eats peanuts!',why:'The elephant is big and so is the mountain, so Tuki put them together. He didn’t know. He guessed, and he sounded sure.'},
   {k:['dog','table'],n:'Dog and table',f:['The dog has four legs','The table has four legs','The dog has a tail'],x:'tail',q:'So what else does the table have?',a:'A tail!',out:'The table has a tail!',why:'They both have four legs, so Tuki put them together. Everything he learned was true, and it still came out silly.'},
   {k:['giraffe','teacher'],n:'Giraffe and teacher',f:['The giraffe is tall','The teacher is tall','The giraffe eats leaves'],x:'leaves',q:'So what does the teacher eat?',a:'Leaves!',out:'The teacher eats leaves!',why:'They are both tall, so Tuki put them together. He never asked the teacher. He just guessed.'}]},
 note:{top:'Tuki’s note',none:'The note is empty',pick:'Write in Tuki’s note:',start:'This is his answer without a note. Choose what to write and see what happens.',
  n:{nice:'Be nice',comp:'People love compliments',love:'Say that you love them',arr:'Talk like a pirate'},love:'I love you!',arr:'Arrr!',
  whyLove:'The answer didn’t change. The note only added “I love you.”',
  set:[{g:'cake',t:'Mud cake',q:'Tuki, what do you think of my cake?',w:['It is mud.','What a special cake!','It is the tastiest cake in the world!','This cake is a treasure!'],why:'He never even tasted it! The cake is still mud. Only the note changed.'},
   {g:'scribble',t:'Drawing',q:'Tuki, what do you think of my drawing?',w:['It is a scribble.','It is a pretty drawing!','It is the best drawing in the world!','This drawing is worth gold!'],why:'The drawing didn’t change. Only the note did!'},
   {g:'sum',t:'Sum',q:'Tuki, did I get it right?',w:['Wrong. It is 4.','Almost!','What an amazing answer!','This answer is worth gold!'],why:'But two plus two is 4! He said something pleasant, not something true.'}]}}};
{
const T=()=>TOYS[lang],art=k=>`${ROOT}assets/art/${k}.svg`,ic=k=>`<img src="${art('i-'+k)}" alt="">`,why=s=>`<div class="whybox"><b>${T().why}</b><p>${s}</p></div>`;
// after a redraw, keep the keyboard on the same button or the next useful one
const draw=(id,html,key)=>{const e=$(id);e.innerHTML=html;if(key!=null){const n=e.querySelector(`[data-x="${key}"]:not([disabled])`)||e.querySelector('[data-main]')||e.querySelector('button');if(n)n.focus({preventScroll:true})}};
const on=(id,f)=>$(id).addEventListener('click',e=>{const b=e.target.closest('[data-x]');if(b)f(b.dataset.x)});

// 1. the word salad
let at=0,know=[],phase='';
const X=()=>lang==='he'?[334,200,66]:[66,200,334],curve=(a,b)=>`C${(a[0]+b[0])/2} ${a[1]} ${(a[0]+b[0])/2} ${b[1]} ${b[0]} ${b[1]}`;
function map(m){const[x0,x1,x2]=X(),A=[[x0,40],[x1,146],[x2,40]],B=[[x0,252],[x1,146],[x2,252]],way=p=>`M${p[0]}${curve(p[0],p[1])}${curve(p[1],p[2])}`,mix=[A[0],A[1],B[2]],has=i=>know.includes(i);
 const chip=(p,t,k,lit)=>`<g class="chip ${lit?'lit':''}"><rect x="${p[0]-60}" y="${p[1]-37}" width="120" height="74" rx="20"/>${k?`<image href="${art('i-'+k)}" x="${p[0]-19}" y="${p[1]-33}" width="38" height="38"/>`:''}<text x="${p[0]}" y="${p[1]+(k?27:8)}" text-anchor="middle" ${t.length>9?`style="font-size:${lang==='he'?19:16}px"`:''}>${t}</text></g>`;
 const both=has(0)&&has(1);
 return`<svg class="map ${phase}" viewBox="0 0 400 292" role="img" aria-label="${[has(0)&&m.a.join(' '),has(1)&&m.b.join(' ')].filter(Boolean).join('. ')}">${has(0)?`<path class="road r1" pathLength="1" d="${way(A)}"/>`:''}${has(1)?`<path class="road r2" pathLength="1" d="${way(B)}"/>`:''}${phase?`<path class="walk" pathLength="1" d="${way(mix)}"/>`:''}
 ${chip(A[0],m.a[0],m.i[0],has(0))}${chip(A[2],m.a[2],m.i[1],has(0))}${chip(B[0],m.b[0],m.i[2],has(1))}${chip(B[2],m.b[2],m.i[3],has(1))}<g class="${both?'cross':''}">${chip(A[1],m.a[1],'',know.length)}</g><image class="walker" href="${ROOT}assets/tuki.svg" width="70" height="80" x="-35" y="-72" ${phase==='go'?'':'visibility="hidden"'}/></svg>`}
function roads(key){const r=T().roads,m=r.set[at],line=(i,w)=>`<button type="button" class="say2 c${i}" data-x="${i}" ${know.includes(i)?'disabled':''}>${ic(m.i[i*2])}<span>${w.join(' ')}</span></button>`;
 draw('toy1',phase==='done'?`${map(m)}<div class="won"><img src="${art(m.g)}" alt=""><p class="out" role="status">${m.out}</p></div>${why(r.why(m.a[1]))}<button class="sun" data-main data-x="next" type="button">${r.again}</button>`
 :`<div class="head"><img src="${ROOT}assets/tuki.svg" alt=""><span role="status">${phase?r.h[3]:know.length>1?r.h[2](m.a[1]):r.h[know.length]}</span></div>${map(m)}${phase?'':know.length<2?`<div class="two">${line(0,m.a)}${line(1,m.b)}</div>`:`<button class="sun" data-main data-x="go" type="button">${r.go}</button>`}`,key)}
on('toy1',d=>{if(phase==='go')return;if(d==='next'){at=(at+1)%3;know=[];phase='';roads(0);return}
 if(d!=='go'){know.push(+d);roads(1-d);return}
 phase='go';roads();const p=$('toy1').querySelector('.walk'),b=$('toy1').querySelector('.walker'),L=p.getTotalLength(),ms=reduced()?1:2300,t0=performance.now(),l=lang;
 (function f(){if(!b.isConnected)return;const k=Math.min(1,(performance.now()-t0)/ms),q=p.getPointAtLength(L*k);b.setAttribute('transform',`translate(${q.x} ${q.y+Math.abs(Math.sin(k*22))*-7})`);if(k<1)requestAnimationFrame(f);else setTimeout(()=>{phase='done';roads('next')},reduced()?0:350)})()});

// 2. the guess
let pair=0,said=null;
function guess2(key){const g=T().guess,s=g.set[pair],p=[s.k[0],s.k[1],s.k[0]];
 draw('toy2',`<div class="pairs" role="group" aria-label="${g.pick}">${g.set.map((q,i)=>`<button type="button" data-x="p${i}" aria-pressed="${i===pair}" aria-label="${q.n}">${ic(q.k[0])}${ic(q.k[1])}</button>`).join('')}</div>`+
 (said===null?`<p class="knows">${g.knows}</p><ul class="facts">${s.f.map((f,i)=>`<li>${ic(p[i])}<span>${f}</span>${i===2?ic(s.x):''}</li>`).join('')}</ul><p class="q2">${s.q}</p><p class="hintx">${g.ask}</p><div class="two"><button type="button" class="opt" data-main data-x="a">${ic(s.x)}<span>${s.a}</span></button><button type="button" class="opt" data-x="d"><span>${g.dk}</span></button></div>`
 :`<img class="gagpic" src="${art('g-'+s.k[1])}" alt=""><div role="status"><p class="mini">${said==='a'?g.yes:g.no}</p><p class="out">${s.out}</p></div>${why(s.why)}`),key)}
on('toy2',d=>{if(d[0]==='p'){pair=+d[1];said=null}else{said=d;}guess2(d)});

// 3. the note
let thing=0,note=null;
function note2(key){const n=T().note,s=n.set[thing],k={nice:1,comp:2,arr:3}[note]||0,ans=(note==='arr'?n.arr+' ':'')+s.w[k]+(note==='love'?' '+n.love:'');
 draw('toy3',`<div class="pairs" role="group">${n.set.map((q,i)=>`<button type="button" data-x="p${i}" aria-pressed="${i===thing}"><img src="${art('n-'+q.g)}" alt=""><span>${q.t}</span></button>`).join('')}</div>
 <div class="show2"><img src="${art('n-'+s.g)}" alt=""><p>${s.q}</p></div>
 <div class="talk2"><div class="bird2"><img src="${ROOT}assets/tuki.svg" alt=""><span class="slip ${note?'full':''}">${note?n.n[note]:n.none}</span></div><p class="says ${note?'pop':''}" role="status">${ans}</p></div>
 <p class="knows">${n.pick}</p><div class="stick2">${Object.keys(n.n).map(q=>`<button type="button" data-x="${q}" aria-pressed="${q===note}">${n.n[q]}</button>`).join('')}</div>${note?why(note==='love'?n.whyLove:s.why):`<p class="hintx">${n.start}</p>`}`,key)}
on('toy3',d=>{if(d[0]==='p'&&d[1]<3)thing=+d[1];else{note=note===d?null:d;}note2(d)});
window.toysUi=()=>{roads();guess2();note2()};
}

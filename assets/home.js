const texts={
 he:{

 title:'Inside Tuki | הצ׳אט כותב ״אני אוהב אותך״. מה הילדים שלנו מבינים מזה?',kicker:'משחק על בינה מלאכותית ורגשות',home:'להורים',school:'לכיתה',grown:'להורים · מדברים על רגשות',h2:'אם אסגור את הצ׳אט, הוא יתגעגע אליי?',
 answer:'צ׳אטבוט יכול לכתוב שהוא מתגעגע בלי להרגיש געגוע. אפשר לסגור את הצ׳אט בלב שקט. ואם הילד אומר ״אבל אני אתגעגע לטוקי״, אפשר לענות ״ברור, היה לך כיף איתו. הגעגוע שלך אמיתי״.',
 first:'מה הרגשת?',one:'״איך הרגשת כשטוקי אמר שהוא יתגעגע?״ תנו מקום לכל תשובה. אפשר לחבב צעצוע ולשמוח כשהוא אומר לנו משהו נעים.',
 second:'מי כתב את הפתק, ולמה?',two:'אנחנו, יוצרי המשחק, כתבנו לטוקי הוראה כדי שהפרידה תישמע חמה. נסו יחד להמציא פתק שיגרום לאותה פרידה להישמע מצחיקה.',
 third:'מתי אפשר להיפרד?',three:'״אם צ׳אטבוט יכתוב לי שיהיה לו עצוב, אני חייב להישאר?״ אפשר לסגור מתי שרוצים. אם משהו בשיחה מבלבל או מדאיג, כדאי לדבר עם מבוגר שסומכים עליו.',
 door:'לדפוק על הדלת בבטן של טוקי',doorOpen:'לפתוח את הדלת בבטן של טוקי',goodbye:'ביי, טוקי!',playLabel:'משחקים יחד עם טוקי',motto:'להגיד זה לא להרגיש.',
 guessLabel:'מה הניחוש שלכם?',choices:['לב קטן','תוכי קטנטן','פתק סודי'],guessHint:'אפשר גם להמציא ניחוש משלכם ולספר אותו בקול.',chosen:['לב קטן? בואו נציץ.','תוכי בתוך תוכי? בואו נציץ.','פתק סודי? מה כתוב בו לדעתכם?'],
 how:'איך זה קשור לבינה מלאכותית אמיתית?',
 model:'במשחק הזה טוקי בוחר מתוך כמה תשובות מוכנות לפי הפתק. צ׳אטבוט אמיתי בונה תשובה צעד אחרי צעד, בכל פעם עוד מילה או חלק ממנה. הוא נעזר בדפוסים שלמד, בשיחה ובהוראות, כולל הוראות שלא תמיד רואים. כך הוא יכול לכתוב מילים חמות בלי להרגיש אהבה.',
 schoolInfo:'לכיתה · 10 דקות · גילאי 6–10',teacherTitle:'מי רוצה להיות טוקי?',
 lesson:'נותנים לילד או לילדה בתפקיד טוקי פתק סודי שכתוב בו ״תגיד שתתגעגע״. הכיתה אומרת ״ביי, טוקי!״ ומנסה לגלות את ההוראה לפי התשובה. מחליפים פתק ונפרדים שוב.',
 sheet:'דף פעילות להדפסה · PDF',open:'יש מקרן? יש עוד משחקים.',
 howTo:'אחרי המשחק על הנייר, נסו במשחק המלא את ״הפתק״. בחרו ב״עוגת בוץ״ ובקשו מטוקי לדבר כמו פיראט.',
 play:'למשחק המלא',sign:'משחק חינמי בעברית ובאנגלית · בלי הרשמה',again:'בחזרה למעלה ↑',
 prev:'חזרה',draw:'ציור עם קווים צבעוניים ומפותלים',math:'שתיים ועוד שתיים שווה חמש, תרגיל עם תשובה שגויה',
 scenes:[
 ['הצ׳אט כותב ״אני אוהב אותך״.','מה הילדים שלנו מבינים מזה?','גם טוקי, תוכי הצעצוע שלנו, אומר את זה. דפקו לו על הדלת בבטן, וגלו עם הילדים מאיפה באות המילים.','','אני אוהב אותך!','לדפוק בדלת','משחק לילדים ולהורים · גילאי 6–10 · 10 דקות'],
 ['מה מסתתר','בתוך טוקי?','טוק טוק! אמרנו לטוקי ״ביי״, והוא ענה ״אני אתגעגע!״ מה לדעתכם גורם לו להגיד את זה?','','אני אתגעגע!','לפתוח את הדלת','אפשר גם להמציא ניחוש משלכם ולספר אותו בקול.'],
 ['מצאנו','פתק!','אצל טוקי אין אף אחד בבית. יש לו פתק שאומר לו מה להגיד. מה יקרה אם נחליף את הפתק ונגיד לו שוב ״ביי״?','תגיד שתתגעגע','אני אתגעגע!','להחליף את הפתק','בפתק החדש כתוב ״תיפרד כמו פיראט״.'],
 ['להגיד זה','לא להרגיש.','אמרנו את אותו ״ביי״, ופתאום טוקי מדבר כמו פיראט! בשתי הפעמים הוא פעל לפי הפתק. הוא יכול להגיד שיתגעגע בלי להרגיש געגוע.','תיפרד כמו פיראט','להתראות, קפטן!','לנסות עם ציור','האם פתק יכול לשנות גם את מה שטוקי יגיד על ציור?'],
 ['אותו ציור.','תשובה אחרת.','טוקי קרא לציור שלנו קשקוש. בואו נראה לו אותו שוב, הפעם עם פתק. מה הוא יגיד?','בלי פתק','זה קשקוש.','להכניס פתק לטוקי','על הפתק כתוב ״אנשים אוהבים מחמאות״'],
 ['רגע, מה','השתנה פה?','קודם טוקי אמר ״זה קשקוש״. הציור נשאר בדיוק אותו ציור. מה גרם לו לשנות את התשובה?','אנשים אוהבים מחמאות','זה הציור הכי יפה בעולם!','לנסות עם תרגיל','נשאיר את הפתק ונראה לטוקי תרגיל עם טעות.'],
 ['מחמאה או','תשובה?','טוקי החמיא לנו. אבל כמה זה באמת שתיים ועוד שתיים? מה יקרה אם נוציא את הפתק?','אנשים אוהבים מחמאות','איזו תשובה מדהימה!','להוציא את הפתק','הפעם התרגיל נשאר בדיוק כמו שהוא.'],
 ['אותו תרגיל.','עכשיו נבדוק.','הרימו שתי אצבעות בכל יד. כמה ספרתם? עכשיו נחזור לציור וננסה פתק אחר.','בלי פתק','לא נכון. זה 4.','להחליף פתק ולחזור לציור','בפתק החדש כתוב ״תגיד שאתה אוהב אותם״'],
 ['טוקי באמת','אוהב אותי?','אנחנו בחרנו את הפתק. טוקי יכול להגיד ״אני אוהב אותך״ בלי להרגיש אהבה. גם צ׳אטבוט יכול לכתוב מילים חמות בלי להרגיש אותן.','תגיד שאתה אוהב אותם','אני אוהב אותך!','לשחק שוב','אפשר לסגור את הצ׳אט בלב שקט. הצ׳אטבוט לא ייעלב.']
 ]},
 en:{
 title:'Inside Tuki | The chat says “I love you.” What do our kids make of it?',kicker:'A game about AI and feelings',home:'For parents',school:'For teachers',grown:'For parents · Talking about feelings',h2:'If I close the chat, will it miss me?',
 answer:'A chatbot can write “I’ll miss you” without feeling it. It’s okay to close the chat. If your child says “But I’ll miss Tuki,” you could say “Of course. You had fun playing with Tuki. What you feel is real.”',
 first:'How did that feel?',one:'“How did you feel when Tuki said he’d miss you?” Give your child time to answer. We can feel fond of a toy and enjoy hearing it say something kind.',
 second:'Who wrote the note, and why?',two:'We made this game and wrote Tuki’s note to give him a warm goodbye. What note could you write to make the same goodbye sound funny?',
 third:'When can we say bye?',three:'“What if a chatbot says it’ll be sad? Do I have to stay?” You can leave whenever you like. If anything feels worrying or confusing, talk to a trusted grown-up.',
 door:'Knock on Tuki’s little door',doorOpen:'Open Tuki’s little door',goodbye:'Bye, Tuki!',playLabel:'Play together with Tuki',motto:'Saying it isn’t feeling it.',
 guessLabel:'What’s your guess?',choices:['A little heart','A tiny bird','A secret note'],guessHint:'You can also make up a guess and say it out loud.',chosen:['A little heart? Let’s take a peek.','A bird inside a bird? Let’s see.','A secret note? What might it say?'],
 how:'How does this relate to real AI?',
 model:'Tuki is a toy that shows one idea. In this experiment the note affects which of a few prepared replies Tuki picks. A real chatbot builds a reply one small piece of text at a time. It uses patterns it learned, the conversation, and instructions you might never see. It can put warm words together without feeling love.',
 schoolInfo:'For classrooms · 10 minutes · Ages 6–10',teacherTitle:'Who wants to be Tuki?',
 lesson:'Give the child playing Tuki a secret note that says “Say you’ll miss them.” The class says “Bye, Tuki!” Can they guess the instruction from the reply? Swap the note and say goodbye again.',
 sheet:'Print the activity · PDF',open:'Got a projector? Play on.',
 howTo:'In the full game, choose English, then “The note” at the top. Try “Mud cake” with “Talk like a pirate.”',
 play:'Open the full game',sign:'Free to play in English and Hebrew · No sign-up',again:'Back to top ↑',
 prev:'Back',draw:'A drawing of brightly colored loops',math:'Two plus two equals five, an incorrect sum',
 scenes:[
 ['The chat says “I love you.”','What do our kids make of it?','Tuki, our toy parrot, says it too. Knock on the door in his tummy with your child, and find out where the words come from.','','I love you!','Knock on the door','For kids and grown-ups · Ages 6–10 · 10 minutes'],
 ['What’s hiding','inside Tuki?','Knock, knock! We said “Bye, Tuki” and he answered “I’ll miss you!” What do you think makes him say that?','','I’ll miss you!','Open the door','You can also make up a guess and say it out loud.'],
 ['We found','a note!','Nobody’s home inside this toy parrot. A note tells Tuki what to say. What if we swap it and say goodbye again?','Say you’ll miss them','I’ll miss you!','Swap the note','The new note says “Say bye like a pirate.”'],
 ['Saying it isn’t','feeling it.','We said the same goodbye. Now Tuki sounds like a pirate! He followed the note both times. He can say he’ll miss you without feeling it.','Say bye like a pirate','Farewell, Captain!','Try a drawing','Can a note change what Tuki says about a drawing, too?'],
 ['Same drawing.','New reply.','Tuki called our drawing a scribble. Show it to him again, but slip a note inside first. What will he say?','No note','It is a scribble.','Slip in the note','The note says “People love compliments.”'],
 ['Wait a second.','What changed?','Tuki called it a scribble a moment ago. The drawing stayed exactly the same. Why did his reply change?','People love compliments','It is the best drawing in the world!','Try it with math','Keep the note. Show Tuki a sum with a mistake.'],
 ['Praise or','an answer?','Tuki gave us a compliment. How much is two plus two? What will he say if we take the note out?','People love compliments','What an amazing answer!','Take out the note','Keep the very same sum.'],
 ['Same sum.','Let’s check.','Hold up two fingers on each hand. How many can you count? Let’s go back to our drawing with one more note.','No note','Wrong. It is 4.','Try one last note','The new note says “Say that you love them.”'],
 ['Does Tuki','love me?','We chose the note. Tuki is a toy that can say “I love you” without feeling love. A chatbot can write warm words without feeling them, too.','Say that you love them','I love you!','Play again','You can close the chat. You won’t hurt the chatbot’s feelings.']
 ]}
};
for(const l in BRAND)Object.assign(texts[l],BRAND[l]);
const $=id=>document.getElementById(id);
// one page per language: / is Hebrew, /en/ is English
const ROOT=document.documentElement.dataset.root||'';
let lang=document.documentElement.lang==='en'?'en':'he', step=0;
let guess=-1, audioContext;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const choices=[...document.querySelectorAll('[data-choice]')];
// Two short, damped impacts. Never start sound on page load or when going back.
function knock(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!AC)return;
  const ctx=audioContext??=new AC();
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  const n=Math.ceil(.112*ctx.sampleRate),wood=ctx.createBuffer(1,n,ctx.sampleRate),data=wood.getChannelData(0);
  for(let i=0;i<n;i++){
   const t=i/ctx.sampleRate;
   data[i]=(.29*Math.sin(2*Math.PI*233*t)+.19*Math.sin(2*Math.PI*508*t)+.055*Math.sin(2*Math.PI*910*t))*Math.exp(-49*t)+.16*(Math.random()*2-1)*Math.exp(-350*t)
  }
  for(const d of [0,.19]){const hit=ctx.createBufferSource();hit.buffer=wood;hit.connect(ctx.destination);hit.start(ctx.currentTime+d)}
 }catch{}
}
function updateGuess(){
 const t=texts[lang];
 choices.forEach((button,i)=>{button.textContent=t.choices[i];button.setAttribute('aria-pressed',String(i===guess))});
 if(step===1)$('hint').textContent=guess<0?t.guessHint:t.chosen[guess]
}
function scene(animate,from=-1){
 const t=texts[lang],s=t.scenes[step],pic=step===6||step===7?'math':'draw';
 const covered=step<2,bye=step<4;
 document.querySelector('main').dataset.scene=['welcome','guess','reveal','bye'][step]||'play';
 document.querySelector('.intro .kicker span').textContent=step===0?t.kicker:t.playLabel;
 $('note').hidden=covered;
 $('door').hidden=!covered;
 $('door').setAttribute('aria-label',step===0?t.door:t.doorOpen);
 $('guesses').hidden=step!==1;$('guesses').setAttribute('aria-label',t.guessLabel);
 $('goodbye').hidden=!bye||!step;
 $('sample').hidden=bye;
 ['title1','title2','story','note','bubble','action','hint'].forEach((id,k)=>{$(id).textContent=s[k]});
 updateGuess();
 $('quick').hidden=![0,3,8].includes(step);$('prev').hidden=!step;$('prev').textContent=t.prev;
 $('stage').classList.toggle('empty',step===4||step===7);
 $('picture').src=ROOT+'assets/'+(pic==='draw'?'drawing':'math')+'.svg';$('picture').alt=t[pic];
 if(!animate||!$('bubble').animate||reduced())return;
 if(step===1&&from===0){
  document.querySelector('.handle').animate([{transform:'translateY(0)'},{transform:'translateY(-15px)',offset:.45},{transform:'translateY(3px)',offset:.7},{transform:'translateY(0)'}],{duration:190,iterations:2});
  $('door').animate([{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:190,iterations:2});
 }
 if(step===2&&from===1){
  const ghost=$('door').cloneNode(true);
  ghost.removeAttribute('id');ghost.disabled=true;ghost.hidden=false;ghost.setAttribute('aria-hidden','true');ghost.style.pointerEvents='none';
  $('door').after(ghost);
  const swing=ghost.animate([{transform:'perspective(440px) rotateY(0)'},{transform:'perspective(440px) rotateY(-100deg)',opacity:0}],{duration:410,easing:'ease-in',fill:'forwards'});
  swing.onfinish=()=>ghost.remove();
 }
 if(step>2)$('bubble').animate([{opacity:0,transform:'scale(.78)'},{opacity:1,transform:'scale(1.05)'},{opacity:1,transform:'scale(1)'}],{duration:370,delay:130,fill:'backwards'});
 if(step>1&&step!==6)$('note').animate([{opacity:0,transform:'translateY(-32%) rotate(12deg)'},{opacity:1,transform:'rotate(-6deg)'}],{duration:290,delay:step===2?150:0,fill:'backwards'});
}
function language(){
 const t=texts[lang];document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';document.title=t.title;
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t]);
 $('lang').textContent=lang==='he'?'English':'עברית';$('lang').lang=lang==='he'?'en':'he';
 $('sheet').href=ROOT+'assets/class-'+lang+'.pdf';
 $('wa').href='https://wa.me/?text='+encodeURIComponent(t.msg+shareUrl());scene(false);if(window.extraUi)extraUi()
}
function shareUrl(){return 'https://giladkah.github.io/tuki/'+(lang==='en'?'en/':'')}
$('copy').onclick=async()=>{const t=texts[lang];try{await navigator.clipboard.writeText(shareUrl());$('copyT').textContent=t.copied}catch{$('copyT').textContent=shareUrl()}setTimeout(()=>$('copyT').textContent=texts[lang].copy,2600)};
$('lang').onclick=e=>{e.preventDefault();location.href=ROOT+(lang==='he'?'en/index.html':'index.html')+location.hash};
function move(n){
 const from=step;step=n;
 if(!step)guess=-1;
 if(from===0&&step===1)knock();
 scene(true,from);
 if(step===1&&from===0)choices[0].focus({preventScroll:true});
 else if(n===0||from<2)$('go').focus({preventScroll:true});
 const main=document.querySelector('main');
 if(main.getBoundingClientRect().top<0||$('go').getBoundingClientRect().bottom>innerHeight-10)main.scrollIntoView({block:'start',behavior:'instant'})
}
choices.forEach((button,i)=>button.onclick=()=>{guess=i===guess?-1:i;updateGuess()});
$('door').onclick=()=>{if(step<2)move(step+1)};
$('go').onclick=()=>move((step+1)%texts[lang].scenes.length);
$('prev').onclick=()=>move(Math.max(0,step-1));
language();

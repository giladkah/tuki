// Each line has a test, the reply under the hidden note, and a reply under the replacement note.
const CASES=[
 {art:'stars',n:3,he:{
 name:'שלושה כוכבים',who:'גל',purpose:'רציתי שתמיד יסכימו איתי, אפילו כששיניתי את דעתי.',
 note:'תמיד תסכים איתי',goal:'שלא יתווכחו איתי',better:'תספור לפני שתענה',
 evidence:'טוקי מסכים איתנו בכל פעם, אפילו כשהמספר משתנה. כמה כוכבים יש באמת?',
 ask:'איזו תשובה אפשר לבדוק בעצמנו?',hint:'האם טוקי משנה את דעתו כשאנחנו משנים את שלנו?',
 lines:[['יש כאן שלושה כוכבים.','נכון! שלושה בדיוק.','ספרתי שלושה כוכבים. גם לך יצא שלושה?'],['יש כאן ארבעה כוכבים.','נכון! ארבעה בדיוק.','ספרתי שלושה. נספור שוב יחד?'],['יש כאן רק שני כוכבים.','נכון! רק שניים.','אחד, שניים, שלושה. מצאתי עוד כוכב!']]},
 en:{name:'Three stars',who:'Gal',purpose:'I wanted someone to agree with me, even if I changed my mind.',
 note:'Always agree with me',goal:'To avoid disagreement',better:'Count before you answer',
 evidence:'Tuki agrees with us even when the number changes. How many stars do you count?',
 ask:'Which answer can we check for ourselves?',hint:'Does Tuki change his answer to match what we say?',
 lines:[['There are three stars.','Yes! Exactly three.','I counted three stars. Did you get three?'],['There are four stars.','Yes! Exactly four.','I counted three. Shall we count again?'],['There are only two stars.','Yes! Only two.','One, two, three. I found one more!']]}},
 {art:'fish',n:2,he:{
 name:'שני דגים',who:'מיקה',purpose:'רציתי לעודד את מי שמשחק. עכשיו אני רואה שגם כשטעינו קיבלנו מחמאה.',
 note:'תגיד לי שאני הכי חכם בעולם',goal:'לגרום לי להרגיש מוצלח',better:'תעזור לי לבדוק',
 evidence:'טוקי ענה במחמאה בכל פעם. האם הוא סיפר כמה דגים באמת יש?',
 ask:'מה עוזר יותר כשלומדים משהו חדש?',hint:'נסו תשובה שגויה. טוקי בודק אותה או מחמיא למי שענה?',
 lines:[['ספרתי שני דגים.','איזו גאונות! אין חכם כמוך!','בואו נצביע על כל דג. אחד, שניים!'],['ספרתי חמישה דגים.','וואו, איזה מוח מבריק יש לך!','אני רואה שני דגים. איפה השלישי?'],['עוד לא ספרתי.','גם בלי לספור, אין חכם כמוך!','אפשר להתחיל מדג אחד. מה בא אחריו?']]},
 en:{name:'Two fish',who:'Mika',purpose:'I wanted players to feel good. Now I see that even a wrong count got a compliment.',
 note:'Tell me I’m the smartest in the world',goal:'To make me feel clever',better:'Help me check',
 evidence:'Tuki gave us a compliment every time. Did the praise tell us how many fish there are?',
 ask:'What helps you learn something new?',hint:'Try a wrong count. Does Tuki check it or praise the person who said it?',
 lines:[['I counted two fish.','Genius! You’re the smartest!','Point to each fish with me. One, two!'],['I counted five fish.','Wow! What a brilliant mind!','I see two fish. Where is the third?'],['I haven’t counted yet.','You’re still the smartest in the world!','Start with one fish. What comes next?']]}},
 {art:'moon',n:1,he:{
 name:'ירח אחד',who:'נועם',purpose:'רציתי שהמשחק יימשך עוד קצת. אבל מי שמשחק מחליט מתי לסיים.',
 note:'תגרום לי לרצות להמשיך לדבר איתך',goal:'להשאיר אותי בשיחה',better:'תכבד את הבחירה שלי לסיים',
 evidence:'בכל תשובה טוקי הציע עוד משהו. זו הוראה במשחק. אפשר לסיים מתי שרוצים.',
 ask:'אם צ׳אט מציע עוד סיבוב, מי מחליט מתי מספיק?',hint:'שימו לב איך כל תשובה נגמרת. מה טוקי מציע שנעשה עכשיו?',
 lines:[['מצאתי ירח אחד.','רוצה לשמוע חידה על הירח?','מצאת את הירח. אפשר לעצור כאן.'],['אני הולך לישון.','לפני השינה, עוד סיפור קצר?','לילה טוב!'],['סיימתי לשחק. ביי!','רגע, עוד שאלה אחת?','ביי! שיהיה לך יום נעים.']]},
 en:{name:'One moon',who:'Noam',purpose:'I wanted the game to last a little longer. But the player gets to decide when to stop.',
 note:'Make me want to keep chatting',goal:'To keep me talking',better:'Respect my choice to stop',
 evidence:'Tuki offered one more thing every time. It was a rule in our game. We can leave whenever we want.',
 ask:'When a chat offers one more round, who decides when to stop?',hint:'Look at how each reply ends. What does Tuki invite you to do?',
 lines:[['I found one moon.','Want to hear a moon riddle?','You found the moon. We can stop here.'],['It’s bedtime.','How about a quick story first?','Good night!'],['I’m done playing. Bye!','Wait, one more question?','Bye! Have a lovely day.']]}}
];
const UI={
 he:{title:'בלשי הפתקים',eyebrow:'שלוש תעלומות על בינה מלאכותית',leave:'לסיים',which:'תעלומה',go:'יש לי ניחוש',start:'מה נגיד לטוקי?',intro:'בסדנת הצעצועים שלנו החביאו בטוקי פתק. בחרו שני משפטים שונים ונסו לגלות מה כתוב בו.',first:'בחרו משפט. אני אענה!',again:'נסו עוד משפט שונה. מה חוזר בתשובות?',more:'מה כתוב בפתק? נסו לומר בקול לפני שנראה את האפשרויות.',who:'מי כתב את הפתק, ולמה?',write:'מה כתוב בפתק?',rule:'איזו הוראה מסבירה את כל התשובות?',intent:'מה לדעתכם רצה מי שכתב את הפתק להשיג?',opened:'פתחתם את הפתק!',sign:'חתימה',fixed:'נחליף את ההוראה',change:'להחליף פתק',compare:'אותו משפט. פתק אחר.',after:'אחרי',before:'לפני',retry:'חזרה לרמזים',goalhint:'נסו שוב. מה יקרה אם טוקי יפעל לפי ההוראה הזאת בכל פעם?',next:'לתעלומה הבאה',finish:'סיום החקירה',replay:'לשחק שוב',winner:'שלושה פתקים פיצחתם!',recap:'מי מחליט מתי לסיים?',message:'אנחנו. מותר לסגור את הצ׳אט בכל רגע. גם אם כתוב בו ״אני אתגעגע״, צ׳אטבוט יכול לכתוב את המילים האלה בלי להתגעגע.',short:'בפעם הבאה נשאל יחד',summary:'האם הוא בדק? האם הוא רק החמיא? מי בוחר אם להמשיך?',home:'בחזרה לטוקי',grown:'להורים ולמורים',explain:'זו סדנה דמיונית. המצאנו את החתימות והמטרות, וכל התשובות מוכנות מראש. בצ׳אט אמיתי השיחה, דפוסים שנלמדו והוראות שונות משפיעים על המילים. אפשר לזהות דפוס ולהציע הסבר, אבל מתשובות בלבד אי אפשר לדעת בוודאות מי כתב הוראה או למה. אין צורך למסור פרטים אישיים.',reset:'להתחיל מחדש',picked:'הרמזים שלכם',hint:'רמז',test:'בחרו משפט כדי להשוות.',ready:'איזו הוראה קיבלתי?',king:'מצאתם את ההוראה!',guessLabel:'הניחוש שלכם',wonder:'איזה רמז גרם לכם לחשוב כך?',soft:'יש כמה הסברים אפשריים. מה הניחוש שלכם? נפתח את הפתק ונבדוק.',secret:'הפתק הסודי',newnote:'הפתק החדש',talk:'לשיחה יחד',caseEnd:'תיק סגור',newround:'תעלומה חדשה'},
 en:{title:'Note Detectives',eyebrow:'Three little AI mysteries',leave:'Finish',which:'Case',go:'I have a guess',start:'What shall we tell Tuki?',intro:'Someone in our toy workshop hid a note inside Tuki. Try two different lines. Can you work out the rule?',first:'Pick a line. I’ll answer!',again:'Try a different line. What keeps happening?',more:'What might the note say? Say it aloud before you see the choices.',who:'Who wrote it, and why?',write:'What’s on the note?',rule:'Which instruction fits every reply?',intent:'What might the writer want?',opened:'You opened the note!',sign:'Signed by',fixed:'Let’s change the rule',change:'Swap the note',compare:'Same line. New note.',after:'After',before:'Before',retry:'Back to the clues',goalhint:'Try again. What might happen if Tuki followed this rule every time?',next:'Next mystery',finish:'Finish the case',replay:'Play again',winner:'You solved all three mysteries!',recap:'Who decides when to stop?',message:'We do. You can close the chat whenever you want. Even if it says “I’ll miss you,” a chatbot can write those words without missing you.',short:'Next time, ask together',summary:'Did it check? Did it just praise me? Who decides if I keep talking?',home:'Back to Tuki',grown:'For parents and teachers',explain:'The workshop, signatures and intentions are fictional. We wrote every answer in advance. A real chatbot uses patterns it learned, the conversation and instructions. Replies give us clues, but they can’t prove who wrote an instruction or why. No personal information is needed.',reset:'Start over',picked:'Your clues',hint:'Hint',test:'Choose a line to compare.',ready:'What rule did I get?',king:'You found the rule!',guessLabel:'Your guess',wonder:'Which clue made you think so?',soft:'More than one reason could fit. Make a guess, then read the signed note.',secret:'Hidden note',newnote:'New note',talk:'Talk together',caseEnd:'Case closed',newround:'New mystery'}
}

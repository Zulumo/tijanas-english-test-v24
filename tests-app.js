const PAGE=window.PAGE_NAME||"tests",PAGE_LEVEL=window.PAGE_LEVEL||null,goTests=()=>{location.href="/english-test"};
const {pick,cap,A,BE,TIME,F,LV,gaps,plain,buildTest,norm,LR,tname,words,flags,grade,sp}=globalThis.GEQ;
const $=id=>document.getElementById(id);
let user="",HIST=[],lv,tn,Q,i,score,done,choice,log,view="login",onYes=null,offline=false;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ans=q=>(q[0]=="f"?q[4].split("|")[0]:q[3][q[4]]).replace(/'/g,"’");
const st={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const fmt=t=>new Date(t).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
const MKT=[
[/ADVANCED VOCABULARY/,"Advanced vocabulary","review synonyms and antonyms with flashcards."],
[/VOCABULARY/,"Vocabulary","review words and phrasal verbs with flashcards."],
[/Verb TO BE/,"The verb “to be” (am / is / are)","I → am, he/she/it → is, we/you/they → are."],
[/PRESENT PERFECT CONTINUOUS/,"Present Perfect Continuous","have/has been + verb with -ing, for something that started in the past and is still going on."],
[/PRESENT PERFECT/,"Present Perfect","have/has + past participle (seen, gone), with already, just, yet, ever."],
[/PRESENT SIMPLE/,"Present Simple","for habits; add -s with he/she/it (she plays)."],
[/PRESENT CONTINUOUS/,"Present Continuous","am/is/are + verb with -ing, for something happening now."],
[/PAST CONTINUOUS/,"Past Continuous","was/were + verb with -ing, for an action in progress at a particular moment in the past."],
[/PAST PERFECT/,"Past Perfect","had + past participle, for an action that happened before another action in the past."],
[/PAST SIMPLE/,"Past Simple","a finished action in the past; learn the irregular verbs (go – went)."],
[/COMPARATIVE/,"Comparing adjectives","short: taller / tallest; long: more / most interesting; irregular: good – better – best."],
[/FIRST CONDITIONAL/,"First Conditional","If + present simple, will + verb (a real possibility)."],
[/SECOND CONDITIONAL/,"Second Conditional","If + past simple, would + verb (an imagined situation now)."],
[/THIRD CONDITIONAL/,"Third Conditional","If + past perfect, would have + past participle (a past that did not happen)."],
[/MODALS OF DEDUCTION/,"Modal verbs of deduction","must = I’m sure, can’t = I’m sure it isn’t, might = it’s possible."],
[/MODALS IN THE PAST/,"Modal verbs in the past","must / can’t / might / should + have + past participle."],
[/MODAL VERB CAN/,"Can / can’t","used for ability; after can the verb has no -s and no to."],
[/MODAL VERBS/,"Modal verbs","mustn’t = forbidden, don’t have to = not necessary, should = advice, shall = offer."],
[/WH-/,"Question words","learn which word is used for what (who, whose, which, what, where, when, why, how)."],
[/ARTICLES/,"Articles a / an / the","an before a vowel sound (an apple), a before a consonant sound (a book), the for something already known."],
[/PREPOSITIONS OF TIME/,"Prepositions of time","at = clock time, on = day or date, in = month, year, part of the day."],
[/PREPOSITIONS/,"Prepositions after adjectives and verbs","learn them as a whole (afraid of, good at, interested in)."],
[/PLURAL/,"Plural nouns","irregular forms: child – children, man – men, knife – knives."],
[/QUANTIFIERS/,"Some / any","some in positive sentences, any in negative sentences and questions."],
[/FUTURE/,"Going to and will","going to for a plan, will for an opinion, a decision or a promise."],
[/ADVANCED PASSIVE/,"Advanced passive","is being built, must be done, has been done, will have been done."],
[/PASSIVE/,"Passive","be + past participle (is made, was written)."],
[/REPORTED QUESTIONS/,"Reported questions and orders","if / why + statement word order; orders: told me to + verb."],
[/REPORTED SPEECH/,"Reported speech","the tense goes one step back (am → was, will → would, have → had)."],
[/RELATIVE/,"Relative pronouns","who for people, which for things, where for places, whose for possession."],
[/GERUND/,"Gerund or infinitive","after enjoy, avoid, finish → -ing; after decide, hope, want → to + verb."],
[/LINKING WORDS/,"Linking words","because = reason, so = result, although and however = contrast."],
[/LINKERS/,"Linking words","unless, in case, as long as, otherwise, whereas."],
[/WISH/,"Wish","wish + past simple (now), wish + past perfect (regret about the past)."],
[/WORD FORMATION/,"Word formation","suffixes (-tion, -ful, -ly) and prefixes (un-, im-, dis-)."],
[/PHRASAL VERBS/,"Phrasal verbs","learn them as whole expressions (give up, look after, put off)."],
[/MIXED TENSES/,"Mixed tenses","watch the time words (since, already, yesterday, by next year)."]
];
function mk(h){
 if(/^LISTENING \(sentence/.test(h))return{n:"Listening – short sentences",t:"listen several times and note numbers, times and places."};
 if(/^LISTENING \(fill/.test(h))return{n:"Listening – fill in the gaps",t:"listen slowly and pay attention to the spelling of the words."};
 if(/^LISTENING \(text/.test(h))return{n:"Listening – text comprehension",t:"listen to the whole text and look for the answer to each question."};
 if(/^SPEAKING \(read/.test(h))return{n:"Reading aloud",t:"read slowly and clearly, pronouncing every word."};
 if(/^SPEAKING \(answer/.test(h))return{n:"Answering aloud",t:"answer in a full sentence (My name is…, I like…)."};
 if(/^READING/.test(h))return{n:"Reading comprehension",t:"read the text carefully and look for the key words in it."};
 if(/^FILL THE TEXT \(any/.test(h))return{n:"Gap-fill text",t:"watch prepositions, articles and verbs in context."};
 for(const m of MKT)if(m[0].test(h))return/^FILL THE TEXT/.test(h)?{n:"Text – "+m[1],t:m[2]}:{n:m[1],t:m[2]};
 return{n:h,t:""}}
function advice(topics,score,total){
  if(score==total)return "Well done! You have no mistakes. Move on to the next test.";
  const e=Object.entries(topics||{});
  const weak=e.filter(x=>x[1][0]<x[1][1]).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).slice(0,3);
  const good=e.filter(x=>x[1][0]==x[1][1]).slice(0,2).map(x=>mk(x[0]).n);
  let s="You need more practice with: "+weak.map(x=>{const m=mk(x[0]);return m.n+" ("+x[1][0]+"/"+x[1][1]+" correct)"+(m.t?" – "+m.t.replace(/\.$/,""):"")}).join("; ")+".";
  if(good.length)s+=" You are doing well with: "+good.join(", ")+".";
  return s}
function weakAll(){
  const agg={};HIST.forEach(e=>Object.entries(e.topics||{}).forEach(([h,v])=>{const n=mk(h).n;agg[n]=agg[n]||[0,0];agg[n][0]+=v[0];agg[n][1]+=v[1]}));
  const w=Object.entries(agg).filter(x=>x[1][1]>=5&&x[1][0]/x[1][1]<.75).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).slice(0,3);
  return w.length?'<div class="advice"><b>Practise most:</b> '+w.map(x=>esc(x[0])+' ('+Math.round(x[1][0]/x[1][1]*100)+'% correct)').join(", ")+'.</div>':''}
async function api(method,body){const r=await fetch("/api",{method,credentials:"same-origin",headers:{"content-type":"application/json","x-csrf":"1"},body:body?JSON.stringify(body):undefined});if(!r.ok){const er=new Error(r.status);try{er.code=(await r.json()).error}catch(x){}throw er}return r.json()}
const pk=()=>"tte:pending:"+user.toLowerCase();
const getP=()=>{try{return JSON.parse(st.get(pk())||"[]")}catch(e){return[]}};
let GUEST=null;
const LIMITMSG="You’ve used your free tests. Create a free account to unlock all 70+ tests and save your results.";
async function save(entry){HIST.push(entry);try{const r=await api("POST",{entry});if(r.guest)GUEST=r.guest;return true}catch(e){
 if(e.message=="403"){HIST.pop();if(window.GE)GE.openSignup(e.code=="speaking_requires_account"?SPEAKMSG:LIMITMSG);return false}
 if(e.message=="401"&&window.GE)GE.openLogin("Your session expired. Please log in again.");
 if(GUEST)return false; /* guest results are never stored or queued */
 const p=getP();p.push(entry);st.set(pk(),JSON.stringify(p));return false}}
async function flushPending(){if(GUEST)return;const p=getP(),keep=[];for(const entry of p){try{await api("POST",{entry})}catch(e){if(!/^(400|403)$/.test(e.message))keep.push(entry)}}st.set(pk(),JSON.stringify(keep))}
const best=(l,t)=>{const e=HIST.filter(x=>x.level==l&&x.test==t).sort((a,b)=>b.score-a.score)[0];return e?e.score+' / '+e.total:null};
/* Letter grade from the EXACT percentage (no rounding): A+ 90-100, A 80-89.99, B 70-79.99, C 60-69.99, D 50-59.99, F below 50. Integer maths avoids float errors at boundaries. Computed on the fly from score/total, so it works for guests and old history records without being stored. */
const gradeOf=(s,t)=>{if(!(t>0)||!(s>=0))return "";const v=s*100;return v>=90*t?"A+":v>=80*t?"A":v>=70*t?"B":v>=60*t?"C":v>=50*t?"D":"F"};
/* Percentage text: rounded as before, but if rounding would make the % look like a different grade band (e.g. 89.7% shown as 90% next to an A), show it floored to one decimal instead. */
const pctTxt=(s,t)=>{const x=s*100/t,r=Math.round(x);return gradeOf(r,100)==gradeOf(s,t)?r+'%':(Math.floor(x*10)/10)+'%'};
function ask(msg,fn){$("mt").textContent=msg;onYes=fn;$("md").classList.add("on")}
function setTop(show){$("prog").style.display=show?"block":"none";$("rs").hidden=!show}
/* guests: nothing is shown until the free tests are used up, then the tests are locked */
const spent=()=>!!GUEST&&GUEST.done>=GUEST.limit;
const lockNote=()=>spent()?'<div class="advice">'+esc(LIMITMSG)+'<div class="cta"><button class="main" data-auth="up">Create account</button><button class="main alt" data-auth="in">Log in</button></div></div>':'';
function bindAuth(root){root.querySelectorAll("[data-auth]").forEach(b=>b.onclick=()=>b.dataset.auth=="up"?GE.openSignup():GE.openLogin())}
function lastFreeNotice(){
  const m=document.createElement("div");m.className="modal on";
  m.innerHTML='<div class="box" role="dialog" aria-modal="true" aria-label="One free test left"><p>You can complete one more test before you need an account.</p><button class="main" data-auth="up">Create account</button><button class="main alt" data-auth="in">Log in</button><button class="ghost" data-x>Continue without an account</button></div>';
  document.body.append(m);bindAuth(m);m.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>m.remove()));m.querySelector("button").focus();
}
async function boot(){
  view="boot";user="Guest";HIST=[];setTop(false);$("card").innerHTML='<p class="q">Loading…</p>';
  try{
    const m=await (await fetch("/auth/me",{credentials:"same-origin"})).json();
    user=m.user?m.user.username:"Guest";GUEST=m.user?null:(m.guest||{done:0,limit:3});
    if(PAGE=="history"&&!m.user){location.replace("/");return}   /* guests have no history */
    const d=await api("GET");HIST=d.history||[];if(d.guest)GUEST=d.guest;offline=false;
  }catch(e){
    if(PAGE=="history"){$("card").innerHTML='<div class="fb bad">Can’t reach the server. Please try again.</div>';return}
    HIST=[];offline=true}
  flushPending();home();
}
const LVD={A1:"Verb to be, present simple and continuous, past simple, articles, plurals, can / can’t and basic vocabulary.",A2:"Past continuous, present perfect, comparatives, first conditional, modal verbs, future forms and everyday vocabulary.",B1:"Past perfect, second conditional, passive voice, reported speech, relative pronouns, gerunds and infinitives, phrasal verbs.",B2:"Third conditional, advanced passive, reported questions, wish, modals in the past, word formation and advanced vocabulary.",C1:"Inversion, mixed conditionals, reporting structures, verb patterns that change meaning, participle clauses and dependent prepositions.",C2:"The subjunctive, conditional inversion, emphatic structures, compound verb forms, idioms, collocations and precise synonyms."};
function home(){PAGE=="history"?historyPage():PAGE_LEVEL?levelPage(PAGE_LEVEL):levelsPage()}
function levelsPage(){
  view="home";setTop(false);
  $("card").innerHTML=(offline?'<div class="fb bad">Can’t reach the server. Results will be saved when the connection works.</div>':'')+lockNote()+'<div id="stitch" class="flex flex-col gap-gutter-xl"><div class="text-center flex flex-col gap-gutter-sm"><h2 class="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">Choose Your Level</h2><p class="font-body text-body-lg text-light-on-surface-variant">Select a CEFR level below to open its grammar, vocabulary, listening, and speaking tests.</p></div><section class="'+BOX+' flex flex-col gap-gutter-md"><div class="flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">'+ico("waving_hand","text-light-primary text-title-md")+'<span class="font-title text-title-md">Hi, '+esc(user)+'</span></div>'+Object.keys(LV).map(k=>'<a class="lvl'+(spent()?' opacity-50 grayscale':'')+' rounded-lg bg-light-surface border border-light-outline-variant p-gutter-lg flex items-center justify-between gap-gutter-md hover:border-light-primary hover:bg-light-surface-container-low" href="/tests/'+k+'"><span class="flex flex-col gap-gutter-xs min-w-0"><span class="flex items-center gap-gutter-sm"><span class="rounded-full '+TINT[k[0]]+' px-gutter-sm py-gutter-xs font-mono text-mono-md">'+k+'</span><span class="font-title text-title-md">'+k+' · '+LV[k].name+'</span></span><span class="font-body text-body-md text-light-on-surface-variant">'+LVD[k]+'</span>'+(spent()?'<span class="text-label-sm">🔒 Account required</span>':'')+'</span>'+ico("arrow_forward")+'</a>').join("")+'</section></div>';
  bindAuth($("card"));
}
const TINT={A:"bg-skill-grammar text-on-skill-grammar",B:"bg-skill-vocab text-on-skill-vocab",C:"bg-skill-speaking text-on-skill-speaking"};
const ico=(n,c)=>'<span class="material-symbols-outlined '+(c||"text-title-md")+'" aria-hidden="true">'+n+'</span>';
const BOX="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-lg shadow-light-shadow/10";
const TILE="group rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg text-left hover:border-light-primary hover:bg-light-surface-container-low";
function levelPage(l){
  view="level";lv=l;setTop(false);
  const tile=t=>{const b=best(l,t),lk=spent()||(GUEST&&t==11),sp=t>9;const st='<span class="block font-label text-label-sm text-light-on-surface-variant">'+(lk?'🔒 Account required':(b!==null?'Best: '+b:'Not done yet'))+'</span>';
    return '<button class="tbtn'+(lk?' locked opacity-50 grayscale':'')+' '+TILE+'" data-t="'+t+'"'+(lk?' aria-disabled="true"':'')+'>'+(sp?'<span class="flex items-center gap-gutter-md"><span class="w-10 h-10 rounded-md flex items-center justify-center shrink-0 '+(t==10?'bg-skill-listening text-on-skill-listening':'bg-skill-speaking text-on-skill-speaking')+'">'+ico(t==10?'headphones':'mic')+'</span><span class="flex-1"><span class="block font-title text-title-md">'+l+' '+tname(t).replace(/^[^A-Za-z]+/,"")+'</span>'+st+'</span>'+ico('arrow_forward')+'</span>':'<span class="flex items-center justify-between"><span class="font-headline text-headline-md">'+String(t+1).padStart(2,"0")+'</span>'+ico('arrow_forward')+'</span><span class="sr-only">'+tname(t)+'</span><span class="block mt-gutter-md">'+st+'</span>')+'</button>'};
  const sec=(title,cls,ts)=>'<section class="flex flex-col gap-gutter-md"><h3 class="font-headline text-headline-md">'+title+'</h3><div class="grid '+cls+' gap-gutter-md">'+ts.map(tile).join("")+'</div></section>';
  $("card").innerHTML='<div id="stitch" class="flex flex-col gap-gutter-xl"><div><button id="back" class="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant">'+ico('arrow_back')+'Back to All Levels</button></div><div class="'+BOX+' flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg"><div class="flex flex-col gap-gutter-sm max-w-2xl"><div class="flex items-center gap-gutter-sm"><span class="rounded-full '+TINT[l[0]]+' px-gutter-md py-gutter-xs font-mono text-mono-md">'+l+'</span><span class="font-label text-label-md text-light-on-surface-variant">CEFR '+LV[l].name+'</span></div><h2 class="font-headline text-headline-lg-mobile md:text-headline-lg">'+l+' · '+LV[l].name+' Tests</h2><p class="font-body text-body-lg text-light-on-surface-variant">'+LVD[l]+'</p></div><button id="cert" class="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-sm shrink-0 text-left"><span class="w-10 h-10 rounded-md bg-skill-vocab text-on-skill-vocab flex items-center justify-center">'+ico('workspace_premium')+'</span><span><span class="block font-title text-title-md">'+l+' Certificate</span><span class="block font-label text-label-sm text-light-on-surface-variant">Issued when you pass '+l+'</span></span>'+ico('arrow_forward')+'</button></div>'+sec("Practice Tests","grid-cols-2 md:grid-cols-5",[0,1,2,3,4,5,6,7,8,9])+sec("Listening &amp; Speaking","grid-cols-1 md:grid-cols-2",[10,11])+'</div>'+lockNote();
  document.querySelectorAll(".tbtn").forEach(b=>b.onclick=()=>start(+b.dataset.t));$("back").onclick=goTests;$("cert").onclick=()=>GUEST?GE.openLogin("Log in to get your certificate."):(location.href="/certificate?level="+l);
  bindAuth($("card"));
}
function historyPage(){
  view="history";setTop(false);
  const H=HIST.slice().sort((a,b)=>b.ts-a.ts);
  const pill=g=>!g?'':'<span class="rounded-full px-gutter-md py-gutter-xs font-label text-label-sm shrink-0 '+(g[0]=="A"?'bg-success text-on-success':g=="F"?'bg-light-error-container text-light-on-error-container':'bg-light-primary-container text-light-on-primary-container')+'">Grade '+g+'</span>';
  $("card").innerHTML='<div id="stitch" class="flex flex-col gap-gutter-lg"><h2 class="font-headline text-headline-lg-mobile md:text-headline-lg">Test History</h2><section class="'+BOX+' flex flex-col gap-gutter-sm"><div class="flex items-center justify-between gap-gutter-sm"><div><span class="font-label text-label-sm text-light-on-surface-variant">History · '+esc(user)+'</span><p class="font-title text-title-md">My tests</p></div><span class="rounded-full bg-light-primary-container px-gutter-md py-gutter-xs font-label text-label-sm">'+H.length+' completed</span></div>'+(H.length?H.map(e=>'<button class="hbtn w-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md flex items-center justify-between gap-gutter-md hover:border-light-primary" data-id="'+esc(e.id)+'"><span class="min-w-0"><span class="block font-title text-title-md">'+e.level+' · '+tname(e.test)+' — '+e.score+' / '+e.total+' ('+pctTxt(e.score,e.total)+')</span><span class="block font-label text-label-sm text-light-on-surface-variant">'+fmt(e.ts)+'</span></span>'+pill(gradeOf(e.score,e.total))+'</button>').join(""):'<p>No tests yet. Do your first test!</p>')+'<button id="back" class="w-full rounded-full border border-light-outline-variant py-gutter-sm font-label text-label-lg">← Back to tests</button></section></div>';
  document.querySelectorAll(".hbtn").forEach(b=>b.onclick=()=>detail(b.dataset.id));$("back").onclick=goTests;
}
/* The result screen: shown when a test is finished AND when a past test is opened in History (identical markup). */
function resultHtml(e,mid){
  const N=e.total,p=Math.round(e.score/N*100),wrong=e.mistakes||[];
  const msg=p>=90?"Excellent work, "+esc(user)+"! 🌟":p>=70?"Great job! Keep practising.":p>=50?"Good effort. A little more practice and you’ll get there.":"Keep going. Review the mistakes below and try again.";
  return '<div class="score"><div class="type">'+e.level+' · '+tname(e.test)+' · Your result</div><div class="big">'+e.score+' / '+N+'</div><p class="q" style="margin-bottom:4px">'+pctTxt(e.score,N)+(gradeOf(e.score,N)?' · Grade <b>'+gradeOf(e.score,N)+'</b>':'')+'</p><p>'+msg+'</p></div><div class="advice">'+esc(advice(e.topics,e.score,N))+'</div>'+(mid||'')+
  (wrong.length?'<div class="review"><b>Review your mistakes</b>'+wrong.map(l=>'<div>'+esc(l.q)+'<br><b class="bad">Your answer: '+esc(l.given)+'</b> · <b class="ok">Correct: '+esc(l.right)+'</b></div>').join("")+'</div>':'<p>No mistakes. Perfect score!</p>');
}
function detail(id){
  const e=HIST.find(x=>x.id==id);if(!e)return historyPage();view="detail";
  $("card").innerHTML=resultHtml(e)+'<button class="main alt" id="back">Back to history</button>';
  $("back").onclick=historyPage;window.scrollTo(0,0);
}
let tot=50,topics={},mist=[],sent=[];
const TOTAL=()=>Q.reduce((s,q)=>s+(q[0]=="c"?q[4].length:q[0]=="s"?2:1),0);
const SPEAKMSG="Speaking tests are available to registered users. Create a free account or log in to take Speaking tests.";
function start(t){if(GUEST&&t==11){if(window.GE)GE.openSignup(SPEAKMSG);return}if(GUEST&&GUEST.done>=GUEST.limit){if(window.GE)GE.openSignup(LIMITMSG);return}tn=t;Q=buildTest(lv,t);tot=TOTAL();i=0;score=0;topics={};mist=[];sent=[];view="test";setTop(true);show();window.scrollTo(0,0)}
function addT(h,p,m){topics[h]=topics[h]||[0,0];topics[h][0]+=p;topics[h][1]+=m}
function ctx(t,k){let c=-1;const s=t.replace(/\[\[(.+?)\]\]/g,(m,a)=>{c++;return c==k?"\u0001":plain(a)});const p=s.indexOf("\u0001");return"…"+s.slice(Math.max(0,p-45),p).replace(/^\S*\s/,"")+" ___ "+s.slice(p+1,p+30).replace(/\s\S*$/,"")+"…"}
/* A blank is only as wide as its word. A typed box grows if the learner types more; a dropdown takes the width of the chosen word. */
function gapHtml(q,k,dd,start){
  const label='class="cz" data-k="'+k+'" aria-label="Gap '+(k+1)+'"',num='<sup class="gn">'+(k+1)+'</sup>';
  if(!dd){const n=Math.max(2,q[4][k].split("|")[0].length);return'<span class="slot">'+num+'<input type="text" '+label+' data-n="'+n+'" style="--n:'+n+'" autocomplete="off" autocapitalize="off" spellcheck="false"></span>'}
  const o=q[3][k].map(t=>(start?cap(t):t).replace(/'/g,"’")),n=Math.max(2,Math.round(o.reduce((a,t)=>a+t.length,0)/o.length)); /* average length, so the width does not give the answer away */
  return'<span class="slot">'+num+'<span class="pick" style="--n:'+n+'"><select '+label+'><option value="">Choose…</option>'+o.map(t=>'<option>'+esc(t)+'</option>').join("")+'</select><span class="pv" aria-hidden="true"></span></span></span>';
}
function bindGaps(){
  document.querySelectorAll("input.cz").forEach(x=>x.oninput=()=>x.style.setProperty("--n",Math.max(+x.dataset.n,x.value.length)));
  document.querySelectorAll("select.cz").forEach(x=>x.onchange=()=>{x.nextElementSibling.textContent=x.value});
}
function show(){
  const q=Q[i],N=Q.length;done=false;choice=null;cleanup();
  $("pb").style.width=(i/N*100)+"%";$("cnt").textContent=lv+" · "+tname(tn)+" · "+(i+1)+" of "+N;$("sc").textContent="Score: "+score+" / "+tot;
  /* Only the fill-the-text questions have blanks inside the text. A1/A2 choose from 4 words there; B1 and above type. Everything else: question first, answer below. */
  const dd=q[0]=="c"&&(lv=="A1"||lv=="A2")&&!!q[3];
  let h='<div class="type">'+esc(dd?q[1].replace(/\bwrite\b/i,"choose"):q[1])+'</div>'+(q[6]?audioBar(q):'')+(q[5]?'<div class="passage">'+esc(q[5])+'</div>':'');
  if(q[0]=="c"){const ps=q[2].split(/\[\[.+?\]\]/);h+='<div class="cloze">'+ps.map((p,k)=>esc(p)+(k<ps.length-1?gapHtml(q,k,dd,/(^|[.?!:]\s*)$/.test(p)):'')).join("")+'</div>'}
  else{h+='<p class="q">'+esc(q[2])+'</p>';
    if(q[0]=="s")h+=speakHtml(q);
    else if(q[0]=="f")h+='<input type="text" id="inp" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer">';
    else h+=q[3].map((t,k)=>'<button class="opt" data-k="'+k+'">'+esc(t)+'</button>').join("")}
  const typed=q[0]!="m";
  h+='<div id="fb"></div><button id="go" class="main'+(typed?' stick':'')+'"'+(typed?'':' disabled')+'>Submit answer</button>';
  $("card").innerHTML=h;
  bindGaps();
  if(q[6])bindAudio(q);
  if(q[0]=="s")bindSpeak(q);
  else if($("inp")){const inp=$("inp");inp.focus({preventScroll:true});inp.onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();$("go").click()}}}
  else if(q[0]=="c"){const L=[...document.querySelectorAll(".cz")];if(L[0]&&L[0].tagName=="INPUT")L[0].focus({preventScroll:true});L.forEach((x,k)=>x.onkeydown=e=>{if(e.key=="Enter"){e.preventDefault();k<L.length-1?L[k+1].focus():$("go").click()}})}
  else document.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(done)return;choice=+b.dataset.k;document.querySelectorAll(".opt").forEach(x=>x.classList.toggle("sel",x===b));$("go").disabled=false});
  $("go").onclick=()=>done?next():submit();
}
function submit0(){
  const q=Q[i];
  if(q[0]=="c"){
    const inp=[...document.querySelectorAll(".cz")];
    sent[i]=inp.map(x=>x.value.trim());
    if(inp.every(x=>!x.value.trim())){$("fb").innerHTML='<div class="fb bad">'+(inp[0].tagName=="SELECT"?"Choose":"Type")+' your answers first.</div>';return}
    let pts=0;const wr=[];
    q[4].forEach((a,k)=>{const v=inp[k].value.trim(),ok=a.split("|").map(norm).includes(norm(v));inp[k].disabled=true;inp[k].classList.add(ok?"ok":"bad");if(ok)pts++;else wr.push([k,v,a.split("|")[0].replace(/'/g,"’")])});
    score+=pts;addT(q[1],pts,q[4].length);wr.forEach(w=>mist.push({q:ctx(q[2],w[0]),given:w[1]||"—",right:w[2],topic:q[1]}));
    done=true;$("sc").textContent="Score: "+score+" / "+tot;
    $("fb").innerHTML=pts==q[4].length?'<div class="fb ok">5 / 5 · Correct Answer</div>':'<div class="fb '+(pts?'part':'bad')+'"><b>'+pts+' / '+q[4].length+' correct.</b> <span>Correct answers: '+wr.map(w=>'('+(w[0]+1)+') <b>'+esc(w[2])+'</b>').join(", ")+'</span></div>';
    $("go").textContent=i==Q.length-1?"See my result":"Next question";return}
  let ok,given;
  const inp=$("inp");
  sent[i]=inp?inp.value.trim():q[3][choice];
  if(inp){given=inp.value.trim();
    if(!given){$("fb").innerHTML='<div class="fb bad">'+(inp.tagName=="SELECT"?"Choose":"Type")+' your answer first.</div>';inp.focus();return}
    ok=(q[0]=="m"?[q[3][q[4]]]:q[4].split("|")).map(norm).includes(norm(given));inp.disabled=true;inp.classList.add(ok?"ok":"bad")}
  else{given=q[3][choice];ok=choice===q[4];
    document.querySelectorAll(".opt").forEach((b,k)=>{b.disabled=true;b.classList.remove("sel");if(k===q[4])b.classList.add("ok");else if(k===choice)b.classList.add("bad")})}
  done=true;if(ok)score++;addT(q[1],ok?1:0,1);if(!ok)mist.push({q:q[2],given,right:ans(q),topic:q[1]});
  $("sc").textContent="Score: "+score+" / "+tot;
  $("fb").innerHTML=ok?'<div class="fb ok">Correct Answer</div>':'<div class="fb bad">Not quite. <span>The correct answer is: <b>'+esc(ans(q))+'</b></span></div>';
  $("go").textContent=i==Q.length-1?"See my result":"Next question";
}
function next(){cleanup();i++;i>=Q.length?finish():show()}
function finish(){
  const N=tot;view="result";
  $("pb").style.width="100%";$("cnt").textContent="Test complete";
  const entry={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),ts:Date.now(),level:lv,test:tn,score,total:N,topics,mistakes:mist.slice(0,100),answers:sent};
  $("card").innerHTML=resultHtml(entry,'<p class="note" id="sv">Saving your result…</p>')+'<button class="main" id="again">Restart test</button><button class="main alt" id="back">Back to '+lv+' tests</button>';
  $("again").onclick=()=>ask("Restart this test? Your score will be lost.",()=>start(tn));
  $("back").onclick=()=>levelPage(lv);
  save(entry).then(ok=>{if(GUEST&&ok&&GUEST.done==GUEST.limit-1)lastFreeNotice();
    if(view=="level")levelPage(lv);const s=$("sv");if(!s)return;s.textContent=GUEST?"Guest results aren’t saved. Create a free account to keep your history.":(ok?"Saved to your history ✓":"Couldn’t save right now. It will be saved later.")});
}
$("rs").onclick=()=>ask("Restart this test? Your progress and score will be lost.",()=>start(tn));
$("no").onclick=()=>$("md").classList.remove("on");
$("yes").onclick=()=>{$("md").classList.remove("on");const f=onYes;onYes=null;if(f)f()};
/* ---------- voices and audio ---------- */
let rec=null,curAudio=null,VOICES=[];
const BADVOICE=/espeak|compact|novelty|eloquence|zarvox|whisper|bad news|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|pipe|trinoids|albert|junior|kathy|ralph|fred|superstar/i;
function vscore(v){const n=v.name;let s=0;if(/natural|neural|online/i.test(n))s+=20;if(/premium|enhanced|siri/i.test(n))s+=15;if(/google/i.test(n))s+=10;if(/aria|jenny|guy|libby|sonia|ryan|samantha|daniel|karen|serena|moira|alex/i.test(n))s+=5;if(/en[-_](GB|US)/i.test(v.lang))s+=3;if(BADVOICE.test(n))s-=50;if(v.localService===false)s+=2;return s}
function loadVoices(){try{VOICES=(window.speechSynthesis?speechSynthesis.getVoices():[]).filter(v=>/^en/i.test(v.lang)).sort((a,b)=>vscore(b)-vscore(a))}catch(e){VOICES=[]}}
function pickVoice(){loadVoices();const saved=st.get("tte:voice");return VOICES.find(v=>v.name==saved)||VOICES[0]||null}
let TCANCEL=0,UTT=[];
function speak(text,rate){const s=window.speechSynthesis;if(!s||typeof SpeechSynthesisUtterance=="undefined")return false;
  const go=()=>{try{const v=pickVoice();UTT=[];(text.replace(/\s*—\s*/g," ").match(/[^.?!;:]+[.?!;:]*/g)||[text]).forEach(p=>{const u=new SpeechSynthesisUtterance(p.trim());if(v){u.voice=v;u.lang=v.lang}else u.lang="en-GB";u.rate=rate;u.pitch=1;UTT.push(u);s.speak(u)});if(s.paused)s.resume()}catch(e){}};
  try{const wait=Math.max(0,150-(Date.now()-TCANCEL));wait?setTimeout(go,wait):go();return true}catch(e){return false}}
const AUDIOOK={};
function probeAudio(id){if(!id||id in AUDIOOK||typeof Audio=="undefined")return;AUDIOOK[id]=false;try{const a=new Audio();a.preload="auto";a.oncanplay=()=>{AUDIOOK[id]=true};a.onerror=()=>{AUDIOOK[id]=false};a.src="/audio/"+id+".mp3"}catch(e){}}
function playItem(q,slow){
  cleanup();const rate=(LR[lv]||1)*(slow?.8:1);let fell=false;
  const fb=()=>{if(!fell){fell=true;if(!speak(q[6],rate)){const n=$("vinfo");if(n)n.textContent="Your browser can’t read aloud. Try Chrome, Edge or Safari."}}};
  if(q[7]&&AUDIOOK[q[7]]===true&&typeof Audio!="undefined"){try{const a=new Audio("/audio/"+q[7]+".mp3");a.playbackRate=slow?.85:1;curAudio=a;a.onerror=fb;const p=a.play();if(p&&p.catch)p.catch(fb)}catch(e){fb()}}else fb();
}
function cleanup(){if(REC2){const c=REC2;REC2=null;c.mr.onstop=null;clearTimeout(c.timer);try{c.mr.stop()}catch(e){}try{c.stream.getTracks().forEach(t=>t.stop())}catch(e){}}if(rec){detachRec(rec);rec=null;SRctx=null}try{if(window.speechSynthesis){speechSynthesis.cancel();TCANCEL=Date.now()}}catch(e){}if(curAudio){try{curAudio.pause()}catch(e){}curAudio=null}}
function audioBar(q){return'<div class="aud"><button id="pl">▶ Listen</button><button id="pls" class="ghost2">🐢 Slowly</button></div><p class="note" id="vinfo"></p><details class="vs"><summary>Voice settings</summary><select id="vsel"></select><p class="note">Tip: choose a voice with “Natural”, “Neural”, “Online” or “Google” in its name for the most human sound.</p></details>'}
function bindAudio(q){
  const fill=()=>{loadVoices();const sel=$("vsel");if(!sel)return;const cur=pickVoice();sel.innerHTML=VOICES.slice(0,15).map(v=>'<option value="'+esc(v.name)+'"'+(cur&&v.name==cur.name?' selected':'')+'>'+esc(v.name)+' ('+esc(v.lang)+')</option>').join("")||'<option>Default voice</option>';const n=$("vinfo");if(n)n.textContent=cur?"Voice: "+cur.name:""};
  probeAudio(q[7]);fill();try{if(window.speechSynthesis)speechSynthesis.onvoiceschanged=fill}catch(e){}
  $("pl").onclick=()=>playItem(q,false);$("pls").onclick=()=>playItem(q,true);
  if($("vsel"))$("vsel").onchange=()=>{st.set("tte:voice",$("vsel").value);fill();playItem(q,false)};
}
/* ---------- speaking ---------- */
function speakHtml(q){return'<div class="aud"><button id="hear" class="ghost2">🔊 Hear it</button><button id="mic">🎤 Speak</button></div><textarea id="sp" rows="2" placeholder="Tap 🎤 and speak. Your words appear here. Microphone not working? Type instead."></textarea><p class="note" id="mst"></p>'}
function bindSpeak(q){
  $("hear").onclick=()=>{cleanup();if(!speak(q[2],(LR[lv]||1)*.95)){const b=$("sp");b.placeholder="Your browser can’t read aloud."}};
  if(rec){detachRec(rec);rec=null;SRctx=null}
  $("mic").onclick=()=>(IOSDEV&&window.MediaRecorder&&navigator.mediaDevices?startRecCloud(q):startRec(q));
}
let SRctx=null,STARTING=false;
function detachRec(r){if(!r)return;r.onstart=r.onaudiostart=r.onspeechstart=r.onresult=r.onerror=r.onend=null;try{r.abort()}catch(e){}}
function micReset(){const bb=$("mic");if(bb){bb.textContent="🎤 Speak";bb.classList.remove("rec");bb.disabled=false}}
function micSay(t){const n=$("mst");if(n)n.textContent=t}
const SRERR={"not-allowed":"Microphone is blocked. In Safari: Safari menu → Settings → Websites → Microphone → allow this site (on iPhone: aA button → Website Settings → Microphone). Then try again, or type your answer.","service-not-allowed":"Speech recognition is switched off. Turn on Dictation (Mac: System Settings → Keyboard → Dictation; iPhone: Settings → General → Keyboard → Enable Dictation). Or type your answer.","no-speech":"I couldn’t hear anything. Check your microphone and try again, or type your answer.","audio-capture":"No microphone found (or another app is using it). Check it, or type your answer.","network":"Speech recognition needs an internet connection. Try again, or type your answer.","aborted":""};
function startRec(q){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition,b=$("mic"),box=$("sp");
  if(!SR){micSay("Your browser can’t listen. Please use Safari, Chrome or Edge, or type your answer.");box.focus();return}
  const cur=SRctx;
  if(cur&&cur.started&&cur.q===q){const r=cur.r;try{r.stop()}catch(e){}
    setTimeout(()=>{if(SRctx===cur){detachRec(r);SRctx=null;rec=null;micReset();micSay("Stopped.")}},1500);return}
  if(cur){detachRec(cur.r);clearTimeout(cur.wd);SRctx=null;rec=null}
  try{if(window.speechSynthesis){speechSynthesis.cancel();TCANCEL=Date.now()}}catch(e){}
  const best=res=>{const alts=[...res].map(a=>a.transcript);let bst=alts[0]||"";
    if(q[4].k=="r"){let m=-1;alts.forEach(a=>{const c=flags(words(q[2]),words(a)).filter(Boolean).length;if(c>m){m=c;bst=a}})}
    return bst};
  const attempt=n=>{
    /* a brand-new recognizer for every attempt: Safari often ignores a reused one */
    const r=new SR();r.lang="en-US";r.continuous=false;r.interimResults=true;r.maxAlternatives=3;
    const c={q,r,n,got:false,err:false,started:false,tr:[]};SRctx=c;rec=r;
    const live=()=>SRctx===c;
    const fail=m=>{detachRec(r);clearTimeout(c.wd);clearTimeout(c.sw);if(live()){SRctx=null;rec=null}micReset();micSay(m)};
    b.textContent="⏹ Stop";b.classList.add("rec");micSay("Listening… speak now.");
    r.onstart=()=>{c.tr.push("start")};
    r.onaudiostart=()=>{c.started=true;c.tr.push("audio");clearTimeout(c.wd);
      /* stall guard: mic open but nothing heard for 8s -> rebuild the recognizer */
      c.sw=setTimeout(()=>{if(!live()||c.got||c.heard)return;detachRec(r);SRctx=null;rec=null;
        if(n<2){micSay("Restarting the microphone…");setTimeout(()=>attempt(n+1),500)}
        else{micReset();micSay("The microphone is stuck. Press 🔊 Hear it once, then 🎤 again, or reload the page, or type your answer.  ["+c.tr.join(" › ")+"]")}},8000)};
    r.onspeechstart=()=>{c.heard=true;clearTimeout(c.sw);c.tr.push("speech");if(live())micSay("I can hear you…")};
    r.onresult=e=>{if(!live())return;c.started=true;c.got=true;c.tr.push("result");const bx=$("sp");if(!bx)return;let t="";
      for(let k=0;k<e.results.length;k++){const res=e.results[k];t+=(res.isFinal?best(res):res[0].transcript)+" "}
      bx.value=t.trim();micSay(e.results[e.results.length-1].isFinal?"Done. Check the text, then press Submit.":"I can hear you…")};
    r.onerror=e=>{c.tr.push("error:"+e.error);if(!live())return;c.err=true;c.started=true;micSay(e.error in SRERR?SRERR[e.error]:"Speech recognition error ("+e.error+"). Try again, or type your answer.")};
    r.onend=()=>{c.tr.push("end");clearTimeout(c.wd);clearTimeout(c.sw);if(!live())return;SRctx=null;rec=null;micReset();
      if(!c.got&&!c.err)micSay("I didn’t catch anything. Press 🎤 and try again, or type your answer.  ["+c.tr.join(" › ")+"]")};
    /* watchdog: if the microphone never starts, rebuild the recognizer and retry once */
    c.wd=setTimeout(()=>{if(!live()||c.started)return;detachRec(r);SRctx=null;rec=null;
      if(n<2)setTimeout(()=>attempt(n+1),500);else{micReset();micSay("The microphone didn’t start. Reload the page and try again, or type your answer.  ["+c.tr.join(" › ")+"]")}},3000);
    try{r.start()}catch(e){clearTimeout(c.wd);detachRec(r);if(live()){SRctx=null;rec=null}
      if(n<2)setTimeout(()=>attempt(n+1),500);else{micReset();micSay("Couldn’t start the microphone. Reload the page and try again, or type your answer.")}}
  };
  if(STARTING)return;STARTING=true;b.textContent="⏹ Stop";micSay("Starting microphone…");
  setTimeout(()=>{STARTING=false;if(!document.body.contains(b))return;attempt(0)},400);
}

/* iPhone/iPad: Apple's in-page speech recognition is unreliable, so record the voice and transcribe it on the server (/transcribe) */
const IOSDEV=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let REC2=null;
async function startRecCloud(q){
  const b=$("mic"),box=$("sp");
  if(REC2){try{REC2.mr.stop()}catch(e){}return}
  try{if(window.speechSynthesis){speechSynthesis.cancel();TCANCEL=Date.now()}}catch(e){}
  let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}
  catch(e){micSay(SRERR["not-allowed"]);return}
  if(!document.body.contains(box)){stream.getTracks().forEach(t=>t.stop());return}
  const mt=MediaRecorder.isTypeSupported("audio/mp4")?"audio/mp4":(MediaRecorder.isTypeSupported("audio/webm")?"audio/webm":"");
  let mr;try{mr=mt?new MediaRecorder(stream,{mimeType:mt}):new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());micSay("Recording isn’t supported here. Type your answer.");return}
  const c={mr,stream,chunks:[],timer:null};REC2=c;
  mr.ondataavailable=e=>{if(e.data&&e.data.size)c.chunks.push(e.data)};
  mr.onstop=async()=>{
    clearTimeout(c.timer);try{stream.getTracks().forEach(t=>t.stop())}catch(e){}
    if(REC2===c)REC2=null;
    if(!document.body.contains(box))return;
    const bb=$("mic");if(bb){bb.textContent="🎤 Speak";bb.classList.remove("rec");bb.disabled=true}
    micSay("Processing your voice…");
    const type=mr.mimeType||mt||"audio/mp4",blob=new Blob(c.chunks,{type});
    try{
      if(blob.size<1500){micReset();micSay("I didn’t catch anything. Press 🎤, speak, then press ⏹ Stop. Or type your answer.");return}
      const r=await fetch("/transcribe",{method:"POST",headers:{"content-type":type,"x-csrf":"1"},body:blob});
      const j=await r.json();
      if(!document.body.contains(box))return;
      if(j&&typeof j.text==="string"&&j.text.trim()){box.value=j.text.trim();micSay("Done. Check the text, then press Submit.")}
      else micSay(j&&j.error?"Couldn’t transcribe ("+j.error+"). Try again, or type your answer.":"I didn’t catch anything. Press 🎤 and try again, or type your answer.");
    }catch(e){micSay("Couldn’t reach the server. Try again, or type your answer.")}
    micReset();
  };
  try{mr.start()}catch(e){stream.getTracks().forEach(t=>t.stop());REC2=null;micSay("Couldn’t start recording. Type your answer.");return}
  b.textContent="⏹ Stop";b.classList.add("rec");micSay("Recording… speak, then press ⏹ Stop.");
  c.timer=setTimeout(()=>{try{mr.stop()}catch(e){}},20000);
}
function submitSpeak(q){
  const box=$("sp"),txt=box.value.trim();
  if(!txt){$("fb").innerHTML='<div class="fb bad">Say or type your answer first.</div>';return}
  sent[i]=txt;cleanup();const sp2=q[4];let pts=0,html="";
  if(sp2.k=="r"){
    const toks=q[2].split(/\s+/),T=toks.map(t=>words(t).join(" ")),f=flags(T,words(txt)),ratio=f.filter(Boolean).length/T.length;
    pts=ratio>=.9?2:ratio>=.6?1:0;
    html='<div class="fb '+(pts==2?'ok':pts?'part':'bad')+'"><b>'+pts+' / 2</b> · '+(pts==2?'Correct Answer':'Green words were heard, red words were missing.')+'</div><p class="read">'+toks.map((t,k)=>'<span class="'+(f[k]?'w-ok':'w-bad')+'">'+esc(t)+'</span>').join(" ")+'</p><p class="note">I heard: “'+esc(txt)+'”</p>';
  }else{
    const n=words(txt).length,o1=n>=sp2.min,o2=new RegExp(sp2.kw,"i").test(" "+txt.toLowerCase().replace(/[’‘]/g,"'")+" ");
    pts=(o1?1:0)+(o2?1:0);
    html='<div class="fb '+(pts==2?'ok':pts?'part':'bad')+'"><b>'+pts+' / 2</b> · '+(pts==2?'Correct Answer':'Check the points below.')+'</div><p class="read">'+(o1?'✓':'✗')+' A full sentence (at least '+sp2.min+' words)<br>'+(o2?'✓':'✗')+' Used the expected structure</p><p class="note">Your answer: “'+esc(txt)+'”<br>Example: '+esc(sp2.ex)+'</p>';
  }
  score+=pts;addT(q[1],pts,2);if(pts<2)mist.push({q:q[2],given:txt,right:sp2.k=="r"?q[2]:sp2.ex,topic:q[1]});
  done=true;box.disabled=true;$("sc").textContent="Score: "+score+" / "+tot;$("fb").innerHTML=html;
  $("go").textContent=i==Q.length-1?"See my result":"Next question";
}
function submit(){
  const q=Q[i];if(q[0]=="s")return submitSpeak(q);
  submit0();
  if(done&&q[6]&&q[8]&&q[0]!="c")$("fb").innerHTML+='<p class="note">Transcript: '+esc(q[6])+'</p>';
  if(done&&q[6]&&q[8]&&q[0]=="c")$("fb").innerHTML+='<p class="note">Transcript: '+esc(q[6])+'</p>';
}

boot();

/* Test content and grading. Loaded by the test pages and imported by the server, which re-grades results for certificates. */
(()=>{
const rng=s=>{let a=s>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}};
const hash=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const shuf=(a,r=Math.random)=>{a=a.slice();for(let k=a.length-1;k>0;k--){const j=Math.floor(r()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a};
const pick=(a,r)=>a[Math.floor(r()*a.length)];
const cap=s=>s[0].toUpperCase()+s.slice(1),lf=s=>/^I\b/.test(s)?s:s[0].toLowerCase()+s.slice(1),sp=s=>s.split(";");
const ct=a=>a.replace(/^am\b/,"'m").replace(/^is\b/,"'s").replace(/^are\b/,"'re").replace(/^have\b/,"'ve").replace(/^has\b/,"'s").replace(/^will\b/,"'ll").replace(/^would\b/,"'d").replace(/^had\b/,"'d");
const A=a=>{const c=ct(a);return c!==a?a+"|"+c:a};
/* ---------- Hand-checked sentence banks. Every sentence must make sense on its own. ----------
   Items are [sentence with ___ , answer (| = also accepted), 3 wrong options (A1/A2 dropdowns)]. */
const bank=(raw,d)=>()=>raw.trim().split("\n").map(x=>{const a=x.split("|"),ans=a.slice(1).join("|");return[a[0],ans,d?d(a[1],a[0]):null]});
const others=(all,n=3)=>a=>all.filter(x=>x!=a.replace("’","'")&&x!=a).slice(0,n);
const BE=bank(`I ___ twelve years old.|am
I ___ from Macedonia.|am
I ___ a student at this school.|am
I ___ very hungry, so let’s eat.|am
I ___ tired. I want to go to bed.|am
I ___ happy to see you.|am
I ___ in my bedroom now.|am
I ___ ready for the lesson.|am
She ___ my best friend.|is
He ___ a doctor at the hospital.|is
My mother ___ a nurse.|is
My father ___ at work today.|is
The cat ___ under the bed.|is
This book ___ very interesting.|is
Tom ___ ten years old.|is
Anna ___ from Spain.|is
The weather ___ cold today.|is
My school ___ near the park.|is
It ___ Monday today.|is
The window ___ open.|is
Our teacher ___ very kind.|is
The soup ___ too hot to eat.|is
You ___ very good at drawing.|are
You ___ late. The film has started.|are
We ___ in the same class.|are
We ___ at the beach today.|are
They ___ my cousins.|are
They ___ from London.|are
My parents ___ at home.|are
The children ___ in the garden.|are
These apples ___ very sweet.|are
The shops ___ closed on Sunday.|are
Ben and Sara ___ good friends.|are
My shoes ___ under the chair.|are
The books ___ on the desk.|are
We ___ ready to go.|are
My grandparents ___ very kind.|are
The dogs ___ hungry.|are
You ___ a very good singer.|are
The museum ___ open today.|is`,a=>["am","is","are","be"].filter(x=>x!=a));
const ART=bank(`My mother is ___ nurse.|a
I have ___ dog. His name is Max.|a
She eats ___ apple every day.|an
There is ___ egg in the fridge.|an
He is ___ engineer.|an
We live in ___ small house.|a
Tom has ___ new bike.|a
I need ___ umbrella because it is raining.|an
She wants to be ___ actor.|an
My uncle is ___ teacher.|a
There is ___ cat in the garden.|a
I would like ___ orange, please.|an
It is ___ old building.|an
He is reading ___ interesting book.|an
This is ___ easy question.|an
She has ___ red car.|a
We waited for ___ hour.|an
I saw ___ elephant at the zoo.|an
My sister has ___ idea.|an
He wears ___ uniform to school.|a
___ sun is very hot today.|the
___ moon is bright tonight.|the
Look at ___ sky! It is so blue.|the
The Earth goes around ___ sun.|the
Paris is ___ capital of France.|the
Please close ___ door behind you.|the
We swam in ___ sea all morning.|the
Ottawa is ___ capital of Canada.|the
January is ___ first month of the year.|the
Who is ___ tallest boy in your class?|the`,(a,t)=>a=="the"?["a","an","many"]:[a=="a"?"an":"a","some","many"]);
const TIME=bank(`School starts ___ eight o’clock.|at
I usually go to bed ___ ten o’clock.|at
We have lunch ___ noon.|at
The stars come out ___ night.|at
The film begins ___ half past seven.|at
The shop closes ___ 6 p.m.|at
I visit my grandma ___ the weekend.|at
We eat our sandwiches ___ lunchtime.|at
The party starts ___ five o’clock.|at
The baby woke up ___ midnight.|at
We don’t have school ___ Sunday.|on
I play tennis ___ Monday afternoons.|on
My test is ___ Friday.|on
We open our presents ___ Christmas Day.|on
I got a cake ___ my birthday.|on
The concert is ___ 5th May.|on
We go shopping ___ Saturday morning.|on
I have a piano lesson ___ Tuesdays.|on
The museum is closed ___ Mondays.|on
The match is ___ Sunday afternoon.|on
My birthday is ___ June.|in
It is very hot ___ summer.|in
It often snows ___ winter.|in
I drink milk ___ the morning.|in
We watch TV ___ the evening.|in
The flowers grow ___ spring.|in
My brother was born ___ 2015.|in
School finishes ___ June.|in
I do my homework ___ the afternoon.|in
Leaves fall from the trees ___ autumn.|in`,a=>["in","on","at","to"].filter(x=>x!=a));
const CS=`Mount Everest is the ___ (high) mountain in the world.|highest|high
An elephant is ___ (big) than a horse.|bigger|big
A plane is ___ (fast) than a train.|faster|fast
The blue whale is the ___ (large) animal on Earth.|largest|large
My brother is ___ (tall) than my father now.|taller|tall
Summer is ___ (hot) than spring.|hotter|hot
This is the ___ (good) pizza I have ever eaten.|best|good
Today the weather is ___ (bad) than yesterday.|worse|bad
A feather is ___ (light) than a stone.|lighter|light
This suitcase is ___ (heavy) than mine, so I need help.|heavier|heavy
The Nile is one of the ___ (long) rivers in the world.|longest|long
A bicycle is ___ (cheap) than a car.|cheaper|cheap
Gold is ___ (expensive) than silver.|more expensive|expensive
This exercise is ___ (easy) than the last one, so I finished quickly.|easier|easy
Chinese is ___ (difficult) for me than Spanish.|more difficult|difficult
My grandfather is the ___ (old) person in our family.|oldest|old
The baby is the ___ (young) person in our family.|youngest|young
Winter is the ___ (cold) season of the year.|coldest|cold
The library is ___ (quiet) than the playground.|quieter|quiet
The city centre is ___ (noisy) than our village.|noisier|noisy
This film is ___ (interesting) than the book.|more interesting|interesting
That was the ___ (boring) lesson of the whole week.|most boring|boring
In my opinion, roses are the ___ (beautiful) flowers of all.|most beautiful|beautiful
Swimming here is ___ (dangerous) than swimming in a pool.|more dangerous|dangerous
Health is ___ (important) than money.|more important|important
This armchair is ___ (comfortable) than that wooden stool.|more comfortable|comfortable
Football is the ___ (popular) sport in our school.|most popular|popular
Fruit is ___ (healthy) than sweets.|healthier|healthy
August is usually the ___ (dry) month here.|driest|dry
Our new flat is ___ (large) than the old one.|larger|large
I get up ___ (early) than my sister, so I use the bathroom first.|earlier|early
The cheetah is the ___ (fast) land animal.|fastest|fast
This joke is ___ (funny) than the first one.|funnier|funny
Anna is the ___ (friendly) girl in our class.|friendliest|friendly
The streets are ___ (clean) after the rain.|cleaner|clean
Russia is the ___ (big) country in the world.|biggest|big
My new phone is ___ (small) than my old one.|smaller|small
December days are ___ (short) than June days here.|shorter|short
This is the ___ (famous) painting in the museum.|most famous|famous
Walking alone at night is ___ (safe) with a torch.|safer|safe`;
const cmp=()=>CS.split("\n").map(x=>{const[t,a,b]=x.split("|");return[t,a,[b,a.startsWith("more ")?"most "+b:a.startsWith("most ")?"more "+b:a.endsWith("er")?a.slice(0,-1)+"st":a=="best"?"better":a=="worse"?"worst":a.slice(0,-3)+"er",a.startsWith("more ")?b.replace(/e$/,"")+"er":a.startsWith("most ")?b.replace(/e$/,"")+"est":"more "+a]]});
const MODC={F:["(it’s forbidden)","mustn't|must not|can't|cannot",["must","don't have to","shall"]],N:["(it’s a rule: necessary)","must|have to|need to",["mustn't","don't have to","shall"]],X:["(it’s not necessary)","don't have to|do not have to|needn't|need not|don't need to|do not need to",["mustn't","must","shall"]],A:["(advice)","should|ought to",["shouldn't","don't have to","shall"]],B:["(bad advice)","shouldn't|should not|ought not to",["should","must","shall"]],O:["(offer)","shall|should|can|may",["must","should","don't have to"]]};
const MOD=()=>`You ___ smoke inside the hospital.|F
You ___ use your phone during the exam.|F
Visitors ___ touch the paintings in the museum.|F
You ___ drive through a red light.|F
You ___ swim here. The water is polluted.|F
Passengers ___ open the doors while the train is moving.|F
Children ___ play with matches.|F
You ___ park in front of the fire station.|F
Drivers ___ stop at a red light.|N
You ___ wear a seat belt in the car.|N
You ___ have a passport to fly to Japan.|N
Players ___ follow the rules of the game.|N
Workers on the building site ___ wear helmets.|N
We ___ pay for our tickets before we get on.|N
You ___ switch off your phone on this flight.|N
You ___ get up early tomorrow. It’s Sunday.|X
We ___ cook tonight. There is plenty of food left.|X
You ___ pay. The museum is free today.|X
You ___ take a coat. It’s very warm outside.|X
We ___ hurry. We have lots of time.|X
You ___ wash the car. I washed it this morning.|X
You ___ wear a uniform at my school. We wear what we like.|X
You ___ drink more water on hot days.|A
You look tired. You ___ go to bed.|A
You ___ see a dentist about that toothache.|A
We ___ take an umbrella. It looks like rain.|A
You ___ try the soup. It’s delicious.|A
You ___ revise before the test.|A
You ___ say sorry to your friend.|A
You ___ eat so many sweets. They are bad for your teeth.|B
You ___ stay up so late before an exam.|B
You ___ shout at your little brother.|B
You ___ walk home alone in the dark.|B
We ___ waste water during a dry summer.|B
You ___ look at your phone while you are crossing the road.|B
___ I open the window? It’s hot in here.|O
___ I carry that bag for you?|O
___ I help you with the washing-up?|O
___ I make you a cup of tea?|O
___ I phone for a taxi for you?|O`.split("\n").map(x=>{const[t,c]=x.split("|"),m=MODC[c];return[t+" "+m[0],m[1],m[2]]});
const QT=()=>bank(`There isn’t ___ milk in the fridge.|any
We haven’t got ___ bread today.|any
I don’t have ___ money with me.|any
There aren’t ___ chairs in this room.|any
She didn’t buy ___ eggs.|any
He doesn’t eat ___ meat.|any
We didn’t see ___ animals in the forest.|any
There isn’t ___ sugar in my tea.|any
They don’t have ___ children.|any
I can’t see ___ clouds in the sky.|any
We didn’t take ___ photos.|any
There aren’t ___ buses on Sunday night.|any
I haven’t got ___ homework tonight.|any
There isn’t ___ cheese left.|any
I don’t know ___ people here.|any
I’d like ___ bread, please.|some
We bought ___ apples at the market.|some
There are ___ books on the table.|some
I have ___ good news for you.|some
She put ___ flowers in the vase.|some
He needs ___ help with his homework.|some
We had ___ rice for dinner.|some
I met ___ friends after school.|some
There is ___ butter in the fridge.|some
They planted ___ trees in the park.|some
I saved ___ money for the holiday.|some
She gave me ___ useful advice.|some
We picked ___ strawberries in the garden.|some
There are ___ clean towels in the cupboard.|some
I’m going to buy ___ new socks.|some`,a=>a=="any"?["some","a","an"]:["any","a","an"])();
const PAS3=`The bridge is closed because it ___ (repair) at the moment. (present continuous)|is being repaired
We can’t use the kitchen while it ___ (paint). (present continuous)|is being painted
Please wait here. Your car ___ (wash) right now. (present continuous)|is being washed
A new school ___ (build) near our house at the moment. (present continuous)|is being built
The patient ___ (examine) by the doctor now. (present continuous)|is being examined
The documents ___ (copy) at the moment. (present continuous)|are being copied
The stadium ___ (prepare) for tonight’s match right now. (present continuous)|is being prepared
Your order ___ (pack) at this very moment. (present continuous)|is being packed
This form must ___ (sign) by a parent. (modal)|be signed
Helmets must ___ (wear) on the building site. (modal)|be worn
The medicine must ___ (keep) in a cool place. (modal)|be kept
The bill must ___ (pay) by Friday. (modal)|be paid
Library books must ___ (return) on time. (modal)|be returned
All phones must ___ (switch) off during the exam. (modal)|be switched
The plants must ___ (water) every day in summer. (modal)|be watered
Tickets must ___ (show) at the entrance. (modal)|be shown
The results are online: they ___ already ___ (publish).|have;published
The mystery ___ (solve) at last. (present perfect)|has been solved
You can come in now. The floor ___ (clean). (present perfect)|has been cleaned
I can’t find my bike. I think it ___ (steal). (present perfect)|has been stolen
The match ___ (cancel) because of the snow. (present perfect)|has been cancelled|has been canceled
All the tickets ___ (sell), so we can’t go. (present perfect)|have been sold
The missing child ___ (find) safe and well. (present perfect)|has been found
A new manager ___ (appoint) this week. (present perfect)|has been appointed
The road was closed because it ___ (repair). (past continuous)|was being repaired
We couldn’t go in because the room ___ (clean). (past continuous)|was being cleaned
When I arrived, dinner ___ still ___ (cook).|was;being cooked
The thief ___ (question) when the lawyer arrived. (past continuous)|was being questioned
The stage ___ (decorate) when we walked in. (past continuous)|was being decorated
The car ___ (repair), so I took the bus. (past continuous)|was being repaired
The injured man ___ (carry) to the ambulance when I saw him. (past continuous)|was being carried
The house ___ (paint) when the storm started. (past continuous)|was being painted
The work ___ (finish) by the end of June. (future perfect)|will have been finished
By 2035, the new railway ___ (complete). (future perfect)|will have been completed
By tomorrow morning, the parcel ___ (deliver). (future perfect)|will have been delivered
By next week, all the exams ___ (mark). (future perfect)|will have been marked
By the time you return, your room ___ (tidy). (future perfect)|will have been tidied
By six o’clock, the food ___ (prepare). (future perfect)|will have been prepared
By the end of the year, a thousand trees ___ (plant). (future perfect)|will have been planted
By Monday, the problem ___ (fix). (future perfect)|will have been fixed
By midnight, the votes ___ (count). (future perfect)|will have been counted
The winner ___ (choose) already. (present perfect)|has been chosen
While we were having lunch, our windows ___ (clean). (past continuous)|were being cleaned
All visitors must ___ (register) at the desk. (modal)|be registered`.split("\n").filter(x=>!x.includes(";"));
const pas3=()=>PAS3.map(x=>{const a=x.split("|");return[a[0],a.slice(1).map(A).join("|")]});
/* condition pairs that stay logical in all three conditionals: subject|verb|rest|result subject|result verb|rest */
const REP2=()=>{const q=`Do you live near here?|She asked me if I ___ near there.|lived
Do you like your new job?|He asked me if I ___ my new job.|liked
Do you play any instruments?|She asked me if I ___ any instruments.|played
Do you know the answer?|The teacher asked me if I ___ the answer.|knew
Do you speak French?|He asked me if I ___ French.|spoke
Do you need any help?|She asked me if I ___ any help.|needed
Do you have a pet?|He asked me if I ___ a pet.|had
Do you want a drink?|She asked me if I ___ a drink.|wanted
Do you work at the weekend?|He asked me if I ___ at the weekend.|worked
Do you enjoy cooking?|She asked me if I ___ cooking.|enjoyed
Why did you leave early?|He asked me why I ___ early.|had left|left
Why did you choose this course?|She asked me why I ___ that course.|had chosen|chose
Why did you sell your car?|He asked me why I ___ my car.|had sold|sold
Why did you miss the meeting?|She asked me why I ___ the meeting.|had missed|missed
Why did you move to Canada?|He asked me why I ___ to Canada.|had moved|moved
Why did you change schools?|She asked me why I ___ schools.|had changed|changed
Why did you call the police?|He asked me why I ___ the police.|had called|called
Why did you buy two tickets?|She asked me why I ___ two tickets.|had bought|bought`.split("\n").map(x=>{const[d,t,...a]=x.split("|");return[`“${d}” → ${t}`,a.map(A).join("|")]});
 const c=`Open your books!|to open|your books
Sit down!|to sit|down
Be quiet!|to be|quiet
Wait outside!|to wait|outside
Listen carefully!|to listen|carefully
Hand in your homework!|to hand|in our homework
Write your names at the top!|to write|our names at the top
Work in pairs!|to work|in pairs
Don’t talk during the test!|not to talk|during the test
Don’t run in the corridor!|not to run|in the corridor
Don’t be late!|not to be|late
Don’t use your phones!|not to use|our phones
Don’t copy your neighbour!|not to copy|our neighbour
Don’t forget your homework!|not to forget|our homework
Don’t open the windows!|not to open|the windows
Don’t leave your bags there!|not to leave|our bags there
Don’t eat in the library!|not to eat|in the library
Don’t shout!|not to shout|
Line up by the door!|to line|up by the door
Read the text twice!|to read|the text twice
Don’t interrupt!|not to interrupt|
Switch off the lights!|to switch|off the lights`.split("\n").map(x=>{const[d,a,t]=x.split("|");return[`“${d}” → The teacher told us ___${t?" "+t:""}.`,a]});
 return q.flatMap((x,i)=>c[i]?[x,c[i]]:[x]).concat(c.slice(q.length))};
const MPC={M:["(I’m sure this happened)",p=>"must have "+p],C:["(I’m sure this didn’t happen)",p=>"can't have "+p+"|cannot have "+p+"|couldn't have "+p],G:["(it’s possible)",p=>"might have "+p+"|may have "+p+"|could have "+p],S:["(it was a good idea, but it didn’t happen)",p=>"should have "+p+"|ought to have "+p],N:["(it was a mistake)",p=>"shouldn't have "+p+"|should not have "+p+"|ought not to have "+p]};
const MP=()=>`The streets are wet. It ___ (rain) during the night.|rained|M
Her eyes are red. She ___ (cry).|cried|M
The lights are off. They ___ (go) to bed.|gone|M
He knows all the answers. He ___ (study) very hard.|studied|M
The cake has disappeared. Someone ___ (eat) it.|eaten|M
My bike isn’t here. Somebody ___ (take) it.|taken|M
She got full marks. She ___ (revise) well.|revised|M
The window is broken and there is a ball inside. The children ___ (break) it.|broken|M
Your suntan is amazing. You ___ (have) great weather.|had|M
He speaks perfect Japanese. He ___ (live) there for years.|lived|M
Tom was at work all day, so he ___ (see) the afternoon match.|seen|C
She ___ (drive) here; she doesn’t have a car or a licence.|driven|C
You ___ (meet) my grandfather. He died before you were born.|met|C
They ___ (finish) already! They started two minutes ago.|finished|C
He ___ (spend) all his money. I gave it to him an hour ago and the shops are shut.|spent|C
Anna ___ (write) this. It isn’t her handwriting and she was abroad.|written|C
I can’t find my keys. I ___ (leave) them in the car.|left|G
Sam hasn’t arrived. He ___ (miss) the train.|missed|G
She didn’t answer the phone. She ___ (be) in the shower.|been|G
I’m not sure who sent the flowers. It ___ (be) my aunt.|been|G
My wallet is missing. I ___ (drop) it on the bus.|dropped|G
The meeting room is empty. They ___ (change) the time.|changed|G
I failed the test. I ___ (study) more.|studied|S
We’re lost. We ___ (bring) a map.|brought|S
It was her birthday and I forgot. I ___ (send) her a card.|sent|S
The tickets are sold out. We ___ (book) earlier.|booked|S
I’m freezing. I ___ (wear) a warmer coat.|worn|S
He has a terrible toothache. He ___ (see) a dentist weeks ago.|seen|S
The food is cold now. You ___ (come) when I called you.|come|S
She didn’t know about the party. Somebody ___ (tell) her.|told|S
I feel sick. I ___ (eat) so much chocolate.|eaten|N
He lost his job after shouting at a customer. He ___ (shout).|shouted|N
We’re stuck in traffic. We ___ (take) the motorway.|taken|N
I’m exhausted today. I ___ (stay) up so late.|stayed|N
She regrets selling the house. She ___ (sell) it.|sold|N
My phone got wet and stopped working. I ___ (leave) it in the rain.|left|N
You hurt his feelings. You ___ (say) that.|said|N
The plant has died. I ___ (give) it so much water.|given|N
He got a parking fine. He ___ (park) on the pavement.|parked|N
I trusted a stranger and lost money. I ___ (believe) him.|believed|N`.split("\n").map(x=>{const[t,p,c]=x.split("|"),m=MPC[c];return[t+" "+m[0],m[1](p).split("|").map(A).join("|")]});
const DED=bank(`He has been working since six this morning. He ___ be exhausted.|must
She has just run ten kilometres. She ___ be thirsty.|must
They have three houses and a yacht. They ___ be rich.|must
You’ve had nothing to eat all day. You ___ be hungry.|must
His bedroom light is on. He ___ be at home.|must
Everyone is wearing coats and scarves. It ___ be cold outside.|must
She always gets top marks in maths. She ___ be good with numbers.|must
The baby is rubbing her eyes. She ___ be sleepy.|must
He is wearing a white coat in the hospital. He ___ be a doctor or a nurse.|must
You ___ be serious! That price is ten times too high.|can't|cannot
She ___ be at school. It’s Sunday and the school is locked.|can't|cannot
He ___ be hungry. He has just eaten two large pizzas.|can't|cannot
That ___ be Peter. Peter is in Australia this week.|can't|cannot
The shop ___ be open. All the lights are off and the door is locked.|can't|cannot
They ___ be tired. They have only just woken up after ten hours’ sleep.|can't|cannot
This ___ be her phone. Hers is red and this one is black.|can't|cannot
The answer ___ be 50. Five times five is 25.|can't|cannot
He ___ be a beginner. He plays like a professional.|can't|cannot
Take an umbrella. It ___ rain later.|might|may|could
I’m not sure where Ana is. She ___ be in the library.|might|may|could
We ___ go to Italy this summer, but we haven’t decided.|might|may|could
He ___ be at lunch, or he may have gone home.|might|may|could
Don’t throw that letter away. It ___ be important.|might|may|could
I don’t know who is knocking. It ___ be the postman.|might|may|could
The keys aren’t here. They ___ be in your coat pocket.|might|may|could
She hasn’t decided yet. She ___ study medicine or law.|might|may|could
There ___ be life on other planets, but nobody knows.|might|may|could
My phone is off. The battery ___ be flat, or it could be broken.|might|may
You’ve been travelling for twenty hours. You ___ be worn out.|must
That story ___ be true. Dogs don’t speak English.|can't|cannot`);
const GER=bank(`I really enjoy ___ (swim) in the sea.|swimming
She finished ___ (write) her essay at midnight.|writing
He suggested ___ (go) to the cinema.|going
They avoided ___ (drive) during the rush hour.|driving
Do you mind ___ (open) the window?|opening
I can’t stand ___ (wait) in long queues.|waiting
We decided ___ (travel) by train.|to travel
She hopes ___ (become) a vet.|to become
He promised ___ (call) me that evening.|to call
They refused ___ (pay) the bill.|to pay
I would like ___ (book) a table for two.|to book
We are planning ___ (move) next year.|to move
She has managed ___ (save) enough money.|to save
He kept ___ (ask) the same question.|asking
My dad gave up ___ (smoke) last year.|smoking
I’m looking forward to ___ (see) you.|seeing
You should practise ___ (speak) English every day.|speaking
Can you imagine ___ (live) without electricity?|living
The doctor advised him ___ (rest) for a week.|to rest
We agreed ___ (meet) outside the station.|to meet
I forgot ___ (lock) the door, so I had to go back.|to lock
She is learning ___ (drive).|to drive
He offered ___ (carry) my suitcase.|to carry
I miss ___ (play) with my old school friends.|playing
They postponed ___ (start) the game because of the rain.|starting
It’s not worth ___ (buy) a ticket now.|buying
I need ___ (finish) this report today.|to finish
She admitted ___ (take) the money.|taking
He is interested in ___ (join) the drama club.|joining
We can’t afford ___ (buy) a new car.|to buy`);
const REL=()=>bank(`The man ___ lives next door is a pilot.|who|that
The woman ___ works at the bank helped me with the form.|who|that
The boy ___ won the race is my cousin.|who|that
The girl ___ sits next to me comes from Italy.|who|that
The doctor ___ examined me was very patient.|who|that
I have a friend ___ speaks four languages.|who|that
The teacher ___ teaches us English is from Ireland.|who|that
The people ___ bought our old house are very nice.|who|that
The book ___ you gave me is excellent.|which|that
The phone ___ is on the table belongs to Sara.|which|that
The film ___ we saw last night was too long.|which|that
The bag ___ I bought yesterday is already broken.|which|that
The cake ___ my mum made was delicious.|which|that
This is the song ___ is always on the radio.|which|that
I lost the key ___ opens the garage.|which|that
The bus ___ goes to the airport leaves at nine.|which|that
The restaurant ___ we had dinner was very cosy.|where
The town ___ I was born has a beautiful lake.|where
The park ___ we played as children is now a car park.|where
The hotel ___ we stayed last summer had a large pool.|where
The shop ___ I bought this dress has closed.|where
The city ___ my grandparents live is very old.|where
The café ___ we first met is still open.|where
That is the school ___ my sister studies.|where
The man ___ car was stolen is talking to the police.|whose
I know a girl ___ mother is a famous singer.|whose
That’s the boy ___ dog bit the postman.|whose
The woman ___ house is near here is a lawyer.|whose
We met a student ___ brother plays for the national team.|whose
The family ___ flat caught fire is staying with us.|whose
The writer ___ novel won the prize is only twenty.|whose
He is the neighbour ___ garden is always full of flowers.|whose
Do you know anyone ___ can fix a computer?|who|that
The medicine ___ the doctor gave me worked quickly.|which|that
The beach ___ we spent our holiday was almost empty.|where
The actor ___ plays the hero is Scottish.|who|that
The jacket ___ you’re wearing really suits you.|which|that
The library ___ I study is quiet and warm.|where
The nurse ___ looked after me was wonderful.|who|that
The customer ___ wallet I found came back to thank me.|whose`)();
/* ---------- A1/A2 "choose" banks: wrong options that cannot also be correct ---------- */
const WHD={what:["who","when","why"],where:["who","when","why"],when:["where","who","what"],who:["what","where","when"],why:["who","where","when"],how:["who","why","what"]};
const WHD2={whose:["who","how","where"],which:["who","how","where"],who:["whose","which","how"],why:["who","which","whose"],where:["who","which","whose"],what:["who","where","whose"],how:["who","which","whose"]};
const plural=(w,a)=>{const stem=w.replace(/y$/,"i");return[...new Set([w+"s",w,stem+"es",w+"es",a+"es",a+"s",w+"ies",w+"ses"])].filter(x=>x!=a&&!["persons","fishes","mouses","peoples","heros","pianoes","roofes"].includes(x)).slice(0,3)};
const PREPD={of:["at","to","on"],in:["of","at","for"],at:["of","to","from"],by:["on","in","with"],for:["of","at","to"],about:["of","to","from"],to:["of","at","with"],with:["of","to","from"],from:["of","at","in"],on:["of","at","to"],between:["among","into","of"]};
const PREPX={"We arrived ___ the airport.":["of","to","with"],"I’m looking ___ my keys.":["of","to","on"],"The film begins ___ 7.30.":["of","on","to"]};
const F=(h,g)=>({h,t:"f",g});
const Lf=(h,raw,f)=>({h,t:"f",l:sp(raw),f});
const MC=(h,raw,tp)=>{const P=sp(raw).map(x=>x.split(":"));return{h,t:"m",l:P,f:(p,r)=>{const d=[...new Set(shuf(P.filter(q=>q[2]==p[2]).map(q=>q[1]).filter(w=>w!=p[1]&&w!=p[0]),r))].slice(0,3);return[tp(p),p[1],[p[1],...d]]}}};
const LK=(h,list,f)=>({h,t:"f",l:list,f});
const wh=d=>x=>{const i=x.indexOf(":"),a=x.slice(0,i),q=x.slice(i+1);return["___ "+q+(a=="what"&&!q.endsWith(")")?" (a thing)":""),a,d[a]]};
const arr=(raw,fn)=>sp(raw).flatMap(fn);
const oneAns=x=>{const i=x.lastIndexOf("~");return[x.slice(0,i),x.slice(i+1)]};
/* Hand-written sentences: sentence|answer|other accepted answers. */
const B=raw=>{const L=raw.trim().split("\n").map(x=>{const[t,...a]=x.split("|");return[t,a.map(A).join("|")]});return()=>L};
const R={
ps:B(`My father ___ (work) in a bank.|works
We usually ___ (have) dinner at seven.|have
She ___ (walk) to school every day.|walks
The shop ___ (open) at nine every morning.|opens
I ___ (drink) two cups of tea every morning.|drink
My grandparents ___ (live) in a small village.|live
Tom ___ (play) football on Saturdays.|plays
Our English lesson ___ (start) at ten o’clock.|starts
My sister ___ (study) in her room every evening.|studies
The children ___ (go) to bed at eight o’clock every night.|go
He ___ (not / like) fish. He never orders it.|doesn’t like|does not like
I ___ (not / eat) meat. I am a vegetarian.|don’t eat|do not eat
Anna ___ (speak) three languages.|speaks
The sun ___ (rise) in the east.|rises
My mum ___ (teach) maths at a primary school.|teaches
They ___ (visit) their aunt every Sunday.|visit
The bus ___ (leave) every twenty minutes.|leaves
My brother always ___ (forget) his keys.|forgets
We ___ (not / have) a car. We take the bus.|don’t have|do not have
She ___ (wash) her hair twice a week.|washes
Ben ___ (get) up at half past six on weekdays.|gets
I often ___ (read) before I go to sleep.|read
The bank ___ (close) at four o’clock every day.|closes
My friends and I ___ (meet) in the park after school.|meet
It ___ (rain) a lot here in November.|rains
The baby ___ (cry) when she is hungry.|cries
You ___ (cook) very well!|cook
My dad ___ (not / drink) coffee. He prefers tea.|doesn’t drink|does not drink
The museum ___ (not / open) on Mondays.|doesn’t open|does not open
Lions ___ (eat) meat.|eat
Sara ___ (watch) the news every night.|watches
We ___ (go) to the seaside every summer.|go
He ___ (brush) his teeth after breakfast.|brushes
My neighbours ___ (have) two dogs.|have
This bus ___ (go) to the city centre.|goes
I ___ (not / understand) this word. Can you help me?|don’t understand|do not understand
Water ___ (boil) at 100 degrees Celsius.|boils
Mia ___ (do) her homework before dinner every day.|does
The students ___ (wear) a blue uniform.|wear
My uncle ___ (drive) a taxi at night.|drives`),
pc:B(`Be quiet, please. The baby ___ (sleep).|is sleeping
Look! It ___ (snow).|is snowing
I can’t talk now. I ___ (drive).|am driving
Listen! Someone ___ (knock) at the door.|is knocking
The children ___ (play) in the garden at the moment.|are playing
Mum is in the kitchen. She ___ (make) lunch.|is making
We ___ (wait) for the bus right now.|are waiting
Turn off the TV, please. I ___ (study).|am studying
Take an umbrella. It ___ (rain).|is raining
Look at that man! He ___ (climb) the wall.|is climbing
Dad can’t come to the phone. He ___ (have) a shower.|is having
They ___ (paint) their house this week.|are painting
Why are you laughing? I ___ (read) a funny story.|am reading
Shh! The students ___ (take) a test.|are taking
My sister ___ (talk) to her friend on the phone now.|is talking
Look! The bus ___ (come).|is coming
We can’t play outside now because it ___ (get) dark.|is getting
I ___ (look) for my glasses. Have you seen them?|am looking
Grandpa ___ (water) the flowers at the moment.|is watering
The dog ___ (run) after a ball right now.|is running
You ___ (stand) on my foot!|are standing
She ___ (not / work) today. She is at home.|is not working|isn’t working
I ___ (write) an email to my teacher now.|am writing
The birds ___ (sing) outside my window right now.|are singing
Tom ___ (wear) a new jacket today.|is wearing
Our neighbours ___ (have) a party tonight. Can you hear the music?|are having
Listen! Anna ___ (play) the piano.|is playing
We ___ (stay) at a hotel this week.|are staying
Look! The cat ___ (drink) your milk.|is drinking
The boys ___ (swim) in the lake at the moment.|are swimming
I ___ (not / watch) this programme. You can turn it off.|am not watching
He ___ (cook) dinner right now, so he can’t help you.|is cooking
Please hurry. Everyone ___ (wait) for you.|is waiting
My parents ___ (shop) at the market this morning.|are shopping
Look! That woman ___ (carry) a very big box.|is carrying
The sun ___ (shine) today, so let’s go out.|is shining
I ___ (learn) to swim this month.|am learning
Why ___ (you / cry)? What happened?|are you crying
Mr Brown ___ (teach) the little children now.|is teaching
The workers ___ (repair) our street this week.|are repairing`),
pa:B(`I ___ (visit) my grandmother yesterday.|visited
We ___ (watch) a great film last night.|watched
She ___ (buy) a new phone last week.|bought
Tom ___ (break) his arm two years ago.|broke
They ___ (go) to Italy last summer.|went
I ___ (see) your brother at the station this morning.|saw
My mum ___ (cook) fish for dinner yesterday.|cooked
The film ___ (start) ten minutes ago.|started
He ___ (leave) home at seven this morning.|left
We ___ (have) a wonderful holiday last year.|had
Anna ___ (write) me a letter last month.|wrote
The children ___ (play) in the snow yesterday afternoon.|played
I ___ (lose) my keys last Friday.|lost
Dad ___ (fix) my bike on Sunday afternoon last week.|fixed
She ___ (not / come) to school yesterday.|didn’t come|did not come
I ___ (not / sleep) well last night.|didn’t sleep|did not sleep
We ___ (take) a lot of photos at the wedding last Saturday.|took
The train ___ (arrive) late yesterday.|arrived
My friend ___ (give) me this book for my last birthday.|gave
It ___ (rain) all day yesterday.|rained
I ___ (meet) my best friend when I was six.|met
They ___ (move) to this town in 2018.|moved
He ___ (eat) three sandwiches at lunch yesterday.|ate
Sara ___ (find) some money in the street last week.|found
We ___ (walk) home after the concert last night.|walked
My grandfather ___ (build) this house in 1975.|built
I ___ (get) up very late last Sunday.|got
The teacher ___ (tell) us a funny story yesterday.|told
Ben ___ (sell) his old car last month.|sold
She ___ (swim) in the sea for the first time last summer.|swam
We ___ (not / see) Tom at the party last night.|didn’t see|did not see
I ___ (drink) a lot of water after the race yesterday.|drank
Mia ___ (sing) in the school show last Friday.|sang
The shop ___ (close) early yesterday.|closed
He ___ (catch) a cold last week.|caught
My parents ___ (dance) together at my cousin’s wedding last year.|danced
I ___ (send) you a message an hour ago.|sent
The baby ___ (cry) all night yesterday.|cried
We ___ (stay) with friends in London last April.|stayed
She ___ (put) the milk in the fridge a minute ago.|put`),
pcont:B(`I ___ (have) a shower when the phone rang.|was having
We ___ (watch) TV when the lights went out.|were watching
She ___ (walk) to work when it started to rain.|was walking
What ___ (you / do) at nine o’clock last night?|were you doing
The children ___ (sleep) when we got home.|were sleeping
He ___ (ride) his bike when he fell.|was riding
They ___ (have) breakfast when the postman arrived.|were having
I ___ (cook) dinner when you called.|was cooking
It ___ (snow) when we left the house this morning.|was snowing
My dad ___ (read) the newspaper while my mum was making coffee.|was reading
We ___ (drive) along the coast when we saw the dolphins.|were driving
She ___ (not / listen) when the teacher explained the homework, so she had to ask again.|was not listening|wasn’t listening
The students ___ (talk) loudly when the head teacher came in.|were talking
I ___ (wait) at the bus stop when I saw the accident.|was waiting
Tom ___ (cut) some bread when he hurt his finger.|was cutting
At midnight last Saturday, we ___ (still / dance).|were still dancing
The sun ___ (shine) when I woke up.|was shining
My friends ___ (play) basketball when I passed the park.|were playing
He ___ (take) a photo when the bird flew away.|was taking
This time yesterday, I ___ (fly) to Rome.|was flying
They ___ (live) in France when their son was born.|were living
I ___ (look) for my bag when I found this old photo.|was looking
While she ___ (water) the plants, the doorbell rang.|was watering
We ___ (sit) in the garden when we heard the noise.|were sitting
The waiter ___ (carry) our drinks when he dropped the tray.|was carrying
You ___ (not / wear) a helmet when I saw you on your bike.|were not wearing|weren’t wearing
My sister ___ (practise) the violin while I was trying to study.|was practising
The old man ___ (cross) the road when the car stopped.|was crossing
I ___ (think) about you when your message arrived.|was thinking
The dogs ___ (bark) all evening, so nobody could relax.|were barking
She ___ (work) in a café when she met her husband.|was working
We ___ (pack) our suitcases when the taxi came.|were packing
He ___ (speak) to a customer when I arrived at the shop.|was speaking
The wind ___ (blow) so hard that we couldn’t open the umbrella.|was blowing
I ___ (brush) my teeth when I heard my name.|was brushing
They ___ (argue) when I walked into the room.|were arguing
At six this morning, I ___ (still / sleep).|was still sleeping
The band ___ (play) when we entered the hall.|was playing
While we ___ (hike) in the hills, it began to get dark.|were hiking
What ___ (she / wear) when you saw her?|was she wearing`),
pp:B(`I ___ (never / see) the sea.|have never seen
She ___ (just / finish) her homework.|has just finished
We ___ (live) here since 2015.|have lived
___ (you / ever / try) Japanese food?|have you ever tried
He ___ (not / call) me yet.|has not called|hasn’t called
They ___ (already / eat), so they aren’t hungry.|have already eaten
I ___ (lose) my keys, so I can’t get in.|have lost
My brother ___ (break) his leg, so he can’t play today.|has broken
How long ___ (you / know) Maria?|have you known
It ___ (not / rain) for three weeks.|has not rained|hasn’t rained
Tom ___ (go) to the shop. He’ll be back soon.|has gone
I ___ (read) this book twice.|have read
We ___ (not / decide) where to go yet.|have not decided|haven’t decided
Anna ___ (be) a nurse for ten years. She still loves her job.|has been
The bus ___ (just / leave). We’ll have to wait for the next one.|has just left
I ___ (already / pay) for the tickets.|have already paid
___ (she / finish) her exams yet?|has she finished
My parents ___ (buy) a new sofa. Come and see it!|have bought
You ___ (grow) so much since I last saw you!|have grown
He ___ (never / drive) a lorry before.|has never driven
We ___ (visit) Paris three times so far.|have visited
Someone ___ (take) my umbrella. It isn’t here.|has taken
I ___ (not / see) Peter since Monday.|have not seen|haven’t seen
The guests ___ (arrive). Shall I let them in?|have arrived
She ___ (write) two emails so far this morning.|has written
Look! I ___ (cut) my finger.|have cut
The price of bread ___ (go) up this year.|has gone
___ (you / hear) the news? Sam is getting married!|have you heard
I ___ (have) this watch since I was a child.|have had
They ___ (not / repair) the lift yet, so use the stairs.|have not repaired|haven’t repaired
My grandmother ___ (never / fly) in a plane.|has never flown
We ___ (just / move) into a new flat.|have just moved
He ___ (forget) my name again!|has forgotten
It’s the best meal I ___ (ever / have).|have ever had
The shop ___ (already / close), so we’ll come tomorrow.|has already closed
I ___ (not / finish) my coffee yet.|have not finished|haven’t finished
She ___ (change) a lot since school.|has changed
How many countries ___ (you / visit)?|have you visited
Our team ___ (win) every match this season.|has won
I ___ (leave) my phone at home, so I can’t call him.|have left`),
c1:B(`If it rains, we ___ (stay) at home.|will stay
If you ___ (study) hard, you will pass the exam.|study
If I see Anna, I ___ (give) her your message.|will give
If he ___ (not / hurry), he will miss the train.|doesn’t hurry|does not hurry
We will have a picnic if the weather ___ (be) nice.|is
If you eat all those sweets, you ___ (feel) sick.|will feel
If she ___ (call), I will tell her the news.|calls
I ___ (help) you if you ask me.|will help
If they ___ (leave) now, they will catch the last bus.|leave
You ___ (be) cold if you don’t wear a coat.|will be
If the shop is open, I ___ (buy) some milk.|will buy
If Tom ___ (practise) every day, he will play much better.|practises
If we don’t book today, there ___ (not / be) any tickets left.|will not be|won’t be
I will lend you the book if you ___ (promise) to return it.|promise
If you touch that plate, you ___ (burn) your hand.|will burn
If I ___ (have) time tonight, I will phone my grandma.|have
She will be angry if you ___ (forget) her birthday.|forget
If the bus is late, we ___ (take) a taxi.|will take
If you ___ (not / water) this plant, it will die.|don’t water|do not water
We ___ (go) to the beach tomorrow if it is sunny.|will go
If my brother ___ (get) the job, he will move to the city.|gets
I ___ (make) some sandwiches if you are hungry.|will make
If you ___ (go) to bed late, you will be tired tomorrow.|go
He will lose his wallet if he ___ (not / be) careful.|isn’t|is not
If it snows tonight, the children ___ (build) a snowman.|will build
If we ___ (save) some money, we will travel in August.|save
They ___ (not / let) you in if you don’t have a ticket.|will not let|won’t let
If you press this button, the door ___ (open).|will open
I will wait for you if your train ___ (arrive) late.|arrives
If she doesn’t like the dress, she ___ (return) it.|will return
If you ___ (need) a pen, I will lend you one.|need
The dog ___ (bite) you if you pull its tail.|will bite
If I ___ (find) your scarf, I will send it to you.|find
We will miss the start of the film if we ___ (not / leave) soon.|don’t leave|do not leave
If you ask politely, he ___ (show) you around.|will show
If the baby ___ (wake) up, I will feed her.|wakes
You ___ (learn) more if you listen carefully.|will learn
If there ___ (be) no bread, I will go to the bakery.|is
My parents will be happy if I ___ (pass) my driving test.|pass
If the coffee is too hot, I ___ (add) some cold milk.|will add`),
fut:B(`I’ve bought the paint. I ___ (paint) my room on Saturday. (going to)|am going to paint
She has saved enough money. She ___ (buy) a bike. (going to)|is going to buy
Look at those black clouds! It ___ (rain). (going to)|is going to rain
We have booked the flights. We ___ (visit) Greece in July. (going to)|are going to visit
Tom wants to be fit, so he ___ (join) a gym next week. (going to)|is going to join
They ___ (get) married in June. They have already chosen the date. (going to)|are going to get
I ___ (study) medicine after school. That’s my plan. (going to)|am going to study
Watch out! You ___ (drop) those glasses. (going to)|are going to drop
My parents ___ (move) house this summer. (going to)|are going to move
He has the eggs and flour ready. He ___ (make) pancakes. (going to)|is going to make
We ___ (have) a barbecue on Sunday. Would you like to come? (going to)|are going to have
She ___ (not / take) the job. She has already said no. (going to)|is not going to take|isn’t going to take
I feel terrible. I think I ___ (be) sick. (going to)|am going to be
That bag looks heavy. I ___ (carry) it for you. (will)|will carry
Don’t worry. I ___ (not / tell) anyone your secret. (will)|will not tell|won’t tell
I think you ___ (love) this film. (will)|will love
It’s cold in here. I ___ (close) the window. (will)|will close
I promise I ___ (phone) you when I arrive. (will)|will phone
In my opinion, our team ___ (win) the match. (will)|will win
The phone is ringing. I ___ (answer) it. (will)|will answer
I’m sure she ___ (pass) her driving test. (will)|will pass
One day, people ___ (travel) to Mars, I think. (will)|will travel
I forgot to buy milk. I ___ (get) some on my way home. (will)|will get
Perhaps we ___ (see) you at the weekend. (will)|will see
You look tired. I ___ (make) you a cup of tea. (will)|will make
I expect the exam ___ (be) quite easy. (will)|will be
If you like, I ___ (help) you with the washing-up. (will)|will help
I can’t decide… OK, I ___ (have) the soup, please. (will)|will have
Thank you for the money. I ___ (pay) you back on Friday. (will)|will pay
I don’t think he ___ (come) tonight. He’s very busy. (will)|will come`),
ppf:B(`By the time we reached the cinema, the film ___ (already / start).|had already started
She was nervous because she ___ (never / fly) before.|had never flown
By the time the police arrived, the thief ___ (escape).|had escaped
I couldn’t get in because I ___ (leave) my key at work.|had left
He was hungry because he ___ (not / eat) anything all day.|had not eaten|hadn’t eaten
After they ___ (finish) dinner, they went for a walk.|had finished
The garden looked terrible. Nobody ___ (water) it for weeks.|had watered
I recognised her because I ___ (see) her photo in the newspaper.|had seen
The shop ___ (already / close) when I got there.|had already closed
He didn’t want to see the film because he ___ (already / see) it.|had already seen
My legs ached because I ___ (walk) twenty kilometres that day.|had walked
Before she moved to Spain, she ___ (study) Spanish for a year.|had studied
The house was quiet. Everyone ___ (go) to bed.|had gone
I was surprised to get the letter, as I ___ (not / hear) from him in years.|had not heard|hadn’t heard
We couldn’t find a table because we ___ (not / book) one.|had not booked|hadn’t booked
When I opened the fridge, I saw that someone ___ (drink) all the milk.|had drunk
He ___ (work) at the factory for thirty years before he retired.|had worked
She failed the test because she ___ (not / revise).|had not revised|hadn’t revised
The ground was white because it ___ (snow) during the night.|had snowed
By the age of ten, Mozart ___ (write) several pieces of music.|had written
Until that day, I ___ (never / speak) to a famous person.|had never spoken
The plants died because we ___ (forget) to water them.|had forgotten
When the guests left, we realised that one of them ___ (take) the wrong coat.|had taken
She asked me for money because she ___ (lose) her purse.|had lost
I didn’t recognise the town because it ___ (change) so much.|had changed
The match ___ (already / begin) by the time we found our seats.|had already begun
He passed his driving test after he ___ (take) it four times.|had taken
They were tired because they ___ (travel) all night.|had travelled|had traveled
The office was in a mess because someone ___ (break) in.|had broken
I wanted to phone her, but she ___ (not / give) me her number.|had not given|hadn’t given
As soon as the children ___ (fall) asleep, their parents started wrapping the presents.|had fallen
The car wouldn’t start because I ___ (leave) the lights on all night.|had left
It was the most beautiful place I ___ (ever / see).|had ever seen
We got lost because we ___ (take) the wrong turning.|had taken
He felt ill because he ___ (eat) too much cake.|had eaten
When the ambulance came, the man ___ (already / recover).|had already recovered
I couldn’t pay because I ___ (spend) all my cash at the market.|had spent
Her eyes were red because she ___ (cry).|had cried|had been crying
The teacher was pleased that everyone ___ (do) the homework.|had done
By the end of the year, he ___ (save) enough for a motorbike.|had saved`),
c2:B(`If I had more free time, I ___ (learn) to paint.|would learn
If she ___ (know) his number, she would call him.|knew
If I were you, I ___ (see) a doctor.|would see
We would go out more if we ___ (not / have) so much work.|didn’t have|did not have
If he ___ (be) taller, he could reach that shelf.|were|was
What ___ (you / do) if you won a million euros?|would you do
If they lived nearer, we ___ (visit) them every weekend.|would visit
I would buy that coat if it ___ (not / cost) so much.|didn’t cost|did not cost
If I ___ (speak) Chinese, I would apply for that job.|spoke
She would be healthier if she ___ (stop) smoking.|stopped
If our flat had a garden, we ___ (get) a dog.|would get
If you went to bed earlier, you ___ (not / feel) so tired.|would not feel|wouldn’t feel
I ___ (not / accept) that offer if I were in your position.|would not accept|wouldn’t accept
If my car ___ (work), I would give you a lift.|worked
He would get better marks if he ___ (pay) attention in class.|paid
If I found a wallet in the street, I ___ (take) it to the police.|would take
If we ___ (not / live) in a city, we would miss the theatres.|didn’t live|did not live
If it weren’t so windy, we ___ (eat) outside.|would eat
She would travel round the world if she ___ (have) the money.|had
If people used their cars less, the air ___ (be) cleaner.|would be
If I ___ (can) cook, I would invite you to dinner.|could
They ___ (play) better if they trained together more often.|would play
If you ___ (ask) your boss, I’m sure she would give you a day off.|asked
I ___ (be) very surprised if he arrived on time.|would be
If the rent were lower, I ___ (move) in tomorrow.|would move
If I didn’t have to work, I ___ (spend) all day reading.|would spend
He wouldn’t be so lonely if he ___ (join) a club.|joined
If you ___ (live) on an island, what would you miss most?|lived
Life would be easier if there ___ (be) more hours in a day.|were|was
If I ___ (see) a snake in my room, I would scream.|saw
We ___ (not / need) a taxi if the hotel were closer.|would not need|wouldn’t need
If my parents agreed, I ___ (study) abroad.|would study
Would you mind if I ___ (open) the window?|opened
If she ___ (be) less shy, she would make friends more easily.|were|was
The team would win more games if the players ___ (not / argue) so much.|didn’t argue|did not argue
If I had a bigger kitchen, I ___ (bake) every day.|would bake
If dogs could talk, what ___ (they / say)?|would they say
I would call a plumber if I ___ (not / know) how to fix it.|didn’t know|did not know
If he earned more, he ___ (buy) a house.|would buy
If the sun ___ (disappear), life on Earth would end.|disappeared`),
pas:B(`English ___ (speak) in many countries.|is spoken
The Eiffel Tower ___ (complete) in 1889.|was completed
Coffee ___ (grow) in Brazil.|is grown
Penicillin ___ (discover) by Alexander Fleming.|was discovered
Our rubbish ___ (collect) every Tuesday.|is collected
My bike ___ (steal) from outside the library last night.|was stolen
Breakfast ___ (serve) from seven to ten every day.|is served
The telephone ___ (invent) in the nineteenth century.|was invented
These cars ___ (make) in Japan.|are made
The window ___ (break) by a ball yesterday.|was broken
The letters ___ (deliver) before nine o’clock each morning.|are delivered
This bridge ___ (build) over a hundred years ago.|was built
Cheese ___ (make) from milk.|is made
The Olympic Games ___ (hold) in London in 2012.|were held
Visitors ___ (not / allow) to take photos inside the gallery.|are not allowed|aren’t allowed
The first man ___ (send) into space in 1961.|was sent
The stadium ___ (clean) after every match.|is cleaned
Romeo and Juliet ___ (write) by William Shakespeare.|was written
Tickets ___ (sell) online only.|are sold
I ___ (bite) by a dog when I was little.|was bitten
The floors ___ (wash) every night by the cleaners.|are washed
The meeting ___ (cancel) yesterday because the manager was ill.|was cancelled|was canceled
Thousands of trees ___ (cut) down every day.|are cut
The injured players ___ (take) to hospital after last night’s game.|were taken
Paper ___ (invent) in China.|was invented
The museum ___ (close) to the public on Mondays.|is closed
Our house ___ (paint) last spring.|was painted
Rice ___ (eat) by millions of people every day.|is eaten
The thieves ___ (catch) two days after the robbery.|were caught
The winner of the competition ___ (announce) next to the stage at the end of every show.|is announced
The road ___ (block) by a fallen tree this morning.|was blocked
Children under five ___ (not / charge) for entry.|are not charged|aren’t charged
The pyramids ___ (build) thousands of years ago.|were built
Spanish ___ (teach) at my school from the first year.|is taught
I ___ (give) a watch for my eighteenth birthday.|was given
The plants in the office ___ (water) by the receptionist every Friday.|are watered
The house where he was born ___ (pull) down in 1990.|was pulled
Olive oil ___ (produce) in Greece.|is produced
The missing dog ___ (find) in a neighbour’s shed yesterday.|was found
All our bread ___ (bake) on the premises each morning.|is baked`),
rep1:B(`“I live near the station.” → He said he ___ near the station.|lived
“I am very tired.” → She said she ___ very tired.|was
“We are having lunch.” → They said they ___ lunch.|were having
“I have lost my ticket.” → He said he ___ his ticket.|had lost
“I will call you later.” → She said she ___ me later.|would call
“I can swim very well.” → Tom said he ___ very well.|could swim
“I don’t like spicy food.” → She said she ___ spicy food.|didn’t like|did not like
“I saw the accident.” → The man said he ___ the accident.|had seen
“We may be late.” → They said they ___ late.|might be
“I am going to sell my car.” → He said he ___ his car.|was going to sell
“I work for a newspaper.” → She said she ___ for a newspaper.|worked
“I’m reading a great book.” → He said he ___ a great book.|was reading
“We have finished the project.” → They said they ___ the project.|had finished
“I won’t be at the party.” → Anna said she ___ at the party.|would not be|wouldn’t be
“I must leave now.” → He said he ___ leave then.|had to
“My sister has a new job.” → She said her sister ___ a new job.|had
“I can’t find my glasses.” → Grandpa said he ___ his glasses.|couldn’t find|could not find
“We went to Rome in May.” → They said they ___ to Rome in May.|had gone|had been
“I want to be a pilot.” → The boy said he ___ to be a pilot.|wanted
“I am learning to drive.” → She said she ___ to drive.|was learning
“I have never eaten sushi.” → Mark said he ___ sushi.|had never eaten
“The shop will open at ten.” → The assistant said the shop ___ at ten.|would open
“I feel much better.” → She said she ___ much better.|felt
“We are not ready.” → They said they ___ ready.|were not|weren’t
“I forgot your birthday.” → He said he ___ my birthday.|had forgotten
“I can help you move.” → Sam said he ___ me move.|could help
“I play tennis on Fridays.” → She said she ___ tennis on Fridays.|played
“The children are sleeping.” → Mum said the children ___.|were sleeping
“I have been to Canada.” → He said he ___ to Canada.|had been
“I will send the photos.” → She said she ___ the photos.|would send
“I don’t know the answer.” → The student said she ___ the answer.|didn’t know|did not know
“We may move next year.” → They told us they ___ the following year.|might move
“I broke the vase.” → Ben admitted that he ___ the vase.|had broken
“I need more time.” → She said she ___ more time.|needed
“I’m meeting friends tonight.” → He said he ___ friends that night.|was meeting
“I have already paid.” → The woman said she ___.|had already paid
“I can’t come on Monday.” → He said he ___ on Monday.|couldn’t come|could not come
“We are moving house.” → They said they ___ house.|were moving
“It is raining.” → He said it ___.|was raining
“I will do my best.” → She promised that she ___ her best.|would do`),
ppc:B(`I ___ (wait) for you for over an hour! Where were you?|have been waiting
She ___ (study) since early this morning, so she needs a break.|has been studying
It ___ (rain) all day, and it still hasn’t stopped.|has been raining
How long ___ (you / learn) English?|have you been learning
He is out of breath because he ___ (run).|has been running
We ___ (look) for a flat for three months, but we haven’t found one.|have been looking
Your hands are dirty. ___ (you / work) in the garden?|have you been working
They ___ (argue) since breakfast, and they are still at it.|have been arguing
My eyes hurt because I ___ (stare) at the screen all afternoon.|have been staring
She ___ (teach) at this school since 2010.|has been teaching
The baby ___ (cry) for twenty minutes. Can you check on her?|has been crying
I ___ (try) to phone him all morning, but he doesn’t answer.|have been trying
We ___ (drive) for five hours. Let’s stop for a coffee.|have been driving
He ___ (not / sleep) well lately.|has not been sleeping|hasn’t been sleeping
You smell of onions. ___ (you / cook)?|have you been cooking
The workers ___ (repair) this road for weeks now.|have been repairing
I ___ (think) about your offer since Monday.|have been thinking
Tom’s clothes are covered in paint. He ___ (paint) the fence.|has been painting
How long ___ (she / wait)?|has she been waiting
Our neighbours ___ (play) loud music since midnight.|have been playing
I’m exhausted. I ___ (carry) boxes all day.|have been carrying
Prices ___ (rise) steadily since January.|have been rising
She ___ (save) for a car for two years.|has been saving
The phone ___ (ring) for ages. Why doesn’t someone answer it?|has been ringing
We ___ (use) this software since last spring.|have been using
He ___ (write) his novel for six years and it still isn’t finished.|has been writing
The dog ___ (bark) for an hour. Something must be wrong.|has been barking
I ___ (feel) dizzy since I woke up.|have been feeling
They ___ (build) that hotel since last summer.|have been building
My brother ___ (practise) the drums all evening, and I have a headache.|has been practising|has been practicing`),
c3:B(`If I had known you were in town, I ___ (invite) you round.|would have invited
If she ___ (leave) earlier, she would have caught the train.|had left
We would have gone to the beach if it ___ (not / rain).|had not rained|hadn’t rained
If he had asked me, I ___ (help) him.|would have helped
If you ___ (tell) me about the meeting, I would have come.|had told
I ___ (not / buy) that car if I had known about the engine.|would not have bought|wouldn’t have bought
If they had booked sooner, they ___ (get) better seats.|would have got|would have gotten
The cake wouldn’t have burnt if you ___ (watch) the oven.|had watched
If I ___ (not / miss) the bus, I would not have met my wife.|had not missed|hadn’t missed
If he had worn a helmet, he ___ (not / hurt) his head so badly.|would not have hurt|wouldn’t have hurt
She would have passed if she ___ (study) harder.|had studied
If we had taken a map, we ___ (not / get) lost.|would not have got|wouldn’t have got|would not have gotten
If the ambulance ___ (arrive) any later, he might have died.|had arrived
I would have phoned you if my battery ___ (not / die).|had not died|hadn’t died
If you had saved the file, you ___ (not / lose) your work.|would not have lost|wouldn’t have lost
If Tom ___ (see) the sign, he would not have parked there.|had seen
What ___ (you / do) if you had been in my place?|would you have done
If the weather had been better, the flight ___ (leave) on time.|would have left
He would have got the job if he ___ (prepare) for the interview.|had prepared
If I had set my alarm, I ___ (not / oversleep).|would not have overslept|wouldn’t have overslept
The team would have won if their captain ___ (not / injure) his knee.|had not injured|hadn’t injured
If she had listened to the forecast, she ___ (take) an umbrella.|would have taken
If we ___ (know) the museum was closed, we would have stayed at home.|had known
I ___ (visit) you in hospital if anyone had told me you were there.|would have visited
If you ___ (not / remind) me, I would have forgotten her birthday.|had not reminded|hadn’t reminded
If the police had not come quickly, the thief ___ (escape).|would have escaped
My plants would not have died if my neighbour ___ (water) them.|had watered
If he had driven more carefully, the accident ___ (not / happen).|would not have happened|wouldn’t have happened
If I ___ (be) taller as a teenager, I would have played basketball.|had been
They would have moved abroad if they ___ (find) suitable jobs.|had found
If she had not practised so much, she ___ (not / win) the prize.|would not have won|wouldn’t have won
If you had asked politely, he ___ (agree).|would have agreed
The house would have sold quickly if the price ___ (be) lower.|had been
If I had realised how late it was, I ___ (go) home.|would have gone
If we ___ (not / spend) all our money, we could have taken a taxi.|had not spent|hadn’t spent
She ___ (not / fall) if she had held the rail.|would not have fallen|wouldn’t have fallen
If the alarm ___ (ring), everyone would have got out sooner.|had rung
I would have recognised him if he ___ (not / grow) a beard.|had not grown|hadn’t grown
If our guide had not spoken English, we ___ (not / understand) anything.|would not have understood|wouldn’t have understood
If he ___ (apologise) at the time, they would still be friends.|had apologised|had apologized`),
wish:B(`I don’t have a garden. I wish I ___ (have) one.|had
It’s raining again. I wish it ___ (stop).|would stop
I can’t drive. I wish I ___ (can) drive.|could
I didn’t study, and I failed. I wish I ___ (study).|had studied
She is so far away. I wish she ___ (be) here.|were|was
My neighbour plays loud music. I wish he ___ (turn) it down.|would turn
I ate too much. I wish I ___ (not / eat) so much.|had not eaten|hadn’t eaten
I’m not very tall. I wish I ___ (be) taller.|were|was
We missed the concert. I wish we ___ (not / miss) it.|had not missed|hadn’t missed
My brother never tidies up. I wish he ___ (tidy) his room sometimes.|would tidy
I don’t know the answer. I wish I ___ (know) it.|knew
I sold my guitar last year. I wish I ___ (not / sell) it.|had not sold|hadn’t sold
I have to get up at five. I wish I ___ (not / have to) get up so early.|didn’t have to|did not have to
You keep interrupting me. I wish you ___ (stop) doing that.|would stop
I can’t come to your wedding. I wish I ___ (can) come.|could
I shouted at my mother yesterday. I wish I ___ (not / shout).|had not shouted|hadn’t shouted
We live in a noisy street. I wish we ___ (live) somewhere quieter.|lived
The bus is always late. I wish it ___ (arrive) on time for once.|would arrive
I didn’t take any photos on holiday. I wish I ___ (take) some.|had taken
I have no brothers or sisters. I wish I ___ (have) a sister.|had
My grandfather died before I was born. I wish I ___ (meet) him.|had met
I don’t speak French. I wish I ___ (speak) it.|spoke
This computer is very slow. I wish it ___ (be) faster.|were|was
I forgot to bring my camera. I wish I ___ (remember) it.|had remembered
He never listens to me. I wish he ___ (listen).|would listen
I’m stuck at work. I wish I ___ (be) on a beach now.|were|was
We didn’t book a table. I wish we ___ (book) one.|had booked
I can’t sing. I wish I ___ (can) sing like you.|could
You leave the lights on every day. I wish you ___ (switch) them off.|would switch
I lost my temper in the meeting. I wish I ___ (stay) calm.|had stayed
There aren’t any shops near here. I wish there ___ (be) a supermarket nearby.|were|was
I went to bed very late. I wish I ___ (go) to bed earlier.|had gone
I don’t have enough time to read. I wish I ___ (have) more.|had
It has been snowing for days. I wish the sun ___ (come) out.|would come
I didn’t learn an instrument as a child. I wish I ___ (learn) one.|had learnt|had learned
My job is boring. I wish I ___ (do) something more interesting.|did
She didn’t tell me the truth. I wish she ___ (tell) me.|had told
I’m not allowed to have a pet. I wish my landlord ___ (allow) pets.|would allow|allowed
I left my coat at home and now I’m cold. I wish I ___ (bring) it.|had brought
I can never find my keys. I wish I ___ (be) more organised.|were|was`),
mixed:B(`I ___ (never / taste) anything so delicious. (present perfect)|have never tasted
We ___ (move) here three years ago. (past simple)|moved
When she came home, her husband ___ (already / cook) dinner. (past perfect)|had already cooked
By Friday, I ___ (finish) all my exams. (future perfect)|will have finished
This time next week, we ___ (lie) on a beach. (future continuous)|will be lying
He ___ (read) the report when I walked into his office. (past continuous)|was reading
They ___ (work) on this problem since June. (present perfect continuous)|have been working
Water ___ (freeze) at zero degrees Celsius. (present simple)|freezes
She ___ (win) three medals so far. (present perfect)|has won
I ___ (not / see) that film until last night. (past perfect)|had not seen|hadn’t seen
By 2040, scientists ___ (discover) new sources of energy. (future perfect)|will have discovered
Don’t phone at eight; I ___ (have) dinner then. (future continuous)|will be having
While he ___ (mow) the lawn, it started to rain. (past continuous)|was mowing
I ___ (learn) the violin for five years now. (present perfect continuous)|have been learning
The company ___ (open) two new branches last year. (past simple)|opened
My uncle ___ (grow) his own vegetables. (present simple)|grows
We ___ (just / hear) the good news. (present perfect)|have just heard
The train ___ (leave) before we reached the platform. (past perfect)|had left
In June, my parents ___ (be) married for thirty years. (future perfect)|will have been
At this time tomorrow, she ___ (sit) her final exam. (future continuous)|will be sitting
What ___ (you / do) when the earthquake struck? (past continuous)|were you doing
It ___ (snow) since this morning. (present perfect continuous)|has been snowing
I ___ (find) this wallet on the bus yesterday. (past simple)|found
The library ___ (close) at eight on weekdays. (present simple)|closes
He ___ (break) his glasses, so he can’t read the menu. (present perfect)|has broken
She was upset because someone ___ (damage) her car. (past perfect)|had damaged
By the time you wake up, I ___ (leave). (future perfect)|will have left
In ten years’ time, many people ___ (work) from home. (future continuous)|will be working
The sun ___ (set) as we drove into the village. (past continuous)|was setting
How long ___ (you / wait) here? (present perfect continuous)|have you been waiting`),
wh1:B(`“___ is your name?” “My name is Elena.”|what
“___ do you live?” “In a flat near the park.”|where
“___ is your birthday?” “It’s in May.”|when
“___ is that man?” “He’s my uncle.”|who
“___ old are you?” “I’m ten.”|how
“___ are you sad?” “Because my cat is ill.”|why
“___ is your favourite colour?” “Green.”|what
“___ is my bag?” “It’s under the table.”|where
“___ does the film start?” “At six o’clock.”|when
“___ is your English teacher?” “Mrs Brown.”|who
“___ are you?” “I’m fine, thanks.”|how
“___ are you wearing a coat?” “Because I’m cold.”|why
“___ time is it?” “It’s half past two.”|what
“___ are my shoes?” “They’re by the door.”|where
“___ do you go to bed?” “At nine o’clock.”|when
“___ lives in that house?” “My friend Sam.”|who
“___ do you go to school?” “By bus.”|how
“___ is the baby crying?” “Because she is hungry.”|why
“___ do you do at weekends?” “I play tennis.”|what
“___ are you from?” “I’m from Macedonia.”|where
“___ is the school party?” “On Friday.”|when
“___ is singing in the bathroom?” “My sister.”|who
“___ much is this T-shirt?” “Ten euros.”|how
“___ are you laughing?” “Because this story is funny.”|why
“___ is in the box?” “A pair of boots.”|what
“___ does your father work?” “At the airport.”|where
“___ do you have lunch?” “At one o’clock.”|when
“___ is your best friend?” “Maria.”|who
“___ many brothers have you got?” “Two.”|how
“___ is Dad in bed?” “Because he has a headache.”|why
“___ is your phone number?” “It’s 070 123 456.”|what
“___ can I buy bread?” “At the bakery.”|where
“___ is your dentist appointment?” “Tomorrow morning.”|when
“___ can help me with this box?” “I can.”|who
“___ do you spell your surname?” “S-M-I-T-H.”|how
“___ do you like summer?” “Because I can swim.”|why
“___ sport do you like?” “I like volleyball.”|what
“___ is the nearest bank?” “It’s on Green Street.”|where
“___ is your swimming lesson?” “On Tuesdays.”|when
“___ is the weather today?” “It’s sunny.”|how`),
wh2:B(`“___ umbrella is this?” “It’s Anna’s.”|whose
“___ bag do you want, the red one or the black one?”|which
“___ broke the window?” “Tom did.”|who
“___ did you go home early?” “Because I felt ill.”|why
“___ did you spend your holiday?” “In Greece.”|where
“___ did you buy at the market?” “Some cherries.”|what
“___ often do you visit your cousins?” “Twice a month.”|how
“___ car is parked outside?” “It’s my neighbour’s.”|whose
“___ do you prefer, tea or coffee?”|which|what
“___ did you meet at the party?” “I met Sara’s brother.”|who
“___ is the shop closed today?” “Because it’s a holiday.”|why
“___ did you put the scissors?” “In the top drawer.”|where
“___ happened to your arm?” “I fell off my bike.”|what
“___ long does the journey take?” “About two hours.”|how
“___ shoes are these?” “They’re mine.”|whose
“___ of these two photos is better?” “The first one.”|which
“___ wrote this message?” “Our teacher.”|who
“___ are you learning English?” “To get a better job.”|why
“___ are you going after class?” “To the library.”|where
“___ kind of music do you like?” “Pop music.”|what
“___ far is it to the station?” “About a kilometre.”|how
“___ idea was it to have a picnic?” “It was Ben’s.”|whose
“___ platform does the train leave from, one or two?”|which|what
“___ did you invite to dinner?” “My boss and his wife.”|who
“___ didn’t you answer my call?” “My phone was on silent.”|why
“___ can I park my car?” “Behind the hotel.”|where
“___ does this word mean?” “It means ‘happy’.”|what
“___ did you get to the airport?” “We took a taxi.”|how
“___ turn is it to wash the dishes?” “It’s your turn.”|whose
“___ season do you like best, spring or autumn?”|which|what
“___ looks after your dog when you are away?” “My aunt.”|who
“___ are you so excited?” “Because we’re going to the zoo.”|why
“___ does your sister work?” “At a pharmacy.”|where
“___ time does the bank open?” “At nine.”|what
“___ tall is your father?” “One metre eighty.”|how
“___ is this coat?” “I think it’s Peter’s.”|whose
“___ is your house, the white one or the yellow one?”|which
“___ taught you to cook?” “My grandmother.”|who
“___ is your mum upset?” “Because I broke her vase.”|why
“___ many people are in your family?” “Five.”|how`),
plural:B(`I have one box, but my sister has two ___. (box)|boxes
There are three ___ waiting at the bus stop. (child)|children
My baby brother has only two ___. (tooth)|teeth
The farmer has twenty ___ in his field. (sheep)|sheep
Please wash your ___ before dinner. There is mud all over them. (foot)|feet
Two ___ work in our office: Sara and Ana. (woman)|women
The three ___ in the photo are my uncles. (man)|men
We saw some ___ running into a hole. (mouse)|mice
There are many ___ in the lake. (fish)|fish|fishes
Five ___ can sit in this car. (person)|people
In autumn, the ___ fall from the trees. (leaf)|leaves
Put the forks and ___ on the table. (knife)|knives
London and Paris are very big ___. (city)|cities
I need six ___ for this cake. (egg)|eggs
We picked a basket of ripe ___. (tomato)|tomatoes
The two ___ are playing with their toys. (baby)|babies
She has three ___ at home: a cat and two rabbits. (pet)|pets
There are two ___ in our street: a bakery and a bookshop. (shop)|shops
My friend and I wear ___. (glass)|glasses
The library has thousands of ___. (book)|books
I have visited five ___ this year. (country)|countries
The kitchen has two ___. (window)|windows
We have four ___ on Tuesdays. (class)|classes
He washed all the ___ after the meal. (dish)|dishes
Those two ___ are very old. (church)|churches
My cousins have two ___ and a dog. (horse)|horses
The ___ in my garden are red and yellow. (flower)|flowers
We took many ___ on holiday. (photo)|photos
The shelves are full of old ___. (toy)|toys
Twelve ___ are on the table, one for each guest. (glass)|glasses
The wolf is one animal, but a pack has several ___. (wolf)|wolves
I bought two ___ of bread. (loaf)|loaves
Our teacher told us three funny ___. (story)|stories
There are two ___ on the sofa. (cushion)|cushions
Both of my ___ are hurting after the long walk. (knee)|knees`),
can:B(`Penguins are birds, but they ___ fly.|can’t|cannot
My sister is only one. She ___ read yet.|can’t|cannot
I ___ see the board without my glasses. Everything is unclear.|can’t|cannot
Dolphins ___ swim very fast.|can
A cheetah ___ run faster than a horse.|can
We ___ buy stamps at the post office.|can
The box is too heavy. I ___ lift it.|can’t|cannot
Tom speaks French, so he ___ help you with this French letter.|can
It’s very noisy here. I ___ hear you.|can’t|cannot
___ you help me, please? These bags are heavy.|can|could
You ___ eat a stone.|can’t|cannot
Parrots ___ learn to say some words.|can
My grandma ___ cook very well. Everyone loves her food.|can
I’m very tired, but I ___ sleep. My mind is too busy.|can’t|cannot
Fish ___ live out of water for long.|can’t|cannot
Anna has a driving licence, so she ___ drive us to the beach.|can
The shop is closed, so we ___ buy milk there now.|can’t|cannot
From the top of the tower you ___ see the whole city.|can
He has a broken leg, so he ___ play football this week.|can’t|cannot
My dog ___ catch a ball in his mouth. He is very clever.|can
You ___ take photos here. Look at the “No photos” sign.|can’t|cannot
If you like, you ___ borrow my pencil.|can|may
I ___ open this jar. The lid is stuck.|can’t|cannot
A baby ___ walk when it is one week old.|can’t|cannot
Camels ___ live for many days without water.|can
We ___ go swimming today because the pool is closed.|can’t|cannot
She ___ play the violin beautifully. She practises every day.|can
I ___ find my pen. Have you seen it?|can’t|cannot
Owls ___ see well at night.|can
It’s dark in here. I ___ read the label.|can’t|cannot`),
wordform:B(`Choosing a university was a difficult ___. (decide)|decision
The ___ of the new park took two years. (develop)|development
She spoke with great ___ about her work. (confident)|confidence
Thank you for your ___. It made my day. (kind)|kindness
The teacher gave a clear ___ of the rule. (explain)|explanation
Regular exercise can lead to an ___ in your health. (improve)|improvement
His sudden ___ surprised everyone at the party. (arrive)|arrival
It is ___ to travel there without a car. (possible, opposite)|impossible
The old bridge is too ___ for lorries to cross. (danger)|dangerous
We were amazed by the ___ of the mountains. (beautiful)|beauty
Please drive ___; the road is icy. (careful)|carefully
The ___ of the telephone changed the world. (invent)|invention
I have no ___ of moving abroad. (intend)|intention
The job requires good ___ skills. (communicate)|communication
It was very ___ of you to leave the door unlocked. (care)|careless
The children watched the magician in ___. (amaze)|amazement
There has been a sharp ___ in the number of visitors: far fewer people come now. (reduce)|reduction
Her ___ to the charity was very generous. (donate)|donation
The ___ of the meeting has been changed from Monday to Friday. (arrange)|arrangement
He was praised for his ___ during the fire. (brave)|bravery
Winning the prize was a great ___. (achieve)|achievement
The instructions were so ___ that nobody understood them. (confuse)|confusing
She is a very ___ person who always has new ideas. (create)|creative
We need your ___ before we can use your photo. (permit)|permission
The hotel staff were friendly and ___. (help)|helpful
His behaviour at dinner was completely ___. (accept, opposite)|unacceptable
The ___ of the two languages shows many similarities. (compare)|comparison
They have a close ___ with their neighbours. (friend)|friendship
The medicine gave her immediate ___ from the pain. (relieve)|relief
Lack of sleep can affect your ___ to concentrate. (able)|ability
The film was so ___ that I fell asleep. (bore)|boring
The water here is deeper than it looks: check the ___ before you dive. (deep)|depth`),
};
const LV={
A1:{name:"Beginner",c:[
F("Verb TO BE: write am, is or are",BE),
F("Put the verb in brackets in the PRESENT SIMPLE",R.ps),
F("Put the verb in brackets in the PRESENT CONTINUOUS (am/is/are + -ing)",R.pc),
F("Put the verb in brackets in the PAST SIMPLE",R.pa),
F("WH- QUESTION WORD: write what, where, when, who, why or how",R.wh1),
F("ARTICLES: write a, an or the",ART),
F("PREPOSITIONS OF TIME: write in, on or at",TIME),
F("PLURAL NOUNS: write the plural of the word in brackets",R.plural),
F("MODAL VERB CAN: write can or can’t",R.can),
MC("VOCABULARY: choose the opposite","hot:cold;big:small;old:new;fast:slow;happy:sad;tall:short;open:closed;up:down;day:night;black:white;hard:soft;rich:poor;full:empty;clean:dirty;early:late;easy:difficult;good:bad;high:low;wet:dry;heavy:light;cheap:expensive;near:far;young:old;thin:fat;strong:weak;left:right;come:go;buy:sell;start:finish;laugh:cry;love:hate;win:lose;push:pull;give:take;sit:stand;remember:forget;ask:answer;always:never;first:last;inside:outside;before:after;above:below;top:bottom;front:back;summer:winter;morning:evening;north:south;true:false;same:different;quiet:noisy;safe:dangerous;in:out;boy:girl;long:short;sunny:rainy",p=>`The opposite of “${p[0]}” is ___.`)
]},
A2:{name:"Elementary",c:[
F("Put the verb in brackets in the PAST CONTINUOUS (was/were + -ing)",R.pcont),
F("Put the verb in brackets in the PRESENT PERFECT (have/has + past participle)",R.pp),
F("Write the COMPARATIVE or SUPERLATIVE form of the adjective in brackets",cmp),
F("FIRST CONDITIONAL (if + present, will + verb): put the verb in brackets in the correct form",R.c1),
F("MODAL VERBS: write must, mustn’t, don’t have to, should, shouldn’t or shall",MOD),
F("WH- QUESTION WORD: write the first word of the question (who, whose, which, what, how, why, where)",R.wh2),
F("QUANTIFIERS: write some or any",QT),
F("FUTURE: write the verb in brackets with GOING TO (plan) or WILL (opinion / promise)",R.fut),
Lf("PREPOSITIONS: write the missing preposition","She is afraid ___ spiders.~of;I’m interested ___ history.~in;He is good ___ maths.~at;They travelled ___ train.~by;I’m waiting ___ my friend.~for;The film begins ___ 7.30.~at;He’s married ___ a doctor.~to;We arrived ___ the airport.~at;She is worried ___ the exam.~about;I’m listening ___ music.~to;Look ___ the picture.~at;This book is ___ history.~about|on;I’m proud ___ my son.~of;He’s bad ___ cooking.~at;She is angry ___ her brother.~with|at;I agree ___ you.~with;They are different ___ us.~from;He apologised ___ being late.~for;I’m looking ___ my keys.~for;She depends ___ her parents.~on;We’re excited ___ the trip.~about|for;He’s tired ___ waiting.~of;I paid ___ the tickets.~for;She is jealous ___ her sister.~of;I live ___ Paris.~in;He lives ___ 15 Baker Street.~at|on;We go ___ school by bus.~to;The bank is ___ the post office and the shop.~between;He’s famous ___ his songs.~for;I’m fond ___ chocolate.~of;He’s keen ___ football.~on;She’s similar ___ her mother.~to;I’m scared ___ heights.~of;We’re ready ___ the test.~for;They’re full ___ energy.~of;I’m satisfied ___ my job.~with;He’s responsible ___ the project.~for;She’s used ___ getting up early.~to;I’m tired ___ my homework.~of;The kids are afraid ___ the dark.~of;He’s allergic ___ nuts.~to;She’s good ___ painting.~at;I’m crazy ___ pizza.~about;We’re thankful ___ your help.~for;He’s popular ___ girls.~with;My house is next ___ the park.~to;I’m not interested ___ sport.~in;She is surprised ___ the price.~at|by;He’s bad ___ maths.~at;They are good ___ singing.~at;I’m grateful ___ your advice.~for;We’re worried ___ him.~about",x=>{const[q,a]=oneAns(x);return[q,a,PREPX[q]||PREPD[a]]}),
MC("VOCABULARY: choose the correct answer","big:large:s;begin:start:s;glad:happy:s;quick:fast:s;shout:yell:s;unhappy:sad:s;correct:right:s;kind:nice:s;smart:clever:s;afraid:scared:s;mistake:error:s;trip:journey:s;ill:sick:s;little:small:s;enormous:huge:s;finish:end:s;choose:pick:s;fix:repair:s;talk:speak:s;hard:difficult:s;film:movie:s;rubbish:trash:s;holiday:vacation:s;lift:elevator:s;flat:apartment:s;polite:rude:o;lazy:hard-working:o;generous:mean:o;careful:careless:o;include:exclude:o;accept:refuse:o;increase:decrease:o;borrow:lend:o;arrive:leave:o;win:lose:o;full:empty:o;noisy:quiet:o;dangerous:safe:o;modern:old-fashioned:o;tidy:messy:o;cheerful:sad:o;brave:afraid:o;wide:narrow:o;thick:thin:o;strong:weak:o;rich:poor:o;fresh:stale:o;public:private:o;pleasant:unpleasant:o;excited:bored:o",p=>p[2]=="o"?`The opposite of “${p[0]}” is ___.`:`Another word for “${p[0]}” is ___.`)
]},
B1:{name:"Intermediate",c:[
F("Put the verb in brackets in the PAST PERFECT (had + past participle)",R.ppf),
F("SECOND CONDITIONAL (if + past simple, would + verb): put the verb in brackets in the correct form",R.c2),
F("PASSIVE VOICE (be + past participle): put the verb in brackets in the tense shown",R.pas),
F("REPORTED SPEECH: write the correct verb form (the tense goes one step back)",R.rep1),
F("RELATIVE PRONOUNS: write who, which, whose, where or that",REL),
F("GERUND or INFINITIVE: write the verb in brackets as -ing or to + verb",GER),
F("Put the verb in brackets in the PRESENT PERFECT CONTINUOUS (have/has been + -ing)",R.ppc),
F("MODALS OF DEDUCTION: write must, can’t or might",DED),
LK("LINKING WORDS: write because, so, although or however",[].concat(...sp("We stayed at home|it was raining;I took a taxi|I was late;She went to bed early|she was tired;He wore a coat|it was cold;They cancelled the picnic|it started to rain;I called her|I wanted to say sorry;He didn’t go to work|he was ill;We were hungry|we hadn’t eaten all day;She passed the exam|she studied hard;The shop was closed|it was Sunday;I bought a new phone|my old one was broken;He drank some water|he was thirsty;She smiled|she was happy;I turned on the light|it was dark;We left early|we wanted to avoid the traffic").map(x=>[["R"].concat(x.split("|")),["S"].concat(x.split("|"))]),...sp("It was cold|we went swimming;He is very rich|he isn’t happy;She studied hard|she failed the exam;I was tired|I couldn’t sleep;The film was long|I enjoyed it;It was raining|we had a great day;He has a car|he walks to work;The hotel was cheap|it was very clean;She was ill|she went to school;The test was difficult|I got a good mark").map(x=>[["L"].concat(x.split("|")),["H"].concat(x.split("|"))])),
 x=>{const[k,a,b]=x;return k=="R"?[`${a} ___ ${b}. (reason)`,"because|as|since"]:k=="S"?[`${cap(b)}, ___ ${lf(a)}. (result)`,"so"]:k=="L"?[`___ ${lf(a)}, ${b}. (contrast: one sentence)`,"although|though|even though"]:[`${a}. ___, ${b}. (contrast: new sentence)`,"however|nevertheless"]}),
MC("VOCABULARY and PHRASAL VERBS: choose the correct answer","give up:stop trying:p;look after:take care of:p;put off:postpone:p;call off:cancel:p;run out of:have none left:p;take after:be similar to:p;get over:recover from:p;turn down:refuse:p;find out:discover:p;set off:start a journey:p;look forward to:wait with pleasure for:p;bring up:raise a child:p;carry on:continue:p;break down:stop working:p;fill in:complete a form:p;hold on:wait:p;make up:invent:p;pick up:collect:p;show off:try to impress:p;work out:solve:p;cut down on:reduce:p;give back:return:p;look up:search for:p;get along:have a good relationship:p;check in:register at a hotel:p;huge:enormous:s;angry:furious:s;tired:exhausted:s;brave:courageous:s;clever:intelligent:s;quiet:silent:s;scared:frightened:s;happy:delighted:s;funny:amusing:s;allow:permit:s;buy:purchase:s;fix:repair:s;choose:select:s;wealthy:rich:s;strange:odd:s;correct:right:s;finish:complete:s;almost:nearly:s;nervous:anxious:s;talk:speak:s;trip:journey:s;begin:start:s;hard:difficult:s;thin:slim:s;ill:unwell:s",p=>p[2]=="p"?`“${p[0]}” means ___.`:`Another word for “${p[0]}” is ___.`)
]},
B2:{name:"Upper-intermediate",c:[
F("THIRD CONDITIONAL (if + past perfect, would have + past participle): put the verb in brackets in the correct form",R.c3),
F("ADVANCED PASSIVE: put the verb in brackets in the passive, in the tense or form shown",pas3),
F("REPORTED QUESTIONS and COMMANDS: complete the sentence",REP2),
F("WISH: put the verb in brackets in the correct form",R.wish),
F("MODALS IN THE PAST: write modal + have + past participle of the verb in brackets",MP),
F("WORD FORMATION: change the word in brackets so that it fits the sentence",R.wordform),
Lf("PHRASAL VERBS: write the missing particle (up, out, off, in, after, to, down, into, on…)","I’m looking forward ___ meeting you.~to;We ran ___ of milk.~out;She came ___ with a great idea.~up;Please fill ___ this form.~in;He takes ___ his father.~after;They called ___ the match.~off;I can’t put ___ with this noise.~up;Let’s get ___ the bus here.~off;She turned ___ the job offer.~down;I’ll look ___ the problem.~into;He gave ___ smoking last year.~up;Please switch ___ the light.~off;We set ___ early for the airport.~off;They broke ___ after five years.~up;The plane took ___ at six.~off;Hurry ___! We’re late.~up;I’ll pick you ___ at eight.~up;Don’t give ___. Keep trying.~up;She’s getting ___ well with her new boss.~on|along;The meeting was put ___ until Friday.~off;I bumped ___ an old friend.~into;We’re running ___ of time.~out;He grew ___ in a small town.~up;Can you look ___ my cat this weekend?~after;The fire broke ___ at night.~out;She carried ___ working despite the pain.~on;I can’t figure ___ the answer.~out;He showed ___ at the party late.~up;Please turn ___ the music.~down;I’ll sort ___ the problem tomorrow.~out;They’ve fallen ___ over money.~out;She takes ___ running to relax.~up;We must cut ___ on sugar.~down;He made ___ a story.~up;I’m fed ___ with this weather.~up;Let’s get ___ to business.~down;They’ve come ___ with a plan.~up;I’ll get ___ with my homework.~on;Please hand ___ your homework.~in;We’ll find ___ the truth.~out;She stood ___ for her friend.~up;I don’t get ___ with my neighbour.~on|along;The cost adds ___ quickly.~up;They’re dealing ___ the problem.~with;I’m counting ___ you.~on;He’s getting ___ his cold.~over;It depends ___ the weather.~on;Look ___! There’s a car.~out;The alarm went ___ at six.~off;We’re looking ___ a new flat.~for;She takes ___ her mother.~after",oneAns),
F("MIXED TENSES: put the verb in brackets in the correct tense (the tense is shown)",R.mixed),
LK("LINKERS: write unless, in case, as long as, otherwise or whereas",[].concat(...[["U","I won’t go|you come with me;She won’t pass|she studies;We can’t start|everyone is here;He won’t tell you|you ask him;You’ll get wet|you take an umbrella;The plant will die|you water it;I can’t help you|you explain the problem;They won’t come|you invite them;We’ll miss the bus|we hurry;The car won’t start|you fix the engine"],["C","Take a coat|it gets cold;I’ll bring a map|we get lost;Write it down|you forget;Take some money|you need a taxi;Leave early|there is traffic;Keep the receipt|you want to return it;Take your passport|they ask for ID;Bring a book|you get bored;Save the file|the computer crashes;Take a sandwich|you get hungry"],["L","You can borrow my book|you return it;I’ll go out|it doesn’t rain;You can stay here|you’re quiet;We’ll have the picnic|the weather is good;You can use my car|you drive carefully;I’ll lend you money|you pay me back;The children can play|they finish their homework;He can come|he behaves well;We’ll go by bike|it’s not too hot;You can have a dog|you walk it every day"],["O","Hurry up|we’ll miss the train;Study hard|you’ll fail the exam;Wear a coat|you’ll be cold;Be quiet|you’ll wake the baby;Leave now|you’ll be late;Eat something|you’ll feel hungry later;Save some money|you’ll have nothing left;Apologise to her|she’ll stay angry;Take your medicine|you won’t get better;Switch off the oven|there will be a fire"],["W","He likes tea|his wife prefers coffee;Anna loves winter|her sister loves summer;I live in the city|my parents live in the country;My brother is tall|I am quite short;Some people enjoy cooking|others hate it;She is very shy|her twin is very outgoing;Cars are fast|bikes are cheaper;Tom is always late|Mia is always early;In the north it rains a lot|in the south it is dry;The first film was great|the second was terrible"]].map(g=>sp(g[1]).map(x=>[g[0]].concat(x.split("|"))))),
 x=>{const[k,a,b]=x;return k=="U"?[`${a} ___ ${b}.`,"unless"]:k=="C"?[`${a} ___ ${b}.`,"in case"]:k=="L"?[`${a} ___ ${b}.`,"as long as|so long as|provided|providing"]:k=="O"?[`${a}, ___ ${b}.`,"otherwise"]:[`${a}, ___ ${b}. (contrast)`,"whereas|while"]}),
MC("ADVANCED VOCABULARY: choose the correct answer","reluctant:unwilling:s;vital:essential:s;ancient:very old:s;brief:short:s;abandon:leave behind:s;vague:unclear:s;obvious:clear:s;conceal:hide:s;prevent:stop:s;achieve:accomplish:s;occasionally:sometimes:s;adequate:enough:s;reliable:dependable:s;modest:humble:s;stubborn:obstinate:s;trivial:unimportant:s;fragile:delicate:s;genuine:real:s;hesitate:pause:s;inevitable:unavoidable:s;eager:keen:s;rapid:very fast:s;enormous:gigantic:s;tolerate:put up with:s;demand:insist on:s;increase:decrease:o;accept:reject:o;ancient:modern:o;generous:selfish:o;optimistic:pessimistic:o;permanent:temporary:o;encourage:discourage:o;visible:invisible:o;rare:common:o;expand:shrink:o;victory:defeat:o;include:exclude:o;success:failure:o;possible:impossible:o;polite:rude:o;advantage:disadvantage:o;strict:lenient:o;cheerful:miserable:o;complex:simple:o;major:minor:o;shallow:deep:o;shortage:surplus:o;arrival:departure:o;guilty:innocent:o;maximum:minimum:o",p=>p[2]=="o"?`The opposite of “${p[0]}” is ___.`:`Another word for “${p[0]}” is ___.`)
]},
C1:{name:"Advanced",c:[
F("INVERSION: complete the sentence with one word",B(`Never ___ I seen such a chaotic meeting.|have
Rarely ___ we come across a candidate with so much experience.|have|do
Not until midnight ___ the results announced.|were
Hardly had she sat down ___ the phone rang.|when|before
No sooner had we left ___ it began to pour.|than
Only after the audit ___ the scale of the problem become clear.|did
Under no circumstances ___ you share your password.|should|must
Not only ___ he arrive late, but he also forgot the slides.|did
Little ___ they know that the house was about to be sold.|did
Seldom ___ a first novel received such praise.|has
Only when I checked the receipt ___ I notice the mistake.|did
At no time ___ the passengers in any danger.|were
On no account ___ this door be left unlocked.|should|must|may
Nowhere ___ the contrast between rich and poor more obvious than here.|is
So ___ was the noise that nobody could hear the speaker.|great|loud
Such ___ the demand that tickets sold out within minutes.|was
Not a single word ___ she say during the whole journey.|did
Only by working together ___ we solve this crisis.|can|will|could
In no way ___ this excuse his behaviour.|does|can
Barely had the match started ___ the floodlights failed.|when|before
Not since 1990 ___ the river reached such a level.|has
Only then ___ I realise that I had been deceived.|did
Scarcely had he finished speaking ___ the protests began.|when|before
Never before ___ so many people had access to information.|have
Not for one moment ___ I believe he was guilty.|did
Only in an emergency ___ this handle be pulled.|should|may|must
No sooner ___ the plane taken off than a warning light came on.|had
Rarely ___ a politician admit to being wrong.|does|will
Not only is the plan expensive, ___ it is also impractical.|but
Only later ___ it emerge that the documents were forged.|did
Under no circumstances ___ visitors to feed the animals.|are
Little ___ I realise then how important that day would be.|did
Not until you have tried it ___ you understand how difficult it is.|will|do|can
Hardly ___ a day goes by without another price rise.|ever
Never in my life ___ I felt so embarrassed.|have
Only if the board agrees ___ the project go ahead.|will|can
Seldom ___ we been so impressed by a student’s work.|have
Nor ___ the company offered any compensation so far.|has
Neither ___ I approve of the decision, nor did my colleagues.|did
So quickly ___ the fire spread that the building could not be saved.|did`)),
F("MIXED CONDITIONALS: put the verb in brackets in the correct form",B(`If I ___ (study) medicine, I would be a doctor now.|had studied
If she had saved some money, she ___ (not / be) in debt today.|would not be|wouldn’t be
If he ___ (be) more careful by nature, he would not have lost the contract.|were|was
If we had left on time, we ___ (sit) on the beach right now.|would be sitting
If they ___ (not / cancel) the flight, we would be in Lisbon by now.|had not cancelled|hadn’t cancelled|had not canceled
If I spoke Arabic, I ___ (accept) the post they offered me last year.|would have accepted
If you had taken your medicine this morning, you ___ (not / feel) so ill now.|would not be feeling|wouldn’t be feeling|would not feel|wouldn’t feel
If she ___ (not / be) afraid of flying, she would have joined us in Japan.|were not|was not|weren’t|wasn’t
If he had not broken his leg last week, he ___ (play) in tomorrow’s final.|would be playing
If I ___ (grow up) by the sea, I would be a better swimmer.|had grown up
If the government had invested earlier, the trains ___ (not / be) so unreliable now.|would not be|wouldn’t be
If he ___ (listen) to advice, he would not be in this mess now.|had listened
If I were less busy, I ___ (help) you with the move yesterday.|would have helped|could have helped
If she hadn’t moved abroad, she ___ (still / work) with us today.|would still be working
If we ___ (install) the update, the system would not be so slow now.|had installed
If they were serious about the offer, they ___ (contact) us by now.|would have contacted
If I hadn’t stayed up so late, I ___ (not / be) exhausted now.|would not be|wouldn’t be
If you ___ (be) a better listener, you would have understood what she meant.|were|was
If the map had been accurate, we ___ (not / be) lost now.|would not be|wouldn’t be
If he ___ (not / inherit) that money, he would still be renting.|had not inherited|hadn’t inherited
If I knew anything about engines, I ___ (repair) it myself instead of calling a mechanic yesterday.|would have repaired|could have repaired
If she had accepted the promotion, she ___ (live) in Berlin now.|would be living
If the company ___ (not / waste) so much money, it would not be facing closure today.|had not wasted|hadn’t wasted
If I didn’t trust you, I ___ (not / lend) you my car last week.|would not have lent|wouldn’t have lent
If we had planted the tree ten years ago, it ___ (give) us shade by now.|would be giving
If he ___ (not / miss) so many classes, he would be graduating this summer.|had not missed|hadn’t missed
If she were really interested, she ___ (ask) more questions at the interview.|would have asked
If I ___ (remember) to charge my phone, I would not be borrowing yours.|had remembered
If the bridge had not collapsed, the village ___ (not / be) cut off today.|would not be|wouldn’t be
If you weren’t so stubborn, you ___ (apologise) days ago.|would have apologised|would have apologized
If he had followed the diet, he ___ (be) much healthier now.|would be
If I ___ (keep) the receipt, I could return this jacket.|had kept
If she ___ (not / be) such a talented negotiator, the talks would have failed.|were not|was not|weren’t|wasn’t
If they had hired more staff, we ___ (not / have to) work weekends now.|would not have to|wouldn’t have to
If it ___ (rain) last night, the ground would be wet.|had rained
If I were a morning person, I ___ (go) running with you yesterday.|would have gone
If he had invested wisely, he ___ (enjoy) a comfortable retirement now.|would be enjoying
If we ___ (not / sell) the flat, we would have somewhere to stay in town.|had not sold|hadn’t sold
If you had read the contract, you ___ (know) your rights now.|would know
If the vaccine ___ (not / be) discovered, millions of people would not be alive today.|had not been|hadn’t been`)),
F("PASSIVES and REPORTING STRUCTURES: put the verb in brackets in the correct form",B(`He is said ___ (live) somewhere in South America now.|to be living|to live
She is believed ___ (leave) the country last week.|to have left
The painting is thought ___ (paint) in the 1620s.|to have been painted
It ___ (report) that the two sides have reached a deal. (present)|is reported|is being reported
The suspect is known ___ (have) a previous conviction.|to have
The company is expected ___ (announce) job cuts tomorrow.|to announce
The fire is understood ___ (start) in the kitchen.|to have started
He was made ___ (apologise) in front of the whole class.|to apologise|to apologize
The files appear ___ (delete) before the police arrived.|to have been deleted
Nobody likes ___ (treat) like a child.|being treated|to be treated
She resented ___ (not / consult) before the decision was made.|not being consulted|not having been consulted
The minister is alleged ___ (accept) bribes while in office.|to have accepted
I had my car ___ (service) last week.|serviced
We are having the house ___ (repaint) next month.|repainted
He had his passport ___ (steal) on the train.|stolen
The new drug is claimed ___ (reduce) the risk by half.|to reduce
The meeting is rumoured ___ (cancel) yesterday.|to have been cancelled|to have been canceled
The ancient city is said ___ (destroy) by an earthquake.|to have been destroyed
The witness was seen ___ (leave) the building at nine.|to leave
The children are supposed ___ (sleep) at this hour.|to be sleeping
It is widely ___ (assume) that the economy will recover.|assumed
The proposal is currently ___ (consider) by the committee.|being considered
He denies ___ (give) any money by the firm.|being given|having been given
The road is due ___ (resurface) in the spring.|to be resurfaced
The manuscript is feared ___ (lose) in the flood.|to have been lost
You will get your results ___ (send) to you by email.|sent
The team is reported ___ (train) in secret for months before the race.|to have been training
The actor is thought ___ (earn) a fortune from his latest film.|to have earned
Applicants are requested ___ (submit) two references.|to submit
The suspect was found ___ (carry) a forged passport.|to be carrying
She got her brother ___ (fix) the computer.|to fix
I won’t have you ___ (speak) to me like that.|speaking
The building needs ___ (renovate) before anyone moves in.|renovating|to be renovated
He is considered ___ (be) the finest poet of his generation.|to be
The missing hikers are now presumed ___ (find) shelter in a cave.|to have found
The report remains ___ (publish).|to be published
The thieves are thought ___ (enter) through the roof.|to have entered
The patient is said ___ (recover) well at the moment.|to be recovering
The law is expected ___ (pass) by parliament next week.|to be passed
The documents had been tampered ___ before they reached us.|with`)),
F("VERB PATTERNS: put the verb in brackets in the correct form",B(`I regret ___ (not / visit) him before he moved away.|not visiting|not having visited
We regret ___ (inform) you that your application has been unsuccessful.|to inform
He stopped ___ (smoke) five years ago and feels much better.|smoking
On the way home we stopped ___ (buy) some bread.|to buy
I’ll never forget ___ (see) the Alps for the first time.|seeing
Don’t forget ___ (lock) the back door tonight.|to lock
She went on ___ (become) a leading scientist.|to become
He went on ___ (talk) for an hour although nobody was listening.|talking
I remember ___ (post) the letter; I can still picture the postbox.|posting|having posted
Please remember ___ (switch) off the lights when you leave.|to switch
The new job means ___ (get) up at five every day.|getting
I meant ___ (phone) you, but it slipped my mind.|to phone
Try ___ (restart) the router; that sometimes solves the problem.|restarting
She tried hard ___ (hide) her disappointment.|to hide
He admitted ___ (alter) the figures.|altering|having altered
They threatened ___ (take) the case to court.|to take
I object to ___ (treat) as if I were a suspect.|being treated
She is accustomed to ___ (work) under pressure.|working
He was the last person ___ (leave) the sinking ship.|to leave
It’s no use ___ (complain) about the weather.|complaining
There’s no point ___ (argue) with him.|arguing|in arguing
I’d rather you ___ (not / mention) this to anyone.|did not mention|didn’t mention
It’s high time the council ___ (do) something about the potholes.|did
He pretended ___ (not / hear) my question.|not to hear|not to have heard
She narrowly escaped ___ (hit) by a falling branch.|being hit
We can’t risk ___ (miss) the connection.|missing
I can’t help ___ (wonder) whether we made a mistake.|wondering
He deserves ___ (promote) after all his hard work.|to be promoted
The suspect recalled ___ (see) a red van outside the bank.|seeing|having seen
I look forward to ___ (hear) from you soon.|hearing
They put off ___ (make) a decision until the autumn.|making
She confessed to ___ (read) his private messages.|reading|having read
He is too proud ___ (ask) for help.|to ask
I would love ___ (see) her face when she opened the parcel, but I wasn’t there.|to have seen
We arrived only ___ (discover) that the show had been cancelled.|to discover
He was lucky enough ___ (choose) for the national team.|to be chosen
I’d prefer you ___ (not / smoke) in here.|did not smoke|didn’t smoke
She suggested that he ___ (see) a specialist.|should see|see|saw
Would you mind ___ (not / tap) your pen like that?|not tapping
The job involves ___ (deal) with difficult customers.|dealing`)),
F("PARTICIPLE CLAUSES: put the verb in brackets in the correct form",B(`___ (finish) the report, she went home.|having finished
___ (not / know) the city, we soon got lost.|not knowing
___ (build) in 1890, the hall needs constant repair.|built
___ (see) from the air, the fields look like a chessboard.|seen
___ (live) abroad for years, he found it hard to settle back home.|having lived
___ (walk) along the beach, I found an old bottle.|walking
___ (warn) about the storm, the fishermen stayed in the harbour.|having been warned|warned
The man ___ (sit) next to me on the train was a famous author.|sitting
The goods ___ (order) last week have not arrived yet.|ordered
___ (give) the choice, I would rather work from home.|given
___ (not / receive) a reply, he wrote again.|not having received|not receiving
___ (exhaust) by the climb, they fell asleep at once.|exhausted
___ (compare) with last year, sales have risen sharply.|compared
___ (judge) by his expression, he was not amused.|judging
___ (speak) as a parent, I find the proposal worrying.|speaking
___ (consider) his age, he runs remarkably fast.|considering
___ (write) in simple language, the guide is easy to follow.|written
Anyone ___ (wish) to attend should register by Friday.|wishing
The bridge ___ (connect) the two towns was closed for repairs.|connecting
___ (never / see) snow before, the children were thrilled.|never having seen|having never seen
___ (take) by surprise, she could not think of an answer.|taken
___ (realise) that he had no money, he left the queue.|realising|realizing|having realised|having realized
___ (leave) unattended, the pan soon caught fire.|left
The vegetables ___ (grow) here are sold at the local market.|grown
___ (all / go) well, we should finish by June.|all going
___ (weather / permit), the ceremony will be held outdoors.|weather permitting
___ (be) a vegetarian, she ordered the mushroom pie.|being
___ (reject) by five publishers, the novel finally appeared in 2019.|having been rejected|rejected
He sat by the window, ___ (stare) at the rain.|staring
The thieves escaped, ___ (leave) no trace.|leaving
___ (not / wish) to offend anyone, he kept his opinion to himself.|not wishing
___ (face) with rising costs, many shops have closed.|faced
The lorry overturned, ___ (spill) its load across the road.|spilling
___ (translate) into forty languages, the book is known worldwide.|translated|having been translated
___ (hear) the news, he immediately rang his sister.|on hearing|hearing|having heard
The students ___ (take) the exam must arrive early.|taking
Once ___ (open), the jar should be kept in the fridge.|opened
While ___ (wait) for the bus, I read the whole article.|waiting
If ___ (ask), I would be happy to speak at the event.|asked
Although ___ (tire), she agreed to stay and help.|tired`)),
F("PREPOSITIONS after verbs, nouns and adjectives: write the missing word",B(`The success of the event depends largely ___ the weather.|on|upon
She has a remarkable aptitude ___ languages.|for
He was accused ___ leaking confidential information.|of
The new rules are not compatible ___ the old system.|with
Residents are strongly opposed ___ the new airport.|to
The report sheds light ___ the causes of the crisis.|on
His argument is based ___ a false assumption.|on|upon
I take great pride ___ my work.|in
She is well aware ___ the risks involved.|of
The company was fined for failing to comply ___ safety standards.|with
We must take these figures ___ account.|into
He has no regard ___ other people’s feelings.|for
The museum is devoted ___ the history of flight.|to
They were deprived ___ sleep for two days.|of
The study draws attention ___ a neglected problem.|to
She insisted ___ paying for the meal.|on|upon
The scheme is intended ___ first-time buyers.|for
He is notorious ___ arriving late.|for
There has been a sharp decline ___ the number of bees.|in
I have every confidence ___ her ability.|in
The region is rich ___ natural resources.|in
The manager is responsible ___ a team of twelve.|for
Her views are at odds ___ official policy.|with
The committee consists ___ nine members.|of
He was acquitted ___ all charges.|of
This medicine is effective ___ most types of pain.|against|for
The policy has had a profound impact ___ rural communities.|on|upon
She succeeded ___ persuading the board.|in
He is not capable ___ such cruelty.|of
They congratulated us ___ our engagement.|on|upon`)),
F("PHRASAL VERBS: write the missing particle",B(`The meeting was called ___ because the chair was ill.|off
I can’t put ___ with this noise any longer.|up
The government plans to crack ___ on tax evasion.|down
She comes ___ as rather cold, but she is actually very kind.|across|over
We have run up ___ an unexpected problem.|against
He fell ___ with his brother over money and they haven’t spoken since.|out
The talks broke ___ after only two days.|down
It took him months to get ___ the shock.|over
Let’s not rule ___ the possibility of an accident.|out
The new measures will be phased ___ gradually over five years.|in
I was completely taken ___ by his charming manner and believed every word.|in
She has taken ___ a lot of extra work recently.|on
The firm was forced to lay ___ two hundred workers.|off
He never lived up ___ his parents’ expectations.|to
We need to cut down ___ unnecessary spending.|on
The plan fell ___ because no one would fund it.|through
I’ll look ___ the matter and get back to you.|into
Sales have levelled ___ after months of rapid growth.|off|out
The speaker dwelt far too long ___ minor details.|on|upon
Can you fill me ___ on what I missed?|in
The council has drawn ___ a new set of guidelines.|up
Her story doesn’t add ___; something is missing.|up
He backed ___ of the deal at the last moment.|out
The smell of the sea brought ___ memories of my childhood.|back
We’ll have to make ___ with the old equipment for now.|do
The old custom is slowly dying ___.|out
She stood ___ for her colleague while he was on leave.|in
I can’t make ___ what this word says.|out
The company is gearing ___ for the busy season.|up
Don’t let anyone talk you ___ signing something you don’t understand.|into`)),
F("WORD FORMATION: change the word in brackets so that it fits the sentence",B(`The ___ of the factory led to hundreds of job losses. (close)|closure
Her ___ to detail is what makes her so good at the job. (attentive)|attention|attentiveness
The results were ___ disappointing. (deep)|deeply
We must not underestimate the ___ of the task. (complex)|complexity
The witness’s account was full of ___. (consistent, opposite)|inconsistencies
He has a ___ to exaggerate. (tend)|tendency
The drug is ___ available without a prescription. (wide)|widely
Their ___ to compromise delayed the agreement. (willing, opposite)|unwillingness
The ___ of the old quarter took over a decade. (restore)|restoration
It was an ___ journey through the mountains. (forget)|unforgettable
The scheme has proved highly ___. (benefit)|beneficial
She spoke with such ___ that everyone believed her. (convince)|conviction
The new law led to widespread ___. (satisfy, opposite)|dissatisfaction
Regular ___ of the equipment is essential. (maintain)|maintenance
His behaviour was utterly ___. (excuse, opposite)|inexcusable
The ___ of water in the region is a serious concern. (scarce)|scarcity
They offered a ___ explanation that fooled nobody. (hardly possible: plausible, opposite)|implausible
The rise in prices was entirely ___. (predict)|predictable
We were struck by the ___ of the local people. (generous)|generosity
The committee gave its ___ to the plan. (approve)|approval
Pollution poses a ___ to public health. (threaten)|threat
The instructions were ___ worded. (ambiguity)|ambiguously
He was praised for his ___ in the face of danger. (courageous)|courage
The ___ of the internet has transformed journalism. (emerge)|emergence
It would be ___ to sign without reading the terms. (wise, opposite)|unwise
Her ___ as a writer grew steadily. (repute)|reputation
The museum has made a major new ___. (acquire)|acquisition
There is a ___ shortage of nurses. (persist)|persistent
The two accounts differ ___. (significant)|significantly
The charity relies on the ___ of volunteers. (commit)|commitment`)),
F("COLLOCATIONS: write the missing verb (the first letter is given)",B(`Nobody ___ (p…) any attention to the warning signs.|paid
The researchers ___ (c…) a survey of two thousand households.|conducted|carried out
We should ___ (t…) advantage of the good weather.|take
His remarks ___ (c…) considerable offence.|caused
She ___ (m…) a strong impression on the interview panel.|made
The two leaders ___ (r…) an agreement after long talks.|reached
The firm ___ (s…) heavy losses last year.|suffered|sustained
I’d like to ___ (r…) a concern about the timetable.|raise
The new evidence ___ (c…) doubt on his story.|casts
He refused to ___ (b…) responsibility for the error.|bear
The film ___ (m…) with a mixed reception.|met
They ___ (l…) the blame on the previous manager.|laid
We need to ___ (d…) a distinction between the two cases.|draw
The speech ___ (p…) the way for reform.|paved
She ___ (h…) a grudge against her former boss.|holds|held|harbours|harbors
The charity ___ (p…) a vital role in the community.|plays
It is time to ___ (s…) the record straight.|set
His resignation ___ (s…) a wave of speculation.|sparked
The scheme ___ (g…) rise to a number of problems.|gave|gives
We must ___ (c…) to terms with the loss.|come
The report ___ (c…) to the conclusion that changes are needed.|comes|came
She ___ (b…) the silence by asking a question.|broke
The company hopes to ___ (g…) a foothold in the Asian market.|gain
I ___ (t…) it for granted that you had been invited.|took
The accident ___ (b…) to light serious failings.|brought
Heavy snow ___ (b…) traffic to a standstill.|brought
He ___ (l…) his temper and stormed out.|lost
The findings ___ (l…) support to our theory.|lend
The government is under pressure to ___ (t…) action.|take
She ___ (s…) an example for the rest of the team.|set`)),
MC("ADVANCED VOCABULARY: choose the word or phrase closest in meaning","reluctant to commit:noncommittal:s;thorough:meticulous:s;widespread:prevalent:s;harmful:detrimental:s;obvious:blatant:s;lessen:mitigate:s;worsen:exacerbate:s;generous:magnanimous:s;temporary:transient:s;talkative:garrulous:s;stubborn:intransigent:s;careful with money:frugal:s;hard to find:elusive:s;praise highly:extol:s;criticise severely:castigate:s;clear and well expressed:lucid:s;extremely important:paramount:s;lacking experience:naive:s;make something seem less important:downplay:s;impossible to stop:relentless:s;doubtful:sceptical:s;calm in a crisis:composed:s;short and clear:succinct:s;support with evidence:substantiate:s;give up a claim:relinquish:s;very surprising:astounding:s;open to more than one meaning:ambiguous:s;likely to change suddenly:volatile:s;done in secret:surreptitious:s;able to recover quickly:resilient:s;happening at the same time:concurrent:s;having little money:impoverished:s;ask urgently:implore:s;cause to happen:precipitate:s",p=>`Which word is closest in meaning to “${p[0]}”?`)
]},
C2:{name:"Proficiency",c:[
F("SUBJUNCTIVE and FORMAL STRUCTURES: put the verb in brackets in the correct form",B(`The board insists that he ___ (be) present at the hearing.|be|should be
It is essential that every applicant ___ (submit) the form in person.|submit|should submit
I suggest she ___ (not / reply) until she has calmed down.|not reply|should not reply|shouldn’t reply
If need ___ (be), we can postpone the launch.|be
___ (be) that as it may, the deadline still stands.|be
The doctor recommended that he ___ (rest) for a month.|rest|should rest
The committee demanded that the figures ___ (publish) in full.|be published|should be published
It is vital that the public ___ (inform) without delay.|be informed|should be informed
Far ___ it from me to tell you how to run your business.|be
So ___ (be) it: if they will not negotiate, we will go to court.|be
Come what ___ (may), I shall keep my promise.|may
Long ___ (live) the spirit of free enquiry!|live
God ___ (forbid) that anything should happen to them.|forbid
Suffice it ___ (say) that the evening did not go as planned.|to say
The terms require that the tenant ___ (give) two months’ notice.|give|should give
It is only fitting that she ___ (receive) the award.|receive|should receive
I’d sooner you ___ (not / bring) the matter up at dinner.|did not bring|didn’t bring
It’s about time they ___ (take) the complaint seriously.|took
He talks as though he ___ (own) the place, which he certainly does not.|owned
Would that I ___ (know) then what I know now!|had known
If only she ___ (not / sign) that wretched contract last year!|had not signed|hadn’t signed
I would just as soon you ___ (stay) out of this.|stayed
Suppose he ___ (refuse) to cooperate; what would we do then?|refused|were to refuse|should refuse
It was proposed that the meeting ___ (adjourn) until Monday.|be adjourned|should be adjourned|adjourn
The regulations stipulate that no member ___ (vote) twice.|vote|should vote|may vote|shall vote
Lest anyone ___ (be) in any doubt, the offer is final.|be|should be
He crept out lest he ___ (wake) the baby.|should wake|wake|might wake
She urged that the inquiry ___ (reopen).|be reopened|should be reopened
It is imperative that he ___ (not / learn) of this.|not learn|should not learn|shouldn’t learn
I move that the motion ___ (put) to a vote.|be put
The contract specifies that payment ___ (make) within thirty days.|be made|shall be made|must be made|should be made
Be it ever so humble, there ___ (be) no place like home.|is
Were it not for the grant, the lab ___ (close) by now.|would have closed|would have had to close
She behaves as if she ___ (be) the only one with any sense.|were|was
We ask that visitors ___ (refrain) from using flash.|refrain
It is desirable that each case ___ (judge) on its merits.|be judged|should be judged
The judge ordered that the child ___ (return) to her mother.|be returned|should be returned
Far better that he ___ (hear) it from us than from a stranger.|hear|should hear
His one condition was that his name ___ (not / mention).|not be mentioned|should not be mentioned|shouldn’t be mentioned
I wish you ___ (stop) interrupting; it is driving me mad.|would stop`)),
F("INVERSION, EMPHASIS and FIXED STRUCTURES: write one word",B(`___ I known the facts, I would have voted differently.|had
___ he to resign, the government would be in serious trouble.|were
___ you require any assistance, please ring the bell.|should
___ it not for your help, I would still be struggling.|were
So convincing ___ his performance that several viewers phoned the police.|was
Such ___ his anger that he could barely speak.|was
Try ___ she might, she could not open the chest.|as|though
Strange ___ it may seem, I have never seen the film.|as|though
Much ___ I admire her, I cannot agree with her on this.|as|though
Gone ___ the days when a single salary could support a family.|are
Not a word ___ he utter in his own defence.|did
Only by chance ___ we come across the original letter.|did
___ it not been for the storm, we would have arrived on time.|had
It was ___ until the lights came on that I saw who it was.|not
It is the uncertainty ___ I find hardest to bear.|that|which
What I object ___ is being told half the story.|to
All ___ I ask is a fair hearing.|that
The reason ___ she left remains a mystery.|why|that
It was to her sister ___ she turned in her hour of need.|that
No matter ___ hard he tried, the knot would not come undone.|how
___ be it from me to criticise, but the soup is cold.|far
On ___ account are you to leave the premises.|no
Not ___ a single apology was offered.|once
Nothing if ___ thorough, she checked every figure twice.|not
Had they but ___ (know), they would never have set out.|known
Little ___ he suspect that his every move was being recorded.|did
___ should the alarm sound, proceed to the nearest exit.|if
Rarely, if ___, have I encountered such generosity.|ever
Few, if ___, of the original members are still alive.|any
There is little, if ___, evidence to support the claim.|any
___ for his quick thinking, the child might have drowned.|but
___ it to rain, the fete would be moved indoors.|were
___ as it may sound, I enjoy filling in forms.|odd|strange|absurd
It is not so ___ a setback as an opportunity.|much
He did not so much ___ apologise for the delay.|as
No ___ had she hung up than the phone rang again.|sooner
It was not ___ I read the minutes that I understood.|until|till
___ only had I locked myself out, but my phone was dead.|not
Not until much later ___ the significance of the remark become clear.|did
So be it; ___ will be will be.|what`)),
F("IDIOMS: complete the idiom (the first letter is given)",B(`It’s just a storm in a ___ (t…); by Friday everyone will have forgotten it.|teacup
He really let the cat out of the ___ (b…) about the surprise party.|bag
We’re all in the same ___ (b…), so there is no point blaming each other.|boat
I’m afraid you’ve got the wrong end of the ___ (s…).|stick
She takes everything he says with a pinch of ___ (s…).|salt
The new rule was the last ___ (s…), and he resigned.|straw
Let’s not beat about the ___ (b…): the project has failed.|bush
His remarks added fuel to the ___ (f…).|fire|flames
I was over the ___ (m…) when I heard I had passed.|moon
We’ll cross that ___ (b…) when we come to it.|bridge
She has a lot on her ___ (p…) at the moment.|plate
He was caught red-___ (h…) taking money from the till.|handed
That exam was a piece of ___ (c…).|cake
Buying that car cost me an arm and a ___ (l…).|leg
You’ve hit the nail on the ___ (h…).|head
I’m feeling a bit under the ___ (w…) today.|weather
They decided to bury the ___ (h…) after years of feuding.|hatchet
The manager gave us the green ___ (l…) to proceed.|light
He tends to sit on the ___ (f…) whenever there is a disagreement.|fence
Her comments really rubbed me up the wrong ___ (w…).|way
We only meet once in a blue ___ (m…).|moon
It’s high time you turned over a new ___ (l…).|leaf
The estimate was a shot in the ___ (d…).|dark
I’ll have to sleep ___ (o…) it before I decide.|on
He went out on a ___ (l…) to defend his colleague.|limb
The scandal is only the tip of the ___ (i…).|iceberg
She passed her driving test with flying ___ (c…).|colours|colors
Don’t count your ___ (c…) before they hatch.|chickens
I smell a ___ (r…): the offer is too good to be true.|rat
He’s been burning the candle at both ___ (e…).|ends
The two brothers are like chalk and ___ (c…).|cheese
They were left high and ___ (d…) when the company folded.|dry
You can’t have your cake and ___ (e…) it.|eat
When it comes to gardening, she has green ___ (f…).|fingers
I’ve got a bone to ___ (p…) with you.|pick
He is always blowing his own ___ (t…).|trumpet
The news came completely out of the ___ (b…).|blue
We had to pull out all the ___ (s…) to finish in time.|stops
Stop splitting ___ (h…) and look at the main issue.|hairs
She kept a straight ___ (f…) throughout the whole story.|face`)),
F("FIXED EXPRESSIONS: write one word",B(`Be that as it ___, we cannot ignore the complaints.|may
He is, to all intents and ___, the head of the firm.|purposes
She resigned, and not before ___.|time
The plan is fine as far as it ___.|goes
I did it for the ___ of peace and quiet.|sake
The results were, by and ___, encouraging.|large
He was conspicuous by his ___.|absence
All things ___, it was a successful year.|considered
I can’t make head or ___ of these instructions.|tail
The building is ___ and away the tallest in the region.|far
She took it upon ___ to reorganise the archive.|herself
The news could not have come at a ___ time.|worse|better
There is more to this than meets the ___.|eye
The offer is valid for the time ___.|being
He was, if anything, ___ modest about his achievements.|too|overly
We have nothing to go on, so ___ speak.|to
The negotiations are still very much up in the ___.|air
I’ll stand by you through thick and ___.|thin
The company is, in ___ but name, bankrupt.|all
She had no sooner arrived ___ she was asked to leave again.|than
Far from ___ discouraged, he redoubled his efforts.|being
It goes without ___ that all data will be kept confidential.|saying
He spoke at length, much to the ___ of those waiting for lunch.|annoyance|irritation|dismay
To say the ___, the service left something to be desired.|least
Come rain or ___, the postman never missed a day.|shine
The idea is all very well in ___, but it would never work in practice.|theory|principle
She is not ___ to be trifled with.|one|someone
I was at a ___ to explain what had happened.|loss
The evidence is circumstantial at ___.|best
He did it of his own free ___.|will
For all I ___, they may have left the country.|know
The decision rests ___ with the director.|solely|entirely
By the same ___, we should not dismiss the critics.|token
His explanation leaves much to be ___.|desired
The two proposals are on a ___ footing.|equal
She has, ___ and simple, been treated unfairly.|pure
I’ll do it, on ___ that you help me afterwards.|condition
He lives from hand to ___.|mouth
It was touch and ___ whether the patient would survive.|go
In the ___ of things, a short delay hardly matters.|scheme`)),
F("COMPLEX VERB FORMS: put the verb in brackets in the correct form",B(`She seems ___ (lose) interest in the project months ago.|to have lost
I would hate ___ (think) that we had offended them.|to think
He claims ___ (follow) by a stranger for weeks before he reported it.|to have been followed
By next June, engineers ___ (work) on the tunnel for three years. (future perfect continuous)|will have been working
By the time you read this, I ___ (leave) the country. (future perfect)|will have left
He ___ (not / trouble) himself; we had already made other arrangements. (modal: need)|need not have troubled|needn’t have troubled
I ___ (like) to have been consulted before the decision. (would)|would have liked|’d have liked
The letter ___ (must / deliver) while we were out. (past deduction, passive)|must have been delivered
She objects to ___ (make) to wait. (passive gerund)|being made
He was fortunate not ___ (injure) more seriously.|to have been injured|to be injured
The suspects are believed ___ (plan) the raid for months before they struck.|to have been planning
I resent ___ (accuse) of something I did not do.|being accused|having been accused
She ___ (can / tell) us earlier; why keep it a secret? (past criticism)|could have told|might have told
No one ___ (dare) contradict him in those days. (past of “dare”)|dared|dared to
You ___ (ought / not / say) that to her last night.|ought not to have said|oughtn’t to have said
The work ___ (should / finish) weeks ago. (passive)|should have been finished
Having ___ (refuse) entry twice, he gave up.|been refused
I was to ___ (meet) her at noon, but she never appeared.|have met
He is the only member ___ (ever / expel) from the club.|ever to have been expelled|to have ever been expelled
The house appeared ___ (not / live) in for years.|not to have been lived
She must ___ (work) all night; the report is finished. (continuous)|have been working
They ___ (will / arrive) by now; let’s phone the hotel. (assumption)|will have arrived
I remember my grandmother ___ (tell) us that story.|telling
The minister was to ___ (deliver) the speech, but he fell ill.|have delivered
We would sooner ___ (walk) than pay that fare.|walk|have walked
Rather than ___ (wait) for a reply, she went round in person.|wait|waiting
He did nothing but ___ (complain) all evening.|complain
There is no ___ (deny) that the policy has failed.|denying
I can’t see the committee ___ (approve) such a sum.|approving
It was unwise of you ___ (lend) him the money.|to lend|to have lent
She left the room without so much as ___ (say) goodbye.|saying
The manuscript is thought ___ (copy) by hand several times.|to have been copied
He would have preferred ___ (not / photograph).|not to be photographed|not to have been photographed
We are bound ___ (notice) the change sooner or later.|to notice
The talks are unlikely ___ (resolve) before winter.|to be resolved
I’d have thought he ___ (know) better at his age. (would)|would have known|would know
The roof wants ___ (repair).|repairing
She was heard ___ (mutter) something about revenge.|to mutter|muttering
Little did they know they ___ (watch) all along.|were being watched|had been watched|had been being watched
It’s a pity you ___ (not / can) stay longer yesterday.|couldn’t|could not`)),
F("COLLOCATIONS: write the missing verb (the first letter is given)",B(`The news ___ (w…) havoc with our travel plans.|wreaked
His claims do not ___ (s…) up to scrutiny.|stand
She ___ (h…) down the job without a second thought.|turned
The government has ___ (b…) to public pressure.|bowed
The revelation ___ (d…) a severe blow to his reputation.|dealt
He ___ (b…) a striking resemblance to his grandfather.|bears
The proposal ___ (f…) on deaf ears.|fell
They ___ (w…) a fierce campaign against the plan.|waged
We must ___ (g…) the nettle and cut costs.|grasp
The new evidence ___ (p…) holes in his theory.|picks|picked|pokes|poked
She ___ (c…) favour with her superiors at every opportunity.|curries
His arrogance ___ (c…) him many friends.|cost|costs
The company ___ (f…) foul of the regulations.|fell
He ___ (h…) out an olive branch to his rivals.|held
The scandal ___ (s…) shockwaves through the industry.|sent
I ___ (h…) no illusions about the task ahead.|harbour|harbor|have|hold
The judge ___ (u…) the original verdict.|upheld
The two accounts do not ___ (t…) with each other.|tally
Her speech ___ (s…) a chord with young voters.|struck
The firm has ___ (c…) a niche for itself.|carved
We cannot ___ (c…) such behaviour.|condone|countenance
The drought has ___ (t…) its toll on the harvest.|taken
He ___ (l…) no stone unturned in his search.|left
The minister ___ (s…) the question and changed the subject.|sidestepped
Public confidence has been ___ (s…) to the core.|shaken
The plan ___ (h…) on whether the bank will lend.|hinges
She ___ (r…) to the occasion magnificently.|rose
The report ___ (m…) no bones about the failures.|makes|made
The talks have ___ (r…) an impasse.|reached
They ___ (p…) scorn on the idea.|poured`)),
F("PHRASAL VERBS: write the missing particle",B(`I won’t stand ___ such insolence.|for
He has come in ___ a great deal of criticism.|for
You can’t get away ___ treating people like that.|with
The illness can be put down ___ stress.|to
She comes up ___ the most ingenious excuses.|with
This is a serious matter, so please don’t try to play it ___.|down
The author sets ___ to challenge received wisdom.|out
His story doesn’t square ___ the facts.|with
They have been stringing us ___ for months with false promises.|along
The firm was bought ___ by a foreign rival.|out|up
I’d rather not be drawn ___ a discussion of my private life.|into
The new tax will eat ___ our savings.|into
The minister tried to explain ___ the discrepancy.|away
We’ll just have to tide them ___ until payday.|over
The fever had not yet worn ___.|off
Profits have been creamed ___ by middlemen.|off
She fobbed me ___ with a vague excuse.|off
He is apt to fly ___ the handle.|off
The two ideas tie ___ with her earlier work.|in
The evidence points ___ a single conclusion.|to|towards|toward
Don’t take it ___ on me just because you’ve had a bad day.|out
I never took him ___ a gambler.|for
The plan was shot ___ by the board.|down
We must not lose sight ___ our original aim.|of
His career petered ___ after that one success.|out
They played ___ his fear of failure to persuade him.|on|upon
The house has been done ___ beautifully.|up
She saw ___ his charm at once and was not fooled.|through
The whole affair was hushed ___.|up
I’m not cut out ___ office life.|for`)),
F("WORD FORMATION: change the word in brackets so that it fits the sentence",B(`The ___ of the evidence left the jury in no doubt. (weigh)|weight
The ___ of the claim was obvious to everyone. (preposterous)|preposterousness
She has an almost ___ memory for faces. (fail)|unfailing|infallible
The ___ of the two events was pure chance. (coincide)|coincidence
He was guilty of a serious ___ of judgement. (err)|error
The ___ of the ancient script took decades. (decipher)|decipherment|deciphering
Their ___ to the cause has never wavered. (devote)|devotion
The policy was applied quite ___. (discriminate, opposite: adverb)|indiscriminately
She accepted the news with remarkable ___. (equanimous)|equanimity
The figures are ___ low. (deceive)|deceptively
His ___ made him impossible to work with. (arrogant)|arrogance
The damage to the fresco is ___. (repair, opposite)|irreparable
The ___ of the law has been widely criticised. (enforce)|enforcement
He spoke with disarming ___. (candid)|candour|candor
The merger was ___ from a commercial point of view. (advantage)|advantageous
The ___ of her argument is hard to fault. (cohere)|coherence
It was an act of astonishing ___. (selfless)|selflessness
The two theories are mutually ___. (exclude)|exclusive
The ___ of the witness was called into question. (credible)|credibility
The delay was ___ long. (excuse, opposite)|inexcusably
His success is ___ to hard work. (attribute, adjective)|attributable
The ___ of the species is now a real possibility. (extinct)|extinction
She is ___ in her attention to detail. (compromise, opposite + -ing)|uncompromising
The ___ of the coastline continues year after year. (erode)|erosion
He showed complete ___ to their suffering. (indifferent)|indifference
The scheme is commercially ___. (viability)|viable
Her ___ of the facts was deliberately misleading. (represent, wrongly)|misrepresentation
The request was met with ___ silence. (stone)|stony
The task proved ___ difficult. (surmount, opposite)|insurmountably
The ___ of his words only became clear later. (significant)|significance`)),
F("PREPOSITIONAL PHRASES: write the missing word",B(`The meeting was postponed ___ account of the strike.|on
He is, ___ all accounts, a difficult man to please.|by|from
___ the face of it, the offer seems generous.|on
She acted entirely ___ good faith.|in
The museum is closed ___ further notice.|until|till
___ no circumstances should you intervene.|under|in
The cuts were made at the expense ___ quality.|of
___ retrospect, we should have seen it coming.|in
The decision is ___ keeping with our principles.|in
He was appointed ___ the strength of his references.|on
The bridge is ___ grave danger of collapsing.|in
___ all intents and purposes, the war was over.|to|for
She spoke ___ behalf of the residents.|on
The offer is subject ___ approval.|to
___ a whole, the reforms have been welcomed.|as|on
The plan was abandoned in the light ___ new findings.|of
He is ___ and large a fair employer.|by
The goods were sold ___ a considerable loss.|at
___ no time did she ask for our opinion.|at
The exhibition is ___ view until May.|on
They won ___ a narrow margin.|by
I know the poem ___ heart.|by
The changes will take effect ___ due course.|in
The fault lies ___ neither side.|with|on
___ the best of my knowledge, the figures are accurate.|to
He did it out ___ sheer spite.|of
The talks ended ___ deadlock.|in
The vehicle was travelling ___ full speed.|at
She was chosen ___ preference to more senior staff.|in
We are ___ a loss to understand the delay.|at`)),
MC("PROFICIENCY VOCABULARY: choose the word or phrase closest in meaning","lasting a very short time:ephemeral:s;found everywhere:ubiquitous:s;excessively flattering:obsequious:s;deliberately vague:equivocal:s;extremely careful about detail:fastidious:s;unwilling to spend:parsimonious:s;full of energy and enthusiasm:ebullient:s;make a bad situation less severe:ameliorate:s;speak strongly against:inveigh:s;cunning and deceitful:duplicitous:s;sad and thoughtful:wistful:s;using very few words:laconic:s;hard to understand:abstruse:s;showing no remorse:unrepentant:s;pretend ignorance:dissemble:s;a mild word for something unpleasant:euphemism:s;a feeling of deep unease:disquiet:s;likely to cause argument:contentious:s;done without enthusiasm:perfunctory:s;boldly disrespectful:impudent:s;generally accepted but unoriginal:hackneyed:s;greatly reduce in value:debase:s;officially cancel a law:repeal:s;appearing true but actually false:specious:s;easily persuaded:pliable:s;to avoid answering directly:prevaricate:s;a strong natural liking:predilection:s;extremely harmful:pernicious:s;calm and untroubled:sanguine:s;sudden and unpredictable:capricious:s;to put an end to rumours:quash:s;excessive pride:hubris:s",p=>`Which word is closest in meaning to “${p[0]}”?`)
]}
};
function pool(c,seed){const r=rng(seed);let it=c.l?shuf(c.l,r).map(x=>c.f(x,r)):shuf(c.g(r),r);
 const n=it.length;for(let k=0;it.length<50;k++)it.push(it[k%n]);return it}
const CP={};
const CH="FILL THE TEXT (any words): write the missing word in each gap. Verbs, prepositions, articles… (5 points)";
const RH="READING: read the text, then choose the correct answer";
const CZ={
A1:[
"My name [[is::am|are|be]] Anna. I [[am::is|are|be]] twelve years old. I live [[in::on|at|to]] a small town. I have [[a::an|two|some]] brother and a sister. We all [[like::likes|liking|to like]] (like) pizza.",
"It [[is::am|are|be]] Monday morning. Tom [[gets up::get up|getting up|to get up]] (get up) at seven. He [[has::have|having|to have]] (have) breakfast in the kitchen. Then he [[goes::go|going|to go]] (go) to school [[by::on|in|with]] bus.",
"This is my room. It [[is::am|are|be]] small but nice. There [[are::is|am|be]] two chairs and a table. The cat is [[on::at|to|of]] the table. From my window I [[can::cans|am|does]] see a big tree. The tree [[is::am|are|be]] green.",
"Today is Saturday. We [[are::is|am|be]] at the park. The sun [[is shining::are shining|shine|shining]] (shine). My dad [[is playing::are playing|play|playing]] (play) football with my brother. My mum [[is reading::are reading|read|reading]] (read) a book. I [[am eating::is eating|eat|eating]] (eat) an ice cream.",
"Last Sunday, my family [[visited::visit|visits|visiting]] (visit) my grandma. We [[went::go|goes|going]] (go) by car. She [[made::make|makes|making]] (make) a big cake. We [[ate::eat|eats|eating]] (eat) it in the garden. Then we [[watched::watch|watches|watching]] (watch) a film.",
"I have a dog. [[His::He|Him|He’s]] name is Max. He [[has::have|having|to have]] (have) big brown eyes. Max [[can::cans|is|does]] run very fast. He [[likes::like|liking|to like]] (like) playing [[in::of|to|from]] the park.",
"I live [[in::on|of|to]] London. My school [[is::am|are|be]] near my house. I [[walk::walks|walking|to walk]] (walk) to school every day. My friends [[are::is|am|be]] very nice. We [[play::plays|playing|to play]] (play) football after school.",
"Yesterday I [[was::am|were|be]] very tired. I [[went::go|goes|going]] (go) to bed at nine. I [[slept::sleep|sleeps|sleeping]] (sleep) for ten hours. This morning I [[had::have|has|having]] (have) a big breakfast. Now I [[am::is|are|be]] happy.",
"My mother [[is::am|are|be]] a doctor. She [[works::work|working|to work]] (work) in a hospital. She [[helps::help|helping|to help]] (help) sick people. My father [[is::am|are|be]] a teacher. He [[teaches::teach|teaching|to teach]] (teach) English.",
"I like animals. The zoo [[is::am|are|be]] open every day. There [[are::is|am|be]] many animals there. I [[can::cans|am|does]] see a big elephant there. It [[has::have|having|to have]] (have) a long nose. Monkeys [[climb::climbs|climbing|to climb]] (climb) trees."],
A2:[
"Last summer, we [[went::go|have gone|going]] (go) to Spain. The weather [[was::were|be|being]] hot and sunny. We stayed [[in::of|to|from]] a small hotel [[near::of|from|to]] the beach. It was the [[best::good|better|goodest]] (good) holiday ever.",
"I have [[lived::live|living|lives]] (live) in this city for ten years. There [[are::is|am|be]] many parks, but there aren’t [[any::some|a|an]] beaches. It is [[bigger::big|biggest|more big]] (big) than my old town. I [[have never been::has never been|have never be|am never been]] (never / be) to Paris.",
"Yesterday I [[was watching::were watching|watching|was watch]] (watch) TV when the phone [[rang::ring|rung|ringing]] (ring). It [[was::were|be|being]] my best friend. She [[wanted::want|wanting|to want]] (want) to go shopping. I [[said::say|saying|to say]] (say) yes.",
"My doctor says I [[should::mustn’t|shouldn’t|don’t have to]] (advice) sleep eight hours. I [[mustn’t::must|don’t have to|shall]] (forbidden) smoke. I [[don’t have to::mustn’t|must|shall]] (not necessary) go to the gym, but I should walk every day. If I [[follow::will follow|followed|following]] (follow) this advice, I [[will feel::would feel|felt|feeling]] (feel) better.",
"Tom is [[going to::going|will to|go to]] (plan) have a party on Saturday. He has [[already::yet|ever|ago]] bought some food, but he hasn’t bought [[any::some|a|an]] drinks [[yet::already|just|ago]]. He thinks his friends [[will::are|have|do]] (opinion) bring some.",
"A: How [[much::many|long|old]] does this jacket cost? B: Twenty euros. A: That’s [[cheaper::cheap|cheapest|more cheap]] (cheap) than the other one. How [[many::much|long|old]] colours do you have? B: Two. We have [[some::any|a|an]] blue ones and some black ones. A: Can I [[try::to try|trying|tried]] (try) one on?",
"Mia [[has::have|is|does]] a small flat [[in::of|to|from]] the city centre. She [[has lived::have lived|is living|lives]] (live) there [[since::for|from|during]] 2020. Every morning she [[walks::walk|walking|to walk]] (walk) to work.",
"We [[arrived::arrive|arriving|have arrived]] (arrive) at the airport at six o’clock. The plane [[was::were|be|being]] late, so we [[waited::wait|waiting|waits]] (wait) for two hours. I was bored, [[so::because|but|or]] I read a magazine. Finally, we [[got::get|getting|gets]] (get) on the plane.",
"My sister is [[taller::tall|tallest|more tall]] (tall) than me, but I am [[older::old|oldest|more old]] (old). She is the [[most::more|much|very]] popular girl in her class because she [[is::am|are|be]] very kind. She [[can::cans|is|has]] speak three languages.",
"Last night, I [[had::have|has|having]] (have) a strange dream. I [[was walking::were walking|walking|was walk]] (walk) in a forest when I [[saw::see|seen|seeing]] (see) a big bear. I [[wasn’t::weren’t|am not|didn’t]] afraid. I [[said::say|saying|to say]] (say) hello and it smiled."],
B1:[
"When I arrived at the station, the train [[had left]] (leave). I decided [[to take]] (take) a taxi, [[although|though|even though]] it was expensive. The driver, [[who]] was very friendly, [[drove]] (drive) fast.",
"If I [[won]] (win) the lottery, I [[would buy|'d buy]] (buy) a big house. I [[would give|'d give]] (give) some money to my family. My brother [[would be|'d be]] (be) very happy, [[because|as|since]] he needs a new car.",
"This castle [[was built]] (build) in 1450. It [[is visited]] (visit) by thousands of tourists every year. The guide, [[whose]] name is Paul, says it [[has been|'s been]] (be) a museum since 1950. Last year the roof [[was repaired]] (repair).",
"My teacher said she [[was]] (be) pleased with our work. She told us [[to read]] (read) more books. She asked me if I [[had finished|'d finished]] (finish) my project. I said I [[hadn't|had not]] finished it yet. She said I [[could]] bring it on Monday.",
"I enjoy [[cooking]] (cook), but I can’t afford [[to buy]] (buy) expensive food. My friend, [[who]] is a chef, suggested [[using]] (use) simple ingredients. [[However|Nevertheless]], it is still difficult.",
"I [[have been learning|'ve been learning]] (learn) English for three years. I haven’t got [[enough]] time to study more. Last week I [[met]] (meet) a tourist [[who|that]] needed help. I [[was]] able to help him, and I felt very proud of myself.",
"He looks tired. He [[must]] (I’m sure) be ill, because he [[has been coughing|'s been coughing]] (cough) all day. If he [[doesn't rest|does not rest]] (not / rest), he [[will get|'ll get]] (get) worse. He [[should]] (advice) stay in bed.",
"After we [[had finished|'d finished]] (finish) dinner, we went for a walk, [[even though|although|though]] it was raining. We [[didn't take|did not take]] (not / take) an umbrella, [[so]] we got wet. We wish we [[had taken|'d taken]] (take) one.",
"She [[used to]] live in London. She misses [[living]] (live) there. The house [[where]] she grew up is now a shop. She would like [[to go]] (go) back, [[but]] her job is here.",
"The match [[was cancelled|was canceled]] (cancel) because of the rain. The players, [[who|that]] had trained hard, were disappointed. [[Despite|In spite of]] being sad, they [[promised]] (promise) [[to come]] again next week."],
B2:[
"If I [[had known|'d known]] (know) about the strike, I [[would have left|'d have left]] (leave) earlier. I [[should have checked|should've checked]] (check) the news. [[Unless]] I find a taxi, I will be late. I [[wish]] I had listened to the radio.",
"The new bridge [[is being built|'s being built]] (build) at the moment. It [[will have been finished|'ll have been finished]] (finish) by June. The old one [[was damaged]] (damage) in a storm. People [[have been told|'ve been told]] (tell) to use the ferry. [[Although|Though]] it is slow, the ferry is cheap.",
"She asked me [[if|whether]] I had ever been abroad. I told her I [[had lived|'d lived]] (live) in Spain for two years. She said she [[would love|'d love]] (love) to go there. I advised her [[to learn]] (learn) Spanish first, [[otherwise]] she would not understand anyone.",
"He [[gave up]] (leave) his job last year to start a charity. He [[takes after]] (be similar to) his mother, who [[brought up]] (raise) four children alone. [[Although|Though]] he is busy, he always [[looks after]] (take care of) his old neighbours.",
"Mark [[can't have|cannot have]] (impossible) left yet, because his car is still outside. He [[might be|may be|could be]] (possible) upstairs. If his phone [[were|was]] switched on, he [[would answer|'d answer]] my calls. He [[must have forgotten]] (I’m sure; forget) to charge it again.",
"By the time we [[arrived]] (arrive), the concert [[had already started|'d already started]] (already / start). We [[had been driving|'d been driving]] (drive) for five hours, [[so]] we were exhausted. We [[wish]] we had left earlier.",
"The [[development]] (develop) of technology has changed our lives [[dramatically]] (dramatic). Some people are [[worried]] (worry) about the [[pollution]] (pollute), but others are [[optimistic]] (optimism).",
"Not only [[did]] he forget my birthday, but he also [[lost]] (lose) my present. I wish he [[had been|'d been]] (be) more careful. [[Had]] he told me earlier, I [[would have bought|'d have bought]] (buy) another one.",
"Scientists [[have discovered|'ve discovered]] (discover) a new planet. It [[is believed|'s believed]] (believe) [[to be]] twice as big as Earth. [[Whereas|While]] Earth has water, this planet looks dry. Researchers [[are going to|'re going to]] (plan) study it next year.",
"I [[would rather|'d rather]] stay at home than go out tonight. I [[have been working|'ve been working]] (work) since six, [[so]] I’m exhausted. If you [[hadn't told|had not told]] (not / tell) me about the film, I [[wouldn't have known|would not have known]] about it."],
C1:["Working from home was once regarded [[as]] a privilege. Today it is taken for [[granted]] in many industries. [[However|Nevertheless]], not everyone benefits equally. Those [[whose]] homes are small or noisy often struggle. Employers would do well to bear this in [[mind]].", "Not until I moved to the coast [[did]] I realise how much I had missed the sea. Every morning, [[regardless]] of the weather, I walk along the harbour. It has become something I would be reluctant to give [[up]]. Friends ask [[whether|if]] I find it lonely. On the [[contrary]], I have never felt more at home.", "The museum, [[which]] reopened last month, has been completely transformed. [[Instead]] of long rows of glass cases, visitors now find interactive displays. The changes have not been to everyone’s [[taste|liking]]. Some argue that the objects themselves have been pushed into the [[background]]. Even [[so]], attendance has doubled.", "We had barely set [[off]] when the engine began to make a strange noise. My brother insisted [[on]] carrying on, convinced that it was nothing serious. Had we turned back [[then]], we would have saved ourselves a great deal of trouble. [[As]] it was, we spent the night by the roadside. He has not heard the [[end]] of it since.", "Scientists have long known that sleep plays a vital [[role|part]] in memory. What is less clear is exactly how this process works. According [[to]] one theory, the brain replays the events of the day. [[In]] doing so, it strengthens some connections at the [[expense]] of others. Further research is [[under]] way.", "The council’s decision to close the library provoked a public [[outcry]]. Thousands signed a petition, [[not]] to mention the hundreds who protested outside the town hall. In the [[face]] of such opposition, officials had little choice but to think [[again]]. The library will now remain open, at least for the [[time]] being.", "Learning an instrument as an adult is by no [[means]] easy. Progress can be painfully slow, and it is tempting to [[give]] up. Yet there is much to be [[said]] for persevering. [[Apart]] from the pleasure of making music, it sharpens concentration. It is never too [[late]] to begin.", "I would rather you [[did]] not take what I am about to say personally. The proposal is interesting, [[but]] it falls short of what we need. For one [[thing]], the costs have been underestimated. For [[another]], the timetable is unrealistic. I suggest we go back to the drawing [[board]].", "Few people could have foreseen the speed [[at|with]] which the town would change. Where there were once fields, there now [[stand|are]] rows of new houses. The newcomers have brought [[with]] them fresh ideas and fresh money. They have also pushed prices [[up]]. Whether this counts as progress depends on [[whom|who]] you ask.", "[[Had]] it not been for my teacher, I would never have applied to university. She saw something in me that I had overlooked [[myself]]. She spent hours going [[through]] my application. [[Without]] her encouragement, I doubt I would have had the courage. I owe her more than I can [[say|express|tell]]."],
C2:["Few inventions have been as much maligned [[as]] the open-plan office. Its advocates claimed it would foster collaboration; [[in]] the event, many workers simply retreated behind headphones. That is not to [[say]] that walls are the answer. What matters is that people should have some say [[in]] how they work. Deny them that, and no [[amount]] of clever design will help.", "There is a tendency, [[when|while]] discussing the past, to assume that our ancestors were less perceptive than ourselves. Nothing could be [[further|farther]] from the truth. They lacked our instruments, to be [[sure]], but not our curiosity. If [[anything]], they observed the night sky more closely than most of us ever will. We would do well to remember this before passing [[judgement|judgment]].", "The biography is meticulous to a [[fault]]. No letter, however trivial, is left [[unquoted]]. The result is that the subject all [[but]] disappears beneath the detail. One longs for the author to stand back and take [[stock]]. As it [[is|stands]], the reader is left to do that work unaided.", "It would be [[remiss]] of me not to mention the volunteers. Without them, the festival would never have got off the [[ground]]. They gave up their weekends with [[scarcely|hardly]] a word of complaint. When the rain came, as come it [[did]], they simply carried on. We are [[deeply|forever|greatly]] in their debt.", "Much has been [[made]] of the company’s recent recovery. On closer inspection, however, the figures do not bear [[out]] the optimism. Profits have risen largely by [[virtue]] of selling off property. Such a remedy can be applied only [[once]]. Whether the firm can stand on its own two [[feet]] remains to be seen.", "She is not someone who suffers fools [[gladly]]. Ask her a vague question and you will be taken to [[task]] for it. Yet for [[all]] her sharpness, she is unfailingly generous with her time. Many of us owe our careers [[to]] her. She would, [[of]] course, deny it.", "The notion that language is in decline is as old as language [[itself]]. Each generation laments the habits of the [[next]], oblivious to the fact that its own speech was once deplored. Change is not the same [[thing]] as decay. A word that loses one meaning usually gains another in its [[place|stead]]. The sky, [[in]] short, is not falling.", "We had [[intended|meant|planned]] to stay a week, but one thing led to [[another]]. Before we knew it, autumn was [[upon|on]] us. The village had a way of making departure seem [[out]] of the question. It was only when our money ran [[low|out|short]] that we reluctantly packed our bags.", "Whatever its merits, the report falls [[short]] of what was promised. It skirts [[around|round]] the central question of funding. Nor [[does]] it explain why earlier warnings went unheeded. One can only [[assume|conclude|suppose]] that the authors were anxious not to give offence. The public deserves [[better]].", "To call him a pioneer would be to [[overstate]] the case. Others had trodden the same path long [[before]] he did. What he did have was a gift [[for]] making difficult ideas seem obvious. That, in [[itself]], is no mean [[feat|achievement]]."]
};
const RD={
A1:[
["Tom is ten years old. He lives in London with his mother, father and little sister. He goes to school by bus. His favourite subject is art. After school he plays football with his friends.","How old is Tom?~ten|nine|eleven","Where does Tom live?~in London|in Paris|in Rome","How does he go to school?~by bus|by car|on foot","What is his favourite subject?~art|maths|music","What does he do after school?~plays football|watches TV|reads books"],
["Anna has a small cat. The cat’s name is Lulu. Lulu is white and black. She likes milk and fish. She sleeps on Anna’s bed. Anna loves her cat very much.","What is the cat’s name?~Lulu|Lily|Luna","What colour is Lulu?~white and black|brown|grey","What does Lulu like?~milk and fish|bread|apples","Where does Lulu sleep?~on Anna’s bed|in the garden|in a box","Does Anna love her cat?~Yes, very much.|No.|Not really."],
["It is Saturday. The weather is sunny and warm. Ben and his dad are at the park. They are flying a red kite. Ben’s mum is at home. She is cooking lunch.","What day is it?~Saturday|Sunday|Monday","What is the weather like?~sunny and warm|cold and rainy|windy and cold","Where are Ben and his dad?~at the park|at school|at home","What colour is the kite?~red|blue|green","What is Ben’s mum doing?~cooking lunch|reading|sleeping"],
["My name is Sara. I get up at seven o’clock. I have breakfast at half past seven. I have bread and milk. I go to school at eight. School finishes at two.","When does Sara get up?~at seven|at eight|at six","What does she have for breakfast?~bread and milk|eggs|cereal","What time does she have breakfast?~half past seven|seven|eight","When does she go to school?~at eight|at seven|at two","When does school finish?~at two|at three|at one"],
["This is my room. It is small but nice. There is a bed, a desk and a big window. On the desk there are books and a lamp. My bag is under the chair.","How is the room?~small but nice|big and old|dark","What is on the desk?~books and a lamp|a cat|food","Where is the bag?~under the chair|on the bed|on the desk","What is in the room?~a bed, a desk and a window|a sofa and a TV|a table and a fridge","Is the room big?~No, it is small.|Yes, it is very big.|We don’t know."],
["Mia likes fruit. She eats an apple every morning. At lunch she has a sandwich and a banana. She does not like oranges. In the evening she drinks tea with her grandma.","What does Mia eat in the morning?~an apple|a banana|a sandwich","What does she have at lunch?~a sandwich and a banana|rice|pasta","Which fruit does she not like?~oranges|apples|bananas","What does she drink in the evening?~tea|milk|juice","Who does she drink tea with?~her grandma|her friend|her sister"],
["Dan has a bike. It is blue and new. He rides it to the shop every Sunday. Today he is buying milk and bread. His sister cannot ride a bike, so she walks.","What colour is Dan’s bike?~blue|red|black","How often does he go to the shop?~every Sunday|every day|every Friday","What is he buying today?~milk and bread|apples|fish","Can his sister ride a bike?~No, she can’t.|Yes, she can.|Yes, very well.","How does his sister go?~she walks|by car|by bus"],
["We are at the zoo today. I can see big elephants and funny monkeys. The monkeys are eating bananas. My little brother is afraid of the lions. We have lunch at one o’clock.","Where are they?~at the zoo|at school|at the park","What are the monkeys eating?~bananas|apples|nuts","Who is afraid of the lions?~the little brother|the writer|the father","What can the writer see?~elephants and monkeys|lions and tigers|dogs and cats","When is lunch?~at one o’clock|at two o’clock|at twelve"],
["Lisa is a nurse. She works in a big hospital. She starts work at six in the morning. She helps sick people. She finishes work at four. After work she is tired, so she goes to bed early.","What is Lisa’s job?~nurse|teacher|doctor","Where does she work?~in a hospital|in a school|in a shop","When does she start work?~at six|at four|at eight","When does she finish work?~at four|at six|at seven","Why does she go to bed early?~she is tired|she is ill|she is happy"],
["Yesterday was my birthday. I am eleven now. My friends came to my house. We played games and ate pizza. My mum made a chocolate cake. I got a new book and a football.","How old is the writer now?~eleven|ten|twelve","Who came to the house?~friends|teachers|cousins","What did the mum make?~a chocolate cake|pizza|ice cream","What did the writer get?~a book and a football|a bike|a phone","What did they do?~played games|watched a film|went shopping"]],
A2:[
["Last summer, Anna spent two weeks in Spain with her cousin Maria. They stayed in a small hotel near the beach. The weather was hot, so they swam every morning. In the afternoons they visited museums or went shopping. Anna’s favourite day was Sunday, when they took a boat trip to a small island. She wants to go back next year.","How long was Anna in Spain?~two weeks|two days|two months","Who did she go with?~her cousin|her sister|her friend","What did they do in the mornings?~swam|visited museums|went shopping","Which day did Anna like best?~Sunday|Saturday|Friday","What does Anna want to do next year?~go back to Spain|visit Italy|stay at home"],
["Peter works as a bus driver in Manchester. He starts at 5 a.m., so he goes to bed at nine every evening. He likes his job because he meets many people, but he doesn’t like the traffic in the city centre. At weekends he plays tennis with his brother, and on Sundays they have lunch at their grandmother’s house.","What is Peter’s job?~bus driver|taxi driver|pilot","Why does he go to bed early?~he starts work at 5 a.m.|he is ill|he doesn’t like TV","What does he like about his job?~meeting people|the traffic|the money","What does he do at weekends?~plays tennis|goes shopping|works","Where do they have lunch on Sundays?~at their grandmother’s house|in a restaurant|at home"],
["The Blue Café is my favourite place in town. It is small and quiet, and the coffee is cheap. The waiter, Marco, always remembers my name. I usually go there on Friday afternoons to read or to meet my friend Elena. Last Friday we stayed for three hours because it was raining outside.","Why does the writer like the café?~it is quiet and cheap|it is big|it is near school","Who is Marco?~the waiter|the writer’s brother|a friend","When does the writer usually go?~Friday afternoons|Monday mornings|Sunday evenings","Who does the writer meet there?~Elena|Marco|their mother","Why did they stay for three hours last Friday?~it was raining|they were hungry|the café was closed"],
["Dear Sam, I’m writing from Rome! The city is beautiful but very hot. Yesterday we visited the Colosseum, and today we are going to see the Vatican. The pizza here is fantastic. We are staying in a hotel near the station. I’ll send you a postcard. See you soon, Kate.","Where is Kate?~in Rome|in Paris|in Madrid","What is the weather like?~very hot|cold|rainy","What did they do yesterday?~visited the Colosseum|saw the Vatican|went to the beach","What are they going to do today?~see the Vatican|visit the Colosseum|go home","Where are they staying?~in a hotel near the station|with friends|in a flat"],
["I used to live in a small village, but now I live in a big city. In the village, I had a garden and a dog. Now I have a flat on the tenth floor, and I can’t keep a pet. I miss the quiet, but I like the city because there are more things to do, like going to the cinema or the theatre.","Where does the writer live now?~in a big city|in a village|in a small town","What did the writer have in the village?~a garden and a dog|a flat|a cat","Why can’t the writer keep a pet?~they live in a flat on the tenth floor|they dislike animals|they have no money","What does the writer miss?~the quiet|the cinema|the flat","What does the writer like about the city?~there is more to do|it is quiet|it is cheap"],
["On Saturday, Tom and Lucy went to a football match. They took the bus because the stadium is far away. The match was exciting: their team scored two goals in the last ten minutes and won 3–2. After the game, they bought pizza and went home, tired but very happy.","How did they get to the stadium?~by bus|by car|on foot","Why was the match exciting?~goals in the last minutes|it was very long|it rained","What was the final score?~3–2|2–2|3–1","When did their team score two goals?~in the last ten minutes|at the start|before half-time","What did they do after the game?~bought pizza|went shopping|watched TV"],
["Sofia wants to be healthier. She has stopped eating sweets, and she walks to work instead of taking the bus. She has also started to go swimming twice a week. After two months she feels stronger and has more energy, but she says that giving up chocolate was the hardest part.","What does Sofia want?~to be healthier|to lose her job|to buy a car","How does she go to work now?~she walks|by bus|by bike","How often does she swim?~twice a week|every day|once a month","How does she feel after two months?~stronger|tired|bored","What was hardest for her?~giving up chocolate|swimming|walking"],
["The school trip to the science museum was on Wednesday. We met at eight o’clock and travelled by coach for two hours. In the museum, we saw a big model of the solar system and made our own small rocket. The teacher said we must not run or shout. We had lunch in the garden and got back to school at five.","When was the trip?~on Wednesday|on Friday|on Monday","How long was the journey?~two hours|one hour|four hours","What did they make?~a small rocket|a robot|a map","What were the rules?~don’t run or shout|don’t eat|don’t take photos","Where did they have lunch?~in the garden|in the museum|on the coach"],
["Mr and Mrs Brown own a small bakery. They get up at four o’clock every morning to make bread and cakes. The shop opens at seven, and by nine there is usually a long queue. Their daughter helps them on Saturdays. Mr Brown says that their chocolate cake is the most popular one.","What do the Browns own?~a bakery|a restaurant|a café","What time do they get up?~at four|at seven|at nine","When does the shop open?~at seven|at four|at nine","Who helps on Saturdays?~their daughter|their son|a neighbour","Which cake is the most popular?~chocolate|apple|lemon"],
["Last night I couldn’t sleep because my neighbours were having a party. The music was very loud, and people were singing until three o’clock in the morning. This morning I was so tired that I made a mistake and went to work in two different shoes. My colleagues laughed, but I didn’t think it was funny.","Why couldn’t the writer sleep?~the neighbours had a party|there was a storm|of a bad dream","Until when were people singing?~three o’clock|midnight|six o’clock","What mistake did the writer make?~wore two different shoes|missed the bus|forgot the keys","How did the colleagues react?~they laughed|they were angry|they didn’t notice","How does the writer feel about it?~it wasn’t funny|it was very funny|proud"]],
B1:[
["Many people think that robots will take over most jobs, but experts disagree. According to a recent report, machines will replace some tasks, such as sorting packages, but they will also create new jobs, for example in programming and maintenance. The report advises young people to learn skills that robots cannot copy, like creativity and communication, because these will always be valuable.","What do many people think?~robots will take over most jobs|robots are too expensive|nobody will need jobs|robots are dangerous","What can machines replace?~some tasks|all jobs|only teachers|only drivers","Which new jobs will appear?~programming and maintenance|farming|acting|driving","What does the report advise?~learn skills robots can’t copy|avoid technology|stop studying|move abroad","Which skills will stay valuable?~creativity and communication|speed and strength|memory|typing"],
["Marta moved to Canada three years ago to study biology. At first she found the winters extremely hard, and she missed her family and her mother’s cooking. However, she soon made friends at university, and now she enjoys skiing and ice-skating. She plans to stay after graduating, although she will visit home every summer.","Why did Marta move?~to study biology|to work|to get married|to ski","What was difficult at first?~the winters|the language|her studies|money","What did she miss?~her family and her mother’s cooking|her old school|the sea|her car","What does she enjoy now?~skiing and ice-skating|swimming|cooking|hiking","What does she plan to do?~stay in Canada|go home for good|move to another country|stop studying"],
["The old library in our town was going to be closed because it cost too much money. Hearing this, local residents started a campaign. They collected signatures, organised book sales, and wrote to the mayor. After six months, the council changed its mind and agreed to keep the library open, as long as volunteers help run it.","Why was the library going to close?~it cost too much|nobody read|it was dangerous|it was too small","What did residents do?~started a campaign|built a new library|moved the books|went on strike","Which was one of their actions?~organised book sales|painted the building|closed the town|sold the building","How long did the campaign take?~six months|six weeks|two years|one day","What condition did the council set?~volunteers must help|people must pay|shorter opening hours|a new building"],
["I have never been a morning person, but my new job starts at seven, so I had to change my habits. I now go to bed at ten and put my alarm clock on the other side of the room, so I have to get out of bed to switch it off. It has been difficult, but after two weeks I’m already feeling more awake in the mornings.","What kind of person is the writer?~not a morning person|an early bird|a night worker|a student","Why did the writer change habits?~the new job starts at seven|an illness|a bet|a baby","Where is the alarm clock now?~far from the bed|under the pillow|in the kitchen|in the bathroom","Why is it placed there?~to force the writer out of bed|to hear it better|it is broken|to save space","How does the writer feel now?~more awake|more tired|angry|bored"],
["Last month, a young cyclist rescued a family whose car had broken down in a snowstorm. He was riding home when he noticed their lights flashing on the side of the road. He gave them his warm jacket, called the emergency services and stayed with them until help arrived. The family sent him a thank-you letter, and the local newspaper wrote about him.","What happened to the family?~their car broke down|they got lost|they had an accident|they ran out of food","What was the weather like?~a snowstorm|fog|heavy rain|very hot","How did the cyclist notice them?~their lights were flashing|he heard shouting|they called him|he knew them","What did he give them?~his warm jacket|his bike|food|his phone number","What did the newspaper do?~wrote about him|gave him money|hired him|sold his story"],
["Tourism is important for Iceland, but it also causes problems. Every year, more visitors come to see the waterfalls and glaciers, and some of them damage the fragile nature by walking off the paths. To protect the landscape, the government has introduced a small tax for tourists, and the money is used to build safer paths and clean toilets.","Why is tourism a problem?~visitors damage nature|hotels are empty|it is too expensive|it is illegal","What do tourists come to see?~waterfalls and glaciers|castles|deserts|big cities","What do some visitors do wrong?~walk off the paths|drive too fast|light fires|feed animals","What has the government introduced?~a tax for tourists|a ban on tourism|free tickets|new airports","What is the money used for?~safer paths and toilets|advertising|teachers’ salaries|a new airport"],
["My grandfather was a fisherman all his life. He used to wake up at three in the morning and sail out before the sun rose. He says the sea taught him patience, because sometimes he waited hours without catching anything. Now he is retired, but he still walks to the harbour every day just to look at the boats.","What was the grandfather’s job?~fisherman|sailor in the navy|farmer|baker","When did he wake up?~at three in the morning|at six|at midnight|at five in the evening","What did the sea teach him?~patience|courage|swimming|geography","What does he do now?~walks to the harbour|sails every day|works in a shop|sleeps all day","How does he feel about the sea?~he still loves it|he hates it|he fears it|he is bored of it"],
["Yesterday our flight was delayed by five hours because of a technical problem. At first, the airline offered us free sandwiches, but as the delay got longer, they gave everyone a voucher for a hotel meal. We eventually landed at midnight, and our suitcases arrived the next day. Despite everything, the staff were polite and apologised several times.","Why was the flight delayed?~a technical problem|bad weather|a strike|a late pilot","How long was the delay?~five hours|two hours|a whole day|thirty minutes","What did the airline give first?~free sandwiches|hotel rooms|money|nothing","When did they land?~at midnight|in the afternoon|at six|the next day","What was positive?~the staff were polite|the food was good|the plane was new|it was cheap"],
["Tara used to be afraid of public speaking. Her hands would shake and her voice would disappear. Then she joined a drama club, where she learned to breathe slowly and to look at the audience. Last week she gave a speech to two hundred people and received a standing ovation. She says that preparation is the secret.","What was Tara afraid of?~public speaking|heights|water|dogs","What happened when she was nervous?~her hands shook and her voice disappeared|she ran away|she fainted|she cried","What helped her?~a drama club|a book|medicine|a new job","How many people heard her speech?~two hundred|twenty|two thousand|nobody","What does she say is the secret?~preparation|luck|talent|silence"],
["Cities around the world are trying to reduce traffic. In Paris, some streets are now closed to cars on Sundays, and in Oslo the city centre is almost car-free. Researchers have found that air quality improves quickly, and that shops do not lose customers as many owners feared. Instead, people stay longer and spend more time walking.","What are cities trying to do?~reduce traffic|build more roads|ban bikes|close shops","What happens in Paris on Sundays?~some streets are car-free|all shops close|buses stop|taxis are free","Which city is almost car-free?~Oslo|London|Rome|Madrid","What improves quickly?~air quality|house prices|the weather|public transport","What did shop owners fear?~losing customers|higher rent|noise|crime"]],
B2:[
["Sleep researchers have long warned that teenagers need more rest than adults, yet most schools start before eight o’clock. A study in Seattle, where start times were moved by almost an hour, found that students slept thirty-four minutes longer on average, and their attendance and grades improved. Critics argue that later starts clash with sports practice and parents’ work schedules, but supporters insist that these problems are easier to solve than exhausted classrooms.","What is the main point of the text?~later school starts benefit teenagers|teenagers sleep too much|schools should close early|adults need more sleep","What did the Seattle study find?~more sleep and better grades|worse attendance|no change|shorter lessons","Who are the critics?~people worried about schedules|researchers|only teachers|teenagers","What do supporters think?~the problems can be solved|the study is wrong|sport should stop|nothing should change","“Exhausted classrooms” suggests that…~students lack rest|teachers are lazy|rooms are small|noise is high"],
["When the café opened last year, few people believed it would survive. It sits at the end of a quiet street, far from the tourist trail, and the owner, Hana, had no experience of running a business. Yet within months, customers were queuing at the door. Hana attributes this to a simple rule: every visitor is greeted by name after their second visit. ‘People don’t come back for coffee,’ she says. ‘They come back to be remembered.’","Why did people doubt the café?~remote location and an inexperienced owner|high prices|bad coffee|it was too big","What happened within months?~queues appeared|it closed|prices fell|Hana left","What is Hana’s rule?~greet visitors by name|give free coffee|open earlier|play music","What does Hana think customers want?~to feel remembered|cheap coffee|fast service|a big menu","The tone of the text is…~admiring|critical|bored|angry"],
["The introduction of self-service checkouts was supposed to make shopping faster, but the results have been mixed. Although some customers appreciate the speed when they buy only a few items, many complain about technical errors and having to scan products themselves. Some supermarkets have even removed the machines after noticing an increase in theft. Experts suggest that the technology works best when staff are available to help rather than to replace human workers entirely.","What was the aim of self-service checkouts?~faster shopping|more jobs|lower prices|fewer customers","Who likes them?~people buying few items|elderly shoppers|staff|thieves","Why did some supermarkets remove them?~more theft|they were expensive|nobody used them|staff demanded it","What do experts recommend?~keep staff to help|remove all staff|ban the machines|raise prices","“Mixed” results means…~both good and bad|completely bad|unclear|surprising"],
["Having lived abroad for a decade, Daniel returned to his hometown expecting to feel at home. Instead, he found that the streets he remembered had been rebuilt, his friends had moved on, and even the local dialect sounded unfamiliar. He realised that he had been carrying an image of a place that no longer existed. It took him a year, he says, to stop comparing the town with his memories and start exploring it as a newcomer.","What did Daniel expect?~to feel at home|to find new friends|to find work|to leave again","What had changed?~streets, friends and dialect|only prices|nothing|the weather","What did he realise?~his image of the town was outdated|he hated the town|he had been rude|people avoided him","How long did it take him to adapt?~a year|a month|a decade|a week","What did he finally do?~explored the town as a newcomer|moved abroad again|rebuilt the street|wrote a book"],
["Contrary to popular belief, multitasking does not make people more productive. Brain scans show that when we switch between tasks, we lose time and concentration each time, and the quality of our work suffers. One experiment found that employees who checked their email only twice a day completed projects significantly faster than those who responded to every message immediately. The researchers’ advice is simple: do one thing at a time.","What is the writer’s view of multitasking?~it is not productive|it is useful|it is easy|it is a talent","What happens when we switch tasks?~we lose time and focus|we learn faster|we fall asleep|we relax","What did the experiment compare?~email habits|diets|sleep times|salaries","Who finished projects faster?~those who checked email twice a day|those who answered immediately|nobody|managers","The researchers advise people to…~do one thing at a time|work longer hours|buy new devices|stop using email"],
["The village of Monterosso had been dying for years: the young left for the cities, the school closed, and the shop was about to follow. Then a retired architect proposed an unusual idea — to offer empty houses for one euro to anyone willing to renovate them. Within a year, forty families had arrived, among them artists, remote workers and a baker. The shop now has a waiting list for deliveries, and the school reopened in September.","What was the village’s problem?~people were leaving|flooding|crime|too many tourists","What was the architect’s idea?~sell empty houses for one euro|build a factory|close the shop|attract tourists","Who arrived in the village?~artists, remote workers and a baker|only students|soldiers|doctors","What has happened to the school?~it reopened|it closed for ever|it moved|it is for sale","“Was about to follow” means the shop…~would soon close|had just opened|was famous|was moving"],
["Although the new policy was announced with great fanfare, it quickly became clear that few people understood what it actually meant. The documents were long and full of technical language, and even the ministers explaining it contradicted each other during interviews. A public survey showed that only one in five citizens could correctly describe the main changes, which has led opposition politicians to call for the plan to be rewritten in plain English.","How was the policy announced?~with great publicity|in secret|very quietly|badly","What was wrong with the documents?~long and technical|too short|in another language|missing","What did the ministers do?~contradicted each other|agreed completely|refused to talk|resigned","How many citizens understood it?~one in five|half|most|nobody","What do opponents want?~a rewrite in plain English|a vote|to cancel everything|new ministers"],
["I used to think that learning a language was a matter of memorising vocabulary lists until I spent a summer working in a bakery in Lisbon. No one there spoke English, so I had to ask for things, make jokes and apologise for mistakes in Portuguese all day long. By August I was dreaming in the language. Looking back, I learnt more in those eight weeks than in four years of evening classes.","What did the writer once believe?~learning means memorising lists|languages are impossible|English is enough|classes are best","Where did the writer work?~in a bakery in Lisbon|in a school|in a hotel|in a bank","Why was the experience effective?~the writer had to use the language|the pay was good|there was a teacher|there was a book","What happened by August?~the writer dreamed in Portuguese|went home|gave up|was fired","How long was the stay?~eight weeks|four years|a month|a year"],
["Wildlife experts are puzzled by the sudden disappearance of thousands of bees in the region. Some blame pesticides, while others point to a parasite that spreads rapidly when summers are warm. Whatever the cause, farmers are worried, as many of their crops depend on pollination. Several of them have started planting wildflowers along the edges of their fields in the hope that this will encourage the surviving bees to stay.","What puzzles the experts?~bees are disappearing|there are too many bees|crops are new|wildflowers are growing","Which causes are suggested?~pesticides and a parasite|noise and light|floods|cold winters","Why are farmers worried?~crops need pollination|bees sting|prices fall|the land is dry","What have some farmers done?~planted wildflowers|sold their crops|bought bees|used more pesticides","“Puzzled” means…~confused|angry|pleased|frightened"],
["Few inventions have changed daily life as quickly as the smartphone. In less than two decades, it has replaced cameras, maps, alarm clocks and even wallets. Yet its popularity is not without cost: surveys suggest that many users check their phones more than a hundred times a day and feel anxious when they cannot. Some psychologists now recommend ‘digital detoxes’, in which people deliberately stay offline for a day or a weekend.","How fast did the smartphone change life?~very quickly|slowly|not at all|only in cities","What has it replaced?~cameras, maps and wallets|cars|books only|houses","How often do many users check their phones?~over a hundred times a day|ten times a day|once a day|never","How do users feel without their phones?~anxious|relaxed|sleepy|proud","What is a ‘digital detox’?~staying offline for a time|buying a new phone|a special diet|a computer game"]],
C1:[["The idea that we have a fixed “learning style” is remarkably persistent. Many teachers were trained to believe that some pupils learn best by seeing, others by listening and others by doing. Yet study after study has failed to show that matching lessons to a preferred style improves results. What does help, researchers argue, is varying the method according to the material: a map is better seen than described, wherever the learner’s preferences lie. The myth survives partly because it flatters us, suggesting that any difficulty is the fault of the presentation.", "What is the writer’s main argument?~learning styles lack evidence|all pupils learn by doing|teachers are poorly trained|maps are the best tool", "According to researchers, the method should depend on…~the material|the pupil’s preference|the teacher’s style|the time available", "Why does the myth survive, in part?~it flatters learners|it is cheap to apply|it is required by law|exam results support it", "The word “persistent” suggests that the idea…~is hard to get rid of|is very recent|is widely mocked|is carefully tested", "The writer’s tone is…~sceptical|enthusiastic|neutral and uncertain|apologetic"], ["When the harbour town of Elsby banned cars from its centre, shopkeepers predicted ruin. Two years on, the picture is more complicated than either side expected. Cafés and food shops report a rise in trade, as people linger where they once hurried past. Furniture and hardware stores, however, have suffered, since customers cannot easily carry bulky purchases to the car parks on the edge of town. The council, which had dismissed such concerns, now offers a free delivery service, a concession that has softened, though not silenced, the opposition.", "What did shopkeepers originally expect?~disaster|a boom|no change|higher rents", "Which businesses have benefited?~cafés and food shops|furniture stores|hardware stores|car parks", "Why have some shops suffered?~bulky goods are hard to carry|rents have risen|they closed early|the roads are dirty", "What has the council done?~offered free delivery|lifted the ban|built more car parks|lowered taxes", "The opposition is now…~weaker but still present|completely gone|stronger than ever|limited to cafés"], ["My grandmother kept a notebook of recipes in which almost no quantities appear. “Flour until it feels right,” she wrote, or “enough milk, you will see.” As a young cook I found this infuriating and suspected her of guarding her secrets. Only after years at the stove did I understand that she was recording something more useful than numbers. Flour varies, eggs differ in size and kitchens are warmer in summer. A measurement gives the illusion of control; her notes insisted that I pay attention.", "What is unusual about the notebook?~it gives few quantities|it is written in code|it has no desserts|it was printed", "How did the writer first react?~with irritation|with gratitude|with indifference|with amusement", "What had the writer suspected?~that secrets were being hidden|that pages were missing|that the recipes were copied|that her grandmother disliked cooking", "What does the writer now believe the notes teach?~attentiveness|exact measurement|speed|economy", "“The illusion of control” means that measurements…~seem more reliable than they are|are always wrong|make cooking faster|are impossible to follow"], ["Citizen science, in which members of the public collect data for researchers, is often praised as a way of getting work done cheaply. That praise misses the point. Volunteers who spend a year counting butterflies in their gardens frequently report that they begin to notice things they had walked past for decades, and many go on to campaign for the protection of local habitats. The data are valuable, though they require careful checking. The change in the people who gather them may prove more valuable still.", "What is citizen science?~public collection of research data|science lessons for adults|research paid for by cities|a butterfly museum", "What does the writer say about the usual praise?~it misses what matters most|it is completely accurate|it is too generous|it comes only from volunteers", "What do volunteers often report?~noticing more around them|losing interest|earning money|disliking paperwork", "What must happen to the data?~careful checking|immediate publication|translation|deletion after a year", "What may be the greatest benefit?~the effect on volunteers|the money saved|the number of butterflies|faster publication"], ["The four-day week has moved from a fringe idea to a serious proposal. Companies that have trialled it commonly report that output holds steady while sickness absence falls. Sceptics point out that the firms volunteering for such trials are hardly typical: many are small, office-based and already well run. A hospital ward cannot simply shut on Fridays. None of this shows that shorter weeks fail; it shows that we do not yet know how far the results travel.", "How has the status of the idea changed?~it is now taken seriously|it has been abandoned|it has become law|it is only a joke", "What do trial companies usually report?~steady output and less sickness|higher output and more sickness|lower output|longer hours", "What is the sceptics’ concern?~the firms are not representative|the results are invented|workers dislike the idea|Fridays are unpopular", "Why does the writer mention a hospital ward?~to show a limit of the model|to praise nurses|to prove the trials failed|to suggest closing hospitals", "What is the writer’s conclusion?~the wider effect is still uncertain|the idea clearly fails|every firm should adopt it|only hospitals should try it"], ["It is tempting to imagine that translation is a matter of swapping one word for another. Anyone who has tried to render a joke into a second language knows otherwise. The translator must decide what to sacrifice: the literal meaning, the sound of the words or the laugh. There is rarely a solution that saves all three. Good translators are therefore less like dictionaries than like musicians arranging a piece for a different instrument, faithful to its spirit while accepting that some notes will have to change.", "What misconception does the writer describe?~translation is word-for-word replacement|jokes cannot be translated|translators are musicians|dictionaries are useless", "What example shows the difficulty?~translating a joke|translating a contract|learning an instrument|writing a dictionary", "What must a translator decide?~what to give up|how fast to work|which author to choose|how much to charge", "Good translators are compared to…~musicians adapting a piece|walking dictionaries|strict judges|comedians", "“Faithful to its spirit” means…~keeping its essential character|copying every word|adding religious ideas|refusing any change"], ["For a decade, the company measured the success of its help desk by how quickly calls ended. The figures improved every year, and so, mysteriously, did the number of complaints. An internal review found the obvious explanation: staff had learned to end calls before problems were solved, leaving customers to ring again. When the target was replaced with the proportion of issues settled first time, average calls grew longer, but their number fell by a third.", "How was success originally measured?~by the length of calls|by customer ratings|by sales|by problems solved", "What happened while the figures improved?~complaints increased|staff left|calls stopped|profits doubled", "What had staff learned to do?~end calls prematurely|ignore the phone|solve problems faster|transfer every call", "What was the new target?~solving issues first time|answering more calls|shorter breaks|fewer staff", "The passage mainly illustrates that…~a poor target can distort behaviour|phone support is outdated|customers complain too much|long calls are always bad"], ["Light pollution rarely features in debates about the environment, perhaps because it is so easily reversed that it hardly seems a serious problem. Switch off a lamp and the damage stops at once. Yet while the lamps stay on, migrating birds lose their bearings, insects exhaust themselves and human sleep is disturbed. Several towns have found that shielding street lights, so that they shine only downwards, cuts energy bills without making residents feel less safe. Few environmental remedies are so cheap.", "Why might light pollution be neglected?~it seems easy to reverse|it affects nobody|it is too costly to study|it is a new discovery", "Which effect is mentioned?~birds becoming disoriented|rivers warming|soil erosion|louder streets", "What have some towns done?~directed street lights downwards|removed all lights|raised energy prices|banned night travel", "How did residents’ sense of safety change?~it did not decrease|it fell sharply|it rose dramatically|it was not considered", "The final sentence emphasises that the solution is…~unusually inexpensive|unlikely to work|still experimental|too small to matter"], ["I interviewed for the post on a Monday and was rejected on the Wednesday. The letter was brief, polite and useless. Some weeks later, by chance, I met one of the panel, who told me that I had answered every question as though it were an examination, with no sign of curiosity about the work itself. It stung. It was also the most helpful thing anyone had said to me in months, and at my next interview I arrived with questions of my own.", "What did the writer think of the letter?~it gave no help|it was rude|it was very detailed|it was encouraging", "How did the writer get real feedback?~through a chance meeting|by writing to the company|from a friend|from a second letter", "What was the criticism?~a lack of curiosity about the job|arriving late|too little experience|talking too much about money", "How did the writer feel about it?~hurt but grateful|simply angry|indifferent|amused", "What did the writer do differently later?~prepared questions to ask|wrote a longer application|avoided panels|memorised more answers"], ["Archaeologists were long inclined to interpret any object whose purpose they could not identify as “ritual”. The habit has drawn gentle mockery from within the profession. A future excavator, one joke runs, would surely conclude that the television was a household shrine, since the furniture was arranged to face it. The point is not that ancient people lacked ritual, but that the label can end an inquiry that ought to continue. Admitting that we do not know is less satisfying, and considerably more honest.", "What tendency is criticised?~calling unexplained objects ritual|destroying old objects|ignoring furniture|dating finds wrongly", "Who has mocked the habit?~archaeologists themselves|journalists|museum visitors|television producers", "What does the television joke show?~how easily objects can be misread|that television is sacred|that furniture survives well|that the future is predictable", "What is the problem with the label?~it can stop further investigation|it is offensive|it is too long|it was never true", "What does the writer recommend?~admitting uncertainty|guessing boldly|avoiding excavation|using more jokes"]],
C2:[["We like to say that the data speak for themselves. They do nothing of the kind. Somebody decided what to count, where to draw the boundary of a category and which anomalies to set aside as noise. None of this makes statistics worthless; a measurement shaped by choices can still be far better than a hunch. But the choices are rarely printed alongside the chart, and a reader who cannot see them is apt to mistake a judgement for a fact of nature.", "What is the writer’s main point?~figures rest on human decisions|statistics are worthless|charts are usually falsified|hunches beat measurement", "“Apt to” most nearly means…~likely to|unable to|keen to|entitled to", "What does the writer concede?~imperfect measures can still be useful|all anomalies are noise|readers understand the choices|categories are natural", "What is often missing from charts?~the decisions behind them|their titles|the numbers|the colours", "The writer’s attitude is best described as…~qualified caution|outright hostility|uncritical admiration|indifference"], ["The restoration of the cathedral’s west front has divided the town with a ferocity out of all proportion to the area of stone involved. Where weathered saints once stood, faceless and soft as soap, there are now crisp new figures with noses. To their admirers, the work returns to the building what time had stolen. To their detractors, it has stolen what time had given. I confess to sympathy with both camps, though I notice that neither has asked what the original masons, who expected repairs, would have thought.", "What has caused the dispute?~the replacement of worn statues|the demolition of the front|the cost of entry|a new entrance", "The description “soft as soap” refers to…~the eroded state of the old figures|the cleaning method used|the colour of the new stone|the masons’ tools", "What do detractors feel has been lost?~the marks of age|the original masons|public money|the noses of visitors", "The writer’s position is…~sympathetic to both sides|firmly against the work|wholly in favour|uninterested", "What perspective does the writer think is overlooked?~that of the original builders|that of tourists|that of the clergy|that of accountants"], ["Procrastination is commonly treated as a failure of time management, to be cured with lists and timers. The evidence suggests it is better understood as a failure to manage feelings. We put off the task not because we have misjudged how long it takes but because thinking about it is unpleasant, and postponement brings immediate relief. The relief is genuine, which is precisely why the habit is so stubborn. A sterner timetable does little for someone who is, in effect, fleeing from dread.", "How does the writer reframe procrastination?~as a problem of handling emotion|as simple laziness|as poor arithmetic|as a medical disorder", "Why do people postpone tasks?~thinking about them is uncomfortable|they forget them|they lack timers|they overestimate their skill", "Why is the habit persistent?~the relief it brings is real|lists make it worse|tasks keep growing|others encourage it", "A stricter schedule is described as…~of little help|the best remedy|harmful to health|essential", "“In effect” here means…~in practical terms|successfully|as a result of a law|with great force"], ["My father distrusted eloquence. A man who spoke too well, he held, had either rehearsed or had something to sell, and the honest were liable to stumble. I inherited the prejudice and it took me years to see how unfair it was. Fluency is no guarantee of truth, but neither is hesitation; a liar can stammer as convincingly as anyone. What he had really taught me, without meaning to, was to attend to a speaker’s manner when I should have been weighing the claim.", "What did the father believe?~polished speech was suspicious|honest people speak well|liars never stumble|salesmen are honest", "How did the writer come to regard this view?~as unjust|as wise|as amusing|as unimportant", "What point is made about hesitation?~it does not prove honesty|it always reveals lies|it shows rehearsal|it is a sign of intelligence", "What should the writer have focused on?~the substance of what was said|the speaker’s manner|the speaker’s clothes|the father’s advice", "The lesson the father taught was…~unintentional and misleading|deliberate and useful|quickly rejected|learned from books"], ["Those who promise that a new technology will give us more leisure have history against them. The washing machine did not so much reduce the hours spent on laundry as raise the standard of what counted as clean. Email spared us the walk to the post and handed us a hundred messages in its stead. This is not an argument against either invention. It is a reminder that time saved is not time freed unless someone decides, deliberately, that it shall be.", "What claim does the writer question?~that technology automatically brings leisure|that machines are expensive|that email is popular|that laundry is necessary", "What effect did the washing machine have?~expectations of cleanliness rose|laundry disappeared|clothes wore out|posting letters stopped", "“In its stead” means…~in place of it|in addition to it|because of it|in spite of it", "What is the writer’s view of these inventions?~not opposed to them|wishes them banned|thinks them useless|prefers only email", "What is needed to gain free time?~a conscious decision|faster machines|fewer messages sent by others|a law"], ["The novelist has been praised for her restraint, and restraint there certainly is. A marriage ends in half a sentence; a death is reported between remarks about the weather. In her earlier books such reticence worked like a held breath. Here, I fear, it has hardened into a manner. When every catastrophe is met with the same level gaze, the reader ceases to suspect depths beneath the surface and begins to wonder whether there is only surface.", "What quality is being discussed?~understatement|humour|suspense|historical accuracy", "How does the writer view the earlier books?~the technique succeeded there|they were too emotional|they were much longer|they were badly edited", "“Hardened into a manner” suggests the style has become…~a mechanical habit|more powerful|more polite|harder to read aloud", "What risk does the writer identify?~readers may doubt there is any depth|readers may cry too much|the plot becomes unclear|the weather dominates", "The overall judgement is…~a reservation about the new book|unreserved praise|total dismissal of the author|no opinion at all"], ["Rewilding is often presented as a matter of stepping back and letting nature take its course. In practice, the course nature takes depends heavily on where one starts. Abandon a field that has been ploughed for centuries and you may get, not the forest of legend, but a dense mat of a single vigorous grass. Restoring variety can demand a period of intense intervention: reintroducing seed, grazing animals, even digging ponds. Letting go, it turns out, is something that has to be managed.", "What popular idea does the writer challenge?~that nature will recover unaided|that forests are valuable|that grazing is harmful|that ponds are natural", "What might happen to an abandoned field?~one plant may dominate|a forest appears at once|it turns to desert|it floods permanently", "What may restoring variety require?~active intervention|complete neglect|more ploughing only|chemical treatment", "The last sentence is notable for being…~paradoxical|sarcastic about farmers|a factual error|a direct quotation", "“Vigorous” here means…~strongly growing|violent|rare|fragile"], ["An apology that begins “I’m sorry if” is seldom an apology at all. The conditional quietly reopens the question of whether any harm was done, and places the burden of proof on the injured. Public figures favour the form because it sounds contrite while conceding nothing. Yet one should not be too quick to sneer. Most of us have reached for the same escape when we were ashamed, and unsure whether we could bear to be entirely in the wrong.", "What is wrong with “I’m sorry if”?~it casts doubt on the harm|it is grammatically incorrect|it is too emotional|it admits too much", "Who carries the burden of proof?~the person who was hurt|the speaker|the public|a judge", "Why do public figures like it?~it seems remorseful but admits nothing|it is short|it ends their careers|it is legally required", "What does the writer warn against?~judging others too readily|ever apologising|trusting the injured|using short sentences", "The writer suggests ordinary people use it out of…~shame and self-protection|cruelty|boredom|ignorance of grammar"], ["Economists are fond of observing that people respond to incentives, which is true, and of assuming they know which ones, which is bolder. When a nursery began fining parents for collecting their children late, lateness increased. The fine had converted a moral obligation into a service with a price, and many parents judged the price reasonable. Removing the charge did not restore the old conscientiousness. Some things, once put up for sale, are not easily taken back.", "What happened when fines were introduced?~more parents arrived late|everyone arrived on time|the nursery closed|fees were refunded", "Why did this happen?~guilt was replaced by a price|parents did not notice the fine|the fine was too high|the nursery changed its hours", "What happened when the fine was removed?~behaviour did not return to before|lateness stopped|parents protested|a bigger fine followed", "The writer implies that economists are sometimes…~overconfident|too modest|uninterested in incentives|poor at fining", "The final sentence refers to…~social norms that are hard to restore|property that cannot be returned|children being sold|expensive nurseries"], ["It is said that nobody on their deathbed wishes they had spent more time at the office. The remark is meant to settle something, but it settles very little. Nobody on their deathbed wishes they had spent more time cleaning the gutters either, yet the gutters needed cleaning. The perspective of the last hour is a peculiar one, from which maintenance of every kind looks pointless. We do not live there, and it is doubtful whether we should take all our instructions from it.", "What does the writer think of the saying?~it proves less than it appears to|it is entirely correct|it is offensive|it was invented by employers", "Why are gutters mentioned?~to show necessary tasks are rarely cherished|to describe a hobby|to praise cleaners|to explain an illness", "How is the deathbed viewpoint described?~unusual and limited|the wisest possible|cheerful|scientific", "“Maintenance of every kind” refers to…~routine necessary work|car repair only|medical treatment|office politics", "The writer’s conclusion is that we should…~not let that viewpoint rule all choices|work longer hours|avoid thinking about death|hire a cleaner"]]
};
const SK={A1:["PRESENT SIMPLE","PAST SIMPLE"],A2:["PAST SIMPLE","PRESENT PERFECT (have/has + past participle)","PAST CONTINUOUS (was/were + -ing)"],B1:["PAST PERFECT (had + past participle)","PASSIVE VOICE (be + past participle)","PRESENT PERFECT CONTINUOUS (have/has been + -ing)"],B2:["MIXED TENSES (the tense is shown in brackets)","ADVANCED PASSIVE (the form is shown in brackets)"],C1:["MIXED TENSES and PASSIVES", "VERB FORMS and PATTERNS"],C2:["COMPLEX VERB FORMS", "FORMAL and ADVANCED STRUCTURES"]};
const ST={A1:[
"Every day, Anna [[gets up::get up|getting up|to get up]] (get up) at seven. She [[eats::eat|eating|to eat]] (eat) breakfast with her family. Then she [[walks::walk|walking|to walk]] (walk) to school. After lunch, she [[does::do|doing|to do]] (do) her homework. In the evening, she [[reads::read|reading|to read]] (read) a book.",
"Yesterday, Tom [[visited::visit|visits|visiting]] (visit) his uncle. They [[went::go|goes|going]] (go) to the river. Tom [[saw::see|sees|seeing]] (see) some ducks. They [[had::have|has|having]] (have) a picnic on the grass. Then they [[walked::walk|walks|walking]] (walk) home.",
"Ben’s father is a baker. He [[starts::start|starting|to start]] (start) work very early. He [[makes::make|making|to make]] (make) bread and cakes. He [[opens::open|opening|to open]] (open) the shop at seven. He [[finishes::finish|finishing|to finish]] (finish) at two. Then he [[sleeps::sleep|sleeping|to sleep]] (sleep) for an hour.",
"Last Saturday, Sara [[cleaned::clean|cleans|cleaning]] (clean) her room. She [[found::find|finds|finding]] (find) an old photo. She [[showed::show|shows|showing]] (show) it to her mum. They [[laughed::laugh|laughs|laughing]] (laugh) together. Then Sara [[put::puts|putting|to put]] (put) it on her desk.",
"Mia has a pet rabbit. Every morning, she [[feeds::feed|feeding|to feed]] (feed) it. She [[gives::give|giving|to give]] (give) it fresh water. The rabbit [[likes::like|liking|to like]] (like) carrots. It [[jumps::jump|jumping|to jump]] (jump) around the garden. At night, it [[sleeps::sleep|sleeping|to sleep]] (sleep) in a small house.",
"Yesterday was Dan’s birthday. His friends [[came::come|comes|coming]] (come) to his house. His mum [[baked::bake|bakes|baking]] (bake) a cake. Everyone [[sang::sing|sings|singing]] (sing) a song. Dan [[opened::open|opens|opening]] (open) his presents. He [[got::get|gets|getting]] (get) a new ball.",
"Lena is a teacher. She [[teaches::teach|teaching|to teach]] (teach) maths. She [[rides::ride|riding|to ride]] (ride) her bike to school. Her students [[like::likes|liking|to like]] (like) her lessons. She [[helps::help|helping|to help]] (help) them with difficult questions. After school, she [[drinks::drink|drinking|to drink]] (drink) a cup of tea.",
"Last summer, Max [[stayed::stay|stays|staying]] (stay) at his grandparents’ farm. He [[helped::help|helps|helping]] (help) with the animals. He [[rode::ride|rides|riding]] (ride) a small horse. He [[swam::swim|swims|swimming]] (swim) in the lake. In the evenings, he [[played::play|plays|playing]] (play) cards with his grandpa.",
"On Sundays, our family [[has::have|having|to have]] (have) a big lunch. My dad [[cooks::cook|cooking|to cook]] (cook) soup. My sister [[lays::lay|laying|to lay]] (lay) the table. I [[wash::washes|washing|to wash]] (wash) the fruit. After lunch, we all [[walk::walks|walking|to walk]] (walk) in the park.",
"This morning, Anna [[woke::wake|wakes|waking]] (wake) up late. She [[dressed::dress|dresses|dressing]] (dress) quickly. She [[drank::drink|drinks|drinking]] (drink) a glass of milk. She [[ran::run|runs|running]] (run) to the bus stop. Luckily, she [[caught::catch|catches|catching]] (catch) the bus."],
A2:[
"Yesterday was a busy day for Anna. In the morning, she [[took::take|taken|taking]] (take) her dog to the vet. Then she [[bought::buy|buys|buying]] (buy) some food. After that, she [[met::meet|meets|meeting]] (meet) a friend for coffee. In the afternoon, she [[painted::paint|paints|painting]] (paint) a wall. At night, she [[felt::feel|feels|feeling]] (feel) very tired.",
"Tom is getting ready for a trip. He [[has packed::have packed|has pack|has packing]] (pack) his suitcase. He [[has printed::have printed|has print|has printing]] (print) his ticket. He [[has just charged::have just charged|has just charge|has just charging]] (just / charge) his phone. He [[hasn’t found::haven’t found|hasn’t find|hasn’t finding]] (not / find) his passport yet. He [[has looked::have looked|has look|has looking]] (look) in every drawer.",
"At eight o’clock last night, the whole family was busy. Ben [[was doing::were doing|was do|were do]] (do) his homework. His mother [[was cooking::were cooking|was cook|were cook]] (cook) dinner. His father [[was fixing::were fixing|was fix|were fix]] (fix) a lamp. His sisters [[were playing::was playing|were play|was play]] (play) a game. The cat [[was sleeping::were sleeping|was sleep|were sleep]] (sleep) on the sofa.",
"Last weekend, Sara [[went::go|gone|going]] (go) camping. She [[slept::sleep|sleeps|sleeping]] (sleep) in a small tent. On Saturday, she [[climbed::climb|climbs|climbing]] (climb) a hill. At the top, she [[took::take|taken|taking]] (take) many photos. On Sunday, she [[drove::drive|driven|driving]] (drive) back home.",
"Mia loves her new flat. She [[has bought::have bought|has buy|has buying]] (buy) a sofa. She [[has hung::have hung|has hang|has hanging]] (hang) some pictures. She [[has just met::have just met|has just meet|has just meeting]] (just / meet) her neighbours. She [[hasn’t painted::haven’t painted|hasn’t paint|hasn’t painting]] (not / paint) the kitchen yet. She [[has already invited::have already invited|has already invite|has already inviting]] (already / invite) her friends.",
"When I arrived at the park, many things were happening. A man [[was selling::were selling|was sell|were sell]] (sell) balloons. Some children [[were flying::was flying|were fly|was fly]] (fly) kites. A girl [[was riding::were riding|was ride|were ride]] (ride) a bike. Two women [[were talking::was talking|were talk|was talk]] (talk) on a bench. A dog [[was chasing::were chasing|was chase|were chase]] (chase) a ball.",
"Two days ago, Dan [[lost::lose|loses|losing]] (lose) his wallet. He [[looked::look|looks|looking]] (look) for it everywhere. Then he [[phoned::phone|phones|phoning]] (phone) the café. A waiter [[said::say|says|saying]] (say) it was there. Dan [[thanked::thank|thanks|thanking]] (thank) him many times.",
"Lena is learning to cook. She [[has made::have made|has make|has making]] (make) soup three times. She [[has tried::have tried|has try|has trying]] (try) some new recipes. She [[has just baked::have just baked|has just bake|has just baking]] (just / bake) her first loaf of bread. She [[hasn’t cooked::haven’t cooked|hasn’t cook|hasn’t cooking]] (not / cook) fish yet. Her family [[has enjoyed::have enjoyed|has enjoy|has enjoying]] (enjoy) every meal.",
"The lights went out at nine. Max [[was reading::were reading|was read|were read]] (read) a comic. His brother [[was brushing::were brushing|was brush|were brush]] (brush) his teeth. His parents [[were watching::was watching|were watch|was watch]] (watch) the news. His grandmother [[was writing::were writing|was write|were write]] (write) a letter. Outside, the wind [[was blowing::were blowing|was blow|were blow]] (blow) hard.",
"Last year, Anna [[decided::decide|decides|deciding]] (decide) to get fit. She [[joined::join|joins|joining]] (join) a sports club. She [[began::begin|begins|beginning]] (begin) to run twice a week. In May, she [[ran::run|runs|running]] (run) five kilometres. Her friends [[were::was|be|being]] (be) very proud of her."],
B1:[
"Before the guests arrived, Anna [[had cleaned]] (clean) the whole flat. She [[had bought]] (buy) some flowers that morning. She [[had also baked]] (also / bake) a lemon cake. Her brother [[had not finished]] (not / finish) laying the table, so she helped him. By seven o’clock, the flat [[had become]] (become) quiet again.",
"Ben’s grandparents’ house [[is visited]] (visit) by the whole family every summer. Last year a tree house [[was built]] (build) for them in the garden. The wood [[was given]] (give) to the family by a neighbour. The walls [[were painted]] (paint) green. Now the tree house [[is used]] (use) almost every day.",
"Mia is very tired today. She [[has been studying]] (study) since eight o’clock. She [[has been reading]] (read) her notes all morning. She [[has been writing]] (write) practice answers for two hours. Her phone [[has been ringing]] (ring), but she has not answered it. Her mother [[has been bringing]] (bring) her cups of tea.",
"When Tom got to the station, the train [[had left]] (leave). He [[had forgotten]] (forget) to set his alarm. He [[had not had]] (not / have) any breakfast either. His friends [[had saved]] (save) him a seat, but it stayed empty. Luckily, he [[had kept]] (keep) enough money for a taxi.",
"The town library [[was opened]] (open) in 1925. Thousands of books [[are borrowed]] (borrow) from it every month. Last winter the roof [[was damaged]] (damage) in a storm. The money for the repairs [[was collected]] (collect) by local people. Today the library [[is visited]] (visit) by more readers than ever.",
"Sara looks dusty. She [[has been tidying]] (tidy) the garage all afternoon. She [[has been throwing]] (throw) away old boxes. Her dad [[has been helping]] (help) her since three o’clock. They [[have been finding]] (find) toys from her childhood all afternoon. It [[has been raining]] (rain), so they have not been able to work outside.",
"By the time Dan was twenty, he [[had visited]] (visit) ten countries. He [[had learnt|had learned]] (learn) two languages. He [[had worked]] (work) as a waiter and as a guide. He [[had never flown]] (never / fly) first class, however. His parents [[had always encouraged]] (always / encourage) him to travel.",
"In our school, lunch [[is served]] (serve) at twelve o’clock. The vegetables [[are grown]] (grow) on a local farm. The menu [[is changed]] (change) every week. Yesterday a delicious soup [[was made]] (make). All the plates [[were washed]] (wash) by two o’clock.",
"Lena has red cheeks. She [[has been running]] (run) in the park. She [[has been training]] (train) for a race since March. Her coach [[has been giving]] (give) her advice. She [[has been eating]] (eat) healthier food recently. She [[has been sleeping]] (sleep) much better too.",
"Max could not get into his house because he [[had lost]] (lose) his key. His sister [[had gone]] (go) to a concert. His parents [[had not come]] (not / come) home yet. A neighbour, who [[had seen]] (see) him through the window, invited him in. She [[had just made]] (just / make) some hot chocolate."],
B2:[
"Last year, our company [[moved]] (move – past simple) to a new building. Before that, we [[had rented]] (rent – past perfect) two small rooms. So far this year, we [[have hired]] (hire – present perfect) six people. Right now, the manager [[is interviewing]] (interview – present continuous) another one. By next spring, we [[will have filled]] (fill – future perfect) every desk.",
"The festival preparations are going well. The main stage [[is being built]] (build – present continuous passive) at the moment. All the lights must [[be tested]] (test – modal passive) by Friday. The tickets [[have been printed]] (print – present perfect passive) already. The field [[was being cleared]] (clear – past continuous passive) when we arrived. By tomorrow, the seats [[will have been delivered]] (deliver – future perfect passive).",
"Nina [[has been learning]] (learn – present perfect continuous) Japanese for a year. She [[started]] (start – past simple) after a holiday in Kyoto. Before the trip, she [[had never studied]] (never / study – past perfect) an Asian language. She [[practises]] (practise – present simple) every morning. By December, she [[will have completed]] (complete – future perfect) the beginners’ course.",
"The old theatre is changing. It [[is being restored]] (restore – present continuous passive) this year. The original paintings must [[be protected]] (protect – modal passive) during the work. A large donation [[has been received]] (receive – present perfect passive). The floor [[was being replaced]] (replace – past continuous passive) when the water leak was found. By June, the whole roof [[will have been repaired]] (repair – future perfect passive).",
"This time last week, I [[was lying]] (lie – past continuous) on a beach. I [[had been]] (be – past perfect) there for three days when my boss phoned. I [[have not checked]] (not / check – present perfect) my email since then. At the moment, I [[am sitting]] (sit – present continuous) at my desk. This time tomorrow, I [[will be flying]] (fly – future continuous) to Berlin.",
"The laboratory is busy. The new samples [[are being analysed|are being analyzed]] (analyse – present continuous passive). The results must [[be checked]] (check – modal passive) twice. A report [[has been written]] (write – present perfect passive) for the director. The equipment [[was being cleaned]] (clean – past continuous passive) when the alarm rang. By Monday, the findings [[will have been published]] (publish – future perfect passive).",
"Omar [[has written]] (write – present perfect) three short stories so far. He [[wrote]] (write – past simple) the first one at school. He [[had not shown]] (not / show – past perfect) it to anyone before his teacher found it. He [[has been working]] (work – present perfect continuous) on a novel since January. By next summer, he [[will have finished]] (finish – future perfect) it.",
"The hospital is being modernised. A new wing [[is being added]] (add – present continuous passive). Visitors must [[be directed]] (direct – modal passive) to the side entrance. Extra nurses [[have been employed]] (employ – present perfect passive). Patients [[were being moved]] (move – past continuous passive) when I called. By autumn, the old beds [[will have been replaced]] (replace – future perfect passive).",
"When we met, Julia [[was working]] (work – past continuous) in a café. She [[had already decided]] (already / decide – past perfect) to open her own. She [[saved]] (save – past simple) money for two years. Today she [[owns]] (own – present simple) a popular bakery. By the end of this year, she [[will have opened]] (open – future perfect) a second one.",
"The city park is getting ready for spring. New paths [[are being laid]] (lay – present continuous passive). Dogs must [[be kept]] (keep – modal passive) on a lead near the lake. Hundreds of bulbs [[have been planted]] (plant – present perfect passive). The fountain [[was being repaired]] (repair – past continuous passive) when I walked past. By April, the benches [[will have been painted]] (paint – future perfect passive)."],
C1:["By the time the inquiry opened, several documents [[had disappeared]] (disappear). Staff claimed they [[had never seen]] (never / see) them. The chairman, who [[was said]] (say) to be furious, demanded answers. He insisted that every office [[be searched|should be searched]] (search). No explanation [[has been offered]] (offer) to this day.", "The old mill [[is being converted]] (convert) into flats at the moment. It [[had stood]] (stand) empty for twenty years before a buyer was found. Local people would rather it [[had become]] (become) a community centre. The developer promises that the original features [[will be preserved]] (preserve). Work [[is expected]] (expect) to finish next spring.", "Had I [[known]] (know) what the job involved, I might have refused it. I remember [[being told]] (tell) that travel would be occasional. Instead, I seem [[to have spent]] (spend) half the year in airports. I am not used to [[living]] (live) out of a suitcase. It is time I [[looked]] (look) for something else.", "Researchers [[have been studying]] (study) the colony for over a decade. The birds [[are thought]] (think) to recognise one another by voice. Each chick appears [[to learn]] (learn) its parents’ call before hatching. If the noise from the road [[continues]] (continue) to grow, the colony may move. By next year, the team [[will have recorded]] (record) thousands of calls.", "No sooner had the sale [[begun]] (begin) than the website crashed. Thousands of customers were left [[staring]] (stare) at a blank screen. The company apologised for not [[having prepared|preparing]] (prepare) properly. It suggested that shoppers [[try|should try]] (try) again later. Many are unlikely [[to return]] (return).", "She objected to [[being photographed]] (photograph) without her permission. The reporter denied [[having taken|taking]] (take) any pictures. However, several images [[were found]] (find) on his camera. He should [[have deleted]] (delete) them when asked. The editor has promised that they [[will not be published]] (not / publish).", "If the river [[had not been dredged]] (not / dredge) last year, the town would be under water now. Residents [[have been urged]] (urge) to stay alert. Sandbags [[are being handed]] (hand) out at the station. Few expect the rain [[to stop]] (stop) before Friday. Several roads are likely [[to remain]] (remain) closed.", "He is believed [[to have written]] (write) the poem as a student. The manuscript, [[discovered]] (discover) in an attic, is in poor condition. Experts are still trying [[to establish]] (establish) its age. They would not risk [[exposing]] (expose) it to daylight. It [[is to be displayed]] (display) in a darkened room next month.", "I wish you [[had consulted]] (consult) me before agreeing. We cannot afford [[to take]] (take) on any more work. Not only [[are we]] (we / be) short of staff, but the deadline is absurd. I would suggest [[phoning]] (phone) them this afternoon. Otherwise we risk [[letting]] (let) everyone down.", "The scheme was supposed [[to reduce]] (reduce) traffic, but it has had the opposite effect. Drivers [[have been taking]] (take) side streets to avoid the charge. Residents complain of [[being woken]] (wake) by lorries at dawn. The council admits it [[ought to have foreseen]] (ought / foresee) this. A review [[is due]] (be / due) next month."],
C2:["Had the warnings [[been heeded]] (heed), the disaster might have been averted. Instead, engineers who [[had raised]] (raise) concerns were quietly moved elsewhere. The inquiry found it inconceivable that managers [[should not have known|could not have known]] (should / not / know). It recommended that the department [[be restructured|should be restructured]] (restructure). None of this is likely [[to satisfy]] (satisfy) the families.", "The author, [[having spent]] (spend) a decade on her first novel, produced the second in six months. It shows. Characters who [[ought to have been developed|should have been developed]] (ought / develop) remain sketches. One senses that she [[was being pressed]] (press – past continuous passive) by her publisher. Were she [[to take]] (take) more time, the results would surely be different. As it is, the book reads as though it [[were|was]] (be) a draft.", "By the end of the decade, the glacier [[will have retreated]] (retreat) by another kilometre. Scientists [[have been monitoring]] (monitor) it since the 1960s. Few of them expected the ice [[to vanish]] (vanish) so quickly. It is imperative that the data [[be preserved|should be preserved]] (preserve). Future researchers will want to know what [[was lost]] (lose).", "No sooner [[had the merger been]] (the merger / be) announced than rumours began to fly. Staff resented [[not having been consulted|not being consulted]] (not / consult). Several are said [[to be looking]] (look) for work elsewhere. The directors would rather the matter [[had remained]] (remain) private. It is a little late for [[wishing]] (wish) that.", "I distinctly remember [[locking]] (lock) the door. Yet when I returned, it [[was standing]] (stand) wide open. Someone must [[have been watching]] (watch) the house. Nothing appeared [[to have been taken]] (take), which somehow made it worse. I would have felt easier [[had something been]] (something / be) missing.", "The treaty, [[signed]] (sign) amid much ceremony, has proved toothless. Neither side shows any sign of [[honouring|honoring]] (honour) it. Observers had hoped that it [[would pave]] (pave) the way for lasting peace. They now fear [[having been]] (be) naive. Unless pressure [[is brought]] (bring) to bear, nothing will change.", "He is not a man [[to be trifled]] (trifle) with. Cross him, and you [[will find]] (find) doors closing all over town. I have known rivals [[to move|move]] (move) abroad rather than face him. Not that he [[would admit]] (admit) to any of this. He prefers [[to be thought]] (think) of as harmless.", "Given the chance again, I [[would not hesitate]] (not / hesitate). The work was gruelling, but I would not have missed [[being]] (be) part of it. There were nights when we seemed [[to be getting]] (get) nowhere. Then, just as we [[were about to give]] (be about / give) up, the answer arrived. It had been [[staring]] (stare) us in the face.", "The museum is under pressure [[to return]] (return) the sculptures. It argues that they [[are being cared]] (care – present continuous passive) for properly where they are. Critics reply that this is beside the point, the objects [[having been removed]] (remove) without consent. The debate [[has been rumbling]] (rumble) on for years. It shows no sign of [[abating]] (abate).", "Little [[did we imagine]] (we / imagine) what the winter had in store. The road [[being]] (be) impassable, we were cut off for nine days. Supplies, which we [[had taken]] (take) for granted, soon ran low. My father insisted that nothing [[be wasted|should be wasted]] (waste). I have not [[thrown]] (throw) away a crust since."]
};
/* gap markup: [[answer|also accepted::wrong|wrong|wrong]] */
const gaps=x=>[...x.matchAll(/\[\[(.+?)\]\]/g)].map(m=>m[1].split("::")[0]);
const gopts=x=>[...x.matchAll(/\[\[(.+?)\]\]/g)].map(m=>{const[a,d]=m[1].split("::");return d?shuf([a.split("|")[0],...d.split("|")]):null});
const plain=a=>a.split("::")[0].split("|")[0];
const story=(l,t)=>({h:`FILL THE TEXT (verbs): put each verb in brackets in the correct form – ${SK[l][t%SK[l].length]} (5 points)`,x:ST[l][t]});
const NREG=[4,4,4,4,4,3,3,3,3,3];
function buildTest(l,t){
 if(t>=10)return buildSpecial(l,t);
 if(!CP[l])CP[l]=LV[l].c.map((c,i)=>({c,it:pool(c,hash(l+i))}));
 const out=[];
 CP[l].forEach((p,ci)=>p.it.slice(t*NREG[ci],(t+1)*NREG[ci]).forEach(q=>{
  if(p.c.t=="m"){const s=shuf(q[2]);out.push(["m",p.c.h,q[0],s,s.indexOf(q[1])])}else out.push(["f",p.c.h,q[0],q[2]?shuf([q[1].split("|")[0],...q[2]]):null,q[1]])}));
 const c1=CZ[l][t],s=story(l,t);
 out.push(["c",CH,c1,gopts(c1),gaps(c1)]);out.push(["c",s.h,s.x,gopts(s.x),gaps(s.x)]);
 const rd=RD[l][t];rd.slice(1).forEach(qq=>{const a=qq.split("~"),o=a[1].split("|"),sh=shuf(o);out.push(["m",RH,a[0],sh,sh.indexOf(o[0]),rd[0]])});
 return out}
const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/\blearnt\b/g,"learned").replace(/\bburnt\b/g,"burned").replace(/\bpractic(ed|ing)\b/g,"practis$1").replace(/\s+/g," ").trim();
const LH1="LISTENING (sentence): listen, then choose the correct answer",LH2="LISTENING (fill in the gaps): listen and write the missing words (5 points)",LH3="LISTENING (text): listen to the text, then answer the questions",SH1="SPEAKING (read aloud): read the sentence out loud (2 points)",SH2="SPEAKING (answer): answer the question out loud in a full sentence (2 points)";
const LR={A1:.85,A2:.9,B1:.95,B2:1,C1:1.02,C2:1.06};
const LD={
A1:{s:["My birthday is on the fifth of May.~When is the birthday?~5th May|15th May|5th June","The shop opens at nine o’clock.~What time does the shop open?~9:00|8:00|10:00","I have two brothers and one sister.~How many brothers does the speaker have?~two|one|three","She is wearing a red dress and black shoes.~What colour are her shoes?~black|red|white","The cat is under the table.~Where is the cat?~under the table|on the table|in the box","My phone number is seven, four, one, eight, two.~What is the last number?~two|eight|one","It is cold and rainy today.~What is the weather like?~cold and rainy|hot and sunny|warm and windy","He plays football every Saturday.~When does he play football?~every Saturday|every Sunday|every day","We are having pasta for dinner.~What are they having for dinner?~pasta|pizza|fish","My mother works in a hospital.~Where does the speaker’s mother work?~in a hospital|in a school|in a bank"],
g:["My name is [[Tina::Lina|Nina|Gina]]. I am [[eleven::seven|twelve|ten]] years old. I live in a [[small::big|new|old]] town. I have a [[dog::cat|fish|bird]]. His name is [[Max::Rex|Sam|Ben]].","On Saturday I get up at [[nine::eight|ten|five]]. I eat [[bread::eggs|rice|cake]] and drink [[milk::tea|juice|water]]. Then I go to the [[park::shop|school|zoo]] with my [[friends::cousins|parents|brothers]]."],
t:[["Hello, I’m Ben. I’m twelve and I live in a big house with my parents. My room is next to the kitchen. I have a blue bike and a small dog called Spot. After school I play with Spot in the garden. At six o’clock we have dinner.","How old is Ben?~twelve|ten|eleven","Who does he live with?~his parents|his friends|his aunt","What is next to his room?~the kitchen|the garden|the bathroom","What is the dog’s name?~Spot|Max|Rex","When do they have dinner?~at six|at seven|at five"],
["Today is Sunday. Anna and her mum go to the market. They buy apples, bread and cheese. The apples are red and very cheap. Then they have an ice cream in the park. Anna chooses chocolate. She is very happy.","Where do they go?~to the market|to school|to the zoo","What do they buy?~apples, bread and cheese|fish and rice|milk and eggs","What colour are the apples?~red|green|yellow","Where do they have ice cream?~in the park|at home|at the market","What does Anna choose?~chocolate|vanilla|strawberry"]]},
A2:{s:["The train to Manchester leaves from platform four at ten past nine.~Which platform is it?~platform four|platform nine|platform ten","I’d like a cheese sandwich and a large orange juice, please.~What does the speaker want to drink?~orange juice|apple juice|tea","Could you tell me how to get to the post office?~What does the speaker want?~directions to the post office|a taxi|a stamp","I’ve lost my wallet, so I’m going to the police station.~Why is the speaker going to the police?~they lost their wallet|they saw an accident|they need a map","The film starts at half past seven, but we should arrive early.~When does the film start?~7:30|7:15|8:30","My sister is taller than me, but I am older.~Who is older?~the speaker|the sister|they are twins","Because of the rain, the match has been cancelled.~Why was the match cancelled?~the rain|the cold|a strike","I usually go to work by bus, but today I’m walking.~How does the speaker go to work today?~on foot|by bus|by car","You mustn’t use your phone during the exam.~What is forbidden?~using a phone|using a pen|asking questions","We’re going to have a picnic by the lake if the weather is nice.~Where will they have a picnic?~by the lake|in the park|at home"],
g:["Last weekend I visited my [[grandparents::cousins|neighbours|teachers]] in the [[countryside::city|mountains|village]]. We went for a long [[walk::drive|swim|ride]] and picked some [[mushrooms::apples|flowers|strawberries]]. In the evening, my grandmother cooked a delicious [[soup::cake|salad|pie]].","The flight to [[Madrid::Milan|London|Lisbon]] was delayed by two [[hours::days|weeks|minutes]]. We waited at the [[airport::station|hotel|port]] and read [[magazines::newspapers|books|comics]]. At last, the [[plane::train|bus|ship]] took off."],
t:[["Good morning, how can I help you? I’m looking for a jacket for my brother. He’s tall and thin, and he likes dark colours. We have this black one for sixty euros, or a blue one for forty-five. The blue one looks nice. Can I try it on? Of course. The changing rooms are at the back.","Who is the jacket for?~the speaker’s brother|the speaker|a friend","What does he like?~dark colours|bright colours|big sizes","How much is the blue jacket?~45 euros|60 euros|40 euros","What does the customer want to do?~try on the blue one|buy the black one|leave the shop","Where are the changing rooms?~at the back|upstairs|near the door"],
["Hi Sam, it’s Julia. I’m calling about Saturday. The party starts at eight, not seven, because Tom has to work late. Could you bring some drinks? I’ll make the food. Also, don’t forget your swimming costume, because we’re using the pool! Call me back if you can’t come. Bye!","Who is calling?~Julia|Tom|Sam","What time does the party start?~eight|seven|nine","Why is it later?~Tom works late|it is raining|the food isn’t ready","What should Sam bring?~drinks|food|music","What else should Sam bring?~a swimming costume|a gift|a towel"]]},
B1:{s:["If the weather stays bad, the outdoor concert will be moved to the main hall.~Where will the concert be if it rains?~in the main hall|outside|in the park","By the time we arrived, the film had already started.~What had happened when they arrived?~the film had started|the film was over|the cinema was closed","Despite the heavy traffic, we managed to get to the airport on time.~What was the problem?~heavy traffic|a broken car|bad weather","I’ve been learning the guitar for six months, and I’m finally able to play a whole song.~How long has the speaker been learning?~six months|six years|six weeks","The manager asked me whether I could start the following Monday.~What did the manager ask?~if the speaker could start on Monday|if the speaker wanted a break|about the salary","Unless you book in advance, you won’t get a table on Friday night.~What should you do to get a table?~book in advance|arrive late|go on Saturday","My flat is much smaller than my parents’ house, but it’s closer to my work.~What is good about the flat?~it is closer to work|it is bigger|it is cheaper","She told me she’d been working there since January.~How long had she worked there?~since January|since June|for ten years","I would have called you earlier, but my battery died.~Why didn’t the speaker call earlier?~the battery died|they forgot the number|they were asleep","The tickets, which cost twenty-five euros each, sold out in less than an hour.~How much was each ticket?~25 euros|15 euros|20 euros"],
g:["Scientists have recently discovered that [[sleeping]] for eight hours can improve your [[memory]]. They studied a group of [[students]] for three months. The students who slept well got much better [[results]] in their [[exams]].","The new [[museum]] will open next [[spring]] in the old [[factory]]. It will have a [[café]], a gift shop and a large [[garden]] for visitors."],
t:[["Last year I decided to change my life completely. I quit my office job and opened a small bakery in my village. At first, I worked fourteen hours a day and earned almost nothing. But people started to talk about my bread, and soon there was a queue outside every morning. Now I employ three people. It was the hardest decision I’ve ever made, but I have no regrets.","What did the speaker do last year?~quit a job and opened a bakery|moved abroad|retired|studied baking","How hard did the speaker work at first?~fourteen hours a day|four hours a day|eight hours a day|only at weekends","Why did the bakery become successful?~people talked about the bread|a TV show|low prices|a big advertisement","How many people work for the speaker now?~three|thirty|none|thirteen","How does the speaker feel?~no regrets|regretful|worried|bored"],
["Attention, passengers on the eighteen forty train to Edinburgh. Due to a signal failure near York, this train will be delayed by approximately forty minutes. We apologise for the inconvenience. Passengers who wish to continue their journey by bus can collect a free ticket from the information desk. Refreshments are available at the café on platform two.","Where is the train going?~Edinburgh|York|London|Glasgow","Why is the train delayed?~a signal failure|bad weather|a strike|an accident","How long is the delay?~about forty minutes|four hours|ten minutes|one day","What can passengers get at the desk?~a free bus ticket|a cash refund|a free meal|a taxi","Where is the café?~on platform two|on platform one|at the entrance|upstairs"]]},
B2:{s:["Had I known about the delay, I would have taken a different route.~What does the speaker say?~they didn’t know about the delay|they knew about the delay|they enjoyed the route|they cancelled the trip","The report, which was published yesterday, has been widely criticised for ignoring the effects on small businesses.~What is the criticism?~it ignores small businesses|it is too long|it was published late|it is wrong about prices","She’s not exactly thrilled about moving abroad, but she realises it’s a great opportunity.~How does she feel?~not very excited|extremely happy|angry|terrified","Not only did they lose the match, they also had two players injured.~What happened to the team?~they lost and had injuries|they won|they drew|they were disqualified","I’m afraid the manager is tied up in a meeting. Would you like to leave a message?~What does the speaker offer?~to take a message|to call back|to arrange a meeting|to wait","Prices are expected to rise sharply over the coming months owing to supply shortages.~Why will prices rise?~supply shortages|higher wages|new taxes|bad weather","He was supposed to be here by now; he must have got stuck in traffic.~What does the speaker think?~he is probably in traffic|he forgot|he cancelled|he is ill","Contrary to what most people believe, the experiment was a complete success.~What did people believe?~it was not successful|it was dangerous|it was expensive|it was short","The proposal was turned down, mainly because it was far too expensive.~Why was it rejected?~it was too expensive|it was too complicated|it was too late|it was too risky","I’d rather you didn’t mention it to anyone until the announcement is official.~What does the speaker want?~to keep it secret|to make an announcement|a promotion|an apology"],
g:["The [[economy]] has grown more slowly than [[experts]] predicted. Unemployment has fallen, but [[wages]] remain low. Many [[families]] say they are struggling to pay their [[bills]].","Climate change is one of the greatest [[challenges]] of our time. Governments must reduce [[emissions]] and invest in [[renewable]] energy. Otherwise, [[sea]] levels will continue to [[rise]]."],
t:[["When I first visited Tokyo, I was overwhelmed by the crowds, the noise and the sheer size of the place. Yet within a week I had come to appreciate the extraordinary politeness of the people and the efficiency of the trains, which run to the second. What struck me most, however, was the silence on the metro: hundreds of people, and not a single phone call. I returned home determined to learn Japanese, although I’m still at the very beginning.","What was the writer’s first reaction to Tokyo?~overwhelmed|delighted|bored|frightened","What did the writer appreciate?~politeness and efficient trains|cheap food|the weather|the nightlife","What struck the writer most?~the silence on the metro|the crowds|the prices|the architecture","What did the writer decide after returning?~to learn Japanese|to move to Tokyo|never to return|to write a book","How good is the writer’s Japanese?~just a beginner|fluent|intermediate|excellent"],
["The mayor has announced a controversial plan to ban cars from the city centre by twenty thirty. Supporters claim it will cut pollution and make streets safer, while critics fear that shops will lose customers and elderly residents will struggle to get around. The council says it will expand the tram network and provide free shuttle buses before the ban begins. A public consultation will run until the end of March, after which the final decision will be made.","What is the plan?~ban cars from the centre by 2030|build more roads|close the shops|raise bus prices","What do supporters say?~less pollution and safer streets|more tourists|cheaper housing|faster cars","What worries critics?~shops and elderly residents|the tram|the cost of buses|noise","What will the council provide before the ban?~trams and free shuttles|free parking|new roads|car subsidies","When will the final decision be made?~after the consultation in March|immediately|in 2030|next week"]]},
C1:{s:["I wouldn’t say the film was bad, but I kept glancing at my watch.~What does the speaker imply?~the film was boring|the film was excellent|the film was too short|their watch was broken", "We’d have missed the connection had the first train not been held for us.~What happened?~they made the connection|they missed the second train|the first train left early|they cancelled the journey", "To be honest, I’m in two minds about accepting the offer.~How does the speaker feel?~undecided|delighted|offended|determined", "The lecture was, shall we say, somewhat less gripping than the title suggested.~What is the speaker’s opinion?~the lecture was dull|the title was dull|the lecture was thrilling|the lecture was cancelled", "You needn’t have cooked; we ate on the way.~What happened?~the listener cooked unnecessarily|nobody cooked|the speaker cooked|they will eat later", "It’s not that I don’t want to help, it’s that I simply haven’t the time.~Why won’t the speaker help?~they are too busy|they are unwilling|they don’t know how|they weren’t asked", "Sales are up, admittedly, but hardly by as much as we’d banked on.~What is true about sales?~they rose less than expected|they fell|they doubled as planned|they did not change", "If anything, the new system has made matters worse.~What does the speaker think of the new system?~it has not helped at all|it works brilliantly|it is slightly better|it has not been installed", "She’s the last person I’d expect to lose her temper.~What do we learn about her?~she is usually calm|she is often angry|she left last|she is unpredictable", "I might as well have been talking to a brick wall.~What does the speaker mean?~nobody was listening|the room had thick walls|they spoke very quietly|the talk went well"],
g:["Many cities are now [[planting]] trees as a way of coping with extreme [[heat]]. A mature tree can lower the temperature of a street by several [[degrees]]. The difficulty is that young trees need regular [[water]] and take decades to reach their full [[size]].", "The museum is looking for [[volunteers]] to help during the summer [[exhibition]]. No previous [[experience]] is required, although applicants should enjoy talking to the [[public]]. Training will be provided during the first [[week]] of June."],
t:[["I spent fifteen years as an accountant before I retrained as a carpenter. People assume I did it because I hated numbers, but that’s not so. What I couldn’t bear was never seeing the end of anything: there was always another quarter, another report. Now I finish a table and there it is. I earn a good deal less, and the first winter was frightening, but I sleep soundly, which I hadn’t done in years.", "What did the speaker do before?~worked as an accountant|sold furniture|taught maths|managed a factory", "Why did the speaker change careers?~work never felt finished|they hated numbers|they were dismissed|they wanted more money", "What does the speaker enjoy now?~seeing a completed object|writing reports|working with figures|travelling", "How does the income compare?~it is considerably lower|it is higher|it is the same|there is none", "What has improved?~their sleep|their salary|their holidays|their maths"], ["Good morning and welcome aboard. I’m afraid this morning’s crossing to the island will take a little longer than usual, around ninety minutes, because of strong winds in the channel. The upper deck is closed for your safety. The café on the middle deck is open, though only cold food is available as we’re having a problem with the oven. Passengers with cars should not return to the vehicle deck until you hear the announcement.", "How long will the crossing take?~about ninety minutes|about nineteen minutes|three hours|forty minutes", "Why is it slower?~strong winds|engine trouble|fog|too many cars", "Which area is closed?~the upper deck|the café|the middle deck|the whole ship", "Why is only cold food served?~the oven is faulty|the cook is away|the winds are strong|it is too early", "When may drivers return to their cars?~after an announcement|whenever they like|after ninety minutes exactly|not at all"]]},
C2:{s:["I can’t say I was exactly bowled over by the performance.~What does the speaker imply?~they were unimpressed|they were astonished|they fell over|they missed it", "Had she been any more forthright, she’d have been shown the door.~What is meant?~she was nearly too blunt|she left early|she was very timid|she could not find the exit", "It’s all very well for him to talk; he won’t be the one picking up the pieces.~What is the speaker’s complaint?~others will face the consequences|he talks too quietly|something was broken today|he refuses to talk", "That’s one way of looking at it, I suppose.~What does the speaker mean?~they doubt the view|they fully agree|they cannot see|they want a picture", "Far be it from me to interfere, but that ladder doesn’t look safe.~What is the speaker doing?~giving a tactful warning|refusing to comment|asking to borrow a ladder|praising the listener", "We could hardly have asked for a warmer welcome.~How was the welcome?~extremely warm|rather cool|too hot|there was none", "He’s nothing if not persistent.~What is said about him?~he is very persistent|he is not persistent|he has nothing|he gives up easily", "I’d have gone like a shot, only I’d promised to mind the children.~Why didn’t the speaker go?~an earlier promise|a lack of interest|an injury|they were not invited", "If that’s his idea of tidy, I’d hate to see messy.~What does the speaker think?~it is not tidy at all|it is spotless|he dislikes mess|they haven’t seen the room", "The less said about the catering, the better.~What is implied?~the food was poor|the food was excellent|nobody ate|talking is forbidden"],
g:["The committee’s findings, though hardly [[surprising]], make uncomfortable [[reading]]. Time and again, warnings were [[dismissed]] as exaggerated. What is needed now is not another [[review]] but the [[willingness]] to act.", "Her lecture was a model of [[clarity]]. She took a notoriously [[difficult]] subject and made it seem almost [[obvious]], without ever [[resorting]] to [[oversimplification]]."],
t:[["When people hear that I restore old clocks, they imagine something soothing. There are days like that. But mostly it’s detective work, and the chief suspect is usually whoever repaired the thing last. You find a part filed down to fit, a spring from a different maker, all done with the best intentions. It’s made me modest. Somebody, fifty years from now, will open one of mine and mutter exactly what I mutter. So I leave a note inside saying what I changed and why.", "How does the speaker mainly describe the work?~investigating earlier repairs|relaxing and simple|mostly selling clocks|designing new clocks", "Who is jokingly the “chief suspect”?~the previous repairer|the original maker|the owner|the speaker", "What effect has the work had?~it has made the speaker humble|it has made the speaker rich|it has caused frustration with owners|it has ended the hobby", "What does the speaker expect in the future?~to be criticised by another restorer|to stop working|clocks to vanish|to win a prize", "Why leave a note?~to explain the changes made|to advertise|to record the price|to warn the owner"], ["On tonight’s programme we ask whether cities should stop building for the car. My own view, for what it’s worth, has shifted. I used to regard the campaigners as romantics. What changed my mind wasn’t their arguments but their spreadsheets: the sheer cost of maintaining roads that a shrinking tax base can’t support. That said, I part company with those who would ban cars outright. Anyone who has tried to get an elderly parent to hospital by bus will understand why.", "What is the programme about?~designing cities around cars|buying a new car|hospital funding|the history of buses", "How did the speaker once see the campaigners?~as unrealistic idealists|as experts|as dangerous|as friends", "What changed the speaker’s mind?~financial evidence|emotional appeals|a personal accident|a new law", "Where does the speaker disagree with some campaigners?~on a total ban|on road costs|on public spending|on hospitals closing", "What is the bus example meant to show?~some people still need cars|buses are cheap|hospitals are too far|the elderly dislike travel"]]}
};
const SD={
A1:{r:["My name is Tina and I am twelve.","I like pizza and ice cream.","She has a small white cat.","We go to school by bus.","The park is near my house.","He plays football on Saturday.","Where do you live?","It is sunny and warm today.","My brother is tall and funny.","I get up at seven o’clock."],
q:["What is your name?~3~(my name is|i am|i'm)~My name is Tina.","How old are you?~3~(i am|i'm|years old)~I am twelve years old.","Where do you live?~3~(i live|live in|in )~I live in Skopje.","What do you like to eat?~3~(i like|i eat|i love)~I like pasta and fruit.","What do you do after school?~3~(i play|i watch|i do|i go|i read|i eat|i have|i help)~I play with my friends."]},
A2:{r:["Yesterday I went to the cinema with my friends.","She has lived in this city for five years.","If it rains tomorrow, we will stay at home.","Could you tell me where the station is, please?","My sister is taller than me, but I am older.","I was watching television when the phone rang.","We are going to travel to Spain next summer.","You should drink more water and sleep more.","How much does this jacket cost?","I have never been to London, but I would like to go."],
q:["What did you do last weekend?~4~(i went|i visited|i played|i watched|i stayed|i met|i was|i had|i did)~I went to the park and I met my friends.","What are you going to do next summer?~4~(going to|i will|i'll|i want)~I am going to visit the sea.","Describe your best friend.~5~( is | has | likes |he |she )~She is tall and she likes music.","What do you usually have for breakfast?~4~(i usually|i have|i eat|i drink)~I usually have bread and milk.","Have you ever been abroad? Where?~3~(i have|i've|never|yes|no)~Yes, I have. I have been to Greece."]},
B1:{r:["If I had more free time, I would learn to play the piano.","By the time we arrived, the concert had already finished.","The book that I borrowed from the library was fascinating.","She asked me whether I had finished my homework.","I have been working here for almost three years.","Despite the rain, we enjoyed the trip enormously.","The new bridge was built to reduce traffic in the city.","He must be exhausted after such a long journey.","I’m looking forward to meeting your family next month.","Unless you hurry, you will miss the last bus."],
q:["Tell me about your job or your studies.~6~(i work|i study|i am|i'm|my job|my studies)~I study languages at university and I enjoy it.","What would you do if you won the lottery?~6~(would|i'd)~I would buy a house and travel the world.","Describe a memorable trip you have taken.~7~(i went|we went|i visited|was|were|had)~Last summer we went to the sea and it was wonderful.","What are the advantages of living in a big city?~7~(because|advantage|can|there are|you can)~You can find more jobs and there are many things to do.","How has technology changed your life?~7~(has|have|changed|can|easier)~Technology has made my life easier because I can study online."]},
B2:{r:["Had I known about the delay, I would have taken another route.","Not only did he forget the meeting, but he also lost the documents.","The proposal was rejected, mainly because it was far too expensive.","Governments should invest more in renewable energy, otherwise the damage will be irreversible.","She is said to be one of the most influential scientists of her generation.","I would rather you didn’t mention this to anyone.","Despite having studied for weeks, he failed to reach the required standard.","The more you practise, the more confident you become.","It’s high time the authorities took serious action.","Although prices have risen sharply, demand remains remarkably strong."],
q:["Do you think social media does more good than harm? Why?~10~(because|think|believe|opinion|in my view)~I think it does more good than harm because it connects people.","Describe a decision you regret and what you learned.~10~(regret|should have|wish|learned|learnt|if i had)~I regret quitting my hobby, and I learned that I should have been more patient.","How can cities reduce pollution?~8~(should|could|can|by|reduce)~Cities should improve public transport and reduce traffic.","What makes a good leader, in your opinion?~8~(good leader|should|must|i think|in my opinion|because)~In my opinion a good leader should listen to people.","How important is it to learn foreign languages?~8~(important|because|useful|can|opportunit)~It is very important because it creates many opportunities."]},
C1:{r:["Not until the results were published did anyone take the warning seriously.", "Had it not been for her persistence, the project would have collapsed.", "The findings should be interpreted with a considerable degree of caution.", "What strikes me most is how rapidly public attitudes have shifted.", "Under no circumstances should confidential data leave the building.", "The committee has yet to reach a unanimous decision on the matter.", "Far from solving the problem, the measure appears to have aggravated it.", "We are by no means convinced that the benefits outweigh the costs.", "Having weighed up the alternatives, I would opt for the second proposal.", "It is widely acknowledged that early education has lasting effects."],
q:["To what extent should governments regulate social media? Give reasons.~25~(because|however|although|therefore|for example|in my view|i believe|i think)~In my view some regulation is necessary, because large platforms influence what millions of people read, although any rules should be careful to protect free speech and remain open to independent review.", "Describe a time when you had to change your mind about something important.~25~(used to|realised|realized|changed|although|because|however|now)~I used to believe that talent mattered more than effort, but I changed my mind after watching a friend practise every day, and I now realise that persistence often counts for far more than natural ability.", "Is it better to specialise early or to gain broad experience first? Explain your view.~25~(because|whereas|however|although|on the other hand|i believe|i think|in my view)~I believe broad experience is more valuable at first, because it shows you what you enjoy, whereas specialising too early may close doors that you only later discover you wanted to open.", "What changes would you make to the education system in your country?~25~(would|should|could|because|instead)~I would place less emphasis on memorising facts and more on discussion and practical projects, because students should learn to question information and work with others instead of simply repeating it in exams.", "How has technology affected the way people communicate?~25~(has|have|because|however|although|whereas|for example)~Technology has made contact far easier, for example across long distances, although many conversations have become shorter and more superficial, and people have grown so used to instant replies that waiting now feels like rejection."]},
C2:{r:["Were it not for their timely intervention, the outcome would have been far worse.", "The evidence, such as it is, hardly warrants so sweeping a conclusion.", "Seldom has a government found itself in quite so precarious a position.", "Far from being a foregone conclusion, the result hangs in the balance.", "It is incumbent upon us to scrutinise these assumptions rigorously.", "The proposal, however well intentioned, is fraught with difficulties.", "Not until the dust had settled did the full extent of the damage emerge.", "His account, plausible though it sounds, does not withstand close examination.", "We ignore the lessons of the past at our peril.", "Much as I sympathise, I cannot in all conscience support the motion."],
q:["“Freedom of speech should have no limits.” How far do you agree?~35~(although|however|whereas|nevertheless|on the other hand|in my view|i believe|i would argue)~I would argue that free expression deserves the strongest protection, although it cannot be entirely unlimited, since speech that directly incites violence or deliberately ruins an innocent person’s reputation causes harm that a fair society is entitled to prevent.", "Is progress always a good thing? Defend your position with examples.~35~(although|however|whereas|nevertheless|for instance|for example|in my view|i would argue)~In my view progress is rarely good in every respect, for instance faster communication has brought families closer across great distances, yet it has also eroded the boundary between work and home, so that many people never truly switch off.", "Describe a belief you once held that you have since abandoned, and explain why.~35~(used to|no longer|although|however|because|realised|realized|came to)~I used to assume that confident people were also competent, but I no longer believe it, because working alongside several quiet colleagues made me realise that careful judgement often hides behind hesitation, while confidence can easily conceal a lack of thought.", "How should societies balance economic growth against protecting the environment?~35~(although|however|whereas|nevertheless|rather than|in my view|i believe|i would argue)~I believe we should stop treating the two as simple opposites, although trade-offs do exist, and instead measure prosperity in a way that counts the damage done to air, water and soil rather than recording only what has been produced and sold.", "To what extent does the language we speak shape the way we think?~35~(although|however|whereas|nevertheless|to some extent|in my view|i believe|i would argue)~I would argue that language influences our habits of attention to some extent, although it does not imprison thought, since people can plainly understand ideas for which their own language has no single word, even if explaining them takes rather longer."]}
};
const tname=t=>t<10?"Test "+(t+1):t==10?"🎧 Listening test":"🎤 Speaking test";
function buildSpecial(l,t){const out=[];
 if(t==10){const d=LD[l];
  d.s.forEach((x,i)=>{const a=x.split("~"),op=a[2].split("|"),sh=shuf(op);out.push(["m",LH1,a[1],sh,sh.indexOf(op[0]),null,a[0],l+"-S"+String(i+1).padStart(2,"0"),true])});
  d.g.forEach((x,i)=>out.push(["c",LH2,x,gopts(x),gaps(x),null,x.replace(/\[\[(.+?)\]\]/g,(m,a)=>plain(a)),l+"-G"+(i+1),true]));
  d.t.forEach((tx,i)=>tx.slice(1).forEach((x,k,arr)=>{const a=x.split("~"),op=a[1].split("|"),sh=shuf(op);out.push(["m",LH3,a[0],sh,sh.indexOf(op[0]),null,tx[0],l+"-T"+(i+1),k==arr.length-1])}))}
 else{const d=SD[l];d.r.forEach(s=>out.push(["s",SH1,s,null,{k:"r"}]));d.q.forEach(x=>{const a=x.split("~");out.push(["s",SH2,a[0],null,{k:"q",min:+a[1],kw:a[2],ex:a[3]}])})}
 return out}
const NUMW=sp("zero;one;two;three;four;five;six;seven;eight;nine;ten;eleven;twelve;thirteen;fourteen;fifteen;sixteen;seventeen;eighteen;nineteen;twenty");
const words=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]+/g," ").split(/\s+/).filter(Boolean).map(w=>/^\d+$/.test(w)&&+w<=20?NUMW[+w]:w);
function flags(T,H){const n=T.length,m=H.length,d=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let a=1;a<=n;a++)for(let b=1;b<=m;b++)d[a][b]=T[a-1]===H[b-1]||T[a-1]===""?d[a-1][b-1]+1:Math.max(d[a-1][b],d[a][b-1]);
  const f=new Array(n).fill(false);let a=n,b=m;while(a>0&&b>0){if((T[a-1]===H[b-1]||T[a-1]==="")&&d[a][b]==d[a-1][b-1]+1){f[a-1]=true;a--;b--}else if(d[a-1][b]>=d[a][b-1])a--;else b--}return f}
/* One grading rule for the browser and the server. Returns [points, maximum]. */
function grade(q,a){
  const ok=(given,right)=>right.split("|").map(norm).includes(norm(String(given||"")));
  if(q[0]=="f")return[ok(a,q[4])?1:0,1];
  if(q[0]=="m")return[norm(String(a||""))==norm(q[3][q[4]])?1:0,1];
  if(q[0]=="c")return[q[4].filter((r,k)=>ok(Array.isArray(a)?a[k]:"",r)).length,q[4].length];
  const txt=String(a||"").slice(0,600),r=q[4];
  if(r.k=="r"){const T=q[2].split(/\s+/).map(t=>words(t).join(" ")),n=flags(T,words(txt)).filter(Boolean).length/T.length;return[n>=.9?2:n>=.6?1:0,2]}
  return[(words(txt).length>=r.min?1:0)+(new RegExp(r.kw,"i").test(" "+txt.toLowerCase().replace(/[’‘]/g,"'")+" ")?1:0),2];
}
globalThis.GEQ={pick,cap,A,BE,TIME,F,LV,gaps,plain,buildTest,norm,LR,tname,words,flags,grade,sp};
})();

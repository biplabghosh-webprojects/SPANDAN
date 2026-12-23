/* SPANDAN - Journey: Food Safety & Nutrition and Pregnancy Journey Timeline. General information, not medically reviewed. */
let fnTab='Avoid';
const jwk=()=>week??Math.max(1,Math.min(42,preg().w));
const AVOID=[['Raw or Under-cooked Meat & Eggs','Avoid raw/soft eggs, rare meat, and cold deli meats to prevent listeria and salmonella.'],['Unpasteurized Dairy & Cheese','Stick to pasteurized milk and yogurt, and avoid soft cheeses like brie, feta, and blue cheese.'],['High-Mercury Fish','Avoid shark, swordfish, king mackerel, and tilefish. Safer options: cooked salmon, cooked shrimp.'],['Excessive Caffeine','Limit caffeine to under 200 mg per day (about 1–2 cups of tea or mild coffee).'],['Unwashed Produce & Raw Sprouts','Wash fruits and vegetables thoroughly. Avoid raw sprouts.']];
const EAT=[['Leafy Greens & Vegetables','Rich in folate, iron, and fiber. Helps with blood cell formation and eases constipation.'],['Whole Grains & Complex Carbs','Brown rice, oats, and whole-wheat bread provide steady energy and essential B vitamins.'],['Lean Protein & Pulses',"Essential building blocks for baby's growing organs, muscles, and tissues."],['Dairy & Calcium Rich',"Supports baby's developing teeth and bones. Stick to pasteurized items."],['Hydration & Fresh Fruits','Aim for 8–10 glasses of water daily. Fresh fruits provide Vitamin C and antioxidants.']];
const NUTR=[['Folic Acid','Essential for neural tube development.'],['Iron & Vitamin C','Supports blood volume and helps prevent anaemia.'],['Calcium & Vitamin D','For developing bones and teeth.']];
const fnList=(a,p)=>a.map((f,i)=>`<div class="card fn-item">${img(p+i,'ri')}<div><b>${f[0]}</b><small>${f[1]}</small></div></div>`).join('');
P.JFood=()=>{const w=jwk(),av=fnTab=='Avoid';
return hdr('Food Safety & Nutrition','Home')+`<p class="fn-sub">Week ${w} • ${w<14?'First':w<28?'Second':'Third'} Trimester</p>
<div class="fn-banner"><div><h2>Nourish you and your baby</h2><p>Safe eating habits &amp; key nutrients for Week ${w}</p></div>${img('fnart')}</div>
<h3 class="bg-h">✨ Key Nutrients for Week ${w}</h3><div class="fn-nut">${NUTR.map(n=>`<div class="card"><b>${n[0]}</b><small>${n[1]}</small></div>`).join('')}</div><h3 class="bg-h">💧 Daily Wellness Tip</h3><div class="card fn-item">${img('fdrop','ri')}<div><b>Gentle hydration tip for Week ${w}</b><small>${w<=14?'Sipping small amounts of water or coconut water with a squeeze of lemon may ease mild morning sickness.':'Keep water nearby and sip through the day. Pale yellow urine is a good sign.'}</small></div></div>
<div class="seg fn-seg">${btn('fntab','Foods to Avoid',av?'on':'','Avoid')}${btn('fntab','Healthy Essentials',av?'':'on','Eat')}</div>`+
(av?`<h3 class="bg-h">⚠️ Foods to Avoid During Pregnancy</h3>${fnList(AVOID,'fa')}`
:`<h3 class="bg-h">🥗 Pregnancy Superfoods &amp; Nutrition</h3>${fnList(EAT,'fe')}`)+
(av?`<p class="medical-note">General guidance, not medically reviewed. Further reading: <a href="https://nin.res.in/downloads/DGI_Booklet_English_CMYK.pdf" target="_blank" rel="noreferrer">ICMR-NIN Dietary Guidelines for Indians 2024</a>. Consult your doctor for a personal diet plan.</p>`:eatWell())+URGENT};
/* Pregnancy calendar + trimester milestones */
let calM=-1;
const dt=(t,o)=>new Date(t).toLocaleDateString('en-US',{timeZone:'UTC',...o});
const md=t=>dt(t,{month:'short',day:'numeric'}),my=t=>dt(t,{month:'short',year:'numeric'});
function calInfo(){const g=preg(),start=g.edd-280*DAY,now=utc(iso()),months=[],a=new Date(start),z=new Date(g.edd);
for(let t=Date.UTC(a.getUTCFullYear(),a.getUTCMonth(),1);t<=z.getTime();){months.push(t);const d=new Date(t);t=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,1)}
return{g,start,now,months}}
function month(m,c,i){const d=new Date(m),y=d.getUTCFullYear(),n=d.getUTCMonth(),len=new Date(Date.UTC(y,n+1,0)).getUTCDate();
const kind=t=>t<c.start||(t>c.g.edd&&t>c.now)?'':t<=c.now?'past':'next';
let x='<i></i>'.repeat(d.getUTCDay());
for(let k=1;k<=len;k++){const t=m+(k-1)*DAY;x+=`<i class="${kind(t)}${t==c.now?' today':''}${t==c.g.edd?' due':''}"><u>${k}</u></i>`}
return `<button class="cm" data-a="calm" data-x="${calM<0?i:-1}" aria-label="${my(m)}"><b>${my(m)}</b><span>${[...'SMTWTFS'].map(l=>`<s>${l}</s>`).join('')}${x}</span></button>`}
/* [from, to, trimester, title, text, tag] */
const MILE=[[10,13,1,'First Trimester Screening','NT ultrasound scan and prenatal blood tests. Ask about your Td vaccine and an early sugar test too.','Discuss with Doctor'],
[16,20,2,'Anomaly Scan & First Kicks','Detailed scan of growth and anatomy (usually 18–20 weeks) and feeling early flutters.','Scan at 18–20 weeks'],
[24,28,2,'Glucose Screening','Gestational diabetes test and Rh antibody check (if needed).','Clinical Milestone'],
[28,32,3,'Growth Scan & Vaccines','Growth ultrasound and Tdap vaccine if your doctor advises, plus birth plan review.','Immunization & Prep'],
[35,37,3,'Final Checks & Paediatrician','Ask if you need a Group B Strep test, choose a paediatrician and pack your hospital bag.','Final Checks'],
[37,42,3,'Due Date & Full Term','Full term is 39–40 weeks. Get ready for labour and delivery!','Labour & Birth']];
P.JTimeline=()=>{const c=calInfo(),w=c.g.w,tri=c.g.tri,n=c.months.length;if(calM>=n)calM=-1;
const range=my(c.months[0])+' – '+my(c.months[n-1]),left=Math.max(0,40-w);
const cur=MILE.reduce((f,m,i)=>w>=m[0]&&w<=m[1]?i:f,-1);
const item=(m,i)=>{const s=i==cur?'now':w>m[1]?'done':'';return `<li class="${s}"><div class="card">${img('ms'+i)}<div><b>Weeks ${m[0]}–${m[1]==42?'40+':m[1]} • ${m[3]}</b><p>${m[4]}</p><small>${s=='now'?`Current phase (Week ${w}) • `:s=='done'?'Window passed • ':''}${m[5]}</small></div></div></li>`};
return hdr('Journey Timeline','Journey')+`<p class="fn-sub">Your 40-Week Milestone Map</p>
<button class="card row mem" data-a="go" data-x="Timeline">${svg('heart')}<span><b>My Pregnancy Memories</b></span><em>›</em></button>
<div class="card cal"><div class="cal-top">${img('calheart')}<div><h2>Pregnancy Calendar</h2><p>${range} • Pregnancy Months</p></div></div>
<div class="cal-nav">${btn('calstep','‹','arr',-1)}<b>${calM<0?'Pregnancy Timeline':my(c.months[calM])}</b>${btn('calstep','›','arr',1)}</div>
<div class="cal-grid${calM<0?'':' one'}">${calM<0?c.months.map((m,i)=>month(m,c,i)).join(''):month(c.months[calM],c,calM)}</div>
<p class="cal-hint">${calM<0?'Tap a month to enlarge it.':'Tap the month to see all months.'}</p>
<div class="cal-due">📅 <b>Due Date: ${md(c.g.edd)}, ${new Date(c.g.edd).getUTCFullYear()}</b></div>
<div class="cal-key"><span><i class="k1"></i>Start to Today (${md(c.start)} – ${md(c.now)})</span><span><i class="k2">♥</i>Today (${md(c.now)})</span>${c.g.edd>c.now?`<span><i class="k3"></i>Today to Delivery (${md(c.now+DAY)} – ${md(c.g.edd)})</span>`:''}</div></div>
<div class="card tri"><h2>You are in Trimester ${tri}</h2><p>Week ${w} • ${left} weeks remaining until due date</p>
<div class="tri-l">${[1,2,3].map(t=>`<b class="${t==tri?'on':''}">Trimester ${t}</b>`).join('')}</div><div class="tri-bar"><span style="width:${Math.min(100,c.g.g/2.8)}%"></span><i style="left:32.5%"></i><i style="left:67.5%"></i></div>
<div class="tri-l"><small>Weeks 1–13</small><small>Weeks 14–27</small><small>Weeks 28–40</small></div></div>`+
['1–13','14–27','28–40+'].map((r,t)=>`<h3 class="bg-h">Trimester ${t+1} (Weeks ${r})</h3><ol class="tl">${MILE.map((m,i)=>m[2]==t+1?item(m,i):'').join('')}</ol>`).join('')+
`<p class="medical-note">Timeline milestones are for educational reference and are not medically reviewed. Schedule tests and vaccines directly with your maternity team.</p>`+URGENT};
A.calm=x=>{calM=+x};
A.calstep=x=>{const n=calInfo().months.length;calM=calM<0?(+x>0?0:n-1):(calM+ +x+n+1)%(n+1);if(calM==n)calM=-1};
A.fntab=x=>{fnTab=x};
const goBase4=A.go;A.go=x=>{if(x=='JFood')fnTab='Avoid';if(x=='JTimeline')calM=-1;return goBase4(x)};

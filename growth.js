/* SPANDAN - Baby growth (weekly size, measurements, what's developing) */
const GD=[
[4,"Poppy seed","🌱",[["🌱","Embryo and placenta","The blastocyst implants in the uterine lining. Inner cells will form the embryo, while outer cells contribute to the placenta."]]],
[5,"Sesame seed","🌾",[["🧬","Three foundational cell layers","The three cell layers form the foundations of the skin, nervous system, heart, bones, kidneys, lungs and intestines."],["❤️","Early heart and circulation","The heart and primitive circulatory system begin forming."]]],
[6,"Lentil","🫘",[["🧠","Brain and spinal cord","The neural tube is closing. It will develop into the brain and spinal cord."],["❤️","Heart, eyes and ears","The heart and other organs begin forming. Early eye and ear structures appear."],["🦾","Arm buds","Small buds that will become the arms appear."]]],
[7,"Blueberry","🫐",[["🧠","Brain and face","The brain and facial structures are growing. Early structures for the nostrils and retinas become visible."],["🦵","Arms and legs","Arm buds take on a paddle-like shape and lower limb buds appear."]]],
[8,"Raspberry","🍓",[["🖐️","Fingers and limbs","Fingers begin forming and the leg buds become more developed."],["👶","Face and ears","The upper lip and nose have formed. The eyes and developing outer ears become noticeable."],["🧍","Neck and trunk","The trunk and neck begin to straighten."]]],
[9,"Grape","🍇",[["💪","Arms and elbows","The arms grow and elbows become visible."],["🦶","Toes and eyelids","Toes become visible and eyelids form."],["👶","Head and face","The head is still proportionally large and facial features continue developing."]]],
[10,"Strawberry","🍓",[["🖐️","Fingers and toes","The webbing between fingers and toes disappears and the digits become longer."],["👂","Elbows and ears","The elbows can bend while the eyelids and outer ears continue developing."],["🧠","Head","The head is becoming rounder."]]],
[11,"Lime","🍋",[["🧠","Brain and nervous system","The brain and nervous system continue developing rapidly."],["👀","Face and eyes","The face is broad, the eyes are widely spaced and the eyelids remain fused."],["🦷","Tooth buds","Tiny buds that will eventually develop into teeth appear."],["🩸","Liver and blood cells","Red blood cells are beginning to form in the liver."],["🌱","External genitalia","The external genital structures begin developing."]]],
[12,"Plum","🟣",[["💅","Fingernails","The baby's fingernails begin to grow."],["👶","Face","The face takes on a more developed profile."],["🫄","Intestines","The intestines are now positioned in the abdomen."]]],
[13,"Peach","🍑",[["🦴","Bones and skeleton","Bones begin to harden, especially in the skull and long bones of the arms and legs."],["🌸","Skin","The skin is still thin and transparent and will gradually become thicker."]]],
[14,"Lemon","🍋",[["👶","Neck and face","The neck becomes more defined."],["🩸","Blood production","Red blood cells are forming in the spleen."],["🌱","Reproductive development","Sex-related structures continue developing."]]],
[15,"Apple","🍎",[["🦴","Bone development","The bones continue developing and may become visible on ultrasound."],["💇","Scalp hair pattern","The baby's scalp hair pattern begins forming."]]],
[16,"Avocado","🥑",[["👀","Eyes and ears","The eyes can move slowly and the ears are approaching their final position."],["🦵","Limb movements","Arm and leg movements are becoming more coordinated and may be seen on ultrasound."],["🌸","Skin","The skin is becoming thicker."]]],
[17,"Pear","🍐",[["🦶","Toenails","The toenails begin developing."],["🤸","Movement","The baby becomes more active, rolling and flipping. Hiccup-like movements may occur."]]],
[18,"Bell pepper","🫑",[["👂","Hearing","The ears stand out more and the baby may begin to hear sounds."],["🫄","Digestive system","The digestive system has started working."]]],
[19,"Mango","🥭",[["🛡️","Protective skin coating","Vernix caseosa, a protective creamy coating, begins covering the baby's skin."],["💧","Kidneys and fluid","The baby begins releasing urine, which contributes to the amniotic fluid."]]],
[20,"Banana","🍌",[["🤰","Movement","Some mothers may begin feeling the baby's movements, called quickening."],["😴","Sleep and waking","The baby develops more regular sleep and waking periods."]]],
[21,"Carrot","🥕",[["🌸","Lanugo","Fine, soft hair called lanugo covers the baby's body and helps hold the protective vernix coating."],["👶","Sucking reflex","The sucking reflex is developing, and the baby may be able to suck a thumb."]]],
[22,"Papaya","🥭",[["💇","Eyebrows and hair","The baby's eyebrows and hair become visible."],["🌱","Reproductive organs","Reproductive structures continue developing."]]],
[23,"Grapefruit","🍊",[["🖐️","Fingerprints and footprints","Ridges form on the palms and soles, creating the foundations of fingerprints and footprints."],["🫁","Lung development","The lungs begin producing surfactant, which helps the air sacs inflate."],["👀","Eye movements","Rapid eye movements begin."]]],
[24,"Corn","🌽",[["🌸","Skin","The skin is wrinkled and translucent, with a pink or red appearance."],["🫁","Lungs","The lungs continue developing and preparing for breathing after birth."]]],
[25,"Rutabaga","🥔",[["👂","Hearing and response","The baby may move in response to familiar sounds, including the mother's voice."],["😴","Sleep","Rapid eye movement sleep occupies much of the baby's sleep time."]]],
[26,"Lettuce","🥬",[["👀","Eyebrows and eyelashes","The eyebrows and eyelashes have formed."],["👁️","Eyes","The eyes are developed, although they may remain closed for a little longer."]]],
[27,"Cauliflower","🥦",[["🧠","Nervous system","The nervous system continues maturing."],["💗","Body fat","The baby gains fat, helping the skin look smoother."]]],
[28,"Eggplant","🍆",[["👀","Eyes","The eyelids can partially open."],["🧠","Brain and temperature control","The central nervous system can help regulate body temperature."],["🫁","Breathing movements","The brain can trigger breathing movements that may be seen on ultrasound."]]],
[29,"Butternut squash","🎃",[["💪","Muscles and movement","The baby can kick and stretch."],["🖐️","Grasping","Grasping movements are developing."]]],
[30,"Cabbage","🥬",[["👀","Eyes","The eyes can open wide."],["💇","Hair","The baby may have a fuller head of hair."],["🩸","Bone marrow","Red blood cells are forming in the bone marrow."]]],
[31,"Coconut","🥥",[["⚖️","Rapid weight gain","Most major body structures have developed. The baby now focuses increasingly on gaining weight."],["🧠","Brain and body","Growth and maturation continue as the baby prepares for life outside the uterus."]]],
[32,"Squash","🎃",[["🦶","Toenails","The toenails are visible."],["🌸","Lanugo","The fine hair covering the body begins to disappear."]]],
[33,"Pineapple","🍍",[["👁️","Eyes and pupils","The pupils can change size in response to light."],["🦴","Bones and skull","Bones are hardening while the skull remains flexible and soft."]]],
[34,"Cantaloupe","🍈",[["💅","Fingernails","The fingernails have reached the fingertips."],["💗","Continued maturation","The baby continues gaining weight and preparing for birth."]]],
[35,"Honeydew melon","🍈",[["🤰","Space and movement","The baby fills much of the amniotic sac, leaving less room to move."],["💗","Movement patterns","Stretching, rolling and wiggling movements may still be felt."]]],
[36,"Romaine lettuce","🥬",[["💗","Skin and fat","More fat develops under the skin, making the baby's limbs look chubbier."],["👶","Position","Many babies have turned head-down by this stage, although timing varies."]]],
[37,"Winter melon","🍈",[["🖐️","Grasping","The baby can grasp things firmly."],["🤰","Preparing for birth","The head may begin descending into the pelvis."]]],
[38,"Pumpkin","🎃",[["🦶","Toenails","The toenails have reached the tips of the toes."],["🌸","Lanugo","Most of the fine body hair has disappeared."],["👶","Body proportions","The measurements around the head and abdomen are becoming similar."]]],
[39,"Mini watermelon","🍉",[["💗","Body fat","More fat accumulates under the skin to help maintain body temperature after birth."],["🫁","Chest","The baby's chest continues becoming larger."]]],
[40,"Watermelon","🍉",[["💗","Ready for birth","The baby has reached the estimated due-date week. Healthy babies naturally vary in size."],["👶","Final preparation","The baby's body continues preparing for life outside the uterus."]]]
].reduce((o,r)=>(o[r[0]]={cmp:r[1],e:r[2],dev:r[3]},o),{});

/* Reference measurements. Length = crown-to-rump. Weeks with no entry have no standard value. */
const MC='Mayo Clinic estimate',MCE='Mayo Clinic, end-of-week estimate',MCW='Mayo Clinic educational estimate',IG='INTERGROWTH-21st median EFW';
const GL={8:['11–14 mm',MCE],9:['16–18 mm',MCE],11:['4.38 cm','INTERGROWTH-21st, 50th centile at 11+0'],12:['5.56 cm','INTERGROWTH-21st, 50th centile at 12+0'],14:['8.7 cm',MC],16:['12 cm',MC],18:['14 cm',MC],20:['16 cm',MC],22:['19 cm',MC],24:['21 cm',MC],26:['23 cm',MC],28:['25 cm',MC],30:['27 cm',MC],32:['28 cm',MC],34:['30 cm',MC],40:['36 cm',MC]};
const GW={11:['~8 g',MCW],12:['~14 g',MCW],14:['~45 g',MC],16:['~110 g',MC],18:['~200 g',MC],20:['~320 g',MC],22:['525 g',IG],23:['592 g',IG],24:['669 g',IG],25:['756 g',IG],26:['856 g',IG],27:['969 g',IG],28:['1.10 kg',IG],29:['1.24 kg',IG],30:['1.40 kg',IG],31:['1.57 kg',IG],32:['1.76 kg',IG],33:['1.95 kg',IG],34:['2.16 kg',IG],35:['2.38 kg',IG],36:['2.59 kg',IG],37:['2.81 kg',IG],38:['3.01 kg',IG],39:['3.19 kg',IG],40:['3.34 kg',IG]};

let bw=null;
const growthWeek=()=>{const w=preg().w;return w<4?null:Math.min(40,w)};
const growthEmoji=()=>{const w=growthWeek();return w?GD[w].e:'🌱'};
const SRC=[['INTERGROWTH-21st','https://intergrowth21.com/'],['Early pregnancy CRL standards','https://intergrowth21.com/sites/default/files/2023-01/03_fetal_size_zn9jyim.pdf'],['Estimated fetal weight standards','https://intergrowth21.com/sites/default/files/2023-01/grow_efw_ct_table_values.pdf'],['Mayo Clinic – First trimester','https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/in-depth/prenatal-care/art-20045302'],['Mayo Clinic – Second trimester','https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/in-depth/fetal-development/art-20046151'],['Mayo Clinic – Third trimester','https://www.mayoclinic.org/healthy-lifestyle/pregnancy-week-by-week/in-depth/fetal-development/art-20045997']];

P.Baby=()=>{
const g=preg(),cw=growthWeek();
if(!cw)return hdr('Baby Growth',bfrom||'Home')+card("<p>Your baby's weekly growth comparison will appear from Week 4.</p>");
const w=Math.min(bw??cw,cw),d=GD[w],L=GL[w],W=GW[w],tri=['1st','2nd','3rd'][(w<14?1:w<28?2:3)-1]+' Trimester',now=w===cw;
const meas=(lab,v,sub)=>`<div class="bg-box"><span>${lab}</span><strong>${v?v[0]:'Not available'}</strong><small>${sub}</small>${v?`<small class="bg-src">${v[1]}</small>`:''}</div>`;
return hdr('Baby Growth',bfrom||'Home')+
`<div class="bg-head"><span class="bg-eyebrow">SPANDAN · BABY GROWTH</span><br><span class="pill">${tri}</span><h2>Your little one is growing! 💗</h2><p class="bg-mute">Week ${w}${now?` + ${g.d} days`:' · Browsing another week'}</p></div>`+
`<section class="bg-size"><div class="bg-big">${d.e}</div><small class="bg-label">THIS WEEK'S SIZE COMPARISON</small><h2>About the size of a ${d.cmp}</h2><p class="bg-mute">A familiar everyday comparison to help you imagine your baby's growth.</p></section>`+
`<h3 class="bg-h">Baby's measurements</h3><div class="bg-grid">${meas('Approx. length',L,L?'Crown-to-rump':'No standard reference')}${meas('Estimated weight',W,'Reference estimate')}</div><p class="medical-note">These are reference estimates, not measurements of your individual baby. Actual growth is assessed by your healthcare professional.</p>`+
`<h3 class="bg-h">What's developing this week? 🌸</h3><p class="bg-mute">Little changes are happening every day. Here's what may be developing at this stage.</p>${d.dev.map(x=>`<div class="card bg-dev"><div class="bg-ico">${x[0]}</div><div><h4>${x[1]}</h4><p>${x[2]}</p></div></div>`).join('')}<p class="medical-note">Developmental milestones occur over a range of time. They do not necessarily happen on the first day of a particular pregnancy week.</p>`+
`<h3 class="bg-h">Explore pregnancy weeks</h3><div class="bg-nav">${btn('bweek','← Previous','primary-button',w-1).replace('<button','<button'+(w<=4?' disabled':''))}<b>Week ${w}</b>${btn('bweek','Next →','primary-button',w+1).replace('<button','<button'+(w>=cw?' disabled':''))}</div>`+
`<div class="bg-pick">${Object.keys(GD).map(n=>`<button data-a="bweek" data-x="${n}" aria-label="View week ${n}" class="${n==w?'on':''}" ${n>cw?'disabled':''}>${n}</button>`).join('')}</div>`+
(now?'':`<button class="primary-button full bg-ret" data-a="bweek" data-x="${cw}">Return to current week (${cw}+${g.d})</button>`)+
`<div class="card bg-disc"><b>Important medical information</b><p>Growth comparisons are illustrative only. Reference measurements represent population averages and cannot predict your baby's individual size or health. Ultrasound and clinical assessment are needed to evaluate individual fetal growth.</p><p>Developmental descriptions are educational and do not replace advice from your doctor.</p></div>`+
`<div class="bg-srcs"><h4>Medical references</h4>${SRC.map(s=>`<a href="${s[1]}" target="_blank" rel="noreferrer">${s[0]}</a>`).join('')}</div>`+URGENT};

A.bweek=x=>{const cw=growthWeek();bw=Math.max(4,Math.min(cw||4,+x));scrollTo({top:0,behavior:'smooth'})};
const goBase=A.go;A.go=x=>{if(x=='Baby')bw=null;return goBase(x)};

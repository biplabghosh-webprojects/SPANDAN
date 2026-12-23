/* SPANDAN - Pregnancy expense tracker (Track > Health Log > Pregnancy Expenses) */
const XC=[['Doctor visit','🩺'],['Medicines','💊'],['Tests & scans','🧪'],['Supplements & vitamins','🌿'],['Other','🧾']];
const rup=p=>'₹'+(p/100).toLocaleString('en-IN',{minimumFractionDigits:0,maximumFractionDigits:2});
let xdate=null,xcat=null,xdel=null,xed=null;
const xlist=()=>S.exp=S.exp||[];
const xtotals=()=>{const t={};let g=0;xlist().forEach(e=>{const p=Math.round(e.amt*100),c=t[e.cat]=t[e.cat]||[0,0];c[0]+=p;c[1]++;g+=p});return[t,g]};
const expRow=()=>{const g=xtotals()[1],n=xlist().length;return `<button class="card row" data-a="sub" data-x="Expenses"><div class="ri exp-ic">💰</div><span><b>Pregnancy Expenses</b><small>${n?`Total spent ${rup(g)} · ${n} record${n>1?'s':''}`:'Doctor visits, medicines, tests, supplements'}</small></span><em>›</em></button>`};
function expenseView(){
const [t,g]=xtotals(),list=xlist().slice().sort((a,b)=>b.date.localeCompare(a.date)||b.id-a.id);
const ed=xlist().find(e=>e.id==xed)||{};
return card(`<h3>💰 ${ed.id?'Edit expense':'Add an expense'}</h3><div data-form="exp"><label class="field-label">Date (past dates are fine)<input class="text-field" type="date" name="date" value="${h(ed.date||xdate||iso())}"></label><label class="field-label">Category<select class="text-field" name="cat">${XC.map(c=>`<option ${c[0]==(ed.cat||xcat)?'selected':''}>${c[0]}</option>`).join('')}</select></label><label class="field-label">Details (optional)<input class="text-field" type="text" name="note" value="${h(ed.note)}" placeholder="e.g. Dr. visit, blood test, iron tablets"></label><label class="field-label">Amount (₹)<input class="text-field" type="number" name="amt" value="${h(ed.amt)}" inputmode="decimal" min="0" step="any" placeholder="0"></label><div class="button-row">${btn('xadd',ed.id?'Update expense':'Save expense')}${ed.id?btn('xcancel','Cancel','outline-button'):''}</div></div>`)+
card(`<h3>Category-wise total</h3>${XC.map(c=>{const v=t[c[0]]||[0,0];return `<div class="ex-line${v[1]?'':' ex-zero'}"><span>${c[1]} ${c[0]}<small>${v[1]} record${v[1]==1?'':'s'}</small></span><b>${rup(v[0])}</b></div>`}).join('')}<div class="ex-line ex-grand"><span>Grand total</span><b>${rup(g)}</b></div>`)+
`<h3 class="bg-h">All records</h3>`+(list.length?list.map(e=>{const c=XC.find(c=>c[0]==e.cat)||['','🧾'];return card(`<div class="ex-rec"><div><small>${nice(utc(e.date))}</small><p><b>${c[1]} ${h(e.cat)}</b>${e.note?`<br>${h(e.note)}`:''}</p></div><div class="ex-amt"><b>${rup(Math.round(e.amt*100))}</b><div class="ex-btns">${btn('xedit','Edit','small-button',e.id)}${btn('xdel',xdel==e.id?'Tap again to delete':'Delete','small-button',e.id)}</div></div></div>`)}).join(''):'<p class="medical-note">No expenses added yet.</p>')+
'<p class="medical-note">Stored in your SPANDAN account like your other records.</p>'}
A.xadd=()=>{const o=read('exp'),a=parseFloat(o.amt);if(!(a>0)){msg='Enter an amount above 0.';return false}if(a>1e8){msg='Please check the amount.';return false}
const d=/^\d{4}-\d{2}-\d{2}$/.test(o.date)?o.date:iso();const rec={date:d,cat:o.cat,note:o.note||'',amt:Math.round(a*100)/100},old=xlist().find(e=>e.id==xed);
if(old){Object.assign(old,rec);msg='Expense updated.';xed=null}else{xlist().push({id:Date.now()*1000+Math.floor(Math.random()*1000),...rec});xdate=d;xcat=o.cat;msg='Expense saved.'}xdel=null};
A.xedit=x=>{xed=+x;xdel=null;scrollTo(0,0)};A.xcancel=()=>{xed=null};
A.xdel=x=>{if(xdel==x){S.exp=xlist().filter(e=>e.id!=x);if(xed==x)xed=null;xdel=null;msg='Expense deleted.'}else xdel=+x};
const subBase=A.sub;A.sub=x=>{xdel=null;xed=null;return subBase(x)};
const goBaseX=A.go;A.go=x=>{xed=null;return goBaseX(x)};

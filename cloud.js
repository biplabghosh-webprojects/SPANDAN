const URL_='https://gpcoyeoikyzpujrqzrxt.supabase.co',PK='sb_publishable_dVWKI12YQXXEO0HRLR5MmQ_B-tJuJeS',AK='spandan-auth',HERE=location.origin+location.pathname;
let ackOn=false,ses=null,recovery=false,note='',timer=null,chain=Promise.resolve();
try{ses=JSON.parse(localStorage.getItem(AK))}catch(e){}
const keep=s=>{ses=s;s?localStorage.setItem(AK,JSON.stringify(s)):localStorage.removeItem(AK)};
const toSes=d=>({at:d.access_token,rt:d.refresh_token,exp:Date.now()+(d.expires_in||3600)*1e3,uid:d.user?.id});
async function call(path,{method='GET',body,type,headers={},auth=true,blob}={}){
if(auth&&ses&&Date.now()>ses.exp-6e4){try{keep(toSes(await call('/auth/v1/token?grant_type=refresh_token',{method:'POST',auth:false,body:{refresh_token:ses.rt}})))}catch(e){if(e.status==400||e.status==401){keep(null);view='welcome';draw()}throw e}}
const r=await fetch(URL_+path,{method,headers:{apikey:PK,...(auth&&ses?{Authorization:'Bearer '+ses.at}:{}),...(body?{'Content-Type':type||'application/json'}:{}),...headers},body:body&&(type?body:JSON.stringify(body))});
if(!r.ok){const d=await r.json().catch(()=>({}));throw Object.assign(new Error(d.msg||d.error_description||d.message||'Request failed'),{status:r.status})}
if(blob)return r.blob();const t=await r.text();return t?JSON.parse(t):null}
const local=()=>localStorage.setItem(KEY,JSON.stringify(S));
const push=async()=>{if(!ses||S.owner!==ses.uid)return;const sent=JSON.stringify(S);await call('/rest/v1/app_data',{method:'POST',headers:{Prefer:'resolution=merge-duplicates'},body:{user_id:ses.uid,data:S,updated_at:new Date().toISOString()}});if(sent===JSON.stringify(S)){S.dirty=false;local()}};
const failed=()=>{msg='Saved on this phone, not yet in the cloud.';draw()};
window.cloudSave=()=>{if(!ses)return;S.dirty=true;local();clearTimeout(timer);timer=setTimeout(()=>chain=chain.then(push).catch(failed),800)};
const path=id=>`/storage/v1/object/files/${ses.uid}/${id}`;
async function syncFiles(){S.files=S.files||[];let all=await idb('getAll');
for(const r of all){if(r.up&&!S.files.some(f=>f.id===r.id)){await idb('delete',r.id);continue}
if(!r.up){await call(path(r.id),{method:'POST',body:r.blob,type:r.blob.type||'application/octet-stream',headers:{'x-upsert':'true'}});const{blob,url,up,...m}=r;S.files=S.files.filter(f=>f.id!==r.id).concat(m);S.dirty=true;local();await push();await idb('put',{...r,up:1})}}
for(const m of S.files)if(!all.some(r=>r.id===m.id))await idb('put',{...m,up:1,blob:await call(path(m.id).replace('/object/','/object/authenticated/'),{blob:true})});
files=[];(await idb('getAll')).forEach(add)}
async function start(){if(!ses)return draw();
try{if(!ses.uid){ses.uid=(await call('/auth/v1/user')).id;keep(ses)}
if(S.owner&&S.owner!==ses.uid){S=fresh();await idb('clear');files=[]}
const mine=S.owner===ses.uid&&S.dirty,rows=await call('/rest/v1/app_data?select=data&user_id=eq.'+ses.uid);
if(rows[0]&&!mine)S=Object.assign(fresh(),rows[0].data);S.owner=ses.uid;let na=false;if(S.sig&&S.sig.t===OLDSIG){S.sig.t=SIG;na=true}const pa=localStorage.getItem('spandan-ack');if(pa){localStorage.removeItem('spandan-ack');if(!S.ack){S.ack={v:POLICY_V,at:pa};na=true}}local();if(mine||!rows[0]||na)await push();
legalOut=false;view=S.p?'Home':'Setup';draw();await syncFiles();draw()}catch(e){if(ses&&S.owner===ses.uid){view=S.p?'Home':'Setup';msg='Offline or sync problem. Using data on this phone.'}else note=e.message;draw()}}
const base=draw;draw=()=>{if((!ses||recovery||S.owner!==ses.uid)&&!legalOut)view='welcome';base()};
const sign=()=>S.sig.on&&S.sig.t.trim()?`<p class="signature" style="color:${h(S.sig.c)}">${h(S.sig.t)}</p>`:'';
const inp=(id,t,ph,ac)=>`<input class="text-field" id="${id}" type="${t}" placeholder="${ph}" aria-label="${ph}" autocomplete="${ac}">`;
P.welcome=()=>`<main class="welcome"><div class="logo-pill big"><img src="logo-full.png" alt="SPANDAN - Because Every Heartbeat Matters"></div><p>Feel • Track • Prepare • Together</p>${img('mom','hero small')}<p class="quote">A beautiful journey<br>of you and your baby...</p><div class="login">${recovery?inp('pw','password','New password','new-password')+btn('newpw','Set new password','primary-button full'):ses?`<p>${note?'Could not load your account.':'Loading…'}</p>${note?btn('retry','Try again'):''}`:inp('em','email','Email','email')+inp('pw','password','Password (6 or more characters)','current-password')+`<label class="check-row ack"><input type="checkbox" id="ack" ${ackOn?'checked':''}><span>I agree to the Privacy Policy (needed to create an account)</span></label>`+btn('login','Log in','primary-button full')+btn('signup','Create account','outline-button full')+btn('forgot','Forgot password?','link')}<p role="alert">${h(note)}</p>${btn('legal','Privacy Policy & Data Protection','link')}</div>${rule}${sign()}</main>`;
const val=id=>document.getElementById(id)?.value.trim()||'';
const run=f=>()=>{const em=val('em'),pw=val('pw');note='Please wait…';draw();f(em,pw).catch(e=>{note=e.message;draw()});return false};
document.addEventListener('change',e=>{if(e.target.id=='ack')ackOn=e.target.checked});
const q='?redirect_to='+encodeURIComponent(HERE);
A.login=run(async(email,password)=>{keep(toSes(await call('/auth/v1/token?grant_type=password',{method:'POST',auth:false,body:{email,password}})));note='';await start()});
A.signup=run(async(email,password)=>{const d=await call('/auth/v1/signup'+q,{method:'POST',auth:false,body:{email,password}});if(d.access_token){keep(toSes(d));note='';await start()}else{note='Check your email to confirm, then log in.';draw()}});
const su=A.signup;A.signup=()=>{if(!ackOn){const a=document.querySelector('.login [role=alert]');if(a)a.textContent='Please tick the Privacy Policy box to create an account.';return false}localStorage.setItem('spandan-ack',iso());return su()};
A.forgot=run(async email=>{if(!email)throw new Error('Enter your email first.');await call('/auth/v1/recover'+q,{method:'POST',auth:false,body:{email}});note='Check your email for a reset link.';draw()});
A.newpw=run(async(_,password)=>{await call('/auth/v1/user',{method:'PUT',body:{password}});recovery=false;note='';await start()});
A.retry=run(async()=>{note='';await start()});
A.logout=()=>{(async()=>{try{await push();await syncFiles()}catch(e){msg='Connect to the internet before logging out, so nothing is lost.';return draw()}await call('/auth/v1/logout?scope=local',{method:'POST'}).catch(()=>{});const sig=S.sig;keep(null);S=fresh();S.sig=sig;local();await idb('clear');files=[];note='';view='welcome';draw()})();return false};
A.upload=k=>{const f=document.getElementById('file').files[0];if(!f){alertLine('Choose a file first.');return false}const o=read('file'),r={...o,name:o.name||f.name,file:f.name,kind:k,id:Date.now(),blob:f};idb('put',r).then(async()=>{add(r);msg='Uploading…';draw();await syncFiles();msg='Uploaded and backed up.';draw()}).catch(failed);return false};
A.unfile=x=>{(async()=>{try{await call(path(+x),{method:'DELETE'}).catch(e=>{if(e.status!=404&&e.status!=400)throw e});S.files=(S.files||[]).filter(f=>f.id!=x);local();await push();await idb('delete',+x);files=files.filter(f=>f.id!=x)}catch(e){msg='Could not delete. Check your internet.'}draw()})();return false};
A.wipe=()=>{if(!armed){armed=true;return}armed=false;(async()=>{try{for(const f of S.files||[])await call(path(f.id),{method:'DELETE'});await call('/rest/v1/app_data?user_id=eq.'+ses.uid,{method:'DELETE'});await idb('clear');files=[];const o=S.owner;S=fresh();S.owner=o;local();view='Setup';msg='Your data was erased.'}catch(e){msg='Could not erase. Check your internet.'}draw()})();return false};
const set=P.Settings;P.Settings=()=>set().replace('Data stays in this browser only. No backup or sync.','Your data is backed up to your account.')+btn('logout','Log out','outline-button full');
addEventListener('online',()=>{if(ses&&S.dirty)cloudSave()});
const hp=new URLSearchParams(location.hash.slice(1));
if(hp.get('access_token')){keep(toSes(Object.fromEntries(hp)));recovery=hp.get('type')=='recovery'}
if(hp.get('error_description'))note=hp.get('error_description');
history.replaceState(null,'',HERE);
recovery?draw():start();

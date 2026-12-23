/* SPANDAN - About the developer, Privacy Policy and data protection acknowledgement (Profile > About / Privacy) */
const POLICY_V='2026-12-20',POLICY_D='20 December 2026';
const DEV={name:'Biplab Ghosh',role:'Founder & Developer',email:'biplabghosh9.7@gmail.com'};
Object.assign(IC,{
info:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v6m0-9.500v.01',
shield:'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4',
phone:'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
mail:'M3 6h18v12H3zM3 7l9 7 9-7',
code:'M8 8l-4 4 4 4m8-8l4 4-4 4M14 5l-4 14',
chat:'M4 5h16v11H9l-5 4z'});
const POL=[
['1. Our Commitment to Your Privacy',
"At SPANDAN, we understand that pregnancy information is deeply personal. Your privacy, dignity and trust matter to us.",
"SPANDAN is designed to help expecting mothers track their pregnancy journey, maintain health records, organise important information and access pregnancy-related educational resources.",
"We aim to handle your personal information responsibly, transparently and securely."],
['2. Information We May Collect',
"Depending on the features you choose to use, SPANDAN may collect or store:",
["Personal Information: Name, email address, profile details and other information you voluntarily provide.",
"Pregnancy Information: Last Menstrual Period (LMP), Estimated Due Date (EDD), pregnancy week and related pregnancy details.",
"Health & Wellness Records: Weight, blood pressure, symptoms, medication reminders, appointments, fetal movement records and other information you voluntarily enter.",
"App Usage Information: Preferences, settings, device information and technical information required for app functionality.",
"Uploaded Information: Documents, notes or other files you choose to save within the application."],
"Not every category of information is necessarily collected. Data handling depends on the features you use."],
['3. How We Use Your Information',
"Your information may be used to:",
["Calculate and display pregnancy progress.","Personalise your pregnancy dashboard and weekly updates.","Maintain your health and wellness journal.","Manage reminders, appointments and pregnancy milestones.","Store information you choose to save.","Improve application functionality, reliability and user experience.","Provide technical assistance when you request support."],
"We do not intend to sell your personal or pregnancy-related information to third parties."],
['4. Data Storage & Security',
"SPANDAN may use secure cloud infrastructure and database services, including Supabase, to store and manage application information.",
"We aim to implement appropriate security measures, such as:",
["Secure communication through HTTPS.","Authentication and access controls.","Database-level access restrictions.","Row Level Security (RLS), where applicable.","Appropriate protection of uploaded documents and personal records."],
"However, no digital platform or internet transmission can be guaranteed to be 100% secure. We cannot promise absolute protection against every possible security incident."],
['5. Data Sharing & Third-Party Services',
"Your personal information is not intended to be publicly accessible.",
"Information may be processed by third-party service providers when necessary to operate application features, such as hosting, authentication, database storage or notifications.",
"Such providers may process information according to their own privacy policies and applicable contractual obligations.",
"We do not knowingly share personal pregnancy records for advertising or commercial marketing purposes."],
['6. Your Rights & Control Over Your Data',
"You remain in control of the information you choose to provide.",
"Subject to applicable laws and technical limitations, you may:",
["Access your personal information.","Request correction of inaccurate information.","Request a copy or export of your records.","Request deletion of your account and associated personal information.","Withdraw consent for optional data processing.","Contact the developer regarding privacy concerns."],
"To submit a privacy-related request, contact:\nEmail: "+DEV.email],
['7. Data Retention & Deletion',
"Your information may be retained for as long as necessary to provide application services or meet applicable legal requirements.",
"When you request account deletion, we will take appropriate steps to delete or anonymise associated information, subject to legal retention requirements, backup cycles and technical limitations."],
["8. Children's Privacy",
"SPANDAN is intended for adults, particularly expecting mothers. It is not designed to collect personal information directly from children."],
['9. Medical Information Disclaimer',
"SPANDAN is an informational pregnancy tracking and maternal wellness companion.",
"It is not a medical device, diagnostic service or substitute for professional medical advice, diagnosis or treatment.",
"Always consult a qualified healthcare professional regarding pregnancy concerns, symptoms, medications and medical decisions."],
['10. Changes to This Policy',
"This Privacy Policy may be updated when application features, data practices or applicable legal requirements change.",
"Significant changes should be communicated to users through the application where appropriate.",
"The latest version and its effective date will be made available within SPANDAN."],
['11. Contact & Privacy Queries',
"For questions, concerns, data access requests or privacy-related complaints:",
DEV.name+"\nFounder & Developer – SPANDAN\nEmail: "+DEV.email]];
const lk=s=>h(s).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,m=>`<a href="mailto:${m}">${m}</a>`).replace(/\n/g,'<br>');
const pb=b=>Array.isArray(b)?`<ul class="pp-ul">${b.map(i=>{const m=/^([^:.]{3,34}): (.+)$/.exec(i);return `<li>${m?`<b>${lk(m[1])}:</b> ${lk(m[2])}`:lk(i)}</li>`}).join('')}</ul>`:`<p>${lk(b)}</p>`;
const acked=()=>S.ack&&S.ack.v==POLICY_V;
const ci=(ic,c,t,s,href)=>`<a class="ab-contact ${c}" href="${href}">${svg(ic)}<span><small>${t}</small><b>${s}</b></span></a>`;
const LI='M4 9h3v11H4zM5.5 4a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10 9h3v1.6c.6-1 1.8-1.9 3.4-1.9 2.6 0 3.600 1.7 3.600 4.600V20h-3v-6c0-1.4-.3-2.500-1.8-2.500S13 12.700 13 14.200V20h-3z';
const extL=(href,icon,label)=>`<a class="dv-b" href="${href}" target="_blank" rel="noopener">${icon}<span>${label}</span></a>`;
P.About=()=>`<header class="hd">${btn('go','‹','back','Profile')}<h1 class="dv-t">About the Developer</h1><i></i></header>`+
card(`<div class="dv-ring"><img src="dev.jpg" alt="Photo of ${h(DEV.name)}"></div><h2 class="dv-n">${h(DEV.name)}</h2><p class="dv-r">${h(DEV.role)} · SPANDAN</p><p class="dv-bio">Hi, I'm Biplab! Passionate about using technology in everyday life.</p><a class="dv-b dv-mail" href="mailto:${DEV.email}">${svg('mail')}<span>${h(DEV.email)}</span><small>Send Email</small></a><div class="dv-row">${extL('https://www.linkedin.com/in/biplab-ghosh-1a8519206',`<svg class="dv-li" viewBox="0 0 24 24"><path d="${LI}"/></svg>`,h(DEV.name))}${extL('https://t.me/BiplabGhosh95','<svg class="dv-tg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"/><path d="M5 11.8l12.5-4.9-2.1 10.4-3.3-2.5-1.8 1.8.2-2.800 5-4.500-6.300 3.900z"/></svg>','Telegram')}</div>`,'dv')+
`<h3 class="dv-h">Made with Love</h3>`+
card(`<div class="dv-m"><img src="mom.webp" alt=""><div><h3>Our Mission</h3><p>Made with ❤️ for mothers and growing families.</p></div></div><p>SPANDAN is built to empower parents with milestones, progress tracking, and healthcare guidance.</p>`,'dv-mc')+
`<h3 class="dv-h">App Information</h3><p class="dv-v">Version 2.4.0 (2026)</p><p class="dv-c">© 2026 SPANDAN. All rights reserved.</p>`;
P.Privacy=()=>`<header class="hd">${btn(legalOut?'legalback':'go','‹','back','Profile')}<h1>Privacy Policy</h1><i></i></header>`+
card(`<div class="ab-top"><div class="bg-ico ab-sh">${svg('shield')}</div><h2>Privacy Policy & Data Protection Acknowledgement</h2></div><p><b>Effective Date:</b> ${POLICY_D}<br><b>Application:</b> SPANDAN – Pregnancy Tracker<br><b>Founder & Developer:</b> ${h(DEV.name)}<br><b>Contact:</b> ${lk(DEV.email)}</p>`)+
POL.map(s=>card(`<h3>${h(s[0])}</h3>${s.slice(1).map(pb).join('')}`)).join('')+
`<div class="card ab-msg"><div class="ab-heart">♥</div><h3>Our Promise</h3><p>Your pregnancy journey is personal. Your information should be treated with the same care and respect.</p><p><b>SPANDAN – Because Every Heartbeat Matters.</b></p><p>Made with care for mothers and growing families.</p></div>`+
(legalOut?'':card(`<h3>Data Protection Acknowledgement</h3>${acked()?`<p>✓ You acknowledged this policy on ${nice(utc(S.ack.at))}.</p>`:`<p>Please confirm that you have read and understood this Privacy Policy.</p>${btn('ack','I have read and acknowledge','primary-button full')}`}`));
A.legal=()=>{legalOut=true;view='Privacy';scrollTo(0,0)};
A.legalback=()=>{legalOut=false;view='welcome';scrollTo(0,0)};
A.ack=()=>{S.ack={v:POLICY_V,at:iso()};msg='Thank you. Your acknowledgement is saved.'};

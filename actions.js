(function(){
const page=document.body.dataset.page,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=n=>n.toLocaleString('fr-CA',{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/[\u00a0\u202f]/g,' ')+' $';
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const set=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const lbl=b=>{const c=b.cloneNode(true);c.querySelectorAll('.material-symbols-outlined').forEach(x=>x.remove());return c.textContent.replace(/\s+/g,' ').trim()};
const setLbl=(b,t)=>{[...b.childNodes].forEach(n=>{if(n.nodeType==3)n.remove()});b.append(document.createTextNode(' '+t))};
function wire(txt,fn,root){(root||document).querySelectorAll('button,a').forEach(b=>{if(b.dataset.w||b.closest('nav,header'))return;if(lbl(b).toLowerCase().startsWith(txt.toLowerCase())){b.dataset.w=1;b.addEventListener('click',e=>{e.preventDefault();fn(b,e)})}})}
function byIcon(ic,fn){$$('button').forEach(b=>{if(!b.dataset.w&&b.textContent.trim()==ic){b.dataset.w=1;b.addEventListener('click',e=>{e.preventDefault();fn(b)})}})}
const go=u=>()=>{location.href=u};
const B='w-full h-12 rounded-xl font-title-md text-title-md flex items-center justify-center gap-2 ',BP=B+'bg-primary-container text-on-primary',BG=B+'bg-secondary text-on-secondary',BS=B+'bg-surface-container text-primary';
const INP='w-full h-12 px-3 rounded-xl border border-outline-variant bg-surface-container-low text-on-surface font-body-md';
const row=(a,b)=>`<div class="flex justify-between gap-3 py-2 border-b border-surface-container-high font-body-md"><span class="text-on-surface-variant">${a}</span><span class="font-semibold text-on-surface text-right">${b}</span></div>`;
const EM=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;
function sheet(title,body){const old=document.getElementById('mc-sheet');if(old)old.remove();const o=document.createElement('div');o.id='mc-sheet';o.className='fixed inset-0 z-[100] flex items-end justify-center bg-black/50';
 o.innerHTML=`<div class="w-full max-w-md bg-surface-container-lowest rounded-t-3xl p-5 pb-8 max-h-[88dvh] overflow-y-auto overscroll-contain shadow-2xl"><div class="w-12 h-1.5 rounded-full bg-surface-container-high mx-auto mb-4"></div><div class="flex items-center justify-between mb-3"><h2 class="font-headline-sm text-headline-sm text-primary">${title}</h2><button type="button" data-x aria-label="Fermer" class="w-9 h-9 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant"><span class="material-symbols-outlined text-[20px]">close</span></button></div><div id="mc-sb">${body}</div></div>`;
 o.addEventListener('click',e=>{if(e.target===o||e.target.closest('[data-x]'))o.remove()});document.body.appendChild(o);return o.querySelector('#mc-sb')}
const close=()=>{const o=document.getElementById('mc-sheet');if(o)o.remove()};window.MCUI={sheet:sheet,toast:toast,close:close};
function toast(m){const t=document.createElement('div');t.className='fixed bottom-24 left-1/2 -translate-x-1/2 z-[110] bg-inverse-surface text-inverse-on-surface px-4 py-2 rounded-full font-label-md shadow-lg';t.style.background='#111111';t.style.color='#f5f5f5';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}
const field=(id,label,type)=>`<label class="font-label-md text-on-surface-variant block mt-3 mb-1" for="${id}">${label}</label><input id="${id}" type="${type||'text'}" class="${INP}"><p class="text-error text-xs mt-1" id="${id}-e"></p>`;
function check(b,rules){let ok=true;rules.forEach(([id,bad,msg])=>{const e=b.querySelector('#'+id+'-e');if(e)e.textContent=bad?msg:'';if(bad)ok=false});return ok}
/* ---- feuilles partagées ---- */
const DATES=['31 janv. 2025','7 févr. 2025','14 févr. 2025','21 févr. 2025','28 févr. 2025','7 mars 2025'];
function scheduleSheet(){sheet("Échéancier du microprêt",DATES.map((d,i)=>row(`Versement ${i+1} · ${d}`,`${fmt(i==5?67.76:67.74)} ${i<3?'<span class="text-secondary">✓ Payé</span>':'<span class="text-on-surface-variant">À venir</span>'}`)).join('')+row('Total à rembourser','406,46 $')+`<button class="${BS} mt-4" data-x>Fermer</button>`)}
function loanSheet(){sheet('Détails du microprêt',row('Montant reçu','400,00 $')+row('Durée','6 semaines')+row('Taux','14 % annuel, intérêt simple')+row('Coût du crédit','6,46 $')+row('Paiement hebdomadaire','67,74 $')+row('Total à rembourser','406,46 $')+row('Versements effectués','3 sur 6')+`<button class="${BP} mt-4" id="ls">Voir l'échéancier</button>`).querySelector('#ls').onclick=scheduleSheet}
const FAQ=[
["Qui peut demander un microprêt ?","Les étudiants de 18 ans et plus inscrits à temps plein ou partiel dans un établissement d'enseignement du Québec, par exemple l'Université de Sherbrooke. Il faut un compte bancaire canadien pour recevoir le versement et les prélèvements. Aucune cote de crédit minimale n'est exigée dans ce prototype : on regarde surtout ta capacité à rembourser le petit montant demandé."],
["Quels montants et quelles durées sont offerts ?","De 50 $ à 1 500 $, remboursés en versements hebdomadaires égaux sur 2 à 12 semaines. Exemple : 400 $ sur 6 semaines = 67,74 $ par semaine, 406,46 $ au total."],
["Pourquoi un taux de 14 % ?","Parce qu'un petit prêt de courte durée, sans garantie, coûte presque aussi cher à analyser et à administrer qu'un gros prêt : le coût par dollar emprunté est donc plus élevé. En dollars, ça reste petit : 6,46 $ d'intérêts pour 400 $ sur 6 semaines. L'intérêt est simple (jamais composé), le taux est fixe et le coût total est affiché avant de signer. À titre de comparaison, une carte de crédit coûte souvent de 19,99 % à 22,99 % en plus des frais, et les prêteurs rapides beaucoup plus cher. Ici, aucun frais caché ne s'ajoute."],
["Quels sont les délais de réponse et de versement ?","Réponse sous 24 h après l'envoi de la demande. Si elle est acceptée, le versement est déposé dans ton compte le jour même ou le jour ouvrable suivant, par virement. Tu peux suivre chaque étape (envoyée, en traitement, acceptée ou refusée) dans l'application."],
["Puis-je rembourser en avance ?","Oui, en tout temps et sans pénalité. Tu paies seulement les intérêts courus jusqu'à la date du remboursement, donc rembourser tôt coûte moins cher."],
["Que se passe-t-il si je suis en retard ou si je ne paie pas ?","D'abord, on te rappelle l'échéance 3 jours et 1 jour avant, puis tu as un délai de grâce de 3 jours sans frais. Ensuite, des frais de retard plafonnés à 5 $ par versement manqué peuvent s'appliquer — jamais d'intérêts composés ni de frais sur les frais. Si tu prévois un problème, contacte-nous avant l'échéance : un arrangement de paiement gratuit (échelonner ou reporter un versement) est toujours préférable à un retard. Après 30 jours sans arrangement, le prêt est considéré en défaut et l'accès à de nouveaux prêts est suspendu jusqu'à régularisation. Notre objectif est de trouver une entente, pas de te pénaliser."],
["Y a-t-il des frais cachés ?","Non. Aucun frais d'ouverture, d'analyse, de dossier ou de remboursement anticipé. Le seul coût est l'intérêt simple de 14 % annuel, affiché en dollars avant la signature. Les seuls frais possibles sont les frais de retard plafonnés décrits ci-dessus, et seulement après le délai de grâce."],
["Comment mes informations sont-elles protégées ?","Tes données sont chiffrées en transit et au repos, hébergées au Canada, jamais vendues, et accessibles seulement au personnel autorisé. Tu peux demander l'export ou la suppression de tes informations en tout temps. Dans ce prototype, aucune donnée réelle n'est collectée : tout reste dans ton navigateur."],
["Est-ce que ça affecte ma cote de crédit ?","Dans ce prototype, non : aucune vérification ni aucun rapport aux bureaux de crédit. Dans une version réelle, des paiements à temps rapportés pourraient aider à bâtir ta cote, et des retards prolongés pourraient la nuire — ce serait indiqué clairement avant la signature."],
["Comment ajouter une dépense ?","Dans Mes finances, tes dépenses personnelles (loyer, téléphone, internet, transport) sont gérées par toi. Aucune donnée ne vient de l'université."],
["Où voir les rappels de paiement ?","Dans l'onglet Notifications. Tu peux aussi planifier un rappel pour chaque dépense et répondre directement depuis une notification."],
["Comment suivre ma progression dans les formations ?","Marque chaque leçon comme terminée dans Formations. La barre de progression de l'accueil suit ton avancement."],
["Les publicités sont-elles identifiées ?","Oui, chaque annonce porte l'étiquette Publicité ou Offre bancaire."]];
window.MCFAQ=FAQ;
function aideSheet(){sheet('Aide et questions fréquentes',FAQ.map(q=>`<details class="py-2 border-b border-surface-container-high"><summary class="font-title-md text-title-md text-primary cursor-pointer">${q[0]}</summary><p class="font-body-md text-on-surface-variant mt-2">${q[1]}</p></details>`).join('')+`<div class="mt-4 rounded-xl bg-surface-container p-3"><p class="font-title-md text-title-md text-primary">Service à la clientèle</p><p class="font-body-md text-on-surface-variant mt-1">Téléphone : 819 555-0142 (lun.–ven. 8 h à 20 h, sam. 10 h à 16 h)<br>Courriel : soutien@microcampus.ca<br>Messagerie : bouton de clavardage en bas de l'écran, réponse sous 24 h ouvrables.</p></div><button class="${BS} mt-4" data-x>Fermer</button>`)}
function remindSheet(){const cur=get('mc-remind',null),o=['La veille','3 jours avant','7 jours avant'];
 const b=sheet('Planifier un rappel',`<p class="font-body-md text-on-surface-variant mb-3">Quand veux-tu être rappelé(e) avant l'échéance ?</p>`+o.map((x,i)=>`<label class="flex items-center gap-3 p-3 rounded-xl bg-surface-container mb-2 text-on-surface"><input type="radio" name="rm" value="${x}" ${(cur?cur==x:i==1)?'checked':''}> ${x}</label>`).join('')+`<button id="rm" class="${BG} mt-3">Planifier</button>`);
 b.querySelector('#rm').onclick=()=>{const v=b.querySelector('input:checked').value;set('mc-remind',v);close();toast('Rappel planifié : '+v.toLowerCase());markRemind()}}
function markRemind(){if(!get('mc-remind',null))return;$$('main button').forEach(b=>{if(/^Planifier/.test(lbl(b)))setLbl(b,page=='index'?'Rappel planifié ✓':'Planifié ✓')})}
$$('button[aria-label="Aide et explications"]').forEach(b=>{b.dataset.w=1;b.onclick=aideSheet});byIcon('help_outline',aideSheet);
/* ---- ACCUEIL ---- */
if(page=='index'){
 wire('Étape 1',go('simuler.html'));wire('Étape 2',go('demande.html'));wire('Dépenses',go('finances.html'));wire('Formations',go('formations.html'));
 wire("Voir les détails",scheduleSheet);wire('Planifier',remindSheet);wire('Régler',go('finances.html#payer'));wire("Voir l'offre",go('offres.html'));markRemind();
 const inv=get('mc-inv',null);if(inv&&inv.s[0]=='paid'){const s=$$('main section').find(x=>/À payer bientôt/.test(x.textContent));if(s)s.innerHTML='<div class="rounded-2xl bg-surface-container-lowest p-space-md shadow-sm flex items-center gap-3"><span class="material-symbols-outlined text-secondary">check_circle</span><div><p class="font-title-md text-primary">Loyer payé</p><p class="font-body-sm text-on-surface-variant">Aucune dépense à payer bientôt.</p></div></div>'}
 try{const P=get('mc-progress',{budget:[0,1,2,3],credit:[0,1]});const c=COURSES.find(c=>(P[c.id]||[]).length<c.lessons.length);if(c){const i=c.lessons.findIndex((l,k)=>(P[c.id]||[]).indexOf(k)<0),l=c.lessons[i];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentNode.tagName=='SCRIPT')continue;if(/Budget étudiant · Les fondamentaux/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/Budget étudiant · Les fondamentaux/,c.title+' · '+l.t);if(/\d+ min restantes/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/\d+ min restantes/,l.m+' min restantes')}}}catch(e){}
}
/* ---- SIMULATEUR / DEMANDE ---- */
if(page=='demande'){wire('Modifier',go('simuler.html'));wire('Suivre ma demande',go('index.html#mc-statut'),$('#confirmation-modal'));const ph=$('#phone_number');if(ph)ph.removeAttribute('required')}
/* ---- FINANCES ---- */
if(page=='finances'){
 const ART=$$('#invoice-list article.invoice-item'),AM=[650,55,60,85],BASE=['pending','pending','paid','overdue'],NAMES=ART.map(a=>a.querySelector('h3').textContent.trim());
 let ST=get('mc-inv',null)||{s:BASE.slice(),plan:{}};const save=()=>set('mc-inv',ST);
 const unpaid=()=>ST.s.map((s,i)=>s!='paid'?i:-1).filter(i=>i>=0),tot=()=>unpaid().reduce((a,i)=>a+AM[i],0);
 const hero=$$('main section').find(s=>/Montant prioritaire/.test(s.textContent))||document.body;
 function tpl(root,re){const out=[],w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.tagName))continue;if(re.test(n.nodeValue))out.push({n,t:n.nodeValue.replace(re,'@@')})}return out}
 const setT=(l,v)=>l.forEach(o=>o.n.nodeValue=o.t.replace('@@',v));
 const nTot=tpl(document.body,/790,00/),nPrio=tpl(hero,/650,00 \$/),nDue=tpl(hero,/1er mars 2025/),nPill=tpl(hero,/Dans 12 jours/);
 const hist=get('mc-hist',[]);
 function apply(){
  ART.forEach((a,i)=>{if(ST.s[i]=='paid'&&BASE[i]!='paid'&&!a.dataset.done){a.dataset.done=1;a.dataset.category='paid';
    const pill=[...a.querySelectorAll('span.rounded-full')].find(s=>/jours|retard/i.test(s.textContent));
    if(pill){pill.className='inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary-fixed/30 text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold';pill.innerHTML='<span class="material-symbols-outlined text-[14px]">check</span> Payée'}
    a.querySelectorAll('button').forEach(b=>b.remove());const sub=[...a.querySelectorAll('p')].find(p=>/Échéance/.test(p.textContent));if(sub)sub.textContent='Payée aujourd’hui · Reçu #MC-'+(70000+i*37);
    const pl=a.querySelector('.mc-plan');if(pl)pl.remove()}
   const n=ST.plan[i];if(n&&ST.s[i]!='paid'){let p=a.querySelector('.mc-plan');if(!p){p=document.createElement('p');p.className='mc-plan font-body-sm text-body-sm text-secondary font-semibold';a.appendChild(p)}p.textContent=`Plan : ${n} versements de ${fmt(AM[i]/n)} aux 2 semaines`}});
  const c={pending:0,paid:0,overdue:0};ST.s.forEach(s=>c[s]++);
  $$('#invoice-filters .filter-chip').forEach(b=>{const f=b.dataset.filter,n=f=='all'?4:c[f],w=document.createTreeWalker(b,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode())if(/\(\d+\)/.test(x.nodeValue))x.nodeValue=x.nodeValue.replace(/\(\d+\)/,'('+n+')')});
  const u=unpaid(),pr=u.find(i=>ST.s[i]=='pending');setT(nTot,fmt(tot()).replace(' $',''));setT(nPrio,u.length?fmt(AM[pr!=null?pr:u[0]]):'0,00 $');setT(nDue,pr!=null?'1er mars 2025':(u.length?'Échéance dépassée':'Aucune'));setT(nPill,pr!=null?'Dans 12 jours':(u.length?'En retard':'À jour'));
  const ac=$('#invoice-filters .active');if(ac)ac.click()}
 function paySheet(idx){if(!idx.length){toast('Aucune dépense à payer.');return}const total=idx.reduce((a,i)=>a+AM[i],0);
  const b=sheet('Confirmer le paiement',idx.map(i=>row(NAMES[i],fmt(AM[i]))).join('')+row('Total',fmt(total))+row('Depuis','Desjardins •••• 4821 (démo)')+`<p class="font-body-sm text-on-surface-variant mt-3">Démonstration : aucun argent ne bouge.</p><button id="po" class="${BG} mt-3">Confirmer le paiement</button><button class="${BS} mt-2" data-x>Annuler</button>`);
  b.querySelector('#po').onclick=()=>{const d=new Date().toLocaleDateString('fr-CA',{day:'numeric',month:'long'});idx.forEach(i=>{ST.s[i]='paid';hist.unshift([NAMES[i],AM[i],d])});save();set('mc-hist',hist);apply();close();toast('Paiement effectué (démo)')}}
 function echSheet(i){const cur=ST.plan[i]||3;const b=sheet('Échelonner le paiement',`<p class="font-body-md text-on-surface-variant mb-3">${NAMES[i]} · ${fmt(AM[i])}. Sans frais, un versement aux 2 semaines (démo).</p>`+[2,3,4].map(n=>`<label class="flex items-center gap-3 p-3 rounded-xl bg-surface-container mb-2 text-on-surface"><input type="radio" name="pl" value="${n}" ${n==cur?'checked':''}> ${n} versements de ${fmt(AM[i]/n)}</label>`).join('')+`<button id="pk" class="${BG} mt-3">Confirmer le plan</button>`);
  b.querySelector('#pk').onclick=()=>{ST.plan[i]=+b.querySelector('input:checked').value;save();apply();close();toast('Plan de paiement enregistré')}}
 ART.forEach((a,i)=>{[...a.querySelectorAll('button')].forEach(b=>{const t=lbl(b);b.dataset.w=1;if(/^Échelonner/.test(t))b.onclick=()=>echSheet(i);else if(/^(Payer|Régulariser)/.test(t))b.onclick=()=>paySheet([i])})});
 wire('Tout régler',()=>paySheet(unpaid()));wire('Planifier',remindSheet);wire('Étape 1',go('simuler.html'));
 byIcon('history',()=>{}) ;$$('button[aria-label="Historique financier"]').forEach(b=>{b.dataset.w=1;b.onclick=()=>sheet('Historique financier',hist.map(h=>row(`${h[0]}<br><span class="text-xs">${h[2]}</span>`,'−'+fmt(h[1]))).join('')+row('Internet<br><span class="text-xs">Payé le 15 févr.</span>','−60,00 $')+row('Microprêt versé','+400,00 $')+row('Versements du microprêt 1 à 3','3 × 67,74 $')+`<button class="${BS} mt-4" data-x>Fermer</button>`)});
 const ACC={desj:['Desjardins','Compte chèques (Folio •••• 4821)','account_balance'],be:['Banque exemple','Compte chèques (démo)','account_balance'],ce:['Caisse exemple','Carte de crédit (démo)','credit_card'],co:['Coopérative exemple',"Compte d'épargne (démo)",'savings']};
 let LK=get('mc-acc',['desj']).filter(k=>k!='univ');const sec=$$('main section').find(s=>s.querySelector('h2')&&/Comptes liés/.test(s.textContent)),box=sec.children[1];
 function renderAcc(){box.innerHTML=LK.length?LK.map(k=>`<div class="flex items-center justify-between"><div class="flex items-center gap-space-sm min-w-0"><div class="w-11 h-11 rounded-xl bg-surface-container-high flex items-center justify-center text-primary-container shrink-0"><span class="material-symbols-outlined text-[24px]">${ACC[k][2]}</span></div><div class="min-w-0"><div class="flex items-center gap-space-2xs"><h3 class="font-title-md text-title-md text-on-surface font-semibold truncate">${ACC[k][0]}</h3><span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary-fixed/30 text-on-secondary-fixed-variant font-label-sm text-label-sm font-semibold"><span class="w-1.5 h-1.5 rounded-full bg-secondary"></span> Lié</span></div><p class="font-body-sm text-body-sm text-on-surface-variant truncate">${ACC[k][1]}</p></div></div><button data-g="${k}" class="text-on-surface-variant font-label-md text-label-md font-medium px-2 py-1 rounded-lg shrink-0">Gérer</button></div>`).join('<div class="h-[1px] w-full bg-surface-container-high"></div>'):'<p class="font-body-md text-on-surface-variant text-center py-2">Aucun compte lié.</p>';
  box.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const k=b.dataset.g,s=sheet(ACC[k][0],row('Type',ACC[k][1])+row('Statut','Lié (démo)')+`<p class="font-body-sm text-on-surface-variant mt-3">Aucune connexion réelle n'est établie dans cette démonstration.</p><button id="dl" class="${BP} mt-3">Délier ce compte</button>`);s.querySelector('#dl').onclick=()=>{LK=LK.filter(x=>x!=k);set('mc-acc',LK);renderAcc();close();toast('Compte délié')}})}
 wire('Ajouter un compte',()=>{const f=Object.keys(ACC).filter(k=>LK.indexOf(k)<0);const b=sheet('Ajouter un compte',f.length?f.map(k=>`<div class="flex items-center justify-between py-2 border-b border-surface-container-high"><div><p class="font-title-md text-on-surface">${ACC[k][0]}</p><p class="font-body-sm text-on-surface-variant">${ACC[k][1]}</p></div><button data-l="${k}" class="px-4 h-9 rounded-lg bg-secondary text-on-secondary font-label-md">Lier</button></div>`).join(''):'<p class="font-body-md text-on-surface-variant">Tous les comptes sont déjà liés.</p>');b.querySelectorAll('[data-l]').forEach(x=>x.onclick=()=>{LK.push(x.dataset.l);set('mc-acc',LK);renderAcc();close();toast('Compte lié (démo)')})});
 renderAcc();apply();markRemind();
 if(location.hash=='#payer')paySheet(ST.s[0]!='paid'?[0]:unpaid());if(location.hash=='#echelonner')echSheet(0);
}
/* ---- NOTIFICATIONS ---- */
if(page=='notifications'){
 wire("Voir l'échéancier",scheduleSheet);wire('Échelonner',go('finances.html#echelonner'));wire('Payer maintenant',go('finances.html#payer'));wire('Détails du prêt',loanSheet);wire('Démarrer le cours',go('formations.html#credit'));
 const AL=get('mc-alerts',{sms:true});
 function applyAL(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n,k=null;while(n=w.nextNode()){if(n.parentNode.tagName=='SCRIPT')continue;const t=n.nodeValue.trim();if(t=='Alertes SMS')k='sms';else if(k&&/^(Activé|Désactivé)$/.test(t)){n.nodeValue=AL.sms?'Activé':'Désactivé';k=null}}}
 applyAL();
 wire('Modifier',()=>{const b=sheet('Alertes et communications',`<label class="flex items-center justify-between p-3 rounded-xl bg-surface-container mb-2 text-on-surface">Alertes SMS<input type="checkbox" id="al-s" ${AL.sms?'checked':''}></label><button id="al-k" class="${BG} mt-3">Enregistrer</button>`);b.querySelector('#al-k').onclick=()=>{AL.sms=b.querySelector('#al-s').checked;set('mc-alerts',AL);applyAL();close();toast('Préférences enregistrées')}});
}
/* ---- OFFRES ---- */
if(page=='offres'){
 function applySheet(p){const b=sheet(p,`<p class="font-body-md text-on-surface-variant">Laisse tes coordonnées : le partenaire te répondra. (Démo : rien n'est envoyé.)</p>`+field('a-n','Nom complet')+field('a-m','Courriel','email')+`<button id="a-k" class="${BG} mt-4">Envoyer la demande</button>`);
  b.querySelector('#a-k').onclick=()=>{const n=b.querySelector('#a-n').value.trim(),m=b.querySelector('#a-m').value.trim();if(!check(b,[['a-n',!n,'Indique ton nom complet.'],['a-m',!EM.test(m),'Entre un courriel valide, par exemple prenom@usherbrooke.ca.']]))return;
   b.innerHTML=`<div class="text-center py-4"><span class="material-symbols-outlined text-secondary text-5xl">task_alt</span><h3 class="font-headline-sm text-primary mt-2">Demande reçue</h3><p class="font-body-md text-on-surface-variant mt-2">Merci ${n.replace(/</g,'')}. Ta demande « ${p} » serait envoyée à ${m.replace(/</g,'')}. Version de démonstration : aucune donnée n'est transmise.</p></div><button class="${BS} mt-3" data-x>Fermer</button>`}}
 wire('Ouvrir un compte',()=>applySheet('Compte chèques étudiant'));wire('Voir la carte',()=>applySheet('Carte de crédit étudiante'));wire('Découvrir',()=>applySheet("Compte d'épargne étudiant"));
 wire('Espace partenaires',()=>{const b=sheet('Espace partenaires',`<p class="font-body-md text-on-surface-variant">Banques, caisses et coopératives : décrivez votre offre et nous vous répondrons.</p>`+field('p-i','Institution')+field('p-n','Nom de la personne-ressource')+field('p-m','Courriel professionnel','email')+`<label class="font-label-md text-on-surface-variant block mt-3 mb-1">Type d'offre</label><select id="p-t" class="${INP}"><option value="">Choisir…</option><option>Compte chèques étudiant</option><option>Carte de crédit</option><option>Épargne et placement</option><option>Prêt étudiant</option><option>Autre</option></select><p class="text-error text-xs mt-1" id="p-t-e"></p><label class="font-label-md text-on-surface-variant block mt-3 mb-1">Message (facultatif)</label><textarea id="p-g" rows="3" class="${INP} h-auto py-2"></textarea><button id="p-k" class="${BG} mt-4">Envoyer</button>`);
  b.querySelector('#p-k').onclick=()=>{const v=id=>b.querySelector('#'+id).value.trim();if(!check(b,[['p-i',!v('p-i'),"Indiquez le nom de votre institution."],['p-n',!v('p-n'),'Indiquez le nom de la personne-ressource.'],['p-m',!EM.test(v('p-m')),'Entrez un courriel valide, par exemple nom@institution.ca.'],['p-t',!v('p-t'),"Choisissez le type d'offre."]]))return;
   b.innerHTML=`<div class="text-center py-4"><span class="material-symbols-outlined text-secondary text-5xl">task_alt</span><h3 class="font-headline-sm text-primary mt-2">Demande reçue</h3><p class="font-body-md text-on-surface-variant mt-2">Merci ${v('p-n').replace(/</g,'')}. L'équipe de MicroCampus répondrait à ${v('p-m').replace(/</g,'')} pour parler de l'offre de ${v('p-i').replace(/</g,'')}. Démo : aucune donnée n'est envoyée.</p></div><button class="${BS} mt-3" data-x>Fermer</button>`}})
}
/* ---- PROFIL ---- */
if(page=='profil'){
 $$('[data-go]').forEach(b=>b.onclick=()=>{const g=b.dataset.go;if(g=='aide')aideSheet();else if(g=='loan')loanSheet();else location.href=g});
 const mark=()=>{let t=null;try{t=localStorage.getItem('mc-theme')}catch(e){}if(t)t=t.replace(/^"|"$/g,'');t=t||'auto';$$('[data-th]').forEach(b=>{const on=b.dataset.th==t;b.className='flex-1 h-11 rounded-xl font-label-md '+(on?'bg-secondary text-on-secondary':'bg-surface-container text-on-surface-variant')})};
 $$('[data-th]').forEach(b=>b.onclick=()=>{const t=b.dataset.th;try{if(t=='auto')localStorage.removeItem('mc-theme');else localStorage.setItem('mc-theme',t)}catch(e){}
  document.documentElement.classList.toggle('dark',t=='dark'||(t=='auto'&&matchMedia('(prefers-color-scheme: dark)').matches));const ic=document.querySelector('#mc-theme .material-symbols-outlined');if(ic)ic.textContent=document.documentElement.classList.contains('dark')?'light_mode':'dark_mode';mark()});
 mark();
 $('[data-reset]').onclick=()=>{const b=sheet('Réinitialiser la démonstration',`<p class="font-body-md text-on-surface-variant">Cela efface la progression des formations, les paiements, les comptes liés et les préférences.</p><button id="rs" class="${BP} mt-4">Réinitialiser</button><button class="${BS} mt-2" data-x>Annuler</button>`);b.querySelector('#rs').onclick=()=>{try{Object.keys(localStorage).filter(k=>k.indexOf('mc-')==0).forEach(k=>localStorage.removeItem(k))}catch(e){}location.href='index.html'}};
}
})();

/* ---- Retour d'équipe : statut, historique, calendrier, sécurité, FAQ, chatbot, contact ---- */
(function(){
if(!window.MC||!window.MCUI)return;
const page=document.body.dataset.page,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const get=MC.get,set=MC.set,sheet=MCUI.sheet,toast=MCUI.toast;
const fmt=n=>n.toLocaleString('fr-CA',{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/[\u00a0\u202f]/g,' ')+' $';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const MOISC=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const dateCourte=ts=>{const d=new Date(ts);return d.getDate()+' '+MOISC[d.getMonth()]+' '+d.getFullYear()};

/* échéancier du prêt actif : demande acceptée, sinon prêt démo (3 versements payés, prochain vendredi) */
function echeancier(){
  const d=MC.demande(),st=d?MC.statut(d):null;
  if(d&&st.code=='acceptee'){
    const c=Math.round((d.amt+d.amt*.14*d.weeks/52)*100),p=Math.floor(c/d.weeks);
    return Array.from({length:d.weeks},(_,i)=>({ts:d.ts+(i+1)*7*864e5,montant:(i==d.weeks-1?c-p*(d.weeks-1):p)/100,paye:false}));
  }
  const now=new Date();now.setHours(12,0,0,0);
  const ven=new Date(now);ven.setDate(now.getDate()+((5-now.getDay()+7)%7||7));
  return [67.74,67.74,67.74,67.74,67.74,67.76].map((m,i)=>({ts:ven.getTime()+(i-3)*7*864e5,montant:m,paye:i<3}));
}

/* historique des prêts (données démo de départ + prêts acceptés) */
function prets(){
  let l=get('mc-prets',null);
  if(!l){l=[{amt:300,weeks:4,date:'12 sept. 2024',statut:'rembourse'},{amt:400,weeks:6,date:'24 janv. 2025',statut:'encours',payes:3}];set('mc-prets',l)}
  return l;
}

/* avancement du statut : notification à chaque changement, prêt ajouté à l'acceptation */
function checkStatut(){
  const d=MC.demande();if(!d)return null;const st=MC.statut(d);
  if(st.etape>(d.notifie||0)){
    if(st.code=='traitement')MC.notify('Demande en traitement','Ton dossier de '+fmt(d.amt)+' est en cours d’analyse. Réponse prévue sous 24 h.','loans',{label:'Voir le statut',url:'index.html#mc-statut'});
    if(st.code=='acceptee')MC.notify('Demande acceptée','Bonne nouvelle : ton microprêt de '+fmt(d.amt)+' est accepté. Le versement arrive dans ton compte d’ici le jour ouvrable suivant.','loans',{label:'Voir mes finances',url:'finances.html'});
    if(st.code=='refusee')MC.notify('Demande refusée','Ta demande de '+fmt(d.amt)+' n’a pas été acceptée cette fois. Écris-nous pour comprendre les raisons et les prochaines étapes.','loans',{label:'Nous écrire',url:'profil.html#mc-contact'});
    d.notifie=st.etape;set('mc-demande',d);
  }
  if(st.code=='acceptee'&&!d.pretAjoute){
    const l=prets();l.unshift({amt:d.amt,weeks:d.weeks,date:dateCourte(Date.now()),statut:'encours',payes:0});set('mc-prets',l);
    d.pretAjoute=true;set('mc-demande',d);
  }
  return{d:d,st:st};
}
checkStatut();

/* rappel généré quand une échéance approche (une fois par date) */
(function(){
  const ech=echeancier().find(e=>!e.paye);if(!ech)return;
  const jours=Math.round((ech.ts-Date.now())/864e5);
  if(jours>=0&&jours<=3&&get('mc-notif-ech','')!=String(ech.ts)){
    set('mc-notif-ech',String(ech.ts));
    MC.notify('Échéance proche','Ton versement de '+fmt(ech.montant)+' est prévu le '+dateCourte(ech.ts)+'. Assure-toi que les fonds sont dans ton compte.','reminders loans',{label:'Voir le calendrier',url:'finances.html#mc-calendrier'});
  }
})();

/* carte de suivi de la demande (accueil + finances) */
function statutCard(extra){
  const suivi=checkStatut();if(!suivi)return null;const d=suivi.d,st=suivi.st;
  const sec=document.createElement('section');
  sec.id='mc-statut';
  sec.className='rounded-2xl bg-surface-container-lowest p-space-md shadow-sm flex flex-col gap-space-xs '+(extra||'');
  const delai=st.code=='acceptee'?'Versement déposé d’ici le jour ouvrable suivant. Premier remboursement le '+dateCourte(echeancier()[0].ts)+'.'
    :st.code=='refusee'?'Tu peux nous écrire pour comprendre les raisons et les prochaines étapes.'
    :'Délai prévu : réponse sous 24 h, d’ici le '+MC.dateFr(d.ts+24*3600*1000)+'.';
  sec.innerHTML='<div class="flex items-center justify-between gap-2">'
    +'<h2 class="font-title-md text-title-md text-on-surface font-semibold flex items-center gap-2"><span class="material-symbols-outlined text-secondary">track_changes</span>Suivi de ma demande</h2>'
    +'<span class="font-label-sm text-label-sm text-on-surface-variant">Réf. #'+esc(d.ref)+'</span></div>'
    +'<p class="font-body-md text-body-md text-on-surface-variant">Microprêt de <strong class="text-on-surface">'+fmt(d.amt)+'</strong> sur '+d.weeks+' semaines · <strong class="text-on-surface">'+st.label+'</strong></p>'
    +MC.stepsHTML(d)
    +'<p class="font-body-sm text-body-sm text-on-surface-variant">'+delai+'</p>'
    +'<div class="flex gap-2 mt-1">'
    +'<button type="button" data-avancer class="flex-1 h-10 rounded-xl bg-surface-container text-primary font-label-md flex items-center justify-center gap-1"><span class="material-symbols-outlined text-[18px]">fast_forward</span>Faire avancer le statut (démo)</button>'
    +'<a href="notifications.html" class="h-10 px-3 rounded-xl bg-surface-container text-primary font-label-md flex items-center justify-center gap-1"><span class="material-symbols-outlined text-[18px]">notifications</span>Alertes</a>'
    +'</div>';
  sec.querySelector('[data-avancer]').onclick=()=>{
    const dd=MC.demande();dd.force=(MC.statut(dd).etape+1)%4;dd.notifie=-1;set('mc-demande',dd);
    const neu=statutCard(extra);if(neu)sec.replaceWith(neu);
    toast('Statut : '+MC.statut(dd).label);
  };
  return sec;
}
function insertApresHero(sec){
  if(!sec)return;
  const cont=document.querySelector('main .px-margin.flex.flex-col')||document.querySelector('main > div');
  if(!cont)return;
  const hero=cont.querySelector(':scope > section');
  if(hero)hero.after(sec);else cont.prepend(sec);
  if(location.hash=='#mc-statut')setTimeout(()=>{sec.scrollIntoView({behavior:'smooth',block:'center'});sec.classList.add('ring-2','ring-secondary')},60);
}
if(page=='index')insertApresHero(statutCard());
if(page=='demande'&&MC.demande()){
  const suivi=checkStatut();
  const b=document.createElement('a');
  b.href='index.html#mc-statut';
  b.className='flex items-center gap-2 rounded-xl bg-secondary-container/40 text-on-surface p-3 mb-space-md font-label-md';
  b.innerHTML='<span class="material-symbols-outlined text-secondary">track_changes</span><span class="flex-1">Demande en cours : '+suivi.st.label+' · '+fmt(suivi.d.amt)+' sur '+suivi.d.weeks+' semaines</span><span class="material-symbols-outlined">chevron_right</span>';
  const cont=document.querySelector('main > div');if(cont)cont.prepend(b);
}

/* sécurité des informations */
const SECU=[
 ['lock','Chiffrement des données','Tes informations sont chiffrées en transit (TLS) et au repos, comme dans une application bancaire.'],
 ['pin_drop','Hébergement au Canada','Les données sont hébergées sur des serveurs situés au Canada et soumises aux lois canadiennes et québécoises sur la vie privée.'],
 ['visibility_off','Jamais vendues','Tes informations personnelles ne sont jamais vendues ni partagées à des fins publicitaires. Les offres partenaires sont identifiées comme telles.'],
 ['admin_panel_settings','Accès restreint','Seul le personnel autorisé peut consulter ton dossier, uniquement pour traiter ta demande et ton remboursement.'],
 ['delete_forever','Suppression sur demande','Tu peux demander l’export ou la suppression complète de tes informations en tout temps, sans frais.']];
function securiteHTML(){
  return SECU.map(x=>'<div class="flex gap-3 py-2 border-b border-surface-container-high"><span class="material-symbols-outlined text-secondary shrink-0">'+x[0]+'</span><div><p class="font-title-md text-title-md text-on-surface">'+x[1]+'</p><p class="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">'+x[2]+'</p></div></div>').join('')
    +'<p class="font-body-sm text-[11px] text-on-surface-variant mt-2">Prototype étudiant : aucune donnée réelle n’est collectée, tout reste dans ton navigateur.</p>';
}

/* finances : statut, calendrier, historique, sécurité */
if(page=='finances'){
  insertApresHero(statutCard('mb-space-lg'));
  const aside=document.querySelector('main aside');
  const cont=document.querySelector('main > div');
  const placer=sec=>{if(aside)aside.before(sec);else if(cont)cont.appendChild(sec)};

  /* calendrier visuel des échéances */
  const ech=echeancier();
  let curseur=new Date((ech.find(e=>!e.paye)||ech[ech.length-1]).ts);curseur.setDate(1);
  const cal=document.createElement('section');cal.id='mc-calendrier';
  cal.className='rounded-2xl bg-surface-container-lowest p-space-md shadow-sm flex flex-col gap-space-xs mb-space-lg';
  function drawCal(){
    const an=curseur.getFullYear(),mo=curseur.getMonth();
    const nbJours=new Date(an,mo+1,0).getDate();
    const decal=(new Date(an,mo,1).getDay()+6)%7;
    const auj=new Date();auj.setHours(0,0,0,0);
    let cellules='';
    for(let i=0;i<decal;i++)cellules+='<div></div>';
    for(let j=1;j<=nbJours;j++){
      const ts=new Date(an,mo,j,12).getTime();
      const e=ech.find(x=>{const d=new Date(x.ts);return d.getFullYear()==an&&d.getMonth()==mo&&d.getDate()==j});
      const estAuj=ts>=auj.getTime()&&ts<auj.getTime()+864e5;
      cellules+='<div class="aspect-square rounded-lg flex flex-col items-center justify-center '
        +(e?(e.paye?'bg-secondary text-on-secondary':'bg-secondary-container/40 text-on-surface ring-1 ring-secondary'):(estAuj?'bg-surface-container font-bold text-on-surface':'text-on-surface-variant'))+'">'
        +'<span class="font-label-md text-[13px] leading-none">'+j+'</span>'
        +(e?'<span class="text-[9px] font-semibold leading-tight mt-0.5">'+(e.paye?'✓ ':'')+fmt(e.montant).replace(' $','')+'$</span>':'')
        +'</div>';
    }
    const duMois=ech.filter(x=>{const d=new Date(x.ts);return d.getFullYear()==an&&d.getMonth()==mo});
    cal.innerHTML='<div class="flex items-center justify-between">'
      +'<h2 class="font-title-md text-title-md text-on-surface font-semibold flex items-center gap-2"><span class="material-symbols-outlined text-secondary">calendar_month</span>Calendrier des échéances</h2>'
      +'<div class="flex items-center gap-1">'
      +'<button type="button" data-mois="-1" aria-label="Mois précédent" class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface"><span class="material-symbols-outlined text-[18px]">chevron_left</span></button>'
      +'<button type="button" data-mois="1" aria-label="Mois suivant" class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface"><span class="material-symbols-outlined text-[18px]">chevron_right</span></button>'
      +'</div></div>'
      +'<p class="font-label-md text-label-md text-primary font-semibold capitalize">'+MOIS[mo]+' '+an+'</p>'
      +'<div class="grid grid-cols-7 gap-1 text-center">'
      +['L','M','M','J','V','S','D'].map(j=>'<div class="font-label-sm text-[11px] text-on-surface-variant py-1">'+j+'</div>').join('')
      +cellules+'</div>'
      +'<div class="flex gap-4 font-body-sm text-[11px] text-on-surface-variant"><span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-secondary inline-block"></span>Versement payé</span><span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-secondary-container/40 ring-1 ring-secondary inline-block"></span>À venir</span></div>'
      +(duMois.length?duMois.map(e=>'<div class="flex justify-between py-1.5 border-t border-surface-container-high font-body-md"><span class="text-on-surface-variant">'+dateCourte(e.ts)+'</span><span class="font-semibold text-on-surface">'+fmt(e.montant)+' '+(e.paye?'<span class="text-secondary">✓ Payé</span>':'<span class="text-on-surface-variant">À venir</span>')+'</span></div>').join('')
        :'<p class="font-body-sm text-body-sm text-on-surface-variant">Aucune échéance ce mois-ci.</p>');
    cal.querySelectorAll('[data-mois]').forEach(b=>b.onclick=()=>{curseur.setMonth(curseur.getMonth()+ +b.dataset.mois);drawCal()});
  }
  drawCal();placer(cal);
  if(location.hash=='#mc-calendrier')setTimeout(()=>cal.scrollIntoView({behavior:'smooth',block:'center'}),60);

  /* historique des prêts */
  const hist=document.createElement('section');hist.id='mc-historique';
  hist.className='rounded-2xl bg-surface-container-lowest p-space-md shadow-sm flex flex-col gap-space-xs mb-space-lg';
  hist.innerHTML='<h2 class="font-title-md text-title-md text-on-surface font-semibold flex items-center gap-2"><span class="material-symbols-outlined text-secondary">history</span>Historique de mes prêts</h2>'
    +prets().map(p=>'<div class="flex items-center justify-between gap-3 py-2 border-b border-surface-container-high">'
      +'<div><p class="font-title-md text-title-md text-on-surface">'+fmt(p.amt)+' <span class="font-body-sm text-body-sm text-on-surface-variant">sur '+p.weeks+' semaines</span></p>'
      +'<p class="font-body-sm text-body-sm text-on-surface-variant">Demandé le '+esc(p.date)
      +(p.statut=='encours'&&p.payes!=null?' · '+p.payes+' versement'+(p.payes>1?'s':'')+' effectué'+(p.payes>1?'s':''):'')+'</p></div>'
      +'<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label-sm text-label-sm font-semibold shrink-0 '
      +(p.statut=='rembourse'?'bg-secondary-fixed/30 text-on-secondary-fixed-variant':'bg-surface-container text-primary')+'">'
      +(p.statut=='rembourse'?'<span class="material-symbols-outlined text-[14px]">check</span>Remboursé':'En cours')+'</span></div>').join('')
    +'<p class="font-body-sm text-[11px] text-on-surface-variant">Historique de démonstration, conservé dans ton navigateur.</p>';
  placer(hist);

  /* sécurité */
  const secu=document.createElement('section');secu.id='mc-securite';
  secu.className='rounded-2xl bg-surface-container-lowest p-space-md shadow-sm flex flex-col gap-space-xs mb-space-lg';
  secu.innerHTML='<h2 class="font-title-md text-title-md text-on-surface font-semibold flex items-center gap-2"><span class="material-symbols-outlined text-secondary">shield</span>Sécurité de tes informations</h2>'+securiteHTML();
  placer(secu);
}

/* profil : entrées menu, FAQ détaillée, service à la clientèle */
if(page=='profil'){
  const cont=document.querySelector('main > div');
  const menu=document.querySelector('main section.overflow-hidden');
  if(menu){
    [['shield','Sécurité de mes informations',()=>sheet('Sécurité de tes informations',securiteHTML()+'<button class="w-full h-12 rounded-xl bg-surface-container text-primary font-title-md mt-4" data-x>Fermer</button>')],
     ['quiz','Foire aux questions (FAQ)',()=>{const f=$('#mc-faq');if(f)f.scrollIntoView({behavior:'smooth'})}],
     ['support_agent','Service à la clientèle',()=>{const c=$('#mc-contact');if(c)c.scrollIntoView({behavior:'smooth'})}]
    ].forEach(([ic,t,fn])=>{
      const b=document.createElement('button');b.type='button';
      b.className='w-full flex items-center gap-3 px-space-md py-3 border-b border-surface-container-high text-left';
      b.innerHTML='<span class="material-symbols-outlined text-secondary">'+ic+'</span><span class="flex-1 font-title-md text-title-md text-on-surface">'+t+'</span><span class="material-symbols-outlined text-on-surface-variant">chevron_right</span>';
      b.onclick=fn;menu.appendChild(b);
    });
  }
  if(cont){
    const faq=document.createElement('section');faq.id='mc-faq';
    faq.className='bg-surface-container-lowest rounded-2xl shadow-sm p-space-md';
    faq.innerHTML='<h2 class="font-title-md text-title-md text-primary mb-1">Foire aux questions</h2>'
      +(window.MCFAQ||[]).map(q=>'<details class="py-2 border-b border-surface-container-high"><summary class="font-title-md text-title-md text-primary cursor-pointer">'+q[0]+'</summary><p class="font-body-md text-on-surface-variant mt-2 leading-relaxed">'+q[1]+'</p></details>').join('');
    const contact=document.createElement('section');contact.id='mc-contact';
    contact.className='bg-surface-container-lowest rounded-2xl shadow-sm p-space-md flex flex-col gap-space-xs';
    contact.innerHTML='<h2 class="font-title-md text-title-md text-primary">Service à la clientèle</h2>'
      +'<p class="font-body-md text-body-md text-on-surface-variant">Une question sur ton prêt, un retard à prévoir ou tes informations ? On est là, à Sherbrooke.</p>'
      +'<a href="tel:+18195550142" class="flex items-center gap-3 py-2 border-b border-surface-container-high"><span class="material-symbols-outlined text-secondary">call</span><span class="flex-1"><span class="block font-title-md text-title-md text-on-surface">819 555-0142</span><span class="block font-body-sm text-body-sm text-on-surface-variant">Lun.–ven. 8 h à 20 h · Sam. 10 h à 16 h</span></span></a>'
      +'<button type="button" data-chat class="flex items-center gap-3 py-2 border-b border-surface-container-high text-left w-full"><span class="material-symbols-outlined text-secondary">chat</span><span class="flex-1"><span class="block font-title-md text-title-md text-on-surface">Messagerie</span><span class="block font-body-sm text-body-sm text-on-surface-variant">Réponse sous 24 h ouvrables</span></span><span class="material-symbols-outlined text-on-surface-variant">chevron_right</span></button>'
      +'<a href="mailto:soutien@microcampus.ca" class="flex items-center gap-3 py-2"><span class="material-symbols-outlined text-secondary">mail</span><span class="flex-1"><span class="block font-title-md text-title-md text-on-surface">soutien@microcampus.ca</span><span class="block font-body-sm text-body-sm text-on-surface-variant">Pour l’export ou la suppression de tes données</span></span></a>'
      +'<p class="font-body-sm text-[11px] text-on-surface-variant">Coordonnées de démonstration.</p>';
    const reset=cont.querySelector('[data-reset]');
    if(reset)reset.before(faq,contact);else{cont.appendChild(faq);cont.appendChild(contact)}
    contact.querySelector('[data-chat]').onclick=()=>window.MCChat.open();
    if(location.hash=='#mc-contact')setTimeout(()=>contact.scrollIntoView({behavior:'smooth',block:'center'}),60);
  }
}

/* chatbot de conseils (toutes les pages, réponses prédéfinies) */
const REPONSES=[
 {mots:['budget','dépens','depens','épargn','epargn','économ','econom'],rep:'Commence par lister ce qui entre (bourse, emploi, aide) et tes dépenses fixes (loyer, téléphone, transport). La règle 50/30/20 est un bon départ : 50 % besoins, 30 % envies, 20 % épargne et remboursements. Le module « Budget étudiant » dans Formations te guide pas à pas.'},
 {mots:['14','taux','intérêt','interet','coût','cout','cher','frais'],rep:'Le taux est de 14 % annuel, en intérêt simple, sans aucun frais caché. Pour 400 $ sur 6 semaines, ça fait 6,46 $ d’intérêts au total : 67,74 $ par semaine, 406,46 $ en tout. Un petit prêt court sans garantie coûte plus cher par dollar à administrer, mais le montant en dollars reste petit et il est affiché avant de signer.'},
 {mots:['retard','pas payer','non-paiement','manqué','manque','défaut','defaut'],rep:'Tu reçois un rappel 3 jours et 1 jour avant l’échéance, puis tu as 3 jours de grâce sans frais. Ensuite, les frais de retard sont plafonnés à 5 $ par versement manqué, sans intérêts composés. Le mieux : écris-nous avant l’échéance, un arrangement de paiement gratuit est toujours possible.'},
 {mots:['sécur','secur','données','donnees','privé','prive','vend','supprim'],rep:'Tes informations sont chiffrées, hébergées au Canada, jamais vendues, et accessibles seulement au personnel autorisé. Tu peux demander leur export ou leur suppression en tout temps. Dans ce prototype, tout reste dans ton navigateur.'},
 {mots:['délai','delai','réponse','reponse','combien de temps','versement','reçu','recu','statut','suivi'],rep:'La réponse arrive sous 24 h après l’envoi de ta demande. Si elle est acceptée, le versement est déposé le jour même ou le jour ouvrable suivant. Tu peux suivre les étapes (envoyée, en traitement, acceptée ou refusée) sur la carte « Suivi de ma demande » à l’accueil.'},
 {mots:['rembours','avance','anticip'],rep:'Tu peux rembourser en avance en tout temps, sans pénalité : tu paies seulement les intérêts courus jusqu’à la date du remboursement.'},
 {mots:['admiss','qui peut','étudiant','etudiant','condition','montant','durée','duree'],rep:'Les étudiants de 18 ans et plus inscrits dans un établissement du Québec peuvent demander de 50 $ à 1 500 $, remboursés sur 2 à 12 semaines en versements hebdomadaires égaux.'},
 {mots:['humain','personne','téléphone','telephone','appeler','contact','clientèle','clientele','aide'],rep:'Tu peux joindre le service à la clientèle au 819 555-0142 (lun.–ven. 8 h à 20 h, sam. 10 h à 16 h) ou par courriel à soutien@microcampus.ca. Réponse sous 24 h ouvrables.'},
 {mots:['bonjour','salut','allo','allô'],rep:'Bonjour ! Je peux t’aider avec le budget, le taux de 14 %, les retards, la sécurité ou les délais. Choisis un sujet ci-dessous ou écris ta question.'}];
const CHIPS=['Conseils budget','Pourquoi 14 % ?','Retard de paiement','Sécurité de mes infos','Délais de réponse','Parler à un humain'];
let chatPanel=null,chatOuvert=false;
function bulle(texte,moi){
  const zone=chatPanel.querySelector('[data-zone]');
  const d=document.createElement('div');
  d.className='max-w-[85%] px-3 py-2 rounded-2xl font-body-md text-body-md leading-relaxed '+(moi?'self-end bg-primary-container text-on-primary rounded-br-md':'self-start bg-surface-container text-on-surface rounded-bl-md');
  d.textContent=texte;zone.appendChild(d);zone.scrollTop=zone.scrollHeight;
}
function repondre(question){
  const q=question.toLowerCase();
  const trouve=REPONSES.find(r=>r.mots.some(m=>q.indexOf(m)>=0));
  setTimeout(()=>bulle(trouve?trouve.rep:'Je n’ai pas la réponse exacte à ça. Essaie un des sujets ci-dessous, ou écris au service à la clientèle : 819 555-0142, soutien@microcampus.ca.',false),350);
}
function buildChat(){
  if(chatPanel)return;
  chatPanel=document.createElement('div');
  chatPanel.className='fixed bottom-24 right-4 z-[95] w-[min(92vw,360px)] max-h-[72dvh] hidden flex-col bg-surface-container-lowest rounded-3xl shadow-2xl border border-surface-container-high overflow-hidden';
  chatPanel.setAttribute('role','dialog');chatPanel.setAttribute('aria-label','Assistant MicroCampus');
  chatPanel.innerHTML='<div class="flex items-center gap-2 px-4 py-3 bg-primary-container text-on-primary">'
    +'<span class="material-symbols-outlined">support_agent</span>'
    +'<div class="flex-1 min-w-0"><p class="font-title-md text-title-md leading-tight">Assistant MicroCampus</p><p class="font-body-sm text-[11px] opacity-80">Conseils budget et réponses rapides</p></div>'
    +'<button type="button" data-fermer aria-label="Fermer le clavardage" class="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10"><span class="material-symbols-outlined text-[20px]">close</span></button></div>'
    +'<div data-zone class="flex flex-col gap-2 px-3 py-3 overflow-y-auto overscroll-contain min-h-0"></div>'
    +'<div class="flex flex-wrap gap-1.5 px-3 pb-2">'+CHIPS.map(c=>'<button type="button" data-chip class="px-2.5 py-1.5 rounded-full bg-surface-container text-primary font-label-md text-[12px]">'+c+'</button>').join('')+'</div>'
    +'<form data-form class="flex items-center gap-2 px-3 pb-3">'
    +'<input data-input type="text" placeholder="Écris ta question…" aria-label="Ta question" class="flex-1 h-11 px-3 rounded-xl border border-outline-variant bg-surface-container-low text-on-surface font-body-md">'
    +'<button type="submit" aria-label="Envoyer" class="w-11 h-11 rounded-xl bg-secondary text-on-secondary flex items-center justify-center shrink-0"><span class="material-symbols-outlined text-[20px]">send</span></button></form>';
  document.body.appendChild(chatPanel);
  chatPanel.querySelector('[data-fermer]').onclick=()=>toggleChat(false);
  chatPanel.querySelectorAll('[data-chip]').forEach(b=>b.onclick=()=>{bulle(b.textContent,true);repondre(b.textContent)});
  chatPanel.querySelector('[data-form]').addEventListener('submit',e=>{
    e.preventDefault();
    const inp=chatPanel.querySelector('[data-input]'),v=inp.value.trim();if(!v)return;
    inp.value='';bulle(v,true);repondre(v);
  });
  bulle('Bonjour ! Je suis l’assistant MicroCampus. Pose-moi une question sur le budget, le taux, les retards ou la sécurité.',false);
}
function toggleChat(ouvrir,contexte){
  buildChat();
  chatOuvert=ouvrir==null?!chatOuvert:ouvrir;
  chatPanel.classList.toggle('hidden',!chatOuvert);
  chatPanel.classList.toggle('flex',chatOuvert);
  if(chatOuvert&&contexte)bulle(contexte,false);
  if(chatOuvert){const z=chatPanel.querySelector('[data-zone]');z.scrollTop=z.scrollHeight}
}
const chatBtn=document.createElement('button');
chatBtn.type='button';chatBtn.setAttribute('aria-label','Ouvrir l’assistant MicroCampus');
chatBtn.className='fixed bottom-24 right-4 z-[90] w-14 h-14 rounded-full bg-primary-container text-on-primary shadow-xl flex items-center justify-center active:scale-95 transition-transform';
chatBtn.innerHTML='<span class="material-symbols-outlined text-[26px]">chat</span>';
chatBtn.onclick=()=>toggleChat();
document.body.appendChild(chatBtn);
window.MCChat={open:contexte=>toggleChat(true,contexte)};

/* notifications : génération dynamique, actions, filtres et compteurs à jour */
if(page=='notifications'){
  const cont=$('#notifications-container');
  if(cont){
    const temps=ts=>{const s=(Date.now()-ts)/1000;if(s<90)return'à l’instant';if(s<3600)return'il y a '+Math.max(1,Math.round(s/60))+' min';if(s<86400)return'il y a '+Math.round(s/3600)+' h';return'il y a '+Math.round(s/86400)+' j'};
    const btnCls='px-3 py-1.5 rounded-lg bg-surface-container-high text-primary-container font-label-md text-[12px] flex items-center gap-1 active:scale-95';
    function majCompteurs(){
      const items=$$('.notification-item');
      const nonLues=items.filter(i=>i.dataset.status=='unread').length;
      const sous=document.querySelector('h1 ~ p');
      if(sous)sous.textContent=nonLues?nonLues+' notification'+(nonLues>1?'s':'')+' non lue'+(nonLues>1?'s':''):'Toutes les notifications sont lues';
      const badge=document.querySelector('h1 + span');
      if(badge)badge.textContent=String(nonLues);
      $$('.filter-chip').forEach(ch=>{
        const f=ch.dataset.filter;
        const n=f=='all'?items.length:f=='unread'?nonLues:items.filter(i=>(i.dataset.category||'').indexOf(f)>=0).length;
        const w=document.createTreeWalker(ch,NodeFilter.SHOW_TEXT);let x;
        while(x=w.nextNode())if(/\(\d+\)/.test(x.nodeValue))x.nodeValue=x.nodeValue.replace(/\(\d+\)/,'('+n+')');
      });
    }
    function marquerLu(item,n){
      item.dataset.status='read';
      item.classList.remove('bg-surface-container-lowest');
      item.classList.add('bg-surface-container-low','opacity-90');
      item.querySelectorAll('.unread-indicator,.unread-dot').forEach(e=>e.remove());
      const b=item.querySelector('[data-lu]');if(b)b.remove();
      if(n){const l=get('mc-notifs',[]);const x=l.find(y=>y.id==n.id);if(x){x.lu=true;set('mc-notifs',l)}}
      majCompteurs();
    }
    /* notifications générées par le système, plus récentes en haut */
    get('mc-notifs',[]).slice().reverse().forEach(n=>{
      const a=document.createElement('article');
      a.className='notification-item group relative '+(n.lu?'bg-surface-container-low opacity-90':'bg-surface-container-lowest')+' rounded-xl p-space-md shadow-sm flex flex-col gap-space-sm overflow-hidden';
      a.dataset.category=n.cat||'loans';a.dataset.status=n.lu?'read':'unread';
      a.innerHTML=(n.lu?'':'<div class="unread-indicator absolute left-0 top-0 bottom-0 w-1.5 bg-primary-container rounded-l-xl"></div>')
        +'<div class="flex items-start gap-space-sm pl-1">'
        +'<div class="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center shrink-0 text-primary-container"><span class="material-symbols-outlined text-[20px]">notifications</span></div>'
        +'<div class="flex-1 min-w-0"><div class="flex items-center justify-between gap-space-xs mb-1">'
        +'<span class="inline-flex items-center gap-1 font-label-sm text-label-sm px-2 py-0.5 rounded-full bg-surface-container text-primary-container">MicroCampus</span>'
        +'<div class="flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm shrink-0"><span>'+temps(n.ts)+'</span>'+(n.lu?'':'<span class="unread-dot w-2 h-2 rounded-full bg-secondary"></span>')+'</div></div>'
        +'<h2 class="font-title-md text-title-md text-on-surface leading-snug">'+esc(n.titre)+'</h2>'
        +'<p class="font-body-sm text-body-sm text-on-surface-variant mt-1">'+esc(n.texte)+'</p></div></div>'
        +'<div class="flex flex-wrap items-center gap-2 pt-space-xs pl-1">'
        +(n.action?'<button type="button" data-action class="'+btnCls+'">'+esc(n.action.label)+'<span class="material-symbols-outlined text-[16px]">chevron_right</span></button>':'')
        +'<button type="button" data-repondre class="'+btnCls+'"><span class="material-symbols-outlined text-[16px]">reply</span>Répondre</button>'
        +(n.lu?'':'<button type="button" data-lu class="'+btnCls+'"><span class="material-symbols-outlined text-[16px]">done</span>Marquer comme lu</button>')
        +'</div>';
      const ba=a.querySelector('[data-action]');
      if(ba)ba.onclick=()=>{marquerLu(a,n);location.href=n.action.url};
      a.querySelector('[data-repondre]').onclick=()=>{marquerLu(a,n);window.MCChat.open('Tu réponds à la notification « '+n.titre+' ». Écris ta question ici, ou appelle le 819 555-0142.')};
      const bl=a.querySelector('[data-lu]');
      if(bl)bl.onclick=()=>marquerLu(a,n);
      cont.insertBefore(a,cont.firstChild);
    });
    /* action rapide sur les notifications statiques non lues */
    $$('.notification-item[data-status="unread"]').forEach(item=>{
      if(item.querySelector('[data-lu]'))return;
      const row=document.createElement('div');
      row.className='flex flex-wrap items-center gap-2 pt-space-xs pl-1';
      row.innerHTML='<button type="button" data-lu class="'+btnCls+'"><span class="material-symbols-outlined text-[16px]">done</span>Marquer comme lu</button>'
        +'<button type="button" data-repondre class="'+btnCls+'"><span class="material-symbols-outlined text-[16px]">reply</span>Répondre</button>';
      row.querySelector('[data-lu]').onclick=()=>{marquerLu(item,null);row.remove()};
      row.querySelector('[data-repondre]').onclick=()=>window.MCChat.open('Une question sur cette notification ? Écris-la ici, ou appelle le 819 555-0142.');
      item.appendChild(row);
    });
    /* filtres et tout-marquer-comme-lu : recâblés pour inclure les notifications dynamiques */
    $$('.filter-chip').forEach(ch=>{
      const neuf=ch.cloneNode(true);ch.replaceWith(neuf);
      neuf.onclick=()=>{
        $$('.filter-chip').forEach(x=>{
          const on=x===neuf;
          x.classList.toggle('bg-primary-container',on);x.classList.toggle('text-on-primary',on);x.classList.toggle('shadow-sm',on);
          x.classList.toggle('bg-surface-container',!on);x.classList.toggle('text-on-surface',!on);
        });
        const f=neuf.dataset.filter;let visibles=0;
        $$('.notification-item').forEach(item=>{
          const ok=f=='all'||(f=='unread'?item.dataset.status=='unread':(item.dataset.category||'').indexOf(f)>=0);
          item.classList.toggle('hidden',!ok);if(ok)visibles++;
        });
        const vide=$('#filter-empty-state');
        if(vide){vide.classList.toggle('hidden',visibles>0);vide.classList.toggle('flex',visibles==0)}
      };
    });
    const markAll=$('#mark-all-read-btn');
    if(markAll){
      const neuf=markAll.cloneNode(true);markAll.replaceWith(neuf);
      neuf.onclick=()=>{
        $$('.notification-item').forEach(item=>marquerLu(item,null));
        const l=get('mc-notifs',[]);l.forEach(n=>n.lu=true);set('mc-notifs',l);
        try{localStorage.setItem('mc-read','1')}catch(e){}
        neuf.innerHTML='<span class="material-symbols-outlined text-[16px]">done</span><span>Toutes lues</span>';
        neuf.classList.add('text-on-surface-variant','pointer-events-none');
        majCompteurs();
      };
    }
    majCompteurs();
  }
}
})();

import {skaermbillede} from './skaermbillede.js';
import {api} from './sti.js';
// Feedback fra spillerne: "noget virker ikke" eller "jeg er fagligt uenig", med stedet i spillet sendt med.
// Faglig uenighed og fejl i spillet ligger i hver sin liste: fagligt og fejl. Billeder ligger for sig i billeder, med samme id som fejlen.
// Meldingen sendes til server/feedback.js. Er der ingen forbindelse, ligger den i en udbakke i browseren og sendes af sig selv senere.
// Der sendes ikke navn, mail eller noget, der peger på den enkelte spiller. Skærmbilledet følger kun med fejl, og spilleren kan fjerne det.
const UDBAKKE='astas-orangeri-udbakke',PLADS=10,MAKS=1500,ARTER=[['fagligt','Jeg er fagligt uenig','Hvad er du uenig i, og hvad mener du er rigtigt?'],['fejl','Noget virker ikke','Hvad skete der, og hvad havde du ventet?']];
const lav=(t,o={},...b)=>{const e=Object.assign(document.createElement(t),o);e.append(...b);return e};
const frist=(p,ms)=>Promise.race([p,new Promise((_,nej)=>setTimeout(()=>nej(new Error('for lang tid')),ms))]);

// de seneste tryk og fejl i koden, så man kan se, hvad der gik forud. Kun knappernes tekst, aldrig det, man skriver
const spor=[],start=performance.now(),notér=t=>{spor.push(`${Math.round((performance.now()-start)/1e3)} s: ${t}`);if(spor.length>15)spor.shift()};
addEventListener('click',e=>{const b=e.target.closest?.('button,a');if(b?.closest('#feedback'))return;if(b)notér((b.getAttribute('aria-label')||b.textContent).trim().slice(0,50));else if(e.target.localName==='canvas')notér('trykkede på 3D-billedet')},true);
addEventListener('error',e=>e.message&&notér('FEJL '+e.message.slice(0,150)));addEventListener('unhandledrejection',e=>notér('FEJL '+String(e.reason?.message||e.reason).slice(0,150)));
addEventListener('webglcontextlost',()=>notér('FEJL 3D-billedet gik tabt'),true);
const apparat=()=>navigator.userAgent.match(/iPhone|iPad|Android|Macintosh|Windows|Linux/)?.[0]||'ukendt';

// fejl med .prøvIgen må sendes igen senere. Resten er afvist og bliver aldrig godtaget
async function tilServer(b){
 const s=await frist(fetch(api('feedback'),{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}),2e4).catch(e=>{throw Object.assign(e,{prøvIgen:true})});
 if(!s.ok)throw Object.assign(new Error('svar '+s.status),{prøvIgen:s.status===429||s.status>=500})}
const udbakke=()=>{try{const l=JSON.parse(localStorage.getItem(UDBAKKE));return Array.isArray(l)?l:[]}catch{return[]}},gemUdbakke=l=>{try{l.length?localStorage.setItem(UDBAKKE,JSON.stringify(l)):localStorage.removeItem(UDBAKKE);return true}catch{return false}};
// uden plads til billedet gemmes teksten alene. Billedet må heller ikke tage pladsen fra det gemte spil, så højst ét ligger i udbakken
const vent=b=>{const l=udbakke();if(l.length>=PLADS)return false;const{billede,...uden}=b;return!l.some(x=>x.billede)&&gemUdbakke([...l,b])||gemUdbakke([...l,uden])};
let tømmer=false;
async function tømUdbakke(send){if(tømmer)return;tømmer=true;try{for(const b of udbakke()){try{await send(b)}catch(e){if(e.prøvIgen)break}gemUdbakke(udbakke().filter(x=>x.id!==b.id))}}finally{tømmer=false}}
const somTekst=b=>[`Feedback til Astas Orangeri: ${ARTER.find(a=>a[0]===b.art)[1]}`,b.tekst,...(b.kilde?['Kilde: '+b.kilde]:[]),'Sted: '+JSON.stringify(b.sted),'Kortet:\n'+b.kort].join('\n\n');

// kortets tekst, og hvilke svar der er markeret, for det vises kun med farve
const læsKort=k=>{if(!k)return'';const m=(q,t)=>[...k.querySelectorAll(q)].map(e=>`[${t}: ${e.innerText.trim()}]`);return[k.innerText.trim().slice(0,2800),...m('.v.forkert','valgt, forkert'),...m('.v.rigtig','rigtigt svar'),...m('.v[aria-pressed=true]','valgt')].join('\n').slice(0,3500)};
// knap: knappen i spillet, der åbner vinduet
// hvor(): stedet i spillet som et lille objekt, fx {dag, trin, svar}. teknik(): fx 3D-kvaliteten
// kortet(): det element, der viser opgaven. foto(): det, skaermbillede.js skal bruge, eller null. Begge læses, når vinduet åbner
// tak: {titel, tekst}, når send ikke sender til serveren, så spilleren ikke får at vide, at beskeden er sendt
// bund(): ekstra elementer nederst i vinduet. send(besked): kun til prøver, ellers går det til serveren
export function feedback({knap,hvor,teknik=()=>({}),kortet:findKort=()=>null,foto=()=>null,klik=()=>{},bund=()=>'',send=tilServer,tak={titel:'Tak, det er sendt',tekst:'Vi kan se, hvor i spillet du var.'}}){
 const d=lav('dialog',{id:'feedback'});d.setAttribute('aria-labelledby','fbtitel');document.body.append(d);
 let kladde='',kilde='';
 const luk=()=>d.close();d.onclick=e=>{if(e.target===d)luk()}; // tryk uden for kortet
 function åbn(art=null){
  klik();const id=crypto.randomUUID?.()??Date.now().toString(36)+Math.random().toString(36).slice(2),kortet=findKort(),sted=hvor(),kort=læsKort(kortet),foran=[...spor],tek=teknik();const f3=foto();let billede=f3&&skaermbillede(f3);
  const felt=lav('textarea',{rows:4,maxLength:MAKS,value:kladde}),fejl=lav('p',{className:'fbfejl',hidden:true}),kildefelt=lav('input',{type:'text',maxLength:300,value:kilde,placeholder:'Kilde, hvis du har en',oninput:()=>{kilde=kildefelt.value}}),
   mini=billede&&lav('button',{className:'fbmini',type:'button',onclick:()=>{const stor=mini.classList.toggle('stor');mini.setAttribute('aria-expanded',stor)}},lav('img',{src:billede,alt:'Billede af spillet'})),
   foto1=billede&&lav('div',{className:'fbfoto'},mini,lav('span',{textContent:'Dette billede af spillet følger med.'}),lav('button',{className:'fbfjern',type:'button',textContent:'Fjern',onclick:()=>{billede=null;foto1.remove();felt.focus()}})),
   sendKnap=lav('button',{className:'k',type:'submit',textContent:'Send'}),kopi=lav('button',{className:'k s',type:'button',textContent:'Kopiér teksten',hidden:true}),
   valg=ARTER.map(([a,t])=>lav('button',{className:'v',type:'button',textContent:t,onclick:()=>{klik();vælg(a);felt.focus()}})),
   vælg=a=>{art=a;valg.forEach((b,i)=>b.setAttribute('aria-pressed',ARTER[i][0]===a));felt.placeholder=ARTER.find(q=>q[0]===a)?.[2]||'Vælg først, hvad det handler om';fejl.hidden=true;kildefelt.hidden=a!=='fagligt';if(foto1)foto1.hidden=a!=='fejl'};
  felt.setAttribute('aria-label','Din feedback');kildefelt.setAttribute('aria-label','Kilde, valgfri');mini&&(mini.setAttribute('aria-label','Vis billedet stort'),mini.setAttribute('aria-expanded',false));fejl.setAttribute('role','alert');felt.oninput=()=>{kladde=felt.value};
  const besked=()=>({v:1,art,tekst:felt.value.trim(),...(art==='fagligt'?{kilde:kildefelt.value.trim()}:{spor:foran,teknik:{...tek,apparat:apparat(),skaerm:`${innerWidth}x${innerHeight}`,prikker:devicePixelRatio}}),sted,kort,udgave:document.querySelector('meta[name=udgave]')?.content||'',tid:new Date().toISOString()});
  const sig=t=>{fejl.textContent=t;fejl.hidden=false};
  kopi.onclick=async()=>{try{await navigator.clipboard.writeText(somTekst(besked()));kopi.textContent='Kopieret'}catch{felt.select();sig('Teksten kunne ikke kopieres automatisk. Den er markeret, så du kan kopiere den selv.')}};
  const f=lav('form',{className:'kort',noValidate:true},lav('h2',{id:'fbtitel',textContent:'Giv feedback'}),...valg,felt,kildefelt,foto1||'',lav('p',{className:'note',textContent:'Vi får også at vide, hvor i spillet du er, hvad du svarede, hvad du sidst trykkede på, og hvilken slags telefon eller computer du bruger. Skriv ikke navne eller oplysninger om rigtige patienter.'}),fejl,
   lav('div',{className:'rk'},sendKnap,kopi,lav('button',{className:'k s',type:'button',textContent:'Luk',onclick:()=>{klik();luk()}})),bund());
  f.onsubmit=async e=>{e.preventDefault();if(sendKnap.disabled)return;if(!art)return sig('Vælg først, hvad det handler om.');if(felt.value.trim().length<3){sig('Skriv et par ord først.');return felt.focus()}
   fejl.hidden=true;sendKnap.disabled=true;sendKnap.textContent='Sender…';
   const b={id,...besked(),...(art==='fejl'&&billede?{billede}:{})};let senere=false;
   try{await send(b)}catch(x){console.warn('Feedback blev ikke sendt:',x?.message||x);senere=!!x?.prøvIgen&&vent(b);
    if(!senere){sig('Det blev ikke sendt. Din tekst står her stadig. Prøv igen, eller kopiér den, og send den til den, du fik spillet af.');sendKnap.disabled=false;sendKnap.textContent='Prøv igen';kopi.hidden=false;f.scrollTop=f.scrollHeight;return}}
   kladde=kilde='';const ok=lav('button',{className:'k',type:'button',textContent:'Tilbage til spillet',onclick:()=>{klik();luk()}});
   d.replaceChildren(lav('div',{className:'kort'},lav('h2',{id:'fbtitel',textContent:senere?'Tak, den er gemt':tak.titel}),lav('p',{textContent:senere?'Der er ingen forbindelse lige nu. Din besked bliver sendt af sig selv, næste gang du spiller med forbindelse.':tak.tekst}),lav('div',{className:'rk'},ok)));ok.focus()};
  vælg(art);d.replaceChildren(f);d.showModal();(art?felt:valg[0]).focus()}
 knap.onclick=()=>åbn();const tøm=()=>tømUdbakke(send).catch(()=>{});tøm();addEventListener('online',tøm);
 // under et bedømt svar er der også en direkte vej til at være uenig
 return{åbn,link:()=>lav('button',{className:'uenig',type:'button',textContent:'Fagligt uenig? Skriv til os',onclick:()=>åbn('fagligt')}),vis:ja=>{knap.hidden=!ja}}}

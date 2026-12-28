// Fortsæt spillet på en anden enhed. Spillet ligger altid på enheden selv; her holdes en kopi på serveren i takt med den.
// Et personligt link er nøglen (server/spil.js). Så længe serveren ikke findes, eller den ikke svarer klar, tilbydes linket ikke, og spillet ligger kun i browseren.
// Regel: intet spil overskrives uden varsel. Er der spillet to steder, vælger spilleren, og det andet spil bliver liggende på enheden.
import{api}from'./sti.js';
const TEGN='23456789ABCDEFGHJKMNPQRSTUVWXYZ',META='astas-orangeri-kode',ANDET='astas-orangeri-andet',VENT=30e3;
const lav=(t,o={},...b)=>{const e=Object.assign(document.createElement(t),o);e.append(...b);return e};
const frist=(p,ms)=>Promise.race([p,new Promise((_,nej)=>setTimeout(()=>nej(new Error('for lang tid')),ms))]);
const læs=n=>{try{return JSON.parse(localStorage.getItem(n))}catch{return null}},skriv=(n,v)=>{try{v===null?localStorage.removeItem(n):localStorage.setItem(n,JSON.stringify(v));return true}catch{return false}};
export const renKode=t=>[...String(t).toUpperCase()].filter(c=>TEGN.includes(c)).join(''),visKode=k=>k.match(/.{1,4}/g).join('-');

// svar: {status, version, enhed, spil}. 404: findes ikke, 409: en anden enhed har gemt imens
async function hjemmeside(b,sidste){
 const krop=JSON.stringify(b),s=await frist(fetch(api('spil'),{method:'POST',headers:{'content-type':'application/json'},body:krop,keepalive:!!sidste&&new Blob([krop]).size<6e4}),15e3); // keepalive: gemmer også, når siden lukkes, men browseren tillader kun 64 kB
 return{status:s.status,...await s.json()}}

// nyt() giver et tomt spil. inden() kaldes, før et andet spil lægges oveni, så sikkerhedskopien bliver hel.
// tag() giver spillet, som det er nu. skift(spil) sætter et andet spil i gang. gyldig(spil) giver et renset spil eller null. tomt(spil): intet at miste. linjer(spil): tekst om, hvor langt det er
export function fortsæt({tag,skift,gyldig,tomt,linjer,klik=()=>{},tegnOm=()=>{},nyt,inden=()=>{},server=true}){
 const kald=server?hjemmeside:null;let meta=læs(META),mulig=false,igang=null,ur=null,strid=null,note='',tid=null,stoppet=false;
 if(!meta?.kode||!server)meta=null;
 const gemMeta=m=>{meta=m;return skriv(META,m)},enhed=meta?.enhed||[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');
 const d=lav('dialog',{id:'fortsaet'});d.setAttribute('aria-labelledby','fotitel');document.body.append(d);d.onclick=e=>{if(e.target===d)d.close()};d.onclose=()=>{if(d.open)return;visning=null;d.replaceChildren();tegnOm()};
 let visning=null; // den skærm, der er åben, så status kan tegnes om

 // --- takt med serveren
 const send=(handling,x={},sidste)=>kald({handling,...(meta?.kode?{kode:meta.kode}:{}),enhed,...x},sidste);
 function planlæg(ms=VENT){if(!ur&&meta)ur=setTimeout(()=>{ur=null;takt()},ms)}
 // ét kald ad gangen. Fejler det, prøves der igen, når der er net, når man vender tilbage, og ellers hvert minut
 const takt=sidste=>igang??=(async()=>{try{await enTakt(sidste)}catch(e){note='Ikke gemt endnu. Vi prøver igen, når der er forbindelse.';planlæg(6e4)}finally{igang=null;const e=d.querySelector('.gemt');if(e)e.textContent=status()}})();
 async function enTakt(sidste){
  if(!meta||!kald||strid||stoppet||document.hidden&&!sidste)return;clearTimeout(ur);ur=null;const m=meta;
  const sendt=JSON.stringify(tag()),gem=m.aendret&&!tomt(tag()),r=await send(gem?'gem':'hent',gem?{version:m.version,spil:JSON.parse(sendt)}:{version:m.version},sidste);
  if(meta!==m&&(meta?.kode!==m.kode))return; // koden blev skiftet imens
  if(r.status===200&&gem){tid=new Date();note='';const mere=JSON.stringify(tag())!==sendt;gemMeta({...meta,version:r.version,aendret:mere});if(mere)planlæg();return}
  if(r.status===404){gemMeta(null);note='';return besked('Dit link er slettet','Det er slettet fra en anden enhed. Dit spil ligger stadig her, og du kan lave et nyt link.')}
  if(r.status===429){note='Der er prøvet for mange forkerte koder på dit netværk. Vi prøver igen senere.';return planlæg(6e5)}
  if(r.status===413){note='Spillet fylder for meget til at blive gemt. Det ligger stadig på denne enhed.';return}
  if(r.status!==200&&r.status!==409)throw new Error('svar '+r.status);
  tid=new Date();note='';if(!r.spil)return; // intet nyt
  // serverens spil kom herfra (svaret gik tabt sidst): byg videre på det
  if(r.enhed===enhed){gemMeta({...meta,version:r.version});if(meta.aendret)planlæg(500);return}
  modtag(r)}
 function modtag(r){
  const ny=gyldig(r.spil);if(!ny){strid='ukendt';note='Dit gemte spil er fra en nyere udgave. Genindlæs siden.';return besked('Genindlæs siden','Dit gemte spil er fra en nyere udgave af spillet. Dit spil på denne enhed er ikke ændret.')}
  const her=tag(),ens=JSON.stringify(her)===JSON.stringify(ny);
  if(ens||tomt(her)||!meta.aendret){gemMeta({...meta,version:r.version,aendret:false});if(!ens)skift(ny);return}
  strid={ny,version:r.version,tid:r.tid};vælg()}
 // det spil, der ikke bliver valgt, lægges til side på enheden. Et spil, der ligger der, overskrives aldrig; er der ikke plads, ændres intet
 const tilSide=()=>{const l=læs(ANDET);return Array.isArray(l)?l:[]},lægTilSide=(s,uden=-1)=>{const t=JSON.stringify(s),l=tilSide().filter((x,i)=>i!==uden&&JSON.stringify(x.spil)!==t);return skriv(ANDET,tomt(s)?l:[...l,{tid:new Date().toISOString(),spil:s}])};
 function afgør(serverens){const{ny,version}=strid,her=tag();if(!lægTilSide(serverens?her:ny))return false;strid=null;gemMeta({...meta,version,aendret:!serverens});if(serverens)skift(ny);else planlæg(200);return true}

 // --- skærme
 const dato=t=>{const x=new Date(t);return`${x.toLocaleDateString('da-DK',{day:'numeric',month:'long'})} kl. ${x.toLocaleTimeString('da-DK',{hour:'2-digit',minute:'2-digit'})}`};
 const knap=(t,f,c='')=>lav('button',{className:'k '+c,type:'button',textContent:t,onclick:()=>{klik();f()}}),luk=(t='Luk')=>knap(t,()=>d.close(),'s'),rk=(...k)=>lav('div',{className:'rk'},...k.filter(Boolean)),p=(t,c='')=>lav('p',{className:c,textContent:t});
 function vis(navn,titel,indhold,...knapper){visning=navn;d.replaceChildren(lav('div',{className:'kort'},lav('h2',{id:'fotitel',textContent:titel}),...indhold.filter(Boolean),rk(...knapper)));const f=['ny','kode','spil'].includes(navn)&&forfraLink();if(f)d.firstChild.append(f);if(!d.open)d.showModal()}
 const besked=(titel,t)=>vis('besked',titel,[p(t)],luk('OK'));
 function vælg(){const spillet=t=>t?[`Sidst spillet ${dato(t)}.`]:[],kort=(titel,spil,serverens,sidst)=>{const b=lav('button',{className:'v spilvalg',type:'button',onclick:()=>{klik();if(!afgør(serverens))return besked('Det kunne ikke gemmes','Browseren har ikke plads til at lægge det andet spil til side. Der er ikke ændret noget.');besked('Så er vi klar',tomt(spil)?'':'Du fortsætter med det spil, du valgte. Det andet ligger på denne enhed, så du kan hente det igen under “Dit spil”.')}},lav('b',{textContent:titel}),...[...linjer(spil),...spillet(sidst)].map(t=>lav('span',{textContent:t})));return b};
  vis('strid','Hvilket spil vil du fortsætte?',[p('Du har spillet hver for sig på to enheder.'),kort('Spillet på denne enhed',tag(),false,meta?.sidst),kort(meta.version?'Spillet på din anden enhed':'Det gemte spil',strid.ny,true,strid.tid),p('Det andet spil bliver ikke slettet. Det bliver gemt på denne enhed.','note')],luk('Afgør det senere'))}
 // de spil, der er lagt til side. Skifter man, bytter de to plads
 function andre(){const kort=tilSide().map((x,i)=>{const spil=gyldig(x.spil);return spil&&lav('button',{className:'v spilvalg',type:'button',onclick:()=>{klik();if(!lægTilSide(tag(),i))return besked('Det kunne ikke gemmes','Browseren har ikke plads. Der er ikke ændret noget.');inden();skift(spil);ændret();d.close()}},...linjer(spil).map(t=>lav('span',{textContent:t})),lav('span',{textContent:`Lagt til side ${dato(x.tid)}.`}))});
  vis('andre','Hvilket spil vil du skifte til?',[...kort,p('Det spil, du er i gang med nu, bliver lagt til side i stedet.','note')],knap('Tilbage',åbn,'s'))}
 // begynd forfra: ligger nederst i menuen og kræver et kryds, så det ikke sker ved et uheld. Det gamle spil lægges til side og bliver ikke slettet
 const forfraLink=()=>!tomt(tag())&&!strid&&lav('button',{className:'forfra',type:'button',textContent:'Begynd forfra',onclick:()=>{klik();forfra()}});
 function forfra(){const kryds=lav('input',{type:'checkbox'}),ja=knap('Begynd på dag 1',()=>{if(!lægTilSide(tag()))return besked('Det kunne ikke gemmes','Browseren har ikke plads til at lægge dit spil til side. Der er ikke ændret noget.');inden();skift(nyt());ændret();d.close()});ja.disabled=true;kryds.onchange=()=>{ja.disabled=!kryds.checked};
  vis('forfra','Vil du begynde forfra?',[p('Du starter på dag 1. Dit spil nu:'),...linjer(tag()).map(t=>p(t,'nu')),p('Det bliver lagt til side på denne enhed, så du kan skifte tilbage til det.'),lav('label',{className:'kryds'},kryds,lav('span',{textContent:'Ja, jeg vil begynde på et nyt spil'}))],knap('Nej, behold mit spil',()=>d.close(),'s'),ja)}
 const status=()=>note||(meta?.aendret||!tid?'Gemmer snart …':`Gemt kl. ${tid.toLocaleTimeString('da-DK',{hour:'2-digit',minute:'2-digit'})}`);
 let qr;
 const telefon=matchMedia('(pointer:coarse)').matches,her=()=>telefon?'på mobilen':'på computeren',anden=()=>telefon?'din computer':'din mobil';
 const lagtTilSide=()=>tilSide().some(x=>gyldig(x.spil))&&link('Skift til dit gamle spil',andre);
 async function åbn(){
  if(strid?.ny)return vælg();const igen=lagtTilSide();
  if(!mulig&&!meta)return vis('spil','Dit spil',[p(linjer(tag())[0]),p(husker()),p('Nogle browsere sletter det, hvis du ikke har spillet i en uge.','note'),igen],luk());
  if(!meta&&tomt(tag()))return hentSkærm();
  vis(meta?'kode':'ny','Dit spil',[p(husker()),...(meta?[p('Tryk på dit personlige link, når du vil spille videre et andet sted.'),p(status(),'gemt')]:[p('Nogle browsere sletter det, hvis du ikke har spillet i en uge. Med et personligt link kan du altid komme tilbage.'),link('Jeg har allerede et link',hentSkærm)]),igen,meta&&link('Slet mit link',()=>vis('slet','Vil du slette dit link?',[p(`Linket holder op med at virke, og spillet følger ikke længere med andre steder. Det bliver liggende her ${her()}.`)],knap('Ja, slet',slet),knap('Nej',åbn,'s')))],knap(overskrift(),del),luk());d.querySelector('.rk .k').focus()}
 const husker=()=>`Spillet gemmer af sig selv her ${her()}. Du kan bare lukke siden og åbne den igen i den samme browser.`,overskrift=()=>meta?'Vis mit link':'Få mit link';
 const link=(t,f)=>lav('button',{className:'forfra',type:'button',textContent:t,onclick:()=>{klik();f()}}),adresse=()=>location.origin+location.pathname+'#spil='+meta.kode;
 async function qrBillede(){const url=adresse();try{qr??=(await import('./vendor/qrcode.js')).default}catch{return null} // uden net kan koden stadig skrives af
  const b=lav('div',{className:'qr'}),q=qr(0,'M');q.addData(url);q.make();b.innerHTML=q.createSvgTag({cellSize:4,margin:8,scalable:true,alt:'QR-kode til dit spil'});return b}
 // én vej ad gangen: fra mobilen sender man et link til sig selv, fra computeren scanner man med mobilen. Koden er kun reserven
 const del=()=>strid?.ny?vælg():meta?linkSkærm():opret();
 async function linkSkærm(){
  if(meta.aendret)takt();const url=adresse(),kanSende=telefon&&!!navigator.share,billede=telefon?null:await qrBillede();
  const send=del=>async()=>{try{if(del)await navigator.share({title:'Mit spil i Astas Orangeri',url});else await navigator.clipboard.writeText(url)}catch(e){if(e.name!=='AbortError')skrivSelv();return}
   vis('sendt',del?'Godt, så har du linket':'Linket er kopieret',[p(del?'Gem det et sted, hvor du kan finde det igen.':'Sæt det ind et sted, hvor du kan finde det igen, for eksempel i en mail til dig selv.'),p('Tryk på linket, når du vil spille videre. Du finder det også her under “Dit spil”.')],knap('Spil videre',()=>d.close()))};
  vis('link','Dit personlige link',[p('Gem linket. Tryk på det, når du vil spille videre, også på en anden enhed. Så fortsætter du, hvor du slap.'),p('Del det ikke med andre. Alle, der har linket, kan åbne dit spil.','note'),billede&&p('Vil du spille på mobilen, kan du også scanne billedet med dens kamera:'),billede,link('Kan du ikke bruge linket?',skrivSelv)],kanSende&&knap('Send til mig selv',send(true)),knap('Kopiér link',send(false),kanSende?'s':''),luk());d.querySelector('.rk .k').focus()}
 function skrivSelv(){const billede=telefon&&link('Vis et billede, som en anden mobil kan scanne',async()=>{const b=await qrBillede();if(b)billede.replaceWith(b)});
  vis('skriv',`Skriv det selv på ${telefon?'computeren':'mobilen'}`,[p(`Åbn ${(location.host+location.pathname).replace(/index\.html$/,'')} dér, og tryk på “Har du allerede et spil?”. Skriv så disse tegn:`),lav('output',{className:'kode',textContent:visKode(meta.kode)}),billede],knap('Tilbage',linkSkærm,'s'))}
 function hentSkærm(){vis('hent','Hent dit spil',[p('Tryk på dit personlige link, så kommer spillet af sig selv.'),felt(),p('Har du ikke et link? Åbn spillet dér, hvor du plejer at spille. Tryk på “Dit spil”.','note'),lagtTilSide()],tomt(tag())?luk():knap('Tilbage',åbn,'s'))}
 function felt(){const i=lav('input',{type:'text',placeholder:'ABCD-EFGH-2345',autocomplete:'off',spellcheck:false,maxLength:40}),fejl=lav('p',{className:'fbfejl',hidden:true});i.autocapitalize='characters';i.setAttribute('aria-label','Din kode');fejl.setAttribute('role','alert');
  return lav('form',{className:'kodefelt',noValidate:true,onsubmit:async e=>{e.preventDefault();klik();const k=renKode(i.value);fejl.hidden=true;const t=k.length===12?await brug(k):'Der skal være 12 tegn. Nul, et, I, L og O bruges ikke.';if(t){fejl.textContent=t;fejl.hidden=false;i.focus()}}},lav('label',{textContent:'Eller skriv de 12 tegn:'}),i,lav('button',{className:'k s',type:'submit',textContent:'Hent spillet'}),fejl)}
 // giver en fejltekst, eller null når det lykkedes
 async function brug(kode){let r;try{await igang;r=await send('hent',{kode,version:null})}catch{return'Der er ingen forbindelse. Prøv igen om lidt.'}
  if(r.status===404)return'Vi kan ikke finde spillet. Tjek, om tegnene er skrevet rigtigt.';if(r.status===429)return'Der er prøvet for mange gange. Prøv igen om en time.';if(r.status!==200||!r.spil)return'Det virkede ikke. Prøv igen om lidt.';
  if(!gyldig(r.spil))return'Spillet er fra en nyere udgave. Genindlæs siden, og prøv igen.';
  strid=null;if(!gemMeta({kode,enhed,version:0,aendret:!tomt(tag())}))return'Browseren tillader ikke, at spillet gemmes her.';tid=new Date();note='';modtag(r);if(!strid)vis('hentet','Velkommen tilbage!',[p(linjer(tag())[0]),p('Nu kan du skifte mellem mobil og computer, som du vil. Spillet følger selv med.')],knap('Spil videre',()=>d.close()));return null}
 async function opret(){vis('vent','Laver dit link …',[p('Et øjeblik.')]);try{const spil=tag(),r=await send('opret',{spil});if(r.status===429)return besked('Prøv igen i morgen','Der er lavet meget mange links fra dit netværk i dag.');if(r.status!==200)throw 0;gemMeta({kode:r.kode,enhed,version:r.version,aendret:JSON.stringify(tag())!==JSON.stringify(spil)});tid=new Date();note='';if(meta.aendret)planlæg();await linkSkærm()}catch{besked('Det virkede ikke','Linket kunne ikke laves lige nu. Prøv igen om lidt. Dit spil er stadig gemt her.')}}
 async function slet(){try{await igang;const r=await send('slet');if(r.status!==200&&r.status!==404)throw 0;gemMeta(null);clearTimeout(ur);ur=null;besked('Linket er slettet','Dit spil ligger stadig på denne enhed.')}catch{besked('Det virkede ikke','Linket er ikke slettet. Prøv igen, når der er forbindelse.')}}

 // --- hvornår
 const medLink=/^#spil=/.test(location.hash);
 const ændret=()=>{if(!meta)return;gemMeta({...meta,aendret:true,sidst:new Date().toISOString()});planlæg()};
 const fraLink=async()=>{const k=location.hash.match(/^#spil=([\w-]+)$/)?.[1];if(!k)return false;history.replaceState(null,'',location.pathname+location.search);const kode=renKode(k);if(!server||kode===meta?.kode)return false;const t=kode.length===12?await brug(kode):'En del af linket mangler. Kopiér hele linket, og prøv igen.';if(t)besked('Spillet blev ikke hentet',t);return!t};
 addEventListener('hashchange',fraLink);addEventListener('online',()=>takt());addEventListener('pagehide',()=>meta?.aendret&&takt(true));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)takt();else if(meta?.aendret)takt(true)});
 // start: hent det nyeste, før spillet åbner. Venter kun, hvis der er en kode, og aldrig længere end 2,5 sekunder
 const start=(async()=>{if(!server)return;const hentet=await fraLink();if(meta||hentet){mulig=true;if(!hentet)await takt()}else mulig=await frist(fetch(api('spil')),8e3).then(s=>s.json()).then(s=>s.klar===true)})().catch(()=>{}).finally(()=>tegnOm());
 return{ændret,åbn,del,overskrift,klar:()=>server&&(meta||medLink)?frist(start,2500).catch(()=>{}):Promise.resolve(),mulig:()=>mulig,andre:()=>tilSide().some(x=>gyldig(x.spil)),harKode:()=>!!meta,stop:()=>{stoppet=true}}} // stop: en anden fane har spillet videre, så denne fanes spil er forældet

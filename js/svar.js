// Er det skrevne ord rigtigt? Samme ord kan skrives på flere måder, og én tastefejl i et langt ord godtages, hvis det ikke rammer et andet fagord.
export const norm=t=>t.toLowerCase().normalize('NFC').replace(/[.,!?"”“]/g,'').replace(/\s+/g,' ').trim();
// Faste synonymer og bøjninger: [regex, erstatning]. Fyld listen med farmakologiske ord, fx varianter af et receptornavn. Tom fra start.
export const SYNONYMER=[];
const ens=t=>SYNONYMER.reduce((s,[a,b])=>s.replace(a,b),norm(t));
// højst ét bogstav forkert, for lidt, for meget eller byttet om med naboen
function enFejl(a,b){if(Math.abs(a.length-b.length)>1||a===b)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);return x.slice(1)===y||x===y.slice(1)||x.slice(1)===y.slice(1)||x.length>1&&x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2)}
// kendte: alle fagord i spillet. Giver {ok, staves}: staves er den rigtige stavemåde, når der var en tastefejl
export function bedøm(skrevet,ord,kendte=[]){
 const t=ens(skrevet),l=ord.map(ens);if(l.includes(t))return{ok:true};
 if(t.length<7||/\d/.test(t)||kendte.some(k=>ens(k)===t))return{ok:false};
 const i=l.findIndex(o=>o.length>=7&&o[0]===t[0]&&enFejl(t,o));return i<0?{ok:false}:{ok:true,staves:ord[i]}}

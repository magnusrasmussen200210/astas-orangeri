// Et billede af spillet til en fejlmelding: 3D-billedet med kort, knapper og navneskilte tegnet ovenpå.
// Browseren kan ikke selv fotografere siden, så teksten tegnes efter i et lærred. Små ikoner kan mangle eller se lidt anderledes ud.
const FORMER={path:(p,e)=>p.addPath(new Path2D(e.getAttribute('d'))),circle:(p,e,n)=>p.arc(n('cx'),n('cy'),n('r'),0,7),ellipse:(p,e,n)=>p.ellipse(n('cx'),n('cy'),n('rx'),n('ry'),0,0,7),rect:(p,e,n)=>p.roundRect(n('x'),n('y'),n('width'),n('height'),n('rx')),line:(p,e,n)=>{p.moveTo(n('x1'),n('y1'));p.lineTo(n('x2'),n('y2'))}};
const synlig=f=>f&&f!=='none'&&!/, 0\)$|\/ 0\)$/.test(f)&&f!=='transparent';
function tegn(x,e,s,a){
 const c=getComputedStyle(e);a*=+c.opacity;if(c.display==='none'||c.visibility==='hidden'||a<.03)return;const r=e.getBoundingClientRect();
 const form=FORMER[e.localName];if(form&&e.ownerSVGElement){const p=new Path2D(),m=e.getScreenCTM();form(p,e,k=>e[k]?.baseVal?.value||0);x.save();x.globalAlpha=a;x.setTransform(m.a*s,m.b*s,m.c*s,m.d*s,m.e*s,m.f*s);if(synlig(c.fill)){x.fillStyle=c.fill;x.fill(p)}if(synlig(c.stroke)){x.strokeStyle=c.stroke;x.lineWidth=parseFloat(c.strokeWidth)||1;x.lineCap=c.strokeLinecap;x.lineJoin=c.strokeLinejoin;x.stroke(p)}x.restore();return}
 x.globalAlpha=a;const kant=parseFloat(c.borderTopWidth)||0,rund=()=>{x.beginPath();x.roundRect(r.left+kant/2,r.top+kant/2,Math.max(0,r.width-kant),Math.max(0,r.height-kant),Math.min(parseFloat(c.borderTopLeftRadius)||0,r.height/2,r.width/2))};
 if(!e.ownerSVGElement&&r.width&&r.height){const bund=synlig(c.backgroundColor)?c.backgroundColor:c.backgroundImage.startsWith('linear')?'#fbeec8':'';if(bund){rund();x.fillStyle=bund;x.fill()}if(kant&&c.borderTopStyle!=='none'&&parseFloat(c.borderLeftWidth)){rund();x.strokeStyle=c.borderTopColor;x.lineWidth=kant;x.stroke()}if(e.localName==='img'&&e.complete&&e.naturalWidth)x.drawImage(e,r.left,r.top,r.width,r.height)}
 x.save();if(/auto|hidden|scroll/.test(c.overflowY)&&!e.ownerSVGElement){x.beginPath();x.rect(r.left,r.top,r.width,r.height);x.clip()}
 const skrift=()=>{x.globalAlpha=a;x.font=`${c.fontStyle} ${c.fontWeight} ${c.fontSize} ${c.fontFamily}`;x.fillStyle=e.ownerSVGElement&&synlig(c.fill)?c.fill:c.color;x.textBaseline='middle'};
 for(const n of e.childNodes)if(n.nodeType===1)tegn(x,n,s,a);else if(n.nodeType===3){skrift();for(const m of n.data.matchAll(/\S+/g)){const q=document.createRange();q.setStart(n,m.index);q.setEnd(n,m.index+m[0].length);const b=q.getBoundingClientRect();if(b.width)x.fillText(m[0],b.left,b.top+b.height/2)}}
 if((e.localName==='input'||e.localName==='textarea')&&e.value){skrift();x.fillText(e.value.slice(0,60),r.left+13,r.top+(e.localName==='input'?r.height/2:22))}
 x.restore()}
// tager billedet nu. tegn3D skal tegne ét 3D-billede, lige før det læses, ellers er lærredet tomt
// C er lærredet med 3D eller null. lag er de elementer, der ligger ovenpå, bagest først
export function skaermbillede({tegn3D=()=>{},C=null,lag=[],bund='#fbe3c2',maks=85e3}){try{
 tegn3D();const w=innerWidth,h=innerHeight,s=Math.min(1,900/Math.max(w,h)),l=document.createElement('canvas');l.width=Math.round(w*s);l.height=Math.round(h*s);const x=l.getContext('2d');x.scale(s,s);x.fillStyle=bund;x.fillRect(0,0,w,h);if(C)x.drawImage(C,0,0,w,h);
 for(const e of lag){if(!e)continue;try{x.save();tegn(x,e,s,1)}catch(f){console.warn('Skærmbilledet mangler',e.id,f.message)}x.restore()}
 for(const k of[.75,.6,.45,.3]){const u=l.toDataURL('image/jpeg',k);if(!u.startsWith('data:image/jpeg'))return null;if(u.length*.75<maks)return u}return null}catch(f){console.warn('Intet skærmbillede:',f.message);return null}}

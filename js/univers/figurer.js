// Kopieret fra Min Praksis 26/12-2026, så personerne er ens i de to spil. Nyt: Svend, og u.bryst, der lægger hånden på brystet.
// Personerne. Stil a: runde og bløde. Stil b: hver person har sin egen geometriske hovedform.
import {T} from './kit.js';
const DEF={
 svend:{skin:'#efb594',hair:'#e8e4de',top:'navy',legs:'woodD',shoe:'ink',h:1,form:'aeg',haar:'krans',iris:'#4c86b5',briller:true},
 laegen:{skin:'#e9b48c',hair:'#6b3f2a',top:'white',under:'teal',legs:'navy',shoe:'ink',h:1,form:'aeg'},
 otto:{skin:'#f0c39c',hair:'#d9853b',top:'yellow',under:'yellow',legs:'navy',shoe:'red',h:1.04,form:'kasse'},
 karla:{skin:'#c98a5f',hair:'#2f2230',top:'red',under:'red',legs:'violet',shoe:'yellow',h:.72,form:'trekant'},
 yrsa:{skin:'#f3c7a8',hair:'#8d2f2a',top:'navy',under:'cream',legs:'ink',shoe:'ink',h:.99,form:'klokke'},
 preben:{skin:'#efb48f',hair:'#54433b',top:'white',under:'white',legs:'ink',shoe:'ink',h:1.02,form:'kasse'},
 jonas:{skin:'#c98a5f',hair:'#2f2230',top:'teal',under:'teal',legs:'navy',shoe:'woodD',h:1.05,form:'kasse'},
 tove:{skin:'#f2cdb5',hair:'#e8e4de',top:'pink',under:'cream',legs:'violet',shoe:'ink',h:.92,form:'klokke'},
 kaj:{skin:'#eeae90',hair:'#cfcac2',top:'red',under:'red',legs:'woodD',shoe:'ink',h:1,form:'aeg'},
 emil:{skin:'#efc09c',hair:'#6d4326',top:'yellow',legs:'navy',shoe:'white',h:1.04,form:'kasse',haar:'krøl',iris:'#4f7f86'},
 birgit:{skin:'#f1c9b0',hair:'#d3cbc0',top:'teal',legs:'violet',shoe:'woodD',h:.95,form:'klokke',haar:'bob',iris:'#5d7f9a',kæde:'cream'},
 soeren:{skin:'#eec29e',hair:'#7b6b63',top:'terra',legs:'ink',shoe:'woodD',h:1.03,form:'aeg',haar:'kort',iris:'#4c7a5c',briller:true},
 maja:{skin:'#f4ccb0',hair:'#8a4b2a',top:'teal',legs:'navy',shoe:'white',h:.97,form:'klokke',haar:'langt',iris:'#5a7c64'},
 henrik:{skin:'#edbd9b',hair:'#d2cec8',top:'navy',legs:'woodD',shoe:'ink',h:1.02,form:'kasse',haar:'kort',iris:'#4c7a96',briller:true},
 nanna:{skin:'#f5cfb4',hair:'#c98a4a',top:'pink',legs:'navy',shoe:'white',h:.96,form:'klokke',haar:'langt',iris:'#4f8a6b'},
 karen:{skin:'#eec0a0',hair:'#5a3524',top:'violet',under:'cream',legs:'navy',shoe:'red',h:1,form:'klokke',haar:'langt',iris:'#4f7f86'},
 asta:{skin:'#efc3a4',hair:'#d8d3cb',top:'cream',under:'cream',legs:'teal',shoe:'woodD',h:.97,form:'klokke',haar:'kort',iris:'#6b5a8a',briller:true},
 samira:{skin:'#c68d63',hair:'#241a18',top:'violet',legs:'ink',shoe:'red',h:1,form:'klokke',haar:'knold',iris:'#4a2d1c'},
 vagn:{skin:'#f0bfa0',hair:'#dcd7cf',top:'red',legs:'navy',shoe:'ink',h:1.01,form:'kasse',haar:'krans',iris:'#4c86b5'},
 viggo:{skin:'#f5cdb0',hair:'#e6bf6a',top:'yellow',legs:'teal',shoe:'red',h:.66,form:'trekant',haar:'strid',iris:'#4c86b5'},
 simon:{skin:'#e8b48e',hair:'#2a2f4a',top:'ink',legs:'ink',shoe:'white',h:1.06,form:'kasse',haar:'strid',iris:'#4a6a5a'},
 louise:{skin:'#f6d2ba',hair:'#c2522d',top:'cream',legs:'teal',shoe:'ink',h:1.02,form:'klokke',haar:'langt',iris:'#3f7f5a',briller:true},
 aya:{skin:'#efc49a',hair:'#1d1a22',top:'red',legs:'ink',shoe:'ink',h:.97,form:'klokke',haar:'kort',iris:'#3a241a'},
 jens:{skin:'#e79a78',hair:'#c79a5a',top:'yellow',legs:'woodD',shoe:'woodD',h:1.05,form:'kasse',haar:'strid',iris:'#5d86b0'},
 gerda:{skin:'#f1cbb3',hair:'#f3f0ea',top:'navy',legs:'ink',shoe:'red',h:.92,form:'klokke',haar:'knold',iris:'#5d7f9a',briller:true},
 amir:{skin:'#b97f56',hair:'#1f1715',top:'teal',legs:'teal',shoe:'white',h:1.03,form:'kasse',haar:'strid',iris:'#4a2d1c'},
 mikkel:{skin:'#f0c39c',hair:'#8a5a34',top:'pink',legs:'navy',shoe:'white',h:1.05,form:'kasse',haar:'strid',iris:'#4f7f86'},
 sigrid:{skin:'#f4cfb4',hair:'#e0b25e',top:'teal',legs:'navy',shoe:'white',h:1,form:'klokke',haar:'langt',iris:'#4c86b5'},
 david:{skin:'#dba67c',hair:'#33241c',top:'white',legs:'navy',shoe:'ink',h:1.04,form:'kasse',haar:'strid',iris:'#5a3a22'},
 ellen:{skin:'#eebd97',hair:'#7a3b22',top:'yellow',legs:'violet',shoe:'white',h:1,form:'klokke',haar:'knold',iris:'#3f7f5a'},
 torben:{skin:'#e8a383',hair:'#b9b1a6',top:'terra',legs:'navy',shoe:'woodD',h:1.05,form:'aeg',haar:'krans',iris:'#4c86b5'},
 freja:{skin:'#f3c9ac',hair:'#a8522c',top:'pink',legs:'teal',shoe:'red',h:.98,form:'klokke',haar:'kort',iris:'#4f8a6b'},
 bertil:{skin:'#f3cbb0',hair:'#8a5a34',top:'red',legs:'navy',shoe:'yellow',h:.58,form:'trekant',haar:'strid',iris:'#5a3a22'},
 // ny nabo i Astas Orangeri
 vibeke:{skin:'#f0c4a6',hair:'#8d5a3c',top:'red',under:'cream',legs:'navy',shoe:'ink',h:1,form:'klokke',haar:'bob',iris:'#4f7f86',kæde:'brass'},
 // gæster: patienter, der kommer igen med kendt stof
 f1:{skin:'#d9a078',hair:'#3a2620',top:'yellow',legs:'navy',shoe:'white',h:.98,form:'klokke',haar:'langt',iris:'#5a3a22'},
 f2:{skin:'#f3cdb0',hair:'#d9a24e',top:'teal',legs:'violet',shoe:'ink',h:1,form:'klokke',haar:'knold',iris:'#4a7fa5'},
 f3:{skin:'#f0c8ad',hair:'#efece6',top:'violet',legs:'ink',shoe:'woodD',h:.93,form:'klokke',haar:'kort',iris:'#5f7f6a',briller:true},
 m1:{skin:'#8d5a3b',hair:'#1f1715',top:'terra',legs:'ink',shoe:'white',h:1.05,form:'kasse',haar:'strid',iris:'#3a241a'},
 m2:{skin:'#f2c4a0',hair:'#b5652d',top:'navy',legs:'woodD',shoe:'ink',h:1.03,form:'kasse',haar:'strid',iris:'#4f8a6b'},
 m3:{skin:'#ecb795',hair:'#c9c4bc',top:'teal',legs:'navy',shoe:'ink',h:1,form:'aeg',haar:'krans',iris:'#5d7f9a',briller:true}};
// flere ansigter til gæsterne. Hver linje ændrer kun det, der er anderledes end den første i gruppen (se ansigter.js)
export const GRUPPER={
 f1:[{},{hair:'#241a18',haar:'krøl',top:'teal',legs:'ink',iris:'#3a241a'},{skin:'#c68d63',hair:'#1f1715',haar:'fletning',top:'red',legs:'navy',shoe:'white'},{hair:'#5b3a28',haar:'bob',top:'cream',legs:'terra',briller:true,shoe:'ink'},{skin:'#e3ad86',hair:'#2f2230',haar:'knold',top:'navy',legs:'violet',kæde:'yellow'},{skin:'#b97f56',hair:'#2a1c18',haar:'krøl',top:'violet',legs:'teal',briller:true,shoe:'red'}],
 f2:[{},{hair:'#a8522c',haar:'krøl',top:'yellow',legs:'navy',iris:'#3f7f5a'},{hair:'#e6c27a',haar:'fletning',top:'navy',legs:'ink',shoe:'white'},{hair:'#8a5a34',haar:'bob',top:'red',legs:'navy',briller:true},{hair:'#c98f45',haar:'langt',top:'pink',legs:'teal',kæde:'brass'},{hair:'#5a3a26',haar:'kort',top:'terra',legs:'ink',iris:'#6b5a2a'},{hair:'#d9853b',haar:'bob',top:'cream',legs:'violet',shoe:'red'}],
 m1:[{},{haar:'krøl',top:'yellow',legs:'navy'},{skin:'#a86f49',haar:'strid',skæg:true,top:'navy',legs:'ink',shoe:'woodD'},{skin:'#c98a5f',hair:'#2a1c18',haar:'krøl',top:'red',legs:'ink',briller:true},{haar:'skaldet',skæg:true,top:'cream',legs:'teal'},{skin:'#b97f56',haar:'kort2',top:'violet',legs:'navy',shoe:'red'}],
 m2:[{},{hair:'#e0b866',haar:'krøl',top:'teal',legs:'navy',iris:'#4c86b5',shoe:'white'},{hair:'#4a3226',haar:'strid',skæg:true,top:'red',legs:'ink'},{hair:'#8a5a34',haar:'kort2',top:'cream',legs:'navy',briller:true},{hair:'#d9a24e',haar:'kort2',skæg:true,top:'violet',legs:'woodD'},{hair:'#33241c',haar:'krøl',top:'yellow',legs:'teal',shoe:'red'},{hair:'#a8522c',haar:'strid',top:'pink',legs:'ink',briller:true}],
 f3:[{},{hair:'#dcd7cf',haar:'knold',top:'teal',legs:'violet',briller:false,kæde:'cream'},{hair:'#b9b1a6',haar:'krøl',top:'red',legs:'navy',iris:'#4c86b5'},{hair:'#f3f0ea',haar:'bob',top:'yellow',legs:'teal',briller:false}],
 m3:[{},{hair:'#e8e4de',haar:'skaldet',skæg:true,top:'red',legs:'ink',briller:false},{hair:'#b9b1a6',haar:'kort2',top:'yellow',legs:'woodD'},{hair:'#dcd7cf',haar:'krans',top:'violet',legs:'navy',briller:false,skæg:true}],
 // midt i livet: håret er ved at blive gråt
 fm:[{af:'f2',hair:'#9a8472',haar:'bob',top:'terra',legs:'navy',briller:true},{af:'f2',hair:'#7a4a34',haar:'kort',top:'teal',legs:'ink',kæde:'cream'},{af:'f2',hair:'#a89a8c',haar:'krøl',top:'violet',legs:'navy',iris:'#3f7f5a'},{af:'f2',hair:'#c2a27a',haar:'knold',top:'navy',legs:'terra',briller:true,shoe:'red'}],
 mm:[{af:'m2',hair:'#8f8273',haar:'krans',top:'navy',legs:'ink'},{af:'m2',hair:'#77695c',haar:'kort2',skæg:true,top:'terra',legs:'navy',briller:true},{af:'m2',hair:'#a39a8e',haar:'strid',top:'teal',legs:'woodD'},{af:'m2',hair:'#6b5a4c',haar:'skaldet',skæg:true,top:'red',legs:'navy'}]};
for(const[n,l]of Object.entries(GRUPPER))l.forEach(({af,...o},i)=>{if(i||af)DEF[n+(i||'x')+'v']={...DEF[af||n],...o}});
export const ansigt=(gruppe,i)=>{const l=GRUPPER[gruppe],j=i%l.length;return j||l[0].af?gruppe+(j||'x')+'v':gruppe};
const SLØJ=['yrsa','preben','jonas','kaj','f1','m1','m2','m3','samira','vagn','simon','jens','gerda','mikkel','sigrid','bertil'];
export function person(k,navn,{sit=false}={}){
 const d=DEF[navn],b=k.b,g=new T.Group(),body=new T.Group(),head=new T.Group(),arm=new T.Group();g.add(body,head,arm);
 // det, der bevæger sig: ben drejer om hoften, arme om skulderen
 const ben=[],arme=[];
 const skin=k.m(d.skin,b?{}:{roughness:.62,sheen:.4,sheenColor:new T.Color('#ff9a7a')}),hair=k.m(d.hair,b?{}:{roughness:.5}),lg=b?.055:.095;
 const hip=sit?.52:.62,W=b?.2:.25;
 // ben
 for(const s of[-1,1]){const x=s*(b?.11:.12);if(sit){k.tube([[x,hip,0],[x,hip+.02,.24],[x,hip-.04,.42],[x,hip-.25,.46],[x,.08,.46]],lg,d.legs,body,18,10);k.box(b?.17:.18,.1,b?.34:.3,d.shoe,x,0,.54,body,.05)}else{const L=new T.Group();L.position.set(x,hip,0);g.add(L);ben.push(L);k.tube([[0,.04,0],[0,.32-hip,.01],[0,.07-hip,0]],lg,d.legs,L,10,10);k.box(b?.17:.18,.1,b?.34:.3,d.shoe,0,-hip,.07,L,.05)}}
 // krop
 if(b){const s=new T.Shape();const w1=navn==='karla'?.3:.2,w2=navn==='karla'?.12:navn==='otto'?.24:.2;s.moveTo(-w1,0);s.lineTo(w1,0);s.lineTo(w2,.66);s.lineTo(-w2,.66);s.closePath();const e=k.mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:3}),d.top,0,hip-.02,-.1,body)}
 else k.lathe([[0,-.06],[.2,-.05],[.265,.04],[.27,.2],[.245,.42],[.19,.58],[.09,.66],[0,.67]],d.top,0,hip,0,body).scale.z=.82;
 const sh=hip+(b?.6:.52),front=b?.165:.2;
 // tøjdetaljer
 if(navn==='laegen'){k.box(.13,.36,.03,d.under,0,sh-.33,front-.0,body,.012);for(const s of[-1,1]){const q=k.box(.085,.36,.035,'white',s*.095,sh-.32,front+.005,body,.012);q.rotation.z=s*.2}
  // stetoskop
  k.tube([[-.15,sh+.02,.02],[-.15,sh-.14,front+.02],[-.02,sh-.34,front+.05],[.12,sh-.14,front+.02],[.15,sh+.02,.02]],.014,'ink',body,28,8);k.cyl(.036,.036,.025,'steel',-.02,sh-.38,front+.05,body,16).rotation.x=Math.PI/2;if(!sit)k.box(.46,.34,.36,'white',0,hip-.24,0,body,.1)}
 if(navn==='yrsa'){k.box(.1,.3,.03,'cream',0,sh-.26,front,body,.01);const t=k.box(.045,.26,.025,'red',0,sh-.26,front+.018,body,.01);for(const s of[-1,1]){k.box(.13,.03,.13,'yellow',s*.19,sh+.02,0,body,.012);k.ball(.016,'brass',s*.1,sh-.4,front,body,1,1,1,8)}}
 if(navn==='otto'){k.box(.28,.13,.03,'navy',0,sh-.38,front-.005,body,.03);k.tube([[-.08,sh+.02,front-.05],[-.07,sh-.14,front+.01]],.01,'white',body,6,6);k.tube([[.08,sh+.02,front-.05],[.07,sh-.14,front+.01]],.01,'white',body,6,6)}
 if(navn==='karla')k.box(.2,.2,.025,'yellow',0,sh-.38,front-.01,body,.04);
 // arme
 const ar=b?.045:.07,sx=b?(navn==='karla'?.17:.26):.23;const hånd=(p,x,y,z)=>k.ball(b?.075:.08,skin,x,y,z,p,1,1,.9,16);
 const A=(s,p,pts)=>{k.tube(pts.map(([x,y,z])=>[s*x,y,z]),ar,d.top,p,14,10);const l=pts.at(-1);hånd(p,s*l[0],l[1],l[2])};
 if(navn==='karla'){for(const s of[-1,1])A(s,body,[[sx,sh-.04,0],[sx+.12,sh-.22,.08],[.13,sh-.3,.3]]);k.box(.32,.4,.045,'teal',0,sh-.42,.33,body,.02).rotation.x=-.5;k.box(.28,.36,.02,'white',0,sh-.385,.315,body,.004).rotation.x=-.5;k.cyl(.014,.014,.2,'yellow',.14,sh-.24,.34,body,8).rotation.z=-.5}
 else if(navn==='yrsa'){for(const s of[-1,1])A(s,body,[[sx,sh-.04,0],[sx+.1,sh-.26,.07],[.07,hip+.1,.24]])}
 else if(navn==='laegen'){A(-1,body,[[sx,sh-.04,0],[sx+.12,sh-.26,.02],[sx+.02,sh-.36,.22]]);k.box(.26,.34,.03,'wood',-.24,sh-.42,.27,body,.01).rotation.x=-.4;k.box(.21,.27,.02,'white',-.24,sh-.38,.285,body,.004).rotation.x=-.4;arm.position.set(sx,sh-.04,0);A(1,arm,[[0,0,0],[.17,-.1,.04],[.24,.16,.08]])}
 else{for(const s of[-1,1]){const q=new T.Group();q.position.set(s*sx,sh-.04,0);g.add(q);arme.push(q);A(s,q,[[0,0,0],[.11,-.22,.08],[.16-sx,hip+.12-sh,.32]])}}
 // hals og hoved
 const hy=sh+(b?.12:.16);k.cyl(b?.055:.08,b?.055:.09,.18,skin,0,sh,0,body,14);head.position.y=hy;
 let fz=.27,ey=.24,ex=.105,my=.08,top=.56;
 if(!b){k.ball(.3,skin,0,.25,0,head,1,1.02,.94,36);for(const s of[-1,1])k.ball(.07,skin,s*.295,.22,-.01,head,.6,1,.8,14);k.ball(.048,skin,0,.18,.29,head,1,.85,.9,14);for(const s of[-1,1])k.ball(.05,k.m(navn==='karla'?'#b86a4e':'#eb9a82',{}),s*.18,.135,.215,head,1,.6,.35,14);fz=.262}
 else{const ex2=(pts,z=.17,r=.05)=>{const s=new T.Shape();pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length],o=pts[(i+pts.length-1)%pts.length];const v=(a,c)=>{const dx=c[0]-a[0],dy=c[1]-a[1],l=Math.hypot(dx,dy);return[a[0]+dx/l*r,a[1]+dy/l*r]};const a=v(p,o),c=v(p,q);i?s.lineTo(...a):s.moveTo(...a);s.quadraticCurveTo(p[0],p[1],c[0],c[1])});s.closePath();return k.mesh(new T.ExtrudeGeometry(s,{depth:z*2-.08,bevelEnabled:true,bevelSize:.035,bevelThickness:.04,bevelSegments:4,curveSegments:8}),skin,0,0,-z+.04,head)};
  if(d.form==='kasse'){ex2([[-.19,-.02],[.17,-.02],[.2,.78],[-.2,.72]]);ey=.47;my=.2;top=.76}
  if(d.form==='trekant'){ex2([[-.1,-.05],[.12,-.05],[.46,.5],[-.42,.56]],.16,.09);ey=.36;ex=.12;my=.13;top=.54}
  if(d.form==='klokke'){ex2([[-.34,-.02],[.34,-.02],[.2,.56],[-.2,.56]],.17,.12);ey=.34;my=.12;top=.55}
  if(d.form==='aeg'){ex2([[-.16,-.04],[.16,-.04],[.27,.3],[.17,.62],[-.17,.62],[-.27,.3]],.17,.12);ey=.36;my=.13;top=.6}
  fz=.17;const n=k.mesh(new T.ConeGeometry(.045,.2,b?10:16),skin,.0,ey-.1,fz+.09,head);n.rotation.x=Math.PI/2+.25;for(const s of[-1,1])k.ball(.05,skin,s*(d.form==='klokke'?.31:d.form==='trekant'?.35:.215),ey-.05,0,head,.7,1.1,.7,12)}
 // øjne
 const iris={laegen:'#4a7a4f',otto:'#4c86b5',karla:'#5a3320',yrsa:'#3f7f8a',preben:'#5b4632',jonas:'#4a2d1c',tove:'#5d86b0',kaj:'#4f7f86'}[navn]||d.iris,eyes=new T.Group(),bryn=[],mund={};eyes.position.y=ey;head.add(eyes);eyes.userData.keep=true;
 for(const s of[-1,1]){const x=s*ex*(b?.88:1);if(b){k.ball(.105,k.m('white'),x,0,fz-.01,eyes,1,1.12,.5,24);k.ball(.036,k.m('ink',{noline:true}),x-s*.018,-.005,fz+.043,eyes,1,1.1,.4,14)}else{k.ball(.074,k.m('white',{roughness:.2}),x,0,fz-.032,eyes,1,1.16,.62,22);k.ball(.046,k.m(iris,{roughness:.2}),x-s*.006,0,fz+.004,eyes,1,1.06,.36,18);k.ball(.027,k.m('ink',{roughness:.1}),x-s*.006,0,fz+.016,eyes,1,1.06,.34,14);k.ball(.011,k.m('white',{emissive:'#fff',ei:.8}),x+.012,.022,fz+.026,eyes,1,1,.5,8)}
  const br=k.box(.115,b?.032:.026,.03,hair,x,ey+(b?.15:.105),fz+(b?.0:-.015),head,.012);br.userData={keep:true,s,y:br.position.y,rot:SLØJ.includes(navn)?-s*.28:s*-.1*(navn==='karla'?-1.6:1)};br.rotation.z=br.userData.rot;bryn.push(br)}
 // mund: de syge er utilpasse, de andre er i godt humør
 {const M=k.m(b?'ink':'#7a2f2c',{noline:true}),z=fz+(b?.01:-.015),bue=(sad,w=1)=>{const m=k.mesh(new T.TorusGeometry((b?.075:.06)*w,b?.013:.012,8,20,Math.PI*.8),M,0,my+(sad?-.02:.045),z,head);m.rotation.z=sad?Math.PI*.1:Math.PI*1.1;if(!b)m.rotation.x=.12;return m};
  mund.trist=bue(true);mund.smil=bue(false);mund.o=k.ball(.034,M,0,my+.012,z+.004,head,1,1.15,.4,16);
  // stort grin: en halvcirkel med tænder
  const f=new T.Shape();f.absarc(0,0,.078,Math.PI,0,false);f.closePath();mund.grin=k.mesh(new T.ExtrudeGeometry(f,{depth:.012,bevelEnabled:false,curveSegments:16}),M,0,my+.045,z,head);k.box(.115,.02,.01,k.m('white',{noline:true}),0,-.021,.007,mund.grin,.004);
  for(const m of Object.values(mund)){m.userData.keep=true;m.visible=false}}
 // hår og hovedtøj
 const cap=(r,y,z,th,m=hair,sx2=1)=>{const o=k.mesh(new T.SphereGeometry(r,36,20,0,6.3,0,th),m,0,y,z,head);o.scale.x=sx2;return o};
 if(navn==='laegen'){if(b){const s=new T.Shape();[[-.24,.5],[-.3,.74],[-.12,.7],[-.04,.86],[.08,.72],[.26,.82],[.24,.5],[.05,.58]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));k.mesh(new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:true,bevelSize:.02,bevelThickness:.02}),hair,0,0,-.17,head)}else{// halvlangt hår med sideskilning, øreringe og øjenvipper
  cap(.33,.26,-.035,1.7).rotation.x=-.42;k.ball(.27,hair,0,.1,-.15,head,1.12,1.3,.72,28);for(const s of[-1,1]){k.ball(.078,hair,s*.215,.46,.05,head,1,1,1,16);k.tube([[s*.215,.46,.05],[s*.32,.27,.05],[s*.325,.06,.03],[s*.27,-.1,.03]],.075,hair,head,18,12);k.ball(.08,hair,s*.262,-.11,.035,head,1,.85,1,16);k.ball(.022,'brass',s*.3,.11,.12,head,1,1,1,10);k.box(.045,.013,.014,'ink',s*.178,.292,.243,head,.005).rotation.z=s*.55}
  for(let i=0;i<7;i++)k.ball(.088,hair,-.2+i*.066,.42+Math.sin((i+1.6)*.42)*.105,.15-Math.abs(i-3)*.012,head,1.15,.72,.9,16)}}
 if(navn==='otto'){if(b){for(let i=0;i<5;i++){const q=k.mesh(new T.ConeGeometry(.07,.26,8),hair,-.15+i*.075,.84+.03*(i%2),0,head);q.rotation.z=(2-i)*.22}}else{cap(.322,.26,-.03,1.45).rotation.x=-.38;for(let i=0;i<9;i++)k.ball(.085,hair,Math.cos(i*.72)*.17,.51,.02+Math.sin(i*.72)*.12,head,1,1,1,14);const sk=k.ball(.14,hair,0,.055,.17,head,1.25,.6,.9,18);sk.position.y=.0}
  // høretelefoner
  const r=b?.255:.335,y=b?.5:.26;const o=k.mesh(new T.TorusGeometry(r,.026,10,36,Math.PI),'ink',0,y,0,head);if(b)o.scale.y=1.5;for(const s of[-1,1]){const q=k.cyl(.095,.095,.075,'red',0,0,0,head,24);q.position.set(s*(r-.0),y-.02,0);q.rotation.z=Math.PI/2}}
 if(navn==='karla'){if(b){k.box(.92,.12,.36,hair,.02,.53,-.01,head,.05).rotation.z=-.06;for(const s of[-1,1]){k.ball(.15,hair,s*.5,.66,0,head,1,1,.8);k.ball(.05,'yellow',s*.4,.6,.1,head,1,1,1,10)}}else{cap(.32,.26,-.03,1.5).rotation.x=-.35;for(const s of[-1,1]){k.ball(.13,hair,s*.31,.47,-.05,head);k.ball(.045,'yellow',s*.235,.42,-.02,head)}for(let i=0;i<5;i++)k.ball(.07,hair,-.14+i*.07,.475,.17,head,1,.7,.7,12)}}
 if(navn==='yrsa'){if(b){for(const s of[-1,1])k.ball(.17,hair,s*.3,.16,-.06,head,.7,1.6,.8);k.box(.56,.14,.4,'navy',0,.54,-.01,head,.05);k.box(.4,.05,.2,'ink',0,.53,.24,head,.02);k.ball(.04,'brass',0,.61,.2,head,1,1,.5,12)}else{cap(.33,.25,-.035,1.75).rotation.x=-.4;for(const s of[-1,1])k.ball(.14,hair,s*.265,.1,-.08,head,.62,1.45,1);const c=cap(.318,.33,-.01,1.25,k.m('navy'),1.04);c.rotation.x=-.05;k.cyl(.318,.318,.07,'ink',0,.4,0,head,36);const v=k.cyl(.19,.21,.022,'ink',0,.4,.25,head,30);v.scale.x=1.15;v.rotation.x=.16;k.ball(.036,'brass',0,.475,.3,head,1,1,.5,12)}}
 if(navn==='preben'){cap(.312,.25,-.03,1.4).rotation.x=-.3;k.cyl(.25,.235,.2,'white',0,.44,0,head,32);for(let i=0;i<7;i++)k.ball(.15,'white',Math.cos(i*.9)*.15,.7,Math.sin(i*.9)*.15,head,1,.8,1,16);k.ball(.17,'white',0,.76,0,head);for(const s of[-1,1])k.ball(.07,hair,s*.055,.135,.275,head,1.1,.42,.5,14).rotation.z=-s*.25;for(const s of[-1,1])for(let i=0;i<3;i++)k.ball(.017,'ink',s*.075,sh-.12-i*.13,front+.035,body,1,1,.6,8);k.ball(.09,'red',0,sh+.03,.13,body,1.4,.55,.8,14)}
 if(navn==='jonas'){cap(.32,.26,-.03,1.42).rotation.x=-.38;for(let i=0;i<8;i++)k.ball(.075,hair,-.2+i*.057,.485+Math.sin(i*.45)*.045,.12,head,1,.8,1,12);for(let i=0;i<9;i++){const a=(i-4)*.3;k.ball(.07,hair,Math.sin(a)*.235,.045+Math.abs(i-4)*.017,Math.cos(a)*.2,head,1,.85,.8,12)}for(const s of[-1,1])k.box(.035,.2,.02,'cream',s*.05,sh-.2,front-.0,body,.008)}
 if(navn==='tove'){cap(.325,.26,-.04,1.6).rotation.x=-.42;for(let i=0;i<7;i++)k.ball(.085,hair,-.21+i*.07,.45+Math.sin(i*.52)*.07,.13,head,1,.8,1,14);k.ball(.15,hair,0,.6,-.07,head);for(const s of[-1,1])k.mesh(new T.TorusGeometry(.098,.012,8,28),'brass',s*.108,.24,.292,head);k.box(.05,.012,.012,'brass',0,.24,.295,head,.004);for(let i=0;i<11;i++){const a=(i-5)*.24;k.ball(.024,'cream',Math.sin(a)*.14,sh+.03-Math.cos(a)*.07,.1+Math.cos(a)*.07,body,1,1,1,8)}for(let i=0;i<3;i++)k.ball(.018,'cream',0,sh-.16-i*.13,front+.03,body,1,1,.6,8)}
 if(navn==='kaj'){for(const s of[-1,1])for(let i=0;i<4;i++)k.ball(.08,hair,s*(.275-i*.03),.2+i*.012,-.05-i*.075,head,.8,1.25,1,12);for(const s of[-1,1])k.ball(.08,hair,s*.065,.13,.27,head,1.2,.45,.5,14).rotation.z=-s*.2;const t=k.mesh(new T.TorusGeometry(.135,.062,12,28),'navy',0,sh+.04,.01,body);t.rotation.x=Math.PI/2;k.box(.12,.34,.06,'navy',.09,sh-.32,front-.0,body,.03)}
 // fælles frisurer til Asta og gæsterne
 if(d.haar&&!['krans','skaldet'].includes(d.haar))cap(.322,.26,-.035,['strid','kort2'].includes(d.haar)?1.42:1.62).rotation.x=-.4;
 if(d.haar==='langt'){k.ball(.27,hair,0,.1,-.15,head,1.12,1.35,.72,28);for(const s of[-1,1]){k.ball(.078,hair,s*.215,.46,.05,head);k.tube([[s*.215,.46,.05],[s*.32,.27,.05],[s*.325,.06,.03],[s*.29,-.12,.03]],.075,hair,head,18,12);k.ball(.08,hair,s*.285,-.13,.035,head)}}
 if(d.haar==='kort'){for(const s of[-1,1])k.ball(.13,hair,s*.265,.17,-.07,head,.62,1.3,1);k.ball(.25,hair,0,.16,-.13,head,1.1,1,.75,24)}
 if(d.haar==='bob'){k.ball(.285,hair,0,.13,-.12,head,1.12,1.1,.78,28);for(const s of[-1,1])k.ball(.135,hair,s*.27,.09,.0,head,.62,1.6,1.05,18)}
 if(d.haar==='krøl'){const m=navn[0]==='m'||navn==='emil',n=m?16:22;for(let i=0;i<n;i++){const a=i*2.4,h=1-(i+.5)/n*(m?.62:1.02),q=Math.sqrt(Math.max(0,1-h*h)),x=Math.sin(a)*q,z=Math.cos(a)*q;if(z>.45&&h<.62)continue;k.ball(m?.095:.115,hair,x*.29,.27+h*.27,z*.27-.045,head,1,1,1,12)}}
 if(d.haar==='fletning'){for(const s of[-1,1])k.ball(.12,hair,s*.265,.2,-.07,head,.6,1.2,1);for(let i=0;i<6;i++)k.ball(.075-i*.006,hair,.25+Math.sin(i*.6)*.035,.12-i*.085,.02+i*.02,head,1,.8,.9,12);k.ball(.035,'red',.26,-.37,.12,head,1.1,.7,1,10)}
 if(d.haar==='kort2')for(let i=0;i<7;i++)k.ball(.075,hair,-.2+i*.062,.45+Math.sin(i*.52)*.065+i*.006,.145,head,1.2,.7,.85,12);
 if(d.skæg)for(let i=0;i<11;i++){const a=(i-5)*.27;k.ball(.066,hair,Math.sin(a)*.25,.035+Math.abs(i-5)*.021,Math.cos(a)*.215,head,1,.95,.8,12)}
 if(d.kæde)for(let i=0;i<11;i++){const a=(i-5)*.24;k.ball(.02,d.kæde,Math.sin(a)*.14,sh+.03-Math.cos(a)*.07,.1+Math.cos(a)*.07,body,1,1,1,8)}
 if(d.haar==='knold')k.ball(.14,hair,0,.62,-.1,head);
 if(d.haar==='strid')for(let i=0;i<8;i++)k.ball(.08,hair,-.2+i*.057,.485+Math.sin(i*.45)*.05,.11,head,1,.9,1,12);
 if(d.haar==='krans')for(const s of[-1,1])for(let i=0;i<4;i++)k.ball(.08,hair,s*(.275-i*.03),.2+i*.012,-.05-i*.075,head,.8,1.25,1,12);
 if(['langt','kort','knold','bob','fletning'].includes(d.haar))for(let i=0;i<7;i++)k.ball(.084,hair,-.2+i*.066,.43+Math.sin(i*.52)*.08,.14,head,1.1,.75,.95,14);
 if(navn==='svend')for(const q of[-1,1]){k.ball(.1,hair,q*.27,.27,.02,head,.7,1.25,1.1,14);k.ball(.075,hair,q*.255,.37,.0,head,.8,.9,1.1,12);k.ball(.055,hair,q*.055,.13,.275,head,1.25,.45,.5,14).rotation.z=-q*.2}
 if(d.briller){for(const s of[-1,1])k.mesh(new T.TorusGeometry(.098,.012,8,28),navn==='asta'?'red':'ink',s*.108,.24,.292,head);k.box(.05,.012,.012,navn==='asta'?'red':'ink',0,.24,.295,head,.004)}
 if(navn==='asta'){k.box(.5,.05,.42,'red',0,sh+.02,0,body,.02);for(const s of[-1,1])k.box(.1,.34,.04,'red',s*.13,sh-.3,front-.0,body,.015)}
 // sammensmeltning; øjnene holdes for sig, så de kan blinke
 eyes.removeFromParent();[body,head,arm,...ben,...arme].forEach(q=>k.bake(q,{wonk:false,receive:q!==head,fin:true}));eyes.userData.keep=false;const e2=eyes.clone();k.bake(eyes,{wonk:false,cast:false,fin:true});head.add(eyes);
 g.scale.setScalar(d.h*1.06);g.userData={head,body,eyes,ben,arme,bryn,mund,arm:navn==='laegen'?arm:null,navn,t:navn.length*1.7,h:d.h,sk:d.h*1.06,hum:'ro',ht:9,gang:0};
 const hit=new T.Mesh(new T.CapsuleGeometry(.42,1.1),new T.MeshBasicMaterial({visible:false}));hit.position.y=.95;hit.userData.navn=navn;g.add(hit);return g}
// Humør: 'ro', 'taler', 'glad', 'trist' eller 'lytter'. Det går over af sig selv
const VARER={taler:2.1,glad:4.5,trist:4.5,lytter:1e9,ro:1e9};
export function føl(p,hum){const u=p.userData;u.hum=hum;u.ht=0}
const mod=(a,b,f)=>a+(b-a)*f;
// dt driver bevægelserne, u.gang er 1, når personen går
export function liv(p,t,dt=.016){const u=p.userData,q=t+u.t,sløj=u.sløj??SLØJ.includes(u.navn);u.ht+=dt;if(u.ht>VARER[u.hum])u.hum='ro';const h=u.hum,ht=u.ht,f=Math.min(1,dt*9);
 const tale=h==='taler'&&Math.sin(ht*21)+Math.sin(ht*13.7)>-.1,vis=h==='glad'?'grin':h==='trist'?'trist':h==='taler'?(tale?'o':sløj?'trist':'smil'):sløj&&!u.rask?'trist':'smil';for(const[n,m]of Object.entries(u.mund))m.visible=n===vis;
 for(const b of u.bryn){const{s,y}=b.userData,rot=u.sløj===undefined?b.userData.rot:u.sløj?-s*.28:-s*.1,[r,dy]=h==='glad'?[-s*.12,.035]:h==='trist'?[-s*.42,.008]:h==='taler'?[rot,.012+Math.sin(ht*6)*.012]:[u.rask?-s*.05:rot,0];b.rotation.z=mod(b.rotation.z,r,f);b.position.y=mod(b.position.y,y+dy,f)}
 // hovedet: ånder, ser sig om, nikker og ryster
 const gå=u.gang,ry=h==='trist'&&ht<1.5?Math.sin(ht*9)*.28*(1-ht/1.5):gå?0:(u.se||0)+Math.sin(q*.37)*(u.se?.06:.2),rx=(h==='taler'?Math.sin(ht*8)*.07:h==='glad'?-.06+Math.sin(ht*7)*.05*Math.max(0,1-ht/2):h==='trist'?.16:Math.sin(q*.7)*.03+(sløj&&!u.rask?.08:0))+(u.navn==='otto'&&!gå&&h==='ro'?Math.sin(q*5)*.05:0);
 u.head.rotation.y=mod(u.head.rotation.y,ry,f);u.head.rotation.x=mod(u.head.rotation.x,rx,f);u.head.rotation.z=Math.sin(q*.9)*.045;
 u.eyes.scale.y=(q%3.7)<.13?.1:h==='glad'?mod(u.eyes.scale.y,.72,f):1;
 // glæde giver to små hop, når man står, og et enkelt dyk i sædet, når man sidder
 const hopT=h==='glad'&&ht<1.1?Math.abs(Math.sin(ht*Math.PI/.55)):0;u.hop=u.ben.length?hopT*.2:hopT*.05;
 u.fase=(u.fase||0)+dt*gå*11/Math.sqrt(u.h);const sv=Math.sin(u.fase)*gå;u.hop+=Math.abs(Math.cos(u.fase))*.045*gå;
 u.ben.forEach((b,i)=>b.rotation.x=(i?1:-1)*sv*.75);u.body.rotation.z=sv*.035;u.body.rotation.y=sv*.1;
 // Siddende hænder hviler i skødet. De løftes kun i glæde
 const jubel=h==='glad'&&ht<1.6?Math.min(1,ht*5)*Math.min(1,(1.6-ht)*3):0;u.arme.forEach((a,i)=>{const s=i?1:-1;a.rotation.x=mod(a.rotation.x,(u.bryst&&!i?-.95:0)-jubel*1.75+(gå?.35-s*sv*.7:0)+(h==='taler'?-.22-.16*Math.sin(ht*5+i*2):0),f);a.rotation.z=mod(a.rotation.z,s*jubel*.55+(u.bryst&&!i?.5:0),f)});
 if(u.arm){const vink=jubel||Math.sin(q*.33)>.86;u.arm.rotation.z=mod(u.arm.rotation.z,gå?-1.5:vink?Math.sin(q*9)*.22+.1:-1.15,f);u.arm.rotation.x=mod(u.arm.rotation.x,gå?sv*.5:vink?0:.25,f)}}

// Kopieret fra Min Praksis 26/12-2026, så huset og verdenen er ens i de to spil. Kun det udvendige er med, og der er gjort plads til garagen til højre.
// Murermestervillaen: røde mursten, halvvalmet tegltag, skorsten i midten, dannebrogsvinduer, frontkvist og gesims.
import {T,rnd,reseed} from './kit.js';
const FL=.7,TOP=3.75;
const V=(x,y,z)=>new T.Vector3(x,y,z);
export function byg(k){
 reseed(11);const b=k.b,root=new T.Group(),shell=new T.Group(),front=new T.Group(),rest=new T.Group(),garden=new T.Group();
 root.add(garden,rest,shell,front);
 // --- mure
 const wall=(p,len,h,holes,th,mat,x,y,z,ry,top)=>{const s=new T.Shape();s.moveTo(-len/2,0);s.lineTo(len/2,0);s.lineTo(len/2,h);if(top)top.forEach(a=>s.lineTo(...a));s.lineTo(-len/2,h);s.closePath();for(const[a,c,w,H]of holes){const q=new T.Path();q.moveTo(a-w/2,c);q.lineTo(a-w/2,c+H);q.lineTo(a+w/2,c+H);q.lineTo(a+w/2,c);q.closePath();s.holes.push(q)}const o=k.mesh(new T.ExtrudeGeometry(s,{depth:th,bevelEnabled:false}),mat,x,y,z,p);o.rotation.y=ry;return o};
 const win=(p,x,y,z,w,h,ry=0,inside=false)=>{const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);const t=.085;k.box(w+.06,t,.16,'trim',0,-.02,0,g,.015);k.box(w+.06,t,.16,'trim',0,h-t+.02,0,g,.015);for(const s of[-1,1])k.box(t,h,.16,'trim',s*(w/2-.03),0,0,g,.015);
  // dannebrogsvindue: én lodpost og en tværpost over midten
  k.box(.075,h,.12,'trim',0,0,0,g,.015);k.box(w,.075,.12,'trim',0,h*.64,0,g,.015);for(const s of[-1,1])k.box(w/2,.035,.07,'trim',s*w/4,h*.32,0,g,.01);
  k.box(w,h,.03,k.rude=k.m('glass',b?{noline:true,emissive:'#ffe9a0',ei:.18}:{roughness:.06,metalness:.35,emissive:'#ffb866',ei:.12}),0,0,-.03,g,.01);
  if(inside)k.mesh(new T.PlaneGeometry(w,h),udsigt(k),0,h/2,.0,g);
  if(b)for(const s of[-1,1]){const q=k.box(.09,h*.42,.02,k.m('white',{noline:true}),s*w/4,h*.12,0,g,.005);q.rotation.z=-.5}
  if(!inside){k.box(w+.3,.09,.3,'granite',0,-.12,.08,g,.02);const n=Math.round((w+.3)/.13);for(let i=0;i<n;i++){const q=k.box(.11,.3,.12,k.m('brick',{plain:true}),(i-(n-1)/2)*.13,h+.03,.05,g,.012);q.rotation.z=-(i-(n-1)/2)*.035}}return g};
 const fw=[[-3.75,.75,1.35,1.75],[-1.95,.75,1.1,1.75],[1.95,.75,1.1,1.75],[3.75,.75,1.35,1.75]];
 const H=TOP-FL;
 wall(front,10,H,[...fw,[0,0,1.25,2.45]],.3,'brick',0,FL,3.7,0);fw.forEach(([x,y,w,h])=>win(front,x,FL+y,3.93,w,h));
 // dør, trappe og skilt
 {const g=new T.Group();g.position.set(0,FL,3.86);front.add(g);k.box(1.2,2.02,.1,'door',0,0,0,g,.02);for(const s of[-1,1])for(const[y,h]of[[.2,.6],[.95,.85]])k.box(.4,h,.06,k.m('door',b?{}:{roughness:.45}),s*.28,y,.05,g,.03);k.box(1.2,.36,.06,k.m('glass',{emissive:'#ffcf86',ei:.5,noline:true}),0,2.08,0,g);for(const x of[-.3,0,.3])k.box(.04,.36,.1,'trim',x,2.08,0,g,.01);for(const s of[-1,1])k.box(.14,2.5,.22,'trim',s*.68,0,.04,g,.03);k.box(1.65,.16,.4,'trim',0,2.47,.1,g,.04);k.box(1.85,.08,.5,'trim',0,2.62,.12,g,.03);k.ball(.055,'brass',.42,1,.12,g);k.box(.34,.05,.03,'brass',0,.86,.09,g,.02);
  const s=k.mesh(new T.PlaneGeometry(1.5,.42),k.text('LÆGEHUS',{bg:k.col('navy'),fg:'#fff6dc',size:74,h:144,font:b?'Impact,sans-serif':'Georgia,serif'}),1.62,1.5,.34,null);/*skilt i haven*/
  for(const q of[-1,1]){k.cyl(.035,.05,.12,'brass',q*.98,1.75,.12,g);k.ball(.13,k.m('cream',{emissive:'#ffd27a',ei:.9}),q*.98,1.95,.16,g)}}
 // kvist i facaden
 const kp=[[1.75,0],[1.75,.55],[0,2.55],[-1.75,.55],[-1.75,0]];
 {const s=new T.Shape(kp.map(a=>new T.Vector2(...a)));const q=new T.Path();q.moveTo(-.62,.3);q.lineTo(-.62,1.45);q.lineTo(.62,1.45);q.lineTo(.62,.3);q.closePath();s.holes.push(q);k.mesh(new T.ExtrudeGeometry(s,{depth:.32,bevelEnabled:false}),'brick',0,TOP,3.72,shell);win(shell,0,TOP+.3,3.96,1.24,1.15);const c=k.mesh(new T.TorusGeometry(.17,.05,10,28),'trim',0,TOP+1.98,4.05,shell);k.cyl(.15,.15,.03,'trim',0,0,0,c).rotation.x=Math.PI/2;
  for(const s2 of[-1,1]){const r=k.box(2.72,.12,.2,'trim',s2*.93,TOP+1.45,4.08,shell,.02);r.rotation.z=-s2*.852;r.position.y=TOP+1.56}}
 // øvrige ydermure: bag og venstre bliver stående, højre løftes af
 const bw=[[-3.1,.85,1.4,1.65],[3.6,.85,1.4,1.65]];wall(rest,10,H,bw,.22,'brick',0,FL,-4,0);bw.forEach(([x,y,w,h])=>win(rest,x,FL+y,-3.76,w,h,0,true));
 const lw=[[-1.7,.85,1.4,1.65],[1.6,.85,1.4,1.65]];wall(rest,8,H,lw,.22,'brick',-5,FL,0,Math.PI/2);lw.forEach(([z,y,w,h])=>win(rest,-4.76,FL+y,-z,w,h,Math.PI/2,true));
 wall(front,7.7,H,lw,.22,'brick',4.78,FL,-.15,Math.PI/2);lw.forEach(([z,y,w,h])=>win(front,4.98,FL+y,-z-.15,w,h,Math.PI/2));
 // sokkel, gesims, trappe
 k.box(10.24,.72,8.24,'plinth',0,0,0,rest,.03);for(const x of[-3.75,3.75])k.box(.9,.3,.06,'ink',x,.24,4.12,rest,.02);
 for(let i=0;i<4;i++)k.box(2.5-i*.12,.175,1.5-i*.33,'granite',0,i*.175,4.75-i*.165,rest,.025);
 for(const s of[-1,1]){k.tube([[s*1.2,.05,5.4],[s*1.2,1,5.4],[s*1.05,1.62,4.3]],.028,'ink',front);k.tube([[s*1.13,.5,4.85],[s*1.13,1.3,4.85]],.02,'ink',front)}
 for(const[g,w,x,z,d]of[[shell,10.55,0,3.98,.36]]){k.box(w,.12,d,'trim',x,TOP-.18,z,g,.03);k.box(w+.14,.1,d+.14,'trim',x,TOP-.06,z,g,.03);for(let i=0;i<34;i++)k.box(.13,.1,.12,'trim',-5+i*.303,TOP-.3,4.06,g,.015)}
 for(const s of[-1,1]){k.box(.36,.12,8.3,'trim',s*5.02,TOP-.18,0,shell,.03);k.box(.46,.1,8.5,'trim',s*5.04,TOP-.06,0,shell,.03)}
 // --- tag
 const tile=new T.CylinderGeometry(.125,.15,.46,b?6:8,1,true,-Math.PI/2,Math.PI);const tm=k.m('tile',b?{noline:true}:{roughness:.6});tm.side=T.DoubleSide;const mats=[],cols=[];const dark=k.m('tile',{plain:true,noline:true});
 // felt af tagsten: L(t), R(t) giver venstre og højre kant fra tagfod til top
 const slope=(L,R,rows,skip)=>{for(let r=0;r<rows;r++){const t=(r+.45)/rows,a=L(t),c=R(t),len=a.distanceTo(c);if(len<.12)continue;const u=c.clone().sub(a).normalize(),up=L((r+1)/rows).clone().add(R((r+1)/rows)).sub(L(r/rows).clone().add(R(r/rows)));up.addScaledVector(u,-up.dot(u)).normalize();const n=u.clone().cross(up),N=Math.max(1,Math.round(len/.27));for(let i=0;i<N;i++){const p=a.clone().lerp(c,(i+.5)/N).addScaledVector(n,.03+(r%2)*.004);if(skip&&skip(p))continue;k.wonk(p);const M=new T.Matrix4().makeBasis(u,up,n);M.multiply(new T.Matrix4().makeRotationX(-.07));M.setPosition(p);mats.push(M);const q=rnd();cols.push(b?(q>.8?'#b04a72':q>.6?'#74264e':'#8c2f5e'):`hsl(${9+q*8},${50+q*12}%,${29+rnd()*12}%)`)}}};
 const E=5.28,D=4.55,RY=7.75,GY=5.7,RX=3.95;const f=(GY-TOP)/(RY-TOP),X=t=>t<f?E:E-(E-RX)*(t-f)/(1-f);const P=(x,t,s)=>V(x,TOP+(RY-TOP)*t-.02,s*D*(1-t));
 const kv=p=>Math.abs(p.x)<1.86&&p.y<TOP+2.6-Math.abs(p.x)*1.15;slope(t=>P(-X(t),t,1),t=>P(X(t),t,1),15,kv);slope(t=>P(X(t),t,-1),t=>P(-X(t),t,-1),15);
 for(const s of[-1,1]){const g=t=>{const T2=f+(1-f)*t;return[X(T2)*s,T2]};slope(t=>P(g(t)[0],g(t)[1],s),t=>P(g(t)[0],g(t)[1],-s),7)}
 // kvistens to tagflader
 for(const s of[-1,1]){const A=(t,z)=>V(s*2*(1-t),TOP+.35+2.3*t,z);slope(t=>s>0?A(t,4.35):A(t,1.2),t=>s>0?A(t,1.2):A(t,4.35),10)}
 // undertag, så der ikke er huller
 {const g=new T.BufferGeometry(),q=[];const tri=(...a)=>a.forEach(v=>q.push(v.x,v.y-.05,v.z));for(const s of[1,-1]){const a=P(-E,0,s),c=P(E,0,s),d=P(E,f,s),e=P(RX,1,s),h=P(-RX,1,s),i=P(-E,f,s);if(s<0){tri(a,c,d);tri(a,d,e);tri(a,e,h);tri(a,h,i)}else for(let j=0;j<30;j++){const t0=j/30,t1=(j+1)/30;for(let n=0;n<44;n++){const q=(t,u)=>P(-X(t)+2*X(t)*u,t,1),A=q(t0,n/44),B=q(t0,(n+1)/44),C=q(t1,(n+1)/44),F=q(t1,n/44);if(kv(A)&&kv(B))continue;tri(A,B,C);tri(A,C,F)}}}for(const s of[-1,1])tri(P(s*E,f,1),P(s*E,f,-1),V(s*RX,RY,0));for(const s of[-1,1]){const a=V(s*2,TOP+.35,4.3),c=V(s*2,TOP+.35,1),d=V(0,TOP+2.65,1),e=V(0,TOP+2.65,4.3);tri(a,c,d);tri(a,d,e)}g.setAttribute('position',new T.Float32BufferAttribute(q,3));g.computeVertexNormals();const um=k.m('woodD',{noline:true,k:1});um.side=T.DoubleSide;k.mesh(g,um,0,0,0,shell)}
 // gavle
 for(const s of[-1,1]){const h=GY-TOP,w=D*(1-f)*.97;const sh=new T.Shape([[-3.98,0],[3.98,0],[w,h],[-w,h]].map(a=>new T.Vector2(...a)));const o=k.mesh(new T.ExtrudeGeometry(sh,{depth:.22,bevelEnabled:false}),'brick',s>0?4.78:-5,TOP,0,shell);o.rotation.y=Math.PI/2;win(shell,s*5.0,TOP+.35,0,1.1,1.05,s*Math.PI/2)}
 for(const s of[-1,1])for(const z of[-1,1]){const a=P(s*(E-.02),0,z),c=P(s*(E-.02),f,z),L=a.distanceTo(c),q=k.box(.07,L+.1,.24,'trim',0,0,0,shell,.02);q.position.copy(a.clone().lerp(c,.5)).add(V(0,-.12,0));q.rotation.x=-z*Math.atan2(Math.abs(a.z-c.z),c.y-a.y)}
 // rygning og grater
 const ridge=(a,c)=>{const n=Math.round(a.distanceTo(c)/.36);for(let i=0;i<n;i++){const p=a.clone().lerp(c,(i+.5)/n),o=k.mesh(new T.CylinderGeometry(.15,.18,.42,10),dark,p.x,p.y+.03,p.z,shell);o.quaternion.setFromUnitVectors(V(0,1,0),c.clone().sub(a).normalize())}};
 ridge(V(-RX,RY,0),V(RX,RY,0));for(const s of[-1,1])for(const z of[-1,1])ridge(P(s*E,f,z),V(s*RX,RY,0));ridge(V(0,TOP+2.68,4.3),V(0,TOP+2.68,1.5));
 // skorsten i midten, tagrender
 k.box(1.05,2.2,.8,'brick',0,RY-.8,0,shell,.02);k.box(1.25,.14,1,'trim',0,RY+1.25,0,shell,.03);for(const x of[-.24,.24])k.cyl(.13,.16,.34,'terra',x,RY+1.39,0,shell);
 for(const[x0,x1]of[[-5.55,-2],[2,5.55]])k.tube([[x0,TOP-.02,4.68],[x1,TOP-.02,4.68]],.075,b?'violet':'steel',shell,2,10);
 for(const s of[-1,1])k.tube([[s*5.3,TOP-.05,4.62],[s*5.12,TOP-.4,4.16],[s*5.12,.3,4.16]],.05,b?'violet':'steel',front,14,8);
 // --- indvendigt skelet
 const inner=(p,m)=>{const g=new T.Group();p.add(g);return g};
 k.box(9.6,.05,7.7,'woodD',0,FL-.07,0,rest,.01); // under soklens overkant, så fladerne ikke blinker
 // --- have
 {const g=garden;k.cyl(70,70,.5,'grass',0,-.5,0,g,96);naboer(k,g);
  {const c=document.createElement('canvas');c.width=128;c.height=4;const x=c.getContext('2d');for(let i=0;i<2;i++){x.fillStyle=i?'#fff':'#000';x.fillRect(i*64,0,64,4)}const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.repeat.x=13;t.anisotropy=8;const m=new T.MeshBasicMaterial({color:'#dff58a',alphaMap:t,transparent:true,opacity:.1,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});m.userData={noline:true};const o=k.mesh(new T.PlaneGeometry(30,24),m,0,.012,-1.6,g);o.rotation.x=-Math.PI/2}
  // fortov og villavej
  const vej=k.m(b?'#6b64a8':'#77716c',{noline:true});for(const z of[12.1,16.9]){k.box(120,.1,1.5,b?'cream':'#c9c0b2',0,0,z,g,.02);for(let i=0;i<40;i++)k.mesh(new T.BoxGeometry(.03,.012,1.5),b?'steel':'#a39a8c',-25.6+i*1.28,.101,z,g)}k.box(120,.04,3.3,vej,0,0,14.5,g,.01);for(let i=0;i<21;i++)k.mesh(new T.BoxGeometry(1.3,.012,.14),k.m('cream',{noline:true}),-30+i*3,.044,14.5,g);
  k.box(1.9,.05,6.3,'path',0,0,8.25,g,.02);for(let i=0;i<46;i++)k.ball(rnd(.05,.1),b?'cream':'granite',(rnd()<.5?-1:1)*rnd(.93,1.03),.04,5.6+rnd(5.6),g,1,.6,1,8);
  for(const s of[-1,1]){for(let i=0;i<5;i++)k.blob(.62,'hedge',s*(2.1+i*1.02),.42,9.0-i*.12-(i*i)*.1,g,.07).scale.set(1.05,.85,.75);
   for(let i=0;i<4;i++)k.blob(rnd(.34,.46),i%2?'leaf':'leaf2',s*(1.8+i*.95),.36,4.85,g,.1);for(let i=0;i<13;i++){const x=s*rnd(1.6,5.1),z=5.35+rnd(.5);k.cyl(.012,.012,.34,'leaf',x,0,z,g,6);k.ball(.085,['red','yellow','cream','pink'][i%4],x,.36,z,g,1,.8,1,10)}
   k.box(.36,1.35,.36,'brick',s*1.28,0,9.05,g,.02);k.box(.48,.1,.48,'granite',s*1.28,1.35,9.05,g,.03);k.ball(.17,k.m('cream',{emissive:'#ffd27a',ei:1}),s*1.28,1.62,9.05,g)}
  const tree=(x,z,h,r,fr)=>{k.tube([[x,0,z],[x+.08,h*.5,z],[x-.04,h,z]],.17,'bark',g,10,9);for(let i=0;i<7;i++){const a=i*2.4,q=i?r*.62:0;k.blob(r*(i?.62:.82),i%3?'leaf':'leaf2',x+Math.cos(a)*q,h+r*.5+(i%3-1)*r*.36,z+Math.sin(a)*q,g,.11)}if(fr)for(let i=0;i<16;i++){const a=i*2.4;k.ball(.1,'red',x+Math.cos(a)*r*1.12,h+r*.5+Math.sin(i*1.7)*r*.6,z+Math.sin(a)*r*1.12,g,1,1,1,10)}};
  tree(-8,2.2,1.9,1.25,true);tree(-7.6,-5.6,2.6,1.7);tree(-13,-1,2.4,1.5);tree(19,5.6,2.3,1.5,true);tree(-3,-11,2.8,1.9);tree(4.5,-12,2.6,1.8);tree(12.5,-9,2.8,1.9);tree(-12.5,-9.5,2.6,1.8);for(const s of[-1,1])for(let i=0;i<6;i++)if(s<0||i>3)k.blob(.72,'hedge',s*(8.6+i*1.15+(s>0?1.2:0)),.5,10.4,g,.07).scale.set(1.05,.85,.8);
  // skilt
  k.box(.1,1.5,.1,'white',2.55,0,7.6,g,.02);k.box(.1,1.5,.1,'white',4.25,0,7.6,g,.02);k.box(1.95,.72,.1,'navy',3.4,.78,7.62,g,.03);k.mesh(new T.PlaneGeometry(1.8,.6),k.skilt=k.text('LÆGEHUSET',{bg:k.col('navy'),fg:'#fff6dc',size:70,w:512,h:171,font:b?'Impact,sans-serif':'Georgia,serif'}),3.4,1.14,7.685,g);}
 [garden,rest,shell,front].forEach(g=>k.bake(g,{wonk:g!==garden}));
 // tagsten lægges på til sidst som instanser
 {const I=new T.InstancedMesh(tile,k.m('white',b?{noline:true,k:2}:{roughness:.58,k:2}),mats.length);I.material.side=T.DoubleSide;mats.forEach((m,i)=>{I.setMatrixAt(i,m);I.setColorAt(i,new T.Color(cols[i]))});I.castShadow=I.receiveShadow=true;shell.add(I)}
 return{root,shell,front,rest,garden}}

// Udsigten i vinduerne, når man ser dem indefra: himmel, hæk og et skrå genskin
function udsigt(k){if(k.udsigt)return k.udsigt;const c=document.createElement('canvas');c.width=128;c.height=192;const x=c.getContext('2d');const mal=(himmel,bakker)=>{const q=x.createLinearGradient(0,0,0,192);[[0,himmel[0]],[.5,himmel[1]],[.72,himmel[2]]].forEach(a=>q.addColorStop(...a));x.fillStyle=q;x.fillRect(0,0,128,192);for(const[f,y,n]of[[bakker[0],134,4],[bakker[1],142,5],[bakker[2],158,7]]){x.fillStyle=f;for(let i=0;i<n;i++){x.beginPath();x.arc(i*128/(n-1),y+(i*37%11),24,0,7);x.fill()}x.fillRect(0,y+8,128,60)}x.fillStyle='#ffffff38';for(const[a,w]of[[18,26],[56,10]]){x.beginPath();x.moveTo(a+60,0);x.lineTo(a+60+w,0);x.lineTo(a+w-10,192);x.lineTo(a-10,192);x.fill()}};
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const m=new T.MeshBasicMaterial({map:t});m.userData={noline:true,uv:true};
 // udsigten følger årstiden
 k.malUdsigt=art=>{art==='sne'?mal(['#a9bccb','#d5dfe6','#eef1f2'],['#dfe8ee','#eef3f6','#fbfdfe']):art.startsWith('løv')?mal(['#a6c4d4','#dfe3d8','#f5e3bd'],['#e0b266','#cf8a3f','#b9682f']):art==='regn'?mal(['#8fa6b3','#b9c8cd','#d3dad3'],['#9fb691','#86a673','#6f9660']):mal(['#8fcbe6','#d3ebee','#f4eccb'],['#b7d39a','#9cc476','#84b465']);t.needsUpdate=true};k.malUdsigt('sol');return k.udsigt=m}
// Blød skygge, hvor møbler og vægge møder gulvet
export function skygge(k,g,x,z,w,d,ry=0,y=FL+.058,a=.5){const m=k['sk'+a]??=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const q=c.getContext('2d'),I=q.createImageData(64,64),f=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};for(let i=0;i<4096;i++){const a=f((31.5-Math.abs(i%64-31.5)-1)/24)*f((31.5-Math.abs((i>>6)-31.5)-1)/24)*255;I.data.set([a,a,a,255],i*4)}q.putImageData(I,0,0);const t=new T.CanvasTexture(c),m=new T.MeshBasicMaterial({color:'#3a1d10',alphaMap:t,transparent:true,opacity:a,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});m.userData={noline:true};return m})();const o=k.mesh(new T.PlaneGeometry(w*1.75,d*1.75),m,x,y,z,g);o.rotation.set(-Math.PI/2,0,ry);return o}
function kant(k,g,x,z,w,ry){const m=k.kantSk??=(()=>{const c=document.createElement('canvas');c.width=4;c.height=64;const q=c.getContext('2d'),l=q.createLinearGradient(0,0,0,64);l.addColorStop(0,'#fff');l.addColorStop(.35,'#777');l.addColorStop(1,'#000');q.fillStyle=l;q.fillRect(0,0,4,64);const t=new T.CanvasTexture(c),m=new T.MeshBasicMaterial({color:'#3a1d10',alphaMap:t,transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});m.userData={noline:true};return m})();const q=new T.Group();q.position.set(x,FL+.054,z);q.rotation.y=ry;g.add(q);const o=k.mesh(new T.PlaneGeometry(w,.9),m,0,0,.45,q);o.rotation.x=-Math.PI/2}
// Nabohuse og træer i baggrunden: enkle former, der bløder ud i disen
function naboer(k,g){const kasse=(w,h,d,m,x,y,z,p)=>k.mesh(new T.BoxGeometry(w,h,d),m,x,y+h/2,z,p); // uden runde kanter: de ses kun på afstand
 const hus=(x,z,ry,w,m)=>{const q=new T.Group();q.position.set(x,0,z);q.rotation.y=ry;g.add(q);kasse(w,2.9,5,m,0,0,0,q,.02);const s=new T.Shape([[-3,0],[3,0],[0,2.6]].map(a=>new T.Vector2(...a))),t=k.mesh(new T.ExtrudeGeometry(s,{depth:w+.6,bevelEnabled:false}),k.m('tile',{plain:true}),-(w+.6)/2,2.85,0,q);t.rotation.y=Math.PI/2;kasse(.7,1.5,.6,'brick',w*.2,4.7,0,q,.02);
  for(let i=0;i<3;i++){const X=(i-1)*w*.3;if(i===1){kasse(.95,1.9,.1,'door',X,.1,2.5,q,.02);continue}kasse(1.3,1.35,.08,'trim',X,.95,2.5,q,.02);kasse(1.1,1.15,.1,k.m('glass',{emissive:'#ffb866',ei:.35}),X,1.05,2.52,q,.01);kasse(.07,1.15,.13,'trim',X,1.05,2.53,q,.01)}};
 hus(-17,-6,.35,7,'brick');hus(17.5,-7,-.4,7.5,'cream');hus(-14,-22,.2,8,'cream');hus(9.5,-25,-.2,7,'brick');hus(20,-20,-.3,7,'brick');hus(-25,-19,.4,7.5,'cream');
 const træ=(x,z,h,r)=>{k.cyl(.16,.22,h,'bark',x,0,z,g,8);for(let i=0;i<4;i++){const a=i*2.4;k.ball(r*(i?.68:.9),i%2?'leaf':'leaf2',x+(i?Math.cos(a)*r*.6:0),h+r*(i===3?1.05:.5),z+(i?Math.sin(a)*r*.6:0),g,1,.92,1,10)}};
 [[-21,1,2.2,1.6],[21,2,2.4,1.7],[-16,-14,2.8,2],[12,-16,2.6,1.9],[-2,-17,2.6,1.9],[25,-12,3,2.2],[-30,-10,3,2.2],[-14,-28,3,2.4],[11,-30,3,2.4],[-3,-31,3,2.2],[30,-26,3,2.6],[-34,-27,3,2.6]].forEach(a=>træ(...a));
 // hvidt stakit mellem haverne
 for(let i=0;i<34;i++){const x=-13+i*.8;if(Math.abs(x)<30)kasse(.12,.85,.05,'white',x,0,-13.6,g,.01)}for(const y of[.25,.6])kasse(27,.08,.05,'white',0,y,-13.65,g,.01)}
// Lagen over gamle møbler: flad top, blød kant og folder, der vokser ned mod gulvet
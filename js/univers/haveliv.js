// Kopieret fra Min Praksis 26/12-2026. Eneste ændring: intet gror i garagen og indkørslen.
// Det, der gør verden levende uden for huset: græstotter, blomster, sommerfugle, trafik, skyer og røg fra skorstenen.
import {T,rnd,reseed} from './kit.js';
const m4=new T.Matrix4(),q4=new T.Quaternion(),p3=new T.Vector3(),s3=new T.Vector3(),e3=new T.Euler();
export function haveliv(k,scene){
 reseed(77);const g=new T.Group();scene.add(g);
 // steder, hvor der må gro noget: ikke på vej, sti, hus, orangeri eller indkørsel
 const frit=(x,z)=>!(Math.abs(x)<1.25&&z>4)&&!(Math.abs(x)<5.6&&z>-4.6&&z<5.5)&&!(x>7.5&&x<14.1&&z>-2.5&&z<3.8)&&!(x>8.4&&x<13.2&&z>3)&&!(x>1.9&&x<4.6&&z>4.8&&z<7.9)&&!(x<-5.6&&x>-9&&z>4.4&&z<7.2)&&z<10&&z>-13;
 const spred=(n,f)=>{let i=0,vagt=0;while(i<n&&vagt++<n*8){const x=rnd(-14,18),z=rnd(-12.5,9.8);if(frit(x,z))f(i++,x,z)}return i};
 {// græstotter: tre strå i samme form
  const P=[],N=[];for(let i=0;i<4;i++){const a=i*1.7,c=Math.cos(a),s=Math.sin(a),w=.022,h=.15+i%2*.05,l=.05;P.push(-s*w,0,c*w,s*w,0,-c*w,c*l,h,s*l);for(let j=0;j<3;j++)N.push(0,1,0)}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P,3));geo.setAttribute('normal',new T.Float32BufferAttribute(N,3));const mat=new T.MeshStandardMaterial({color:'#fff',roughness:.9,side:T.DoubleSide}),I=new T.InstancedMesh(geo,mat,760),c=new T.Color();
  I.count=spred(760,(i,x,z)=>{const s=rnd(.7,1.5);I.setMatrixAt(i,m4.compose(p3.set(x,0,z),q4.setFromEuler(e3.set(0,rnd(6.28),0)),s3.set(s,s,s)));I.setColorAt(i,c.setHSL(.25+rnd(.05),.42,.33+rnd(.13)))});I.receiveShadow=true;g.add(I)}
 {// tusindfryd og smørblomster i plænen
  const geo=new T.CylinderGeometry(.05,.03,.025,7),I=new T.InstancedMesh(geo,new T.MeshStandardMaterial({roughness:.7}),170),c=new T.Color();let cx=0,cz=0;
  I.count=spred(170,(i,x,z)=>{if(i%7===0){cx=x;cz=z}const X=cx+(x-cx)*.09,Z=cz+(z-cz)*.09,ok=frit(X,Z);I.setMatrixAt(i,m4.compose(p3.set(ok?X:x,.09,ok?Z:z),q4.setFromEuler(e3.set(rnd(.4),0,rnd(.4))),s3.setScalar(rnd(.8,1.25))));I.setColorAt(i,c.set(i%7<5?'#fffdf4':'#ffd84d'))});g.add(I)}
 // sommerfugle
 const vinge=new T.Shape();vinge.moveTo(0,0);vinge.bezierCurveTo(.04,.12,.17,.13,.15,.03);vinge.bezierCurveTo(.17,-.06,.06,-.12,0,0);const vg=new T.ShapeGeometry(vinge,8);
 const fugle=['#ffb13d','#f4f0ff','#ef7a5a','#7fb8ff'].map((c,i)=>{const f=new T.Group(),m=new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.6});const a=new T.Mesh(vg,m),b=new T.Mesh(vg,m);b.scale.x=-1;const l=new T.Group(),r=new T.Group();l.add(a);r.add(b);f.add(l,r);f.userData={l,r,o:[[-3.6,6],[3.4,5.6],[-7.5,2.4],[6.8,-3]][i],f:i*2.1};f.scale.setScalar(1.25);g.add(f);return f});
 // trafik på villavejen
 const biler=[['red',1],['navy',-1],['yellow',1]].map(([c,ret],i)=>{const q=new T.Group(),lak=k.m(c,{plain:true,roughness:.25,clearcoat:1}),r=k.m('#8fc3cf',{roughness:.05,metalness:.3});k.box(2.3,.5,1.12,lak,0,.24,0,q,.2);k.box(1.35,.5,1,lak,-.12,.66,0,q,.2);k.box(1.38,.27,.86,r,-.12,.78,0,q,.08);k.box(1.05,.27,1.03,r,-.12,.78,0,q,.08);for(const x of[-.72,.72])for(const s of[-1,1]){const h=k.cyl(.24,.24,.18,'ink',0,0,0,q,20);h.position.set(x,.24,s*.5);h.rotation.x=Math.PI/2;const n=k.cyl(.12,.12,.2,'steel',0,0,0,q,14);n.position.set(x,.24,s*.5);n.rotation.x=Math.PI/2}for(const s of[-1,1]){k.ball(.08,k.m('cream',{emissive:'#ffe2a0',ei:1}),1.14,.5,s*.36,q,.5,1,1,12);k.ball(.06,'red',-1.14,.52,s*.38,q,.5,1,1,10)}k.bake(q);q.rotation.y=ret>0?0:Math.PI;q.position.z=ret>0?15.25:13.75;q.userData={ret,start:i*13+4};g.add(q);return q});
 // skyer og røg ses kun, når taget er på
 const ude=new T.Group();g.add(ude);const hvid=new T.MeshStandardMaterial({color:'#fff',emissive:'#dfeef5',emissiveIntensity:.42,roughness:1,fog:false}),kugle=new T.SphereGeometry(1,18,12);
 const skyer=[[-17,15.5,-44,1.5],[9,19,-48,1.9],[27,14,-46,1.4],[-34,20,-50,2]].map(([x,y,z,s])=>{const c=new T.Group();[[0,0,1],[1.1,-.15,.75],[-1.15,-.2,.7],[.45,.5,.72],[-.5,.38,.6],[2,-.35,.45]].forEach(([a,b,r])=>{const o=new T.Mesh(kugle,hvid);o.position.set(a,b,0);o.scale.set(r,r*.72,r*.6);c.add(o)});c.scale.setScalar(s);c.position.set(x,y,z);ude.add(c);return c});
 const rc=document.createElement('canvas');rc.width=rc.height=64;{const x=rc.getContext('2d'),q=x.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#fff');q.addColorStop(.5,'#fffc');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,64,64)}const rt=new T.CanvasTexture(rc),røg=Array.from({length:12},()=>{const o=new T.Sprite(new T.SpriteMaterial({map:rt,color:'#f4f1ea',transparent:true,depthWrite:false,fog:false}));ude.add(o);return o});
 return{g,step(t,tagPå,aften,sol=true){for(const f of fugle){const u=f.userData,q=t*.45+u.f,x=u.o[0]+Math.sin(q)*1.5+Math.sin(q*2.7)*.4,z=u.o[1]+Math.cos(q*.8)*1.1;f.rotation.set(-1.15,Math.atan2(x-f.position.x,z-f.position.z)+Math.PI,0,'YXZ');f.position.set(x,.85+Math.sin(t*1.9+u.f)*.28+Math.sin(t*5)*.05,z);const v=Math.sin(t*17+u.f)*1.05;u.l.rotation.y=-v*.5-.35;u.r.rotation.y=v*.5+.35;f.visible=aften<.5&&sol}
  for(const b of biler){const u=b.userData,x=((t-u.start)%39)*7.5-55;b.visible=t>u.start&&Math.abs(x)<50;b.position.x=x*u.ret;b.position.y=.02+Math.abs(Math.sin(t*9+u.start))*.012}
  ude.visible=tagPå;if(!tagPå)return;skyer.forEach((c,i)=>{c.position.x+=.004*(1+i%2);if(c.position.x>45)c.position.x=-45});
  røg.forEach((o,i)=>{const q=(t*.13+i/12)%1;o.position.set((i%2?.24:-.24)+q*1.6+Math.sin(q*7+i)*.14,9.55+q*2.8,Math.sin(i)*.1);o.scale.setScalar(.35+q*1.5);o.material.opacity=.62*Math.min(1,q*9)*(1-q)**1.2})}}}

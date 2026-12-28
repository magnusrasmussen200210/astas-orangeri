// Årstider og vejr fra Min Praksis, så dagene ikke ligner hinanden. Kun pynt, intet fagligt. Ændret: garagen er også indendørs, og sneen lægges oven på tagstenenes egen farve.
import {T} from './kit.js';
const u={uSne:{value:0},uLoev:{value:0},uVaad:{value:0},uGar:{value:new T.Vector2()}};
// sne og efterårsfarver lægges på i farveberegningen, kun uden for husets vægge og på det, der vender opad
const UDE=['grass','hedge','leaf','leaf2','tile','path','bark','granite','plinth'];
function mal(m,løv){if(m.userData.vejr)return;m.userData.vejr=true;const før=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{før?.call(m,s,r);Object.assign(s.uniforms,u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vVP;varying vec3 vVN;').replace('#include <begin_vertex>',`#include <begin_vertex>
vec4 vp=vec4(position,1.);vec3 vn=objectNormal;
#ifdef USE_INSTANCING
vp=instanceMatrix*vp;vn=mat3(instanceMatrix)*vn;
#endif
vVP=(modelMatrix*vp).xyz;vVN=mat3(modelMatrix)*vn;`);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vVP;varying vec3 vVN;uniform float uSne,uLoev,uVaad;uniform vec2 uGar;').replace('#include <color_fragment>',`#include <color_fragment>
{float inde=step(abs(vVP.x),5.15)*step(-4.3,vVP.z)*step(vVP.z,4.5)*step(vVP.y,4.2)*step(.6,vVP.y);inde=max(inde,step(abs(vVP.x-uGar.x),2.95)*step(abs(vVP.z-uGar.y),2.75)*step(vVP.y,2.6));float ude=1.-inde,op=normalize(vVN).y;
${løv?`float q=.5+.5*sin(vVP.x*1.7+vVP.y*1.3+sin(vVP.z*1.9)*1.4);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.78,.2,.04),vec3(.86,.5,.06),q)*(.75+.25*op),uLoev*ude*.85);`:''}
diffuseColor.rgb*=1.-.22*uVaad*ude;
float k=sin(vVP.x*3.1+sin(vVP.z*2.3)*1.7)*.09+sin(vVP.z*7.+vVP.x*5.)*.05;
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.91,.97),uSne*ude*smoothstep(.18,.62,op+k)*.96);}`)};
 const nøgle=m.customProgramCacheKey?.bind(m);m.customProgramCacheKey=()=>'vejr'+løv+(nøgle?nøgle():'');m.needsUpdate=true}
const inde=(x,z)=>Math.abs(x)<5.5&&z>-4.7&&z<4.8;
export function vejr(k,scene,gx,gz){const igar=(x,z)=>Math.abs(x-gx)<3.5&&Math.abs(z-gz)<3.6;u.uGar.value.set(gx,gz);
 for(const[n,m]of Object.entries(k.c)){const navn=UDE.find(q=>n.startsWith(q+'{'));if(navn)mal(m,navn.startsWith('leaf'))}
 const g=new T.Group();scene.add(g);let s=9;const R=(a,b)=>{s=(s*16807)%2147483647;return a+s/2147483647*(b-a)};
 const plads=n=>[...Array(n)].map(()=>{let x,z;do{x=R(-12,19);z=R(-12,13)}while(inde(x,z)||igar(x,z));return[x,R(0,13),z,R(.7,1.3),R(0,6)]});
 // regn: korte streger
 const rp=plads(520),rg=new T.BufferGeometry();rg.setAttribute('position',new T.BufferAttribute(new Float32Array(520*6),3));const regn=new T.LineSegments(rg,new T.LineBasicMaterial({color:'#dcecf5',transparent:true,opacity:.42,depthWrite:false,fog:false}));
 // sne: bløde prikker
 const c=document.createElement('canvas');c.width=c.height=32;{const x=c.getContext('2d'),q=x.createRadialGradient(16,16,1,16,16,15);q.addColorStop(0,'#fff');q.addColorStop(.5,'#fffd');q.addColorStop(1,'#fff0');x.fillStyle=q;x.fillRect(0,0,32,32)}
 const sp=plads(560),sg=new T.BufferGeometry();sg.setAttribute('position',new T.BufferAttribute(new Float32Array(560*3),3));const sne=new T.Points(sg,new T.PointsMaterial({map:new T.CanvasTexture(c),color:'#fff',size:.3,transparent:true,opacity:.95,depthWrite:false,fog:false}));
 // blade, der daler
 const lp=plads(54),bl=new T.Shape();bl.moveTo(0,-.13);bl.quadraticCurveTo(.11,0,0,.14);bl.quadraticCurveTo(-.11,0,0,-.13);const løv=new T.InstancedMesh(new T.ShapeGeometry(bl,5),new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.8}),54),cc=new T.Color();lp.forEach((_,i)=>løv.setColorAt(i,cc.set(['#d8662a','#e39a2e','#b8432a','#e8b84a'][i%4])));
 for(const o of[regn,sne,løv]){o.frustumCulled=false;o.visible=false;g.add(o)}
 const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),P=new T.Vector3(),S=new T.Vector3(1,1,1);let art='';
 return{sæt(ny){if(ny===art)return false;art=ny;regn.visible=ny.includes('regn');sne.visible=ny==='sne';løv.visible=ny.startsWith('løv');u.uSne.value=+sne.visible;u.uLoev.value=+løv.visible;u.uVaad.value=+regn.visible;return true},get art(){return art},
  grå(){return regn.visible?1:sne.visible?.45:løv.visible?.15:0},
  step(t){
   if(regn.visible){const p=rg.attributes.position,a=p.array;rp.forEach(([x,y,z,v],i)=>{const h=((y-t*15*v)%13+13)%13,j=i*6;a[j]=x;a[j+1]=h;a[j+2]=z;a[j+3]=x+.05;a[j+4]=h+.42*v;a[j+5]=z});p.needsUpdate=true}
   if(sne.visible){const p=sg.attributes.position,a=p.array;sp.forEach(([x,y,z,v,f],i)=>{const j=i*3;a[j]=x+Math.sin(t*.7*v+f)*.35;a[j+1]=((y-t*.95*v)%13+13)%13;a[j+2]=z+Math.cos(t*.5+f)*.2});p.needsUpdate=true}
   if(løv.visible){lp.forEach(([x,y,z,v,f],i)=>{const h=((y*1.2-t*.8*v)%11+11)%11-1.5,ned=h<.08;P.set(x+(ned?0:Math.sin(t*1.1+f)*.5),Math.max(.08,h),z);Q.setFromEuler(E.set(ned?-1.5:t*1.3*v+f,ned?0:f,f+(ned?0:Math.sin(t+f))));løv.setMatrixAt(i,M.compose(P,Q,S))});løv.instanceMatrix.needsUpdate=true}}}}

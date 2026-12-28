// Kopieret fra Medicinfirmaet 28/12-2026 uden kælder og krop. Huset fra Min Praksis med garagen ved siden af. Lys, himmel og kamera er de samme som i Min Praksis.
import {T, Kit} from './kit.js';
import {RoomEnvironment} from '../vendor/RoomEnvironment.js';
import {byg} from './villa.js';
import {haveliv} from './haveliv.js';
import {bygGarage} from './garage.js';
import {gnister} from './gnister.js';
import {vejr} from './vejr.js';
const $ = id => document.getElementById(id), rolig = matchMedia('(prefers-reduced-motion:reduce)').matches, klamp = (x, a, b) => Math.min(b, Math.max(a, x));
await new Promise(r => setTimeout(r, 30)); // lad ventebeskeden blive tegnet først

const C = $('scene'), R = new T.WebGLRenderer({canvas: C, antialias: true, powerPreference: 'high-performance'});
R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = .92;
const scene = new T.Scene(), kam = new T.PerspectiveCamera(28, 1, .5, 140), k = new Kit('a');
const himmelBillede = farver => { const c = document.createElement('canvas'); c.width = 16; c.height = 512; const x = c.getContext('2d'), q = x.createLinearGradient(0, 0, 0, 512); farver.forEach((f, i) => q.addColorStop(i / 2, f)); x.fillStyle = q; x.fillRect(0, 0, 16, 512); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
const DAG = himmelBillede(['#3f9fcb', '#a9d9e4', '#fdeccb']), NAT = himmelBillede(['#1f2a5c', '#7a4f86', '#ffab6b']); scene.background = DAG;
scene.fog = new T.Fog('#d9e6d2', 30, 95); scene.environment = new T.PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .42;
const sol = new T.DirectionalLight('#ffd9a0', 3.3); sol.position.set(12, 15, 11); sol.target.position.set(3, 0, 0); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
Object.assign(sol.shadow.camera, {left: -18, right: 18, top: 15, bottom: -15, near: 1, far: 56}); sol.shadow.bias = -.0005; sol.shadow.normalBias = .035; sol.shadow.radius = 4; const himmel = new T.HemisphereLight('#ffe9cf', '#8a6a4a', .55); scene.add(himmel, sol, sol.target);

k.let = true; const hus = byg(k); scene.add(hus.root); const garage = bygGarage(k, scene); k.let = false;
const have = haveliv(k, scene), gnist = gnister(scene, rolig), luft = vejr(k, scene, garage.x, garage.z);
// Aften, når dagen lukkes: samme farver som i Min Praksis, lys i ruderne og ildfluer over indkørslen
const havelys = new T.PointLight('#ffbe6e', 0, 11, 1.3); havelys.position.set(garage.x, 2.4, garage.z + 6); scene.add(havelys);
const fluer = (() => { const N = 60, p = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const a = i * 2.4; p.set([garage.x - 2 + Math.cos(a) * (4 + i % 9 * .6), .4 + (i * 37 % 20) / 11, 5 + Math.sin(a) * (2.6 + i % 7 * .5)], i * 3); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); const q = new T.Points(g, new T.PointsMaterial({color: '#ffe58a', size: .11, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending})); q.userData.bund = p.slice(); q.frustumCulled = false; scene.add(q); return q; })();
const SOL = [new T.Color('#ffd9a0'), new T.Color('#ff9a62')], HEMI = [new T.Color('#ffe9cf'), new T.Color('#8f8fe0')], DIS = [new T.Color('#d9e6d2'), new T.Color('#8a6488')]; let aften = 0, aftenMaal = 0;
function lysNu(dt) {
  aften = rolig ? aftenMaal : aften + Math.sign(aftenMaal - aften) * Math.min(Math.abs(aftenMaal - aften), dt / 1.6); const a = aften; fluer.visible = a > .05; havelys.intensity = 40 * a; k.rude.emissiveIntensity = .12 + 1.1 * a;
  sol.color.copy(SOL[0]).lerp(SOL[1], a); sol.intensity = (3.3 - 2.2 * a) * (1 - .35 * luft.grå()); himmel.intensity = .55 + .75 * a; himmel.color.copy(HEMI[0]).lerp(HEMI[1], a); scene.environmentIntensity = .42 - .24 * a; scene.background = a > .5 ? NAT : luft.art === 'sne' ? SNEHIMMEL : DAG; scene.backgroundIntensity = a > .5 ? .35 + .65 * (a * 2 - 1) : 1 - 1.3 * a; scene.fog.color.copy(DIS[0]).lerp(DIS[1], a);
  if (fluer.visible) { fluer.material.opacity = a * (.65 + .25 * Math.sin(tid * 2)); const p = fluer.geometry.attributes.position, b = fluer.userData.bund; for (let i = 0; i < p.count; i++) p.setXYZ(i, b[i * 3] + Math.sin(tid * .5 + i) * .5, b[i * 3 + 1] + Math.sin(tid * .8 + i * 2) * .25, b[i * 3 + 2] + Math.cos(tid * .4 + i) * .5); p.needsUpdate = true; }
}

// ---- Kamera: drej med én finger, zoom med to. Et udsyn er et midtpunkt, og hvor bredt og højt man skal kunne se ----
const V = (x, y, z) => new T.Vector3(x, y, z), POL = Math.PI / 2;
const START = {m: V(9.6, 2.5, 1.6), w: 13, h: 7, az: .36, pol: POL - .3}, INDE = {m: V(garage.x, 1.3, garage.z), w: 6.6, h: 5.4, az: .22, pol: POL - .5}, HUS = {m: V(0, 3.2, .6), w: 13.2, h: 9, az: .3, pol: POL - .3}, BORD = {m: V(garage.x, 1.57, garage.z + .6), w: 2.17, h: 1.4, az: .16, pol: 1.24}, NAER = {m: V(garage.x, 1.66, garage.z + .6), w: 1.86, h: 1.32, az: .06, pol: 1.36}, BAKKE = {m: V(garage.x + .1, 1.55, garage.z + .6), w: 2, h: 1.3, az: .06, pol: 1.4};
const SNEHIMMEL = himmelBillede(['#8fa9bd', '#c9d8e2', '#eef1f2']);
let vil = 0, udsyn = START, azM = START.az, elM = .3, az = azM, el = elM, zoom = 1, afst = 0, tid = 0, knib = 0, flyt = 0, skygge = 2, paaHus = null, paaGarage = null; const maal = START.m.clone(), F = new Map(), hvert = [], daekket = {bund: 0, hoejre: 0, top: 0}, daek = {bund: 0, hoejre: 0, top: 0};
const drej = (a, e) => { azM = klamp(azM + a, udsyn.az - .9, udsyn.az + .85); elM = klamp(elM + e, .08, .95); }, naer = z => { zoom = klamp(zoom * z, .45, 1.3); };
C.addEventListener('pointerdown', e => { C.setPointerCapture(e.pointerId); F.set(e.pointerId, [e.clientX, e.clientY]); knib = 0; flyt = F.size === 1 ? 0 : 99; });
C.addEventListener('pointermove', e => { const p = F.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; flyt += Math.abs(dx) + Math.abs(dy); F.set(e.pointerId, [e.clientX, e.clientY]); if (F.size === 1) drej(-dx * .006, dy * .004); else { const [a, b] = [...F.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (knib) naer(knib / d); knib = d; } });
const straale = new T.Raycaster(), husBoks = new T.Box3(V(-5.2, 0, -4.2), V(5.2, 7.5, 5));
for (const n of ['pointerup', 'pointercancel']) C.addEventListener(n, e => { F.delete(e.pointerId); knib = 0; if (n === 'pointerup' && flyt < 8 && !vil) { straale.setFromCamera(new T.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), kam); const p = V(0, 0, 0), afstand = b => straale.ray.intersectBox(b, p) ? p.distanceTo(kam.position) : Infinity, g = afstand(garage.boks), h = afstand(husBoks); if (g < Infinity && g <= h) paaGarage?.(); else if (h < Infinity) paaHus?.(); } });
C.addEventListener('wheel', e => { e.preventDefault(); naer(Math.exp(e.deltaY * .0012)); }, {passive: false});
C.addEventListener('keydown', e => { const r = {ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, .08], ArrowDown: [0, -.08]}[e.key]; if (r) { drej(...r); e.preventDefault(); } else if (e.key === '+') naer(.88); else if (e.key === '-') naer(1.14); });
function hen(u) { udsyn = u ?? (vil ? INDE : START); azM = udsyn.az; elM = POL - udsyn.pol; zoom = 1; }
function skift() { vil = vil ? 0 : 1; garage.aaben(vil); hen(null); }

let trinNed = 0, sum = 0, antal = 0;
function stoerrelse() { R.setPixelRatio(Math.min(devicePixelRatio || 1, [2, 1.6, 1.3, 1.1][trinNed])); R.setSize(innerWidth, innerHeight, false); }
addEventListener('resize', stoerrelse); stoerrelse();
function trin(dt) {
  tid += dt; if (garage.trin(dt, tid, rolig)) skygge = 2; luft.step(rolig ? 20 : tid), have.step(rolig ? 20 : tid, true, aften, true); lysNu(dt); gnist.trin(dt);
  const w = innerWidth, h = innerHeight, tan = Math.tan(kam.fov * Math.PI / 360), f = afst && !rolig ? 1 - Math.exp(-dt * 2.8) : 1, fd = afst && !rolig ? 1 - Math.exp(-dt * 6) : 1; for (const n in daek) daek[n] += (daekket[n] - daek[n]) * fd;
  const mål = Math.max(udsyn.h / 2 / tan * h / Math.max(120, h - daek.bund - daek.top), udsyn.w / 2 / (tan * (w - daek.hoejre) / h)) * zoom; afst = afst ? afst * (mål / afst) ** f : mål; maal.lerp(udsyn.m, f); const drejer = F.size ? 1 - Math.exp(-dt * 12) : Math.max(f, 1 - Math.exp(-dt * 4)); az += (azM - az) * drejer; el += (elM - el) * drejer;
  kam.aspect = w / h; kam.position.set(maal.x + Math.sin(az) * Math.cos(el) * afst, maal.y + Math.sin(el) * afst, maal.z + Math.cos(az) * Math.cos(el) * afst); kam.lookAt(maal); kam.near = afst * .25; kam.far = afst + 95; scene.fog.near = afst + 13; scene.fog.far = afst + 62; if (daek.bund + daek.hoejre + daek.top > .5) kam.setViewOffset(w, h, daek.hoejre / 2, (daek.bund - daek.top) / 2, w, h); else kam.clearViewOffset(); kam.updateProjectionMatrix(); for (const g of hvert) g(dt, tid);
}
function tegn() { if (skygge > 0) { R.shadowMap.needsUpdate = true; skygge--; } R.render(scene, kam); }
let sidst = 0, lige = 0;
function loekke(n) { requestAnimationFrame(loekke); const ms = n - sidst; sidst = n; if (window.__pause || ms > 500) return; if (ms > 4) { sum += ms; if (++antal === 50) { if (sum / antal > 26 && trinNed < 3) { trinNed++; stoerrelse(); } sum = antal = 0; } } if ((lige = (lige + 1) % 6) === 0) skygge = Math.max(skygge, 1); trin(Math.min(.05, ms / 1000)); tegn(); }
// Det, opgaven må styre: åbne garagen, gå tæt på noget, oplyse, hvor meget kortet dækker, og få besked ved hvert trin
export const villa = {
  k, kam, hvert, tegn, skift, hen, rolig, plads: garage.plads, erAaben: () => garage.aabnet() === 1, erVilAaben: () => vil === 1, erLukket: () => garage.aabnet() === 0, nySkygge() { skygge = 2; }, tilBord(til, naer) { hen(til ? naer ? NAER : BORD : null); }, tilBakke() { hen(BAKKE); }, tilHus(til) { hen(til ? HUS : null); }, scene, renderer: R, nySyn: u => hen(u),
  daek(b, h, t) { daekket.bund = b; daekket.hoejre = h; daekket.top = t; }, paaHus(f) { paaHus = f; }, paaGarage(f) { paaGarage = f; }, garage, gnist, aften(ja) { aftenMaal = ja ? 1 : 0; }, vejr(art) { if (luft.sæt(art)) { k.malUdsigt(art); skygge = 2; } },
  VEJEN: {m: V(10, 1.75, 5.2), w: 7.7, h: 4.2, az: .3, pol: 1.32}, VED_ASTA: {m: V(garage.x + .5, 1.35, garage.z + 4.6), w: 3, h: 3, az: .2, pol: 1.34}, VED_SKILT: {m: V(garage.x, 2.5, garage.z + 2.8), w: 5.6, h: 4.4, az: .2, pol: 1.4}, VED_LEM: {m: V(garage.x + 1.3, .75, garage.z + 1.6), w: 3.6, h: 2.6, az: .25, pol: .98},
  teknik: () => ({trinNed, kald: R.info.render.calls}),
  VED_KUNDE: {m: V(garage.x - 1.2, 1.3, garage.z + 1.8), w: 2.2, h: 2.45, az: .82, pol: 1.3}
};
window.__villa = {trin: s => { for (let i = 0; i < Math.round(s * 30); i++) trin(1 / 30); skygge = 1; tegn(); }, syn: (a, e, z = 1) => { azM = a; elM = e; zoom = z; }, info: () => ({kald: R.info.render.calls, trekanter: R.info.render.triangles})};
trin(.03); tegn(); $('vent').remove(); requestAnimationFrame(loekke);

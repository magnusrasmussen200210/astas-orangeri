// Et hjerte set forfra: hjertespidsen peger mod beskuerens højre, som er patientens venstre side.
// Formen er bygget af bløde grundformer, der smelter sammen. Kun pulsen kan ændres.
import * as T from '../vendor/three.module.js';
import {mergeGeometries} from '../vendor/BufferGeometryUtils.js';

const V = (...a) => new T.Vector3(...a);
const MUSKEL = '#a32428', FORKAMMER = '#9a3034', FEDT = '#f2bd5e', AORTA = '#c9473f', LUNGE = '#4a6fb5', VENE = '#38589a', LUNGEVENE = '#b84a45'; // samme klare farver som kropsturene i Min Praksis
const AKSE = V(.5, -.82, .26).normalize(), BASIS = V(0, .3, 0);

// Hver form er en kæde af kugler med bløde overgange: [punkter [x, y, z, r], farve, del, åben ende]
const FORMER = [
  [[[.24, .16, -.1, .57], [.47, -.38, .1, .47], [.68, -.92, .3, .25]], MUSKEL, 'v'],                      // venstre hjertekammer
  [[[-.4, .1, .22, .46], [.0, -.36, .4, .4], [.42, -.82, .4, .2]], MUSKEL, 'v'],      // højre hjertekammer
  [[[-.12, .32, .4, .3], [.02, .62, .42, .22]], MUSKEL, 'v'],                          // udløb fra højre hjertekammer
  [[[-.74, .42, -.05, .36], [-.68, .72, -.06, .3]], FORKAMMER, 'a'],                 // højre forkammer
  [[[-.62, .72, .2, .17], [-.36, .84, .32, .13]], FORKAMMER, 'a'],                    // højre aurikel
  [[[-.05, .7, -.5, .36], [.35, .7, -.45, .36]], FORKAMMER, 'a'],                     // venstre forkammer
  [[[.6, .7, -.12, .16], [.56, .62, .14, .11]], FORKAMMER, 'a'],                       // venstre aurikel
  [[[.02, .62, .42, .2], [.1, .95, .34, .2], [.24, 1.24, .06, .19]], LUNGE],            // lungearteriens stamme
  [[[.24, 1.24, .06, .17], [.55, 1.33, -.2, .15], [1.02, 1.3, -.38, .13]], LUNGE, '', 1],
  [[[.24, 1.24, .02, .15], [-.2, 1.2, -.3, .14], [-1.12, 1.14, -.38, .13]], LUNGE, '', 1],
  [[[-.1, .6, .04, .23], [-.25, 1.02, .1, .23], [-.2, 1.46, .04, .22], [.04, 1.76, -.12, .21], [.34, 1.76, -.36, .2], [.5, 1.46, -.58, .19], [.5, .9, -.86, .18]], AORTA, '', 1],
  [[[-.12, 1.72, -.02, .12], [-.3, 2.24, .02, .11]], AORTA, '', 1],
  [[[.08, 1.86, -.16, .07], [.06, 2.32, -.14, .065]], AORTA, '', 1],
  [[[.28, 1.86, -.32, .075], [.42, 2.26, -.32, .07]], AORTA, '', 1],
  [[[-.7, .8, -.06, .18], [-.62, 1.3, -.04, .17], [-.6, 1.98, -.02, .165]], VENE, '', 1],    // øvre hulvene
  [[[-.72, .3, -.2, .19], [-.7, -.1, -.3, .185], [-.7, -.52, -.32, .18]], VENE, '', 1],       // nedre hulvene
  [[[.4, .82, -.55, .11], [1.02, .92, -.62, .1]], LUNGEVENE, '', 1],
  [[[.4, .6, -.55, .11], [1.04, .56, -.62, .1]], LUNGEVENE, '', 1],
  [[[-.2, .84, -.6, .11], [-1.14, .86, -.6, .1]], LUNGEVENE, '', 1],
  [[[-.2, .62, -.6, .11], [-1.14, .56, -.6, .1]], LUNGEVENE, '', 1],
].map(([p, farve, del, aaben]) => {
  if (p.length > 2) { // bløde buer
    const kurve = new T.CatmullRomCurve3(p.map(q => V(...q))), tyk = new T.CatmullRomCurve3(p.map((q, i) => V(q[3], i, 0))), antal = (p.length - 1) * (del ? 9 : 4);
    p = Array.from({length: antal + 1}, (_, i) => { const t = i / antal, q = kurve.getPoint(t); return [q.x, q.y, q.z, tyk.getPoint(t).x]; });
  }
  const n = p.length, [e, f] = [p[n - 1], p[n - 2]], r = V(e[0] - f[0], e[1] - f[1], e[2] - f[2]).normalize();
  const c = V(...[0, 1, 2].map(j => p.reduce((s, q) => s + q[j], 0) / n)), R = Math.max(...p.map(q => c.distanceTo(V(...q)) + q[3])); // kugle om hele formen
  return {c, R, p, farve: new T.Color(farve), del, slut: aaben && {x: e[0], y: e[1], z: e[2], r: e[3], d: r}};
});

function kapsel(p, x, y, z) { // afstand til en kæde af kugler med keglestykker imellem, uden kanter i overgangene
  let m = 9;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i], b = p[i + 1], bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], ax = x - a[0], ay = y - a[1], az = z - a[2];
    const l2 = bx * bx + by * by + bz * bz, rr = a[3] - b[3], a2 = l2 - rr * rr, v = ax * bx + ay * by + az * bz, w = v - l2;
    const X = ax * l2 - bx * v, Y = ay * l2 - by * v, Z = az * l2 - bz * v, x2 = X * X + Y * Y + Z * Z, k = Math.sign(rr) * rr * rr * x2;
    const d = Math.sign(w) * a2 * w * w * l2 > k ? Math.sqrt(x2 + w * w * l2) / l2 - b[3]
      : Math.sign(v) * a2 * v * v * l2 < k ? Math.sqrt(x2 + v * v * l2) / l2 - a[3]
        : (Math.sqrt(x2 * a2 / l2) + v * rr) / l2 - a[3];
    if (d < m) m = d;
  }
  return m;
}
const bloed = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
function afstand(x, y, z) {
  let d = 9;
  for (const f of FORMER) {
    const k = f.del ? .11 : .05; if (Math.hypot(x - f.c.x, y - f.c.y, z - f.c.z) - f.R >= d + k) continue; // for langt væk til at ændre noget
    let q = kapsel(f.p, x, y, z);
    if (f.slut) { const s = f.slut, h = (x - s.x) * s.d.x + (y - s.y) * s.d.y + (z - s.z) * s.d.z; if (h > -.3) q = Math.max(q, h); }
    d = bloed(d, q, k);
  }
  // hule åbninger, så karrene ses skåret over
  for (const {slut: s} of FORMER) if (s && s.r > .12) {
    const X = x - s.x, Y = y - s.y, Z = z - s.z, h = X * s.d.x + Y * s.d.y + Z * s.d.z;
    if (h > -.2 && h < .1) { const t = Math.max(h, -.1), q = Math.hypot(X - s.d.x * t, Y - s.d.y * t, Z - s.d.z * t) - s.r * .6; d = Math.max(d, -q); }
  }
  return d;
}
function retning(p, ud = V()) {
  const e = .012, d = afstand;
  return ud.set(d(p.x + e, p.y, p.z) - d(p.x - e, p.y, p.z), d(p.x, p.y + e, p.z) - d(p.x, p.y - e, p.z), d(p.x, p.y, p.z + e) - d(p.x, p.y, p.z - e)).normalize();
}
const glat = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function overflade() {
  const min = [-1.3, -1.34, -1.16], h = .043, N = [59, 88, 49], [nx, ny, nz] = N, felt = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) felt[id(i, j, k)] = afstand(min[0] + i * h, min[1] + j * h, min[2] + k * h);
  const nr = new Int32Array(felt.length).fill(-1), pos = [], idx = [];
  const K = []; for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) if (!(a & b)) K.push([a, a | b]);
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const c = []; let minus = 0;
    for (let a = 0; a < 8; a++) { c[a] = felt[id(i + (a & 1), j + (a >> 1 & 1), k + (a >> 2))]; if (c[a] < 0) minus++; }
    if (!minus || minus === 8) continue;
    let X = 0, Y = 0, Z = 0, n = 0;
    for (const [a, b] of K) if (c[a] < 0 !== c[b] < 0) { const t = c[a] / (c[a] - c[b]); X += (a & 1) + ((b & 1) - (a & 1)) * t; Y += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; Z += (a >> 2) + ((b >> 2) - (a >> 2)) * t; n++; }
    nr[id(i, j, k)] = pos.length / 3; pos.push(min[0] + (i + X / n) * h, min[1] + (j + Y / n) * h, min[2] + (k + Z / n) * h);
  }
  const flade = (a, b, c, d, vend) => vend ? idx.push(a, c, b, a, d, c) : idx.push(a, b, c, a, c, d);
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const s = felt[id(i, j, k)] < 0;
    if (s !== felt[id(i + 1, j, k)] < 0) flade(nr[id(i, j - 1, k - 1)], nr[id(i, j, k - 1)], nr[id(i, j, k)], nr[id(i, j - 1, k)], !s);
    if (s !== felt[id(i, j + 1, k)] < 0) flade(nr[id(i - 1, j, k - 1)], nr[id(i - 1, j, k)], nr[id(i, j, k)], nr[id(i, j, k - 1)], !s);
    if (s !== felt[id(i, j, k + 1)] < 0) flade(nr[id(i - 1, j - 1, k)], nr[id(i, j - 1, k)], nr[id(i, j, k)], nr[id(i - 1, j, k)], !s);
  }
  const antal = pos.length / 3, norm = new Float32Array(antal * 3), farve = new Float32Array(antal * 3), p = V(), n = V(), c = new T.Color(), fedt = new T.Color(FEDT);
  for (let i = 0; i < antal; i++) {
    p.fromArray(pos, i * 3);
    for (let g = 0; g < 2; g++) { retning(p, n); p.addScaledVector(n, -Math.max(-.02, Math.min(.02, afstand(p.x, p.y, p.z)))); }
    p.toArray(pos, i * 3); retning(p, n).toArray(norm, i * 3);
    let sum = 0, dv = 9, da = 9; c.setRGB(0, 0, 0);
    for (const f of FORMER) {
      const d = kapsel(f.p, p.x, p.y, p.z), w = Math.exp(-Math.max(d, -.02) / .025);
      sum += w; c.r += f.farve.r * w; c.g += f.farve.g * w; c.b += f.farve.b * w;
      if (f.del === 'v') dv = Math.min(dv, d); if (f.del === 'a') da = Math.min(da, d);
    }
    c.multiplyScalar(1 / sum);
    const korn = Math.sin(p.x * 9 + p.y * 4) * Math.sin(p.y * 11 - p.z * 6) * .5 + Math.sin(p.x * 23 + p.z * 17) * Math.sin(p.y * 19) * .3;
    // fedt i furen mellem forkamre og hjertekamre
    c.lerp(fedt, glat(.17, .0, Math.abs(dv - da) + korn * .04) * glat(.24, .06, Math.max(dv, da)) * .85);
    // fine muskelstrøg på skrå hen over hjertekamrene
    c.multiplyScalar(1 + glat(.08, .0, dv) * (.012 * Math.sin((p.x * .8 + p.y * .5 - p.z * .3) * 46 + korn * 3) + korn * .12));
    for (const {slut: s} of FORMER) if (s) { const q = Math.hypot(p.x - s.x, p.y - s.y, p.z - s.z); if (q < s.r * .86) c.multiplyScalar(.45); }
    c.toArray(farve, i * 3);
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(norm, 3)); g.setAttribute('color', new T.BufferAttribute(farve, 3)); g.setIndex(idx);
  return g.toNonIndexed();
}

// Kranskar: punkterne skubbes ind på overfladen, så karrene følger formen
function kranskar(punkter, r, farve) {
  const n = V(), kurve = new T.CatmullRomCurve3(punkter.map(p => V(...p))), P = kurve.getPoints(26).map(p => {
    for (let i = 0; i < 9; i++) { retning(p, n); p.addScaledVector(n, -afstand(p.x, p.y, p.z) * .8); }
    return p.addScaledVector(n, r * .35);
  });
  const g = new T.TubeGeometry(new T.CatmullRomCurve3(P), 44, r, 7).toNonIndexed(); g.deleteAttribute('uv');
  // karret bliver tyndere mod enden
  const A = g.attributes.position, c = new T.Color(farve), F = new Float32Array(A.count * 3); for (let i = 0; i < A.count; i++) c.toArray(F, i * 3);
  g.setAttribute('color', new T.BufferAttribute(F, 3)); return g;
}

let form;
const geometri = () => form ??= mergeGeometries([overflade(),
  kranskar([[.3, .52, .5], [.3, .2, .62], [.42, -.2, .62], [.56, -.62, .62], [.7, -1.02, .5]], .034, '#e2483a'),
  kranskar([[.36, .18, .6], [.6, -.02, .5], [.82, -.4, .3]], .022, '#e2483a'),
  kranskar([[.42, -.2, .62], [.2, -.44, .74], [.12, -.6, .74]], .017, '#e2483a'),
  kranskar([[.24, .4, .56], [.22, .15, .66], [.35, -.24, .68], [.5, -.68, .64]], .022, '#38589a'),
  kranskar([[-.2, .58, .5], [-.44, .42, .56], [-.72, .12, .36], [-.8, -.12, .1], [-.6, -.3, -.2]], .034, '#e2483a'),
  kranskar([[-.72, .1, .36], [-.5, -.24, .56], [-.1, -.62, .62]], .021, '#e2483a'),
], false);

// 0 = afslappet, 1 = helt trukket sammen
const slag = (t, start, op, hold, ned) => { t -= start; return t <= 0 ? 0 : t < op ? glat(0, op, t) : t < op + hold ? 1 : 1 - glat(0, ned, t - op - hold); };
export const forkamre = t => slag(t, 0, .07, .02, .09);
export const hjertekamre = t => slag(t, .15, .26, .08, .14);

export class Hjerte {
  constructor(udseende) {
    this.puls = this.maal = 68; this.tid = 0;
    this.u = {uA: {value: 0}, uV: {value: 0}};
    const m = this.mat = new T.MeshPhysicalMaterial({vertexColors: true, ...udseende});
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uA,uV;')
        .replace('#include <begin_vertex>', `vec3 transformed=position;
          vec3 akse=vec3(${AKSE.toArray().map(x => x.toFixed(4))}),fra=transformed-vec3(${BASIS.toArray().map(x => x.toFixed(2))});
          float u=dot(fra,akse);vec3 ud=fra-akse*u;
          float kam=smoothstep(-.15,.4,u);
          transformed-=ud*.2*uV*kam;                                   // væggen trækker sig ind
          transformed+=akse*.17*uV*smoothstep(-.75,.05,u)*(1.-smoothstep(.2,1.45,u)); // klapplanet trækkes mod spidsen
          vec3 h=position-vec3(-.7,.55,.05),v=position-vec3(.15,.7,-.42);
          transformed-=h*.32*uA*exp(-dot(h,h)*5.)+v*.32*uA*exp(-dot(v,v)*4.);`);
    };
    this.net = new T.Mesh(geometri(), m); this.net.castShadow = true;
  }
  trin(dt) {
    this.puls += (this.maal - this.puls) * (1 - Math.exp(-dt * 1.5)); if (Math.abs(this.maal - this.puls) < .05) this.puls = this.maal;
    const T1 = 60 / this.puls; this.tid += dt; if (this.tid >= T1) this.tid -= T1;
    this.u.uA.value = forkamre(this.tid); this.u.uV.value = hjertekamre(this.tid);
  }
}

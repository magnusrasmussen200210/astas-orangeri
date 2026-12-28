// Garagen fra forsiden på learn.magnusrasmussen.dk (browser-game, research/hus-og-garage/scene.html, 26/12-2026), sat ved siden af huset.
// Mål og farver er de samme. Nyt her: taget kan løftes, og forsiden kan synke, ligesom når man låser op i Min Praksis.
import {T, rnd, reseed} from './kit.js';
const X = 10.8, Z = .6, blød = x => x * x * (3 - 2 * x);

export function bygGarage(k, scene) {
  reseed(5);
  const root = new T.Group(); root.position.set(X, 0, Z); scene.add(root);
  const del = () => { const g = new T.Group(); root.add(g); return g; }, tag = del(), front = del(), krop = del(), have = del(), mur = k.m('brick');

  // ---- mure ----
  k.box(.3, 3.1, 5.6, mur, -3.1, 0, 0, krop, .02); k.box(.3, 3.1, 5.6, mur, 3.1, 0, 0, krop, .02); k.box(6.5, 3.1, .3, mur, 0, 0, -2.8, krop, .02);
  for (const q of [-1, 1]) k.box(.75, 3.1, .3, mur, q * 2.88, 0, 2.8, front, .02);
  k.box(6.5, .55, .34, mur, 0, 2.75, 2.8, front, .02); k.box(5.2, .16, .42, 'trim', 0, 2.66, 2.84, front, .02);

  // ---- sadeltag med tegl ----
  const gavl = new T.Shape([[-3.25, 0], [3.25, 0], [0, 2.05]].map(a => new T.Vector2(...a)));
  for (const z of [2.65, -2.95]) k.mesh(new T.ExtrudeGeometry(gavl, {depth: .3, bevelEnabled: false}), mur, 0, 3.28, z, tag);
  const a = Math.atan2(2.05, 3.25), L = Math.hypot(3.75, 2.36), tegl = new T.CylinderGeometry(.13, .155, .46, 8, 1, true, -Math.PI / 2, Math.PI), teglM = new T.MeshPhysicalMaterial({color: '#fff', roughness: .6, side: T.DoubleSide});
  k.c['tile{garage'] = teglM; // så der også kan ligge sne på garagens tag
  for (const q of [-1, 1]) {
    const p = new T.Group(); p.position.set(0, 5.42, 0); p.rotation.z = -q * a; tag.add(p); k.box(L, .1, 6.7, 'woodD', q * L / 2, -.1, 0, p, .02);
    const N = 24, R = 11, im = new T.InstancedMesh(tegl, teglM, N * R), M = new T.Matrix4(), c = new T.Color(); let i = 0;
    for (let r = 0; r < R; r++) for (let n = 0; n < N; n++) { M.makeBasis(new T.Vector3(0, 0, -q), new T.Vector3(-q, 0, 0), new T.Vector3(0, 1, 0)); M.setPosition(q * (.2 + r * (L - .3) / (R - 1)), .04 + (r % 2) * .006, -3.25 + n * 6.5 / (N - 1)); im.setMatrixAt(i, M); im.setColorAt(i++, c.set(`hsl(${9 + rnd(8)},${50 + rnd(12)}%,${29 + rnd(12)}%)`)); }
    im.castShadow = im.receiveShadow = true; p.add(im);
    for (const z of [3.36, -3.36]) k.box(L, .26, .09, 'trim', q * L / 2, -.17, z, p, .02);
  }
  for (let i = 0; i < 18; i++) k.mesh(new T.CylinderGeometry(.16, .19, .42, 10), k.m('tile', {plain: true}), 0, 5.5, -3.2 + i * .376, tag).rotation.x = Math.PI / 2;
  k.mesh(new T.CircleGeometry(.42, 32), k.m('cream', {emissive: '#ffcf86', ei: .7}), 0, 4.25, 2.97, tag); k.mesh(new T.TorusGeometry(.44, .07, 10, 32), 'trim', 0, 4.25, 2.98, tag);
  k.box(.05, .84, .06, 'trim', 0, 3.83, 2.98, tag, .01); k.box(.84, .05, .06, 'trim', 0, 4.23, 2.98, tag, .01);

  // ---- porte og lamper ----
  const fløje = [];
  for (const q of [-1, 1]) {
    const d = new T.Group(); d.position.set(q * 2.5, 0, 2.98); fløje.push([d, q]); const w = 2.45, x = -q * w / 2, felt = k.m('#2a8475', {plain: true});
    k.box(w, 2.6, .1, 'door', x, .05, 0, d, .02); for (const s of [-1, 1]) for (const y of [.25, 1.45]) k.box(w - .45, y < 1 ? 1 : .95, .05, felt, x, y, s * .05, d, .02);
    k.ball(.14, k.m('cream', {emissive: '#ffd27a', ei: .9}), q * 2.88, 2.35, 3.12, front);
  }

  // ---- indeni ----
  k.box(6, .06, 5.4, k.m('#c9bba6', {plain: true}), 0, 0, 0, krop, .01); k.box(5.9, 3, .06, k.m('#f4ddb0', {plain: true, emissive: '#ffc36b', ei: .06}), 0, 0, -2.6, krop, .01);
  k.box(4.6, .12, 1, 'wood', 0, 1, .6, krop); for (const x of [-2.1, 2.1]) k.box(.12, 1, .8, 'woodD', x, 0, .6, krop); k.box(4.4, .09, .42, 'woodD', 0, 2.1, -2.35, krop);
  const kolbe = (x, y, z, c, s) => { k.lathe([[0, 0], [.3 * s, 0], [.34 * s, .06 * s], [.1 * s, .5 * s], [.1 * s, .5 * s], [0, .5 * s]], k.m(c, {plain: true, emissive: c, ei: .35, roughness: .15}), x, y, z, krop); k.cyl(.09 * s, .1 * s, .26 * s, k.m('white', {opacity: .55}), x, y + .5 * s, z, krop); k.cyl(.12 * s, .12 * s, .05 * s, 'white', x, y + .74 * s, z, krop); };
  kolbe(-1.85, 1.12, .75, '#2fb6a6', 1.25); kolbe(-1.25, 1.12, .33, '#f2a13a', .95); kolbe(1.95, 1.12, .75, '#d8527e', 1.2); // midten af bordet er fri til opgaverne, og gulvet foran til højre til en lem
  k.box(.55, .1, .7, 'navy', 1.3, 1.12, .55, krop); k.box(.12, .75, .14, 'navy', 1.3, 1.15, .33, krop); k.cyl(.1, .12, .6, 'cream', 1.3, 1.5, .55, krop).rotation.x = .35;
  for (let i = 0; i < 11; i++) { k.cyl(.12, .12, .3, ['#2f8f86', '#d2483c', '#f2b640', '#2d4a73', '#7a4aa0'][i % 5], -1.9 + i * .38, 2.19, -2.3, krop); k.cyl(.1, .1, .07, 'white', -1.9 + i * .38, 2.49, -2.3, krop); }
  for (const [x, z] of [[-2.35, -1.4], [2.35, -1.5]]) { k.box(.9, .65, .8, 'box', x, .06, z, krop); k.box(.7, .5, .65, 'box', x, .71, z, krop); }

  // slid: pudset er faldet af et par steder, og et bræt er sømmet for et hul
  for (const [x, y, w, h] of [[-2.2, 1.35, .62, .4], [-1.95, 1.62, .5, .3], [2.35, 2.25, .5, .5], [2.55, 2.05, .4, .32]]) k.box(w, h, .05, mur, x, y, -2.565, krop, .02);
  for (const [y, r] of [[1.25, .1], [1.5, -.06]]) k.box(1.1, .16, .05, 'woodD', 1.85, y, -2.54, krop, .01).rotation.z = r;
  // ---- indkørsel, kapslen og planter ----
  k.box(4.4, .06, 7.85, 'path', 0, 0, 6.83, have, .02);
  const kap = new T.Group(); kap.position.set(4.6, 0, 4.4); have.add(kap); k.cyl(.07, .07, 1.5, 'ink', 0, 0, 0, kap); const kk = new T.Group(); kk.position.y = 1.95; kk.rotation.z = -1.05; kap.add(kk);
  for (const [c, s] of [['#e8503f', 1], ['#fff4df', -1]]) { const m = k.m(c, {plain: true, roughness: .2, clearcoat: 1}); k.cyl(.42, .42, .62, m, 0, s > 0 ? 0 : -.62, 0, kk); k.ball(.42, m, 0, s * .62, 0, kk); }
  for (const [x, z, q] of [[-4.3, 3.6, .6], [-4.9, 2.4, .5], [-4.4, 1, .62], [4.5, 1.6, .6], [4.5, .2, .5], [-3.4, 4.2, .4], [5.3, 3.2, .42]]) k.blob(q, rnd() < .5 ? 'leaf' : 'leaf2', x, q * .75, z, have, .1);
  { const x = 5.1, z = -2.4, h = 2.1, r = 1.15; k.tube([[x, 0, z], [x + .08, h * .5, z], [x, h, z]], .17, 'bark', have); for (let i = 0; i < 7; i++) { const b = i * 2.4, q = i ? r * .62 : 0; k.blob(r * (i ? .62 : .82), i % 3 ? 'leaf' : 'leaf2', x + Math.cos(b) * q, h + r * .5 + (i % 3 - 1) * r * .36, z + Math.sin(b) * q, have, .11); } }
  for (let i = 0; i < 22; i++) { const x = (rnd() < .5 ? -1 : 1) * rnd(2.6, 6), z = rnd(4.4, 7); k.cyl(.012, .012, .3, 'leaf', x, 0, z, have, 6); k.ball(.08, ['red', 'yellow', 'cream', 'pink'][i % 4], x, .32, z, have, 1, .8, 1, 10); }
  [tag, front, krop].forEach(g => k.bake(g)); k.bake(have, {wonk: false}); for (const [d] of fløje) { k.bake(d); front.add(d); }

  // ---- skiltet over porten ----
  const skilt = new T.Group(); skilt.position.set(0, 3.32, 3.04); skilt.visible = false; tag.add(skilt); k.box(3.7, .62, .08, 'navy', 0, -.31, 0, skilt, .03);
  const c = document.createElement('canvas'); c.width = 1024; c.height = 160; const skiltT = new T.CanvasTexture(c); skiltT.colorSpace = T.SRGBColorSpace; skiltT.anisotropy = 8; k.mesh(new T.PlaneGeometry(3.55, .555), new T.MeshStandardMaterial({map: skiltT, roughness: .4}), 0, 0, .046, skilt);
  function skriv(navn) { const x = c.getContext('2d'); x.fillStyle = k.col('navy'); x.fillRect(0, 0, 1024, 160); x.strokeStyle = x.fillStyle = '#fff6dc'; x.lineWidth = 6; x.strokeRect(12, 12, 1000, 136); x.textAlign = 'center'; x.textBaseline = 'middle'; const t = navn.toUpperCase(); let s = 104; do x.font = `700 ${s -= 2}px Georgia,serif`; while (x.measureText(t).width > 930 && s > 20); x.fillText(t, 512, 85); skiltT.needsUpdate = true; }

  // ---- lemmen i gulvet ned til kælderen ----
  const lem = new T.Group(); lem.position.set(1.55, .06, 1.85); root.add(lem); const ramme = new T.Group(); lem.add(ramme);
  k.box(1.36, .03, 1.06, 'woodD', 0, 0, 0, ramme, .01); k.mesh(new T.PlaneGeometry(1.2, .9), k.m('#1a1210', {plain: true, roughness: 1}), 0, .034, 0, ramme).rotation.x = -Math.PI / 2; for (let i = 0; i < 3; i++) k.box(.9, .012, .08, 'wood', 0, .036, -.25 + i * .25, ramme, .004); k.bake(ramme);
  const kantM = new T.MeshBasicMaterial({color: '#ff9d1c', transparent: true, opacity: 0, depthWrite: false}), kant = new T.Mesh(new T.PlaneGeometry(1.62, 1.32), kantM); kant.rotation.x = -Math.PI / 2; kant.position.y = .008; kant.visible = false; lem.add(kant);
  const laag = new T.Group(); laag.position.set(0, .035, -.46); lem.add(laag); for (let i = 0; i < 4; i++) k.box(.29, .05, .92, 'wood', -.45 + i * .3, 0, .46, laag, .012); for (const z of [.16, .76]) k.box(1.18, .03, .1, 'woodD', 0, .045, z, laag, .008); k.mesh(new T.TorusGeometry(.075, .018, 8, 20), 'brass', 0, .08, .62, laag).rotation.x = -Math.PI / 2; k.bake(laag);

  const lys = new T.PointLight('#ffbe6b', 9, 16, 1.7); lys.position.set(0, 2.45, .4); root.add(lys);
  const plads = (x, y, z, s = 1) => { const g = new T.Group(); g.position.set(x, y, z); g.scale.setScalar(s); root.add(g); return g; };
  let p = 0, maal = 0, port = 1, portMaal = 1, aab = 0, aabMaal = 0, gloed = 0;
  const stilPort = () => { for (const [d, q] of fløje) d.rotation.y = q * -2 * blød(port); }; stilPort();
  return {
    root, plads: {bord: plads(0, 1.12, .6, 1.24), kunde: plads(-1.2, .06, 1.8)}, aabnet: () => p, x: X, z: Z, boks: new T.Box3(new T.Vector3(X - 3.3, 0, Z - 3), new T.Vector3(X + 3.3, 5.4, Z + 3.2)),
    aaben(ja) { maal = ja ? 1 : 0; if (ja) portMaal = 1; },
    porte(ja, straks) { portMaal = ja ? 1 : 0; if (straks) { port = portMaal; stilPort(); } },
    skilt(navn) { skilt.visible = !!navn; if (navn) skriv(navn); },
    lem(ja, straks) { aabMaal = ja ? 1 : 0; if (straks) { aab = aabMaal; laag.rotation.x = -1.9 * aab; } }, gloed(ja) { gloed = ja ? 1 : 0; kant.visible = !!ja; }, lemAaben: () => aab === 1,
    // taget løftes, mens forsiden synker. Svarer sandt, når noget har flyttet sig, så skyggen tegnes igen
    trin(dt, tid, rolig) {
      if (gloed) kantM.opacity = rolig ? .8 : .68 + .3 * Math.sin(tid * 3.2);
      let nyt = false; if (port !== portMaal) { port = rolig ? portMaal : portMaal > port ? Math.min(1, port + dt / 1.1) : Math.max(0, port - dt / 1.1); stilPort(); nyt = true; } if (aab !== aabMaal) { aab = rolig ? aabMaal : aabMaal > aab ? Math.min(1, aab + dt / .9) : Math.max(0, aab - dt / .9); laag.rotation.x = -1.9 * blød(aab); nyt = true; }
      if (p === maal || maal > p && port < .7) return nyt;
      p = rolig ? maal : maal > p ? Math.min(maal, p + dt / 1.5) : Math.max(maal, p - dt / 1.2);
      const å = blød(p); tag.position.y = å * 15; tag.visible = p < .999; front.position.y = -å * 3.7; front.visible = p < .999; lys.intensity = 9 + å * 14; return true;
    }
  };
}

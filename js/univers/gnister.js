// Stjerner over hovedet ved et rigtigt svar, og støv, når noget nyt lander. Samme som i Min Praksis.
import {T} from './kit.js';
const billede = f => { const c = document.createElement('canvas'); c.width = c.height = 64; f(c.getContext('2d')); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; };
export function gnister(scene, rolig) {
  let alle = [];
  const stjerneT = billede(x => { x.translate(32, 32); x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? 13 : 29; x.lineTo(Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.lineJoin = 'round'; x.lineWidth = 5; x.strokeStyle = '#fffaf0'; x.fillStyle = '#f4b93e'; x.stroke(); x.fill(); });
  const stoevT = billede(x => { const g = x.createRadialGradient(32, 32, 4, 32, 32, 31); g.addColorStop(0, '#fff6e2'); g.addColorStop(.55, '#fff1d5cc'); g.addColorStop(1, '#fff1d500'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  const ny = (map, ekstra, p, t, v, stoev) => { const o = new T.Sprite(new T.SpriteMaterial({map, transparent: true, depthWrite: false, ...ekstra})); o.position.copy(p); o.scale.setScalar(.001); scene.add(o); alle.push({o, t, v, stoev}); };
  return {
    stjerner(p) { if (!rolig) for (let i = 0; i < 9; i++) { const a = i * 2.4; ny(stjerneT, {toneMapped: false}, p, -i * .025, new T.Vector3(Math.cos(a) * (.6 + i % 3 * .25), 1.3 + i % 4 * .3, .4 + Math.sin(a) * .3)); } },
    stoev(q) { if (rolig) return; const b = new T.Box3().setFromObject(q); for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); ny(stoevT, {opacity: .9}, new T.Vector3((b.min.x + b.max.x) / 2 + c * (b.max.x - b.min.x) * .5, b.min.y + .25, (b.min.z + b.max.z) / 2 + s * (b.max.z - b.min.z) * .5), -.12 - i % 4 * .03, new T.Vector3(c * .9, .5 + i % 3 * .2, s * .9), .5 + i % 3 * .25); } },
    trin(dt) { alle = alle.filter(q => { q.t += dt; if (q.t < 0) return true; const n = q.t / 1.1; if (n >= 1) { scene.remove(q.o); q.o.material.dispose(); return false; } if (q.stoev) { q.v.multiplyScalar(1 - 2 * dt); q.o.position.addScaledVector(q.v, dt); q.o.scale.setScalar(q.stoev * (.35 + n * 1.1)); q.o.material.opacity = .85 * (1 - n) ** 1.4; return true; } q.v.y -= 3 * dt; q.o.position.addScaledVector(q.v, dt); q.o.scale.setScalar(.15 * Math.sin(Math.min(1, n * 1.5) * Math.PI * .5 + (n > .67 ? (n - .67) * 4.7 : 0))); q.o.material.rotation = n * 3; return true; }); }
  };
}

// Kunderne og Asta er de samme runde figurer som i Min Praksis.
// humoer: 'ondt' (hånden på brystet), 'rolig', 'trist' eller 'glad' (hopper). tal(sekunder) får munden til at bevæge sig.
// gaa(punkter, faerdig) lader figuren gå gennem [x, z]-punkterne, og stil(x, z, drej) sætter den et sted uden at gå
import {T} from './kit.js';
import {person, føl, liv} from './figurer.js';
export function bygPerson(k, navn, til, drej) {
  const g = person(k, navn), u = g.userData; g.rotation.y = drej; g.visible = false; til.add(g); let t = 0, taler = 0, hum = 'rolig', rute = [], efter = null, retning = drej;
  const vend = f => { const d = retning - g.rotation.y; g.rotation.y += Math.atan2(Math.sin(d), Math.cos(d)) * f; };
  return {
    g,
    humoer(h) { hum = h; u.sløj = h === 'ondt'; u.bryst = h === 'ondt' ? 1 : 0; føl(g, h === 'glad' || h === 'trist' ? h : 'ro'); },
    tal(sek) { taler = sek; if (sek && hum !== 'glad') føl(g, 'taler'); },
    stil(x, z, d = drej) { rute = []; efter = null; u.gang = 0; g.position.set(x, 0, z); retning = g.rotation.y = d; g.visible = true; },
    gaa(punkter, faerdig, d = drej) { rute = [...punkter]; efter = () => { retning = d; faerdig?.(); }; g.visible = true; },
    gaar: () => rute.length > 0,
    trin(dt, rolig) {
      if (!g.visible) return false;
      if (rolig) { if (rute.length) { const [x, z] = rute.at(-1); g.position.x = x; g.position.z = z; rute = []; efter?.(); efter = null; } vend(1); føl(g, hum === 'glad' || hum === 'trist' ? hum : 'ro'); u.ht = 2; u.gang = 0; liv(g, 1, .2); g.position.y = 0; return false; }
      t += dt; if (taler > 0 && (taler -= dt) <= 0 && u.hum === 'taler') føl(g, 'ro');
      if (rute.length) { const [x, z] = rute[0], dx = x - g.position.x, dz = z - g.position.z, l = Math.hypot(dx, dz), s = 1.7 * dt; retning = Math.atan2(dx, dz); u.gang = 1; if (l <= s) { g.position.x = x; g.position.z = z; rute.shift(); if (!rute.length) { const f = efter; efter = null; f?.(); } } else { g.position.x += dx / l * s; g.position.z += dz / l * s; } } else u.gang = Math.max(0, u.gang - dt * 5);
      vend(1 - Math.exp(-dt * 7)); liv(g, t, dt); g.position.y = u.hop || 0; return u.gang > 0;
    }
  };
}
// Nøglen, som Asta holder i hånden
export function noegle(k, person) { const n = new T.Group(); n.position.set(-.02, -.3, .42); person.g.userData.arme[0].add(n); k.mesh(new T.TorusGeometry(.075, .022, 10, 24), 'brass', 0, .1, 0, n); k.box(.035, .24, .03, 'brass', 0, -.21, 0, n, .008); for (const y of [-.2, -.13]) k.box(.08, .035, .03, 'brass', .045, y, 0, n, .008); return n; }

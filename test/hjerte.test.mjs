// node --test test/   Tallene her er dem, spilteksten bruger. Ændres de, skal teksten også rettes og kontrolleres igen.
import test from 'node:test'; import assert from 'node:assert/strict';
import {tilstand, slag, areal} from '../js/fysiologi/hjerte.js';
const naer = (a, b, d = .5) => assert.ok(Math.abs(a - b) <= d, `${a} skulle være ${b}`);
const tal = (t, o) => { for (const [k, v] of Object.entries(o)) naer(t[k], v, k === 'ef' ? .006 : k.startsWith('minut') ? .051 : .5); };

test('raskt hjerte', () => tal(tilstand(), {edv: 125, esv: 50, sv: 75, ef: .6, minutPumpet: 4.8, minutFrem: 4.8, sys: 120, dia: 80, middel: 93.3, edt: 8}));
test('mere fyldning alene', () => tal(tilstand({edv: 150}), {esv: 50, sv: 100, ef: .667}));
test('højere tryk i aorta alene', () => tal(tilstand({tryk: 125}), {edv: 125, esv: 60, sv: 65, ef: .52, sys: 150, dia: 100}));
test('mere kraft alene', () => tal(tilstand({kraft: 100 / 30}), {edv: 125, esv: 40, sv: 85, ef: .68}));
test('utæt aortaklap, 40 %', () => tal(tilstand({lak: .4}), {edv: 190, esv: 65, sv: 125, retur: 50, frem: 75, ef: .658, minutPumpet: 8, minutFrem: 4.8, sys: 160, dia: 55, pulstryk: 105, middel: 90, koronar: 43}));
test('lækagen løber op: frem er altid 75 mL', () => { for (let l = .05; l <= .4; l += .05) naer(tilstand({lak: l}).frem, 75, .01); });
test('kurverne hænger sammen', () => {
  for (const s of [{}, {edv: 150}, {tryk: 125}, {kraft: 3.33}, {lak: .2}, {lak: .4}]) {
    const t = tilstand(s), p = slag(t, 2000), V = p.map(q => q.V);
    naer(Math.max(...V), t.edv, .2); naer(Math.min(...V), t.esv, .2); naer(Math.max(...p.map(q => q.P)), t.sys, .2);
    naer(p[0].V, p.at(-1).V, .2); naer(p[0].P, p.at(-1).P, .2);
    for (let i = 1; i < p.length; i++) { assert.ok(Math.abs(p[i].P - p[i - 1].P) < 6, 'spring i tryk'); assert.ok(p[i].V >= 0 && p[i].P > 0); assert.ok(!(p[i].aortaAaben && p[i].mitralAaben)); }
    const stille = f => { const v = p.filter(q => q.fase === f).map(q => q.V); return Math.max(...v) - Math.min(...v); };
    if (t.lak) { assert.ok(stille('spaend') > 1 && stille('slip') > 1); } else { assert.equal(stille('spaend'), 0); assert.equal(stille('slip'), 0); }
    // trykket i aorta er aldrig under trykket i kammeret, når klappen er lukket
    for (const q of p) if (!q.aortaAaben) assert.ok(q.aorta >= q.P - .01, `${q.fase} ${q.aorta} < ${q.P}`);
  }
});
test('løkkens areal vokser ved utæt klap', () => assert.ok(areal(tilstand({lak: .4})) > 1.5 * areal(tilstand())));

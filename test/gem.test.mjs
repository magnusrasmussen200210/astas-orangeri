// node --test test/
import test from 'node:test'; import assert from 'node:assert/strict';
import { gemtSpil } from '../js/gem.js';
import { nytSpil, rens, sted, klar, dagKlar, tal, tjekPlan } from '../js/forloeb.js';
const lager = (d = {}, fuldt = () => false) => ({ d, getItem: k => k in d ? d[k] : null, setItem(k, v) { if (fuldt(k)) throw new Error('fuldt'); d[k] = String(v); }, removeItem: k => { delete d[k]; } });
const N = 'astas-orangeri', åbn = (l, x = {}) => gemtSpil({ nyt: nytSpil, rens, lager: l, ...x });
const plan = [{ id: 'a', trin: [{ id: 'x' }, { id: 'y' }] }, { id: 'b', trin: [{ id: 'x' }] }];

test('gemmer og fortsætter', () => { const l = lager(), g = åbn(l); assert.equal(g.status, 'nyt'); klar(g.spil, 'a/x', { svar: '1', ok: true }); assert.ok(g.gem()); const h = åbn(l); assert.equal(h.status, 'fortsat'); assert.equal(sted(h.spil, plan).id, 'a/y'); });
test('defekt spil: kopien bruges, og det defekte slettes ikke', () => { const l = lager(), g = åbn(l); klar(g.spil, 'a/x'); g.gem(); åbn(l); l.d[N] = '{"v":1,"kla'; const h = åbn(l); assert.equal(h.status, 'reddet'); assert.equal(sted(h.spil, plan).id, 'a/y'); assert.ok(h.gem()); assert.deepEqual(JSON.parse(l.d[N + '-defekt']), ['{"v":1,"kla']); });
test('defekt spil uden plads til at lægge det til side overskrives ikke', () => { const l = lager({ [N]: 'rod' }, k => k.endsWith('defekt')), g = åbn(l); assert.equal(g.gem(), false); assert.equal(l.d[N], 'rod'); });
test('nyere format røres ikke', () => { const s = '{"v":9,"x":1}', l = lager({ [N]: s }), g = åbn(l); assert.equal(g.status, 'nyere'); assert.equal(g.gem(), false); assert.equal(l.d[N], s); });
test('gammelt format opgraderes, og det gamle bevares', () => { const l = lager(), g = åbn(l); klar(g.spil, 'a/x'); g.gem(); const før = l.d[N]; const h = åbn(l, { format: 3, opgrader: { 1: s => ({ ...s, to: 2 }), 2: s => ({ ...s, tre: s.to + 1 }) } }); assert.equal(h.spil.v, 3); assert.equal(h.spil.tre, 3); assert.ok('a/x' in h.spil.klaret); assert.equal(l.d[N + '-format1'], før); });
test('opgradering uden plads til kopien overskriver ikke', () => { const l = lager(), g = åbn(l); g.gem(); const før = l.d[N]; const m = lager(l.d, k => k.includes('format')), h = åbn(m, { format: 2, opgrader: { 1: s => s } }); assert.equal(h.gem(), false); assert.equal(l.d[N], før); });
test('fejler en opgradering, bevares spillet', () => { const l = lager(), g = åbn(l); klar(g.spil, 'a/x'); g.gem(); const før = l.d[N]; åbn(l, { format: 2, opgrader: { 1: () => { throw 1; } } }).gem(); assert.ok(JSON.parse(l.d[N + '-defekt']).includes(før)); });
test('to faner: den gamle overskriver ikke den nye', () => { const l = lager(); let stop = 0; const a = åbn(l, { påStoppet: () => stop++ }); a.gem(); const b = åbn(l); klar(b.spil, 'a/x'); b.gem(); klar(a.spil, 'a/y'); assert.equal(a.gem(), false); assert.equal(stop, 1); assert.ok('a/x' in JSON.parse(l.d[N]).klaret); });
test('fuldt lager og intet lager', () => { const g = åbn(lager({}, () => true)); assert.equal(g.gem(), false); const h = åbn(null); assert.equal(h.status, 'husker ikke'); assert.equal(h.gem(), false); });
test('nyt indhold flytter ingen', () => {
  const s = nytSpil(); klar(s, 'a/x'); klar(s, 'a/y'); dagKlar(s, 'a');
  assert.equal(sted(s, [{ id: 'a', trin: [{ id: 'ny' }, { id: 'x' }, { id: 'y' }] }, plan[1]]).id, 'b/x'); // nyt trin i en klaret dag
  assert.equal(sted(s, [plan[1], plan[0]]).id, 'b/x'); // dage i ny rækkefølge
  klar(s, 'b/x'); assert.equal(sted(s, plan).id, 'b/slut'); dagKlar(s, 'b'); assert.equal(sted(s, plan), null);
});
test('tal: første svar tæller', () => { const s = nytSpil(); klar(s, 'a/x', { svar: '1', ok: false }); klar(s, 'a/x', { svar: '2', ok: true }); klar(s, 'a/y'); assert.deepEqual(tal(s, plan), { dage: 0, opg: 1, ok: 0, sted: 'a/slut' }); });
test('planen: faste id\'er', () => { assert.deepEqual(tjekPlan(plan, ['a/x']), []); assert.equal(tjekPlan(plan, ['a/z']).length, 1); assert.equal(tjekPlan([plan[0], plan[0]]).length, 3); assert.equal(tjekPlan([{ id: 'Å', trin: [] }]).length, 1); });
test('rens afviser rod', () => { for (const x of [null, [], { v: 1, klaret: [] }, { v: 1, klaret: { a: 1 } }]) assert.equal(rens(x), null); });

// Holder teksten op mod modellen, id'erne og skrivereglerne: node --test
import test from 'node:test'; import assert from 'node:assert/strict';
import {DAGE, PLAN} from '../js/indhold/plan.js'; import {KILDER} from '../js/indhold/kilder.js';
import {VAEKST, BLOMST} from '../js/indhold/orangeri.js';
import {tilstand, RASK} from '../js/fysiologi/hjerte.js'; import {tjekPlan} from '../js/forloeb.js';
const alle = DAGE.flatMap(d => d.trin.map(t => ({...t, sti: `${d.id}/${t.id}`}))), find = s => alle.find(t => t.sti === s);
const TYPER = ['tale', 'find', 'gaet', 'vaek', 'trykkurve', 'regn', 'traek', 'papir', 'forklar', 'lyt', 'vaekst', 'slut'];

test('id\'er og typer', () => { assert.deepEqual(tjekPlan(PLAN), []); for (const t of alle) assert.ok(TYPER.includes(t.type), t.sti); });
test('kilder findes, og alt fagligt har en', () => { for (const t of alle) { for (const k of t.kilder ?? []) assert.ok(KILDER[k], `${t.sti}: ${k}`); if (!['tale', 'vaekst', 'slut'].includes(t.type)) assert.ok(t.kilder?.length, t.sti); } });
test('henvisninger findes', () => { for (const t of alle) if (t.husk) assert.ok(find(t.husk), t.sti); for (const v of VAEKST) assert.ok(DAGE.some(d => d.id === v.efter)); for (const t of alle) if (t.type === 'vaekst') assert.ok(VAEKST.some(v => v.id === t.trin), t.sti); for (const b of Object.values(BLOMST)) for (const h of b.husk) assert.ok(DAGE.some(d => d.id === h)); });
test('regnestykkerne passer med modellen', () => {
  const r = tilstand(), u = tilstand({lak: .4}), v = (s, x) => assert.ok(Math.abs(find(s).svar - x) <= Math.max(find(s).tolerance, .001), s);
  v('hjertet-vaagner/slagvolumen', r.sv); v('hjertet-vaagner/uddrivning', r.ef * 100); v('hjertet-vaagner/minut', r.minutFrem);
  v('utaet-klap/pulstryk', u.pulstryk); v('utaet-klap/retur', u.frem); v('utaet-klap/prisen', u.minutPumpet);
});
test('træk-opgavernes facit passer med modellen', () => {
  const retning = (f, d) => f === 'op' ? d > 6 : f === 'ned' ? d < -6 : f === 'ens' ? Math.abs(d) <= 6 : d > -6; // 'ens-eller-op'
  for (const t of alle.filter(t => t.type === 'traek')) { const a = tilstand(), b = tilstand(t.skrue); for (const s of ['edv', 'esv']) assert.ok(retning(t.facit[s], b[s] - a[s]), `${t.sti} ${s}`); }
});
test('svar: den rigtige findes og er ikke tydeligt længst', () => {
  for (const t of alle.filter(t => t.valg)) { const r = t.valg.find(v => v[0] === t.rigtig), andre = t.valg.filter(v => v !== r); assert.ok(r, t.sti); assert.equal(t.valg[0][0], t.rigtig, t.sti); assert.ok(r[1].length <= Math.max(...andre.map(v => v[1].length)) + 6, `${t.sti}: ${r[1].length} mod ${andre.map(v => v[1].length)}`); }
});
test('dagen er kort nok', () => {
  for (const d of DAGE) { const ord = d.trin.flatMap(t => [t.titel, t.tekst, t.opgave, t.efter, t.hvorfor, t.faldgrube, t.ekstra, ...(t.punkter ?? []), ...(t.valg ?? []).map(v => v[1])]).filter(Boolean).join(' ').split(/\s+/).length; console.log(`${d.id}: ${ord} ord, ${d.trin.length} trin`); assert.ok(ord <= 800, `${d.id}: ${ord} ord`); }
});

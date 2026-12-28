// Startpunktet: den samme verden, figur, lyd og kort som i de to andre spil. Orangeriet og selve spillet er IKKE bygget endnu.
import {villa} from './univers/scene.js';
import {bygPerson} from './univers/folk.js';
import {lyd, erStille, skiftLyd} from './univers/lyd.js';
import {DAGE} from './indhold/plan.js';
const $ = i => document.getElementById(i), lav = (t, o = {}, ...b) => { const e = Object.assign(document.createElement(t), o); e.append(...b); return e; };
const {T} = await import('./univers/kit.js');
const V = (x, y, z) => new T.Vector3(x, y, z);
const asta = bygPerson(villa.k, 'asta', villa.scene, .3);
asta.stil(8.3, 6.4, .3); villa.hvert.push(dt => asta.trin(dt, villa.rolig));
villa.nySyn({m: V(7.2, 2.2, 3), w: 11, h: 7.4, az: .3, pol: 1.28});
const trin = DAGE[0].trin[0];
$('bund').append(lav('div', {className: 'kort'}, lav('h2', {textContent: 'Asta'}, lav('small', {textContent: 'Her kommer orangeriet'})), lav('p', {textContent: trin.tekst})),
  lav('div', {className: 'rk'}, lav('button', {className: 'k', type: 'button', textContent: 'Se hjertets kurver', onclick: () => { lyd.klik(); location.href = './kurver.html'; }}), lav('button', {className: 'k s', type: 'button', textContent: 'Hør Asta', onclick: () => { lyd.snak(300); asta.tal(1.2); }})));
const maal = () => { const bred = innerWidth >= 900 || innerWidth > innerHeight && innerHeight <= 620; villa.daek(bred ? 0 : $('bund').offsetHeight + 14, bred ? $('bund').offsetWidth : 0, bred ? 0 : $('logo').offsetHeight * .8); };
maal(); addEventListener('resize', maal);
const L = $('lyd'), vis = () => L.classList.toggle('fra', erStille()); vis(); L.onclick = () => { skiftLyd(); vis(); };

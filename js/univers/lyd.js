// Lydene er de samme som i Min Praksis: små toner gennem et blødt rum. Ingen lydfiler.
const NAVN = 'astas-orangeri-lyd'; let ac, ud = null, stille = false; try { stille = localStorage.getItem(NAVN) === 'fra'; } catch { /* uden lager huskes valget ikke */ }
const udgang = () => ud ??= (() => {
  const n = Math.floor(ac.sampleRate * 1.5), b = ac.createBuffer(2, n, ac.sampleRate); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let q = 0; for (let i = 0; i < n; i++) { q = q * .55 + (Math.random() * 2 - 1) * .45; d[i] = q * (1 - i / n) ** 3.2; } }
  const i = ac.createGain(), rum = ac.createConvolver(), vaad = ac.createGain(), k = ac.createDynamicsCompressor(); rum.buffer = b; vaad.gain.value = .5; i.connect(k); i.connect(rum).connect(vaad).connect(k); k.connect(ac.destination); return i;
})();
function tone(f, t = .2, type = 'sine', v = .07, w = 0) {
  if (stille) return;
  try { ac ??= new AudioContext(); if (ac.state === 'suspended') ac.resume(); const o = ac.createOscillator(), q = ac.createGain(), n = ac.currentTime + w; o.type = type; o.frequency.setValueAtTime(f, n); q.gain.setValueAtTime(0, n); q.gain.linearRampToValueAtTime(v, n + .008); q.gain.exponentialRampToValueAtTime(.0004, n + t); o.connect(q).connect(udgang()); o.start(n); o.stop(n + t + .02); } catch { /* spillet virker også uden lyd */ }
}
export const lyd = {
  klik: () => tone(520, .09), penge: () => [880, 1175, 1480].forEach((f, i) => tone(f, .25, 'sine', .05, i * .07)), fejl: () => tone(210, .28, 'triangle', .08), klokke: () => { tone(1319, .7, 'sine', .06); tone(1047, .9, 'sine', .05, .22); },
  fanfare: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i === 4 ? .7 : .22, 'triangle', .075, i * .085)), stempel: () => { tone(95, .2, 'triangle', .3); tone(62, .3, 'sine', .25); tone(180, .07, 'square', .04); },
  byg: () => [392, 494, 587, 784].forEach((f, i) => tone(f, .4, 'triangle', .08, i * .09)), dyk: ned => [0, 1, 2, 3, 4].forEach(i => tone(ned ? 520 - i * 70 : 240 + i * 70, .22, 'sine', .05, i * .07)), klonk: () => { tone(130, .16, 'triangle', .07); tone(74, .2, 'sine', .07, .03); }, draabe: () => { tone(900, .12, 'sine', .06); tone(1500, .16, 'sine', .05, .07); },
  ring: () => { for (let i = 0; i < 14; i++) { tone(i % 2 ? 1480 : 1245, .09, 'sine', .045, i * .06); tone(i % 2 ? 1480 : 1245, .09, 'sine', .045, 1.5 + i * .06); } },
  snak: grund => { for (let i = 0; i < 7; i++) tone(grund * (1 + .28 * Math.sin(i * 2.3 + 5)), .075, 'triangle', .035, .05 + i * .085); },
};
export const erStille = () => stille;
export function skiftLyd() { stille = !stille; try { localStorage.setItem(NAVN, stille ? 'fra' : 'til'); } catch { /* huskes ikke */ } if (!stille) lyd.klokke(); return stille; }

// Venstre hjertekammers tal og kurver. Ren matematik uden 3D og skærme, så reglerne kan kontrolleres for sig.
// 3D-modellen, kurverne, lyden og svarene skal ALLE hente deres tal her. Skriv aldrig et tal ind et andet sted.
// Kilder, valg og forenklinger: viden/hjerte.md. Enheder: mL, mmHg, slag/min, sekunder.

export const RASK = Object.freeze({edv: 125, tryk: 100, kraft: 2.5, puls: 64, lak: 0});
export const V0 = 10;              // rumfang, hvor kammeret ikke kan lave tryk
export const LAK_MAKS = .4;        // skruen går fra 0 til 40 % tilbageløb
const FREM = 75;                   // det, kroppen får pr. slag hos rask og ved utæt klap (kompenseret)
const bland = (a, b, x) => a + (b - a) * x;

// Skruerne: edv (fyldning), tryk (trykket i aorta, når kammeret er færdigt med at tømme sig), kraft (hældningen på den øverste linje).
// Én skrue ændres ad gangen, og resten holdes fast. Kroppens egne svar er med vilje slået fra.
// lak > 0 er en anden tilstand: en klap, der har været utæt i årevis, så hjertet har nået at vokse. Så styrer lak alle tal.
export function tilstand(skruer = {}) {
  const s = {...RASK, ...skruer}, {puls} = s;
  if (s.lak > 0) {
    const l = Math.min(s.lak, LAK_MAKS), x = l / LAK_MAKS, sv = FREM / (1 - l), esv = bland(50, 65, x), edv = esv + sv, retur = sv - FREM;
    return faerdig({lak: l, puls, edv, esv, sv, retur, slutTryk: s.kraft * (esv - V0), sys: bland(120, 160, x), dia: bland(80, 55, x), edt: bland(8, 12, x), kraft: s.kraft,
      vedAabning: edv, vedMitralLuk: edv - .12 * retur, vedMitralAaben: esv + .26 * retur});
  }
  const esv = V0 + s.tryk / s.kraft, sv = s.edv - esv;
  return faerdig({lak: 0, puls, edv: s.edv, esv, sv, retur: 0, slutTryk: s.tryk, sys: s.tryk * 1.2, dia: s.tryk * .8, edt: 8 * Math.exp((s.edv - 125) * .0133), kraft: s.kraft,
    vedAabning: s.edv, vedMitralLuk: s.edv, vedMitralAaben: esv});
}
function faerdig(t) {
  t.frem = t.sv - t.retur; t.ef = t.sv / t.edv;
  t.minutPumpet = t.sv * t.puls / 1000; t.minutFrem = t.frem * t.puls / 1000;   // L/min
  t.pulstryk = t.sys - t.dia; t.middel = t.dia + t.pulstryk / 3;
  t.koronar = t.dia - t.edt;                                                     // forenklet drivtryk til hjertets egne kar i diastolen
  return t;
}

// Et helt hjerteslag. Tiden 0 er, når mitralklappen lukker. Varighederne er valg, se viden/hjerte.md
const ISO1 = .05, UD = .26, ISO2 = .08, ATRIE = .1;
const glat = x => x * x * (3 - 2 * x), LAV = 4;                                  // lavest tryk i kammeret, lige efter mitralklappen åbner
export function slag(t, n = 240) {
  const T = 60 / t.puls, a = ISO1, b = a + UD, c = b + ISO2, d = T - ATRIE, ud = [], aortaLuk = t.slutTryk;
  for (let i = 0; i <= n; i++) {
    const s = i / n * T; let V, P, A, fase;
    if (s < a) { const x = s / a; fase = 'spaend'; V = bland(t.vedMitralLuk, t.vedAabning, x); P = bland(t.edt, t.dia, glat(x)); }
    else if (s < b) { const x = (s - a) / UD; fase = 'ud'; V = bland(t.vedAabning, t.esv, glat(x)); P = x < .55 ? bland(t.dia, t.sys, Math.sin(x / .55 * Math.PI / 2)) : bland(t.sys, aortaLuk, glat((x - .55) / .45)); }
    else if (s < c) { const x = (s - b) / ISO2; fase = 'slip'; V = bland(t.esv, t.vedMitralAaben, x); P = bland(aortaLuk, 7, glat(x)); }
    else {
      fase = 'fyld'; const andel = s < d ? .8 * (1 - Math.exp(-4 * (s - c) / (d - c))) / (1 - Math.exp(-4)) : .8 + .2 * glat((s - d) / ATRIE); // 20 % kommer fra atriets slag
      V = bland(t.vedMitralAaben, t.vedMitralLuk, andel); P = andel < .15 ? bland(7, LAV, glat(andel / .15)) : LAV + (t.edt - LAV) * ((andel - .15) / .85) ** 2.5; // trykket følger fyldningen
    }
    A = s < a ? t.dia : s < b ? P : t.dia + (aortaLuk - t.dia) * (Math.exp(-2.2 * (s - b) / (T - b)) - Math.exp(-2.2)) / (1 - Math.exp(-2.2)); // aorta følger kammeret, mens klappen er åben
    if (fase === 'slip') A = Math.max(A, P);
    ud.push({t: s, V, P, aorta: A, fase, aortaAaben: fase === 'ud', mitralAaben: fase === 'fyld', tilbageloeb: t.lak > 0 && fase !== 'ud'});
  }
  return ud;
}
// Arealet af løkken = kammerets arbejde pr. slag (mmHg × mL)
export function areal(t) { const p = slag(t, 2000); let a = 0; for (let i = 1; i < p.length; i++) a += (p[i].V - p[i - 1].V) * (p[i].P + p[i - 1].P) / 2; return Math.abs(a); }

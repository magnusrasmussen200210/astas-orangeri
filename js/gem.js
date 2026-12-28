// Gemte spil i browseren. Regel: et spil må aldrig gå tabt.
// - Formatet har et nummer (v). Ældre spil opgraderes trin for trin, og det gamle bliver liggende som kopi.
// - Kan et spil ikke læses, lægges det til side, og kopien fra sidste start bruges i stedet.
// - Er spillet fra en nyere udgave, end siden kender, røres det ikke.
// - Har en anden fane spillet videre, holder denne fane op med at gemme, så den ikke overskriver det nye.
// Hubben og Min Praksis ligger på samme domæne og deler browserens lager med os. Alle spillets navne begynder derfor med
// "astas-orangeri", og intet må læse eller slette andre navne. Brug aldrig localStorage.clear().
// Filen kender intet til spillets indhold eller skærme. Se forloeb.js for det, der gemmes.

const findLager = () => { try { const l = globalThis.localStorage; l.getItem('astas-orangeri'); return l; } catch { return null; } };

// nyt():       et tomt spil i nyeste format
// format:      nyeste formatnummer
// opgrader:    {1: spil => spil i format 2, 2: ...}
// rens(spil):  giver et helt spil i nyeste format, eller null hvis det ikke er et spil
// påStoppet(): en anden fane har spillet videre
export function gemtSpil({ nøgle = 'astas-orangeri', nyt, format = 1, opgrader = {}, rens = s => s, påStoppet = () => {}, lager = findLager() }) {
  const KOPI = nøgle + '-kopi', DEFEKT = nøgle + '-defekt';
  const hent = n => { try { return lager?.getItem(n) ?? null; } catch { return null; } };
  const læg = (n, t) => { try { lager.setItem(n, t); return true; } catch { return false; } };

  // {spil}, {nyere:true} eller {} når det ikke kan læses
  function læs(værdi) {
    try {
      let s = typeof værdi === 'string' ? JSON.parse(værdi) : structuredClone(værdi);
      if (!s || typeof s !== 'object' || !Number.isInteger(s.v) || s.v < 1) return {};
      if (s.v > format) return { nyere: true };
      while (s.v < format) { const fra = s.v; s = opgrader[fra](s); s.v = fra + 1; }
      s = rens(s);
      return s ? { spil: s } : {};
    } catch { return {}; }
  }

  let stoppet = false, spil, status, sidst = hent(nøgle);
  // Et ulæseligt spil lægges i en liste. Lykkes det ikke, må det ikke overskrives.
  function tilSide(tekst) {
    let l = []; const før = hent(DEFEKT);
    try { l = før ? JSON.parse(før) : []; if (!Array.isArray(l)) l = [før]; } catch { l = [før]; }
    return l.includes(tekst) || læg(DEFEKT, JSON.stringify([...l, tekst]));
  }

  const r = sidst === null ? {} : læs(sidst);
  if (r.spil) {
    spil = r.spil; status = 'fortsat';
    const v = JSON.parse(sidst).v;
    if (v < format && !læg(`${nøgle}-format${v}`, sidst)) stoppet = true; // uden plads til kopien overskrives det gamle ikke
    læg(KOPI, sidst);
  } else if (r.nyere) {
    spil = nyt(); status = 'nyere'; stoppet = true;
  } else {
    if (sidst !== null && !tilSide(sidst)) stoppet = true;
    const kopi = hent(KOPI), k = kopi === null ? {} : læs(kopi);
    if (k.nyere) { spil = nyt(); status = 'nyere'; stoppet = true; }
    else if (k.spil) { spil = k.spil; status = 'reddet'; }
    else { spil = nyt(); status = sidst === null ? 'nyt' : 'defekt'; }
  }
  if (!lager) status = 'husker ikke';

  // true, når spillet ligger sikkert i browseren
  function gem() {
    if (stoppet || !lager) return false;
    const nu = hent(nøgle);
    if (nu !== null && nu !== sidst) { stoppet = true; påStoppet(); return false; }
    const t = JSON.stringify(spil);
    if (!læg(nøgle, t)) return false;
    sidst = t; return true;
  }

  // Er siden åben i to faner, opdages det med det samme og ikke først ved næste tryk
  globalThis.addEventListener?.('storage', e => {
    if (e.key === nøgle && e.newValue !== null && e.newValue !== sidst && !stoppet) { stoppet = true; påStoppet(); }
  });

  return {
    get spil() { return spil; },
    get status() { return status; },   // nyt, fortsat, reddet, defekt, nyere, husker ikke
    get stoppet() { return stoppet; },
    gem,
    gyldig: s => læs(s).spil ?? null,  // bruges på spil, der kommer udefra
    skift(s) { spil = s; return gem(); }
  };
}

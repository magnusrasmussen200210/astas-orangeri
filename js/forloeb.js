// Hvor langt spilleren er. Alt indhold har faste id'er, og spillet husker id'er og aldrig pladsen i en liste.
// Derfor kan dage og trin flyttes, tilføjes og fjernes, uden at nogens spil går i stykker.
//
// Planen er spillets indhold i rækkefølge: [{id:'garage', trin:[{id:'navn'}, {id:'dosis'}]}, ...]
// Id'er må kun bruge a-z, 0-9 og bindestreg. Et id, der har været ude hos spillere, må aldrig ændres eller bruges til noget andet.

export const FORMAT = 1;
export const nytSpil = () => ({ v: FORMAT, start: new Date().toISOString(), klaret: {}, dage: {}, egne: {} });
// klaret: {'garage/dosis': {svar, ok}}   dage: {garage: tidspunkt}   egne: spillerens egne ting, fx firmaets navn

const objekt = o => o !== null && typeof o === 'object' && !Array.isArray(o);
export function rens(s) {
  if (!objekt(s)) return null;
  for (const felt of ['klaret', 'dage', 'egne']) if (s[felt] === undefined) s[felt] = {}; else if (!objekt(s[felt])) return null;
  if (Object.values(s.klaret).some(k => !objekt(k))) return null;
  return s;
}

const har = (o, k) => Object.hasOwn(o, k);

// Det første trin, der mangler. null, når alt er klaret.
// En dag, der er gjort færdig, åbner ikke igen, selv om der senere kommer et nyt trin i den.
export function sted(spil, plan) {
  for (const dag of plan) {
    if (har(spil.dage, dag.id)) continue;
    const nr = dag.trin.findIndex(t => !har(spil.klaret, `${dag.id}/${t.id}`));
    if (nr >= 0) return { dag, trin: dag.trin[nr], nr, id: `${dag.id}/${dag.trin[nr].id}` };
    return { dag, trin: null, nr: dag.trin.length, id: `${dag.id}/slut` }; // alle trin er klaret, men dagen er ikke afsluttet
  }
  return null;
}

// ok er true eller false, når trinnet har et rigtigt svar, og ellers udeladt. Første svar tæller.
export function klar(spil, id, { svar = null, ok } = {}) {
  if (!har(spil.klaret, id)) spil.klaret[id] = { svar, ...(typeof ok === 'boolean' ? { ok } : {}) };
}
export function dagKlar(spil, dagId) { spil.dage[dagId] ??= new Date().toISOString(); }

export const tomt = spil => !Object.keys(spil.klaret).length && !Object.keys(spil.dage).length;

// Tallene til målingen. sted er det trin, spilleren står ved nu
export function tal(spil, plan) {
  const svar = Object.values(spil.klaret).filter(k => typeof k.ok === 'boolean');
  return { dage: Object.keys(spil.dage).length, opg: svar.length, ok: svar.filter(k => k.ok).length, sted: sted(spil, plan)?.id ?? 'alt/klaret' };
}

// Bruges af testen: fejl i id'er, og id'er, der har været ude hos spillere, men mangler nu
export function tjekPlan(plan, udgivne = []) {
  const fejl = [], set = new Set(), god = id => /^[a-z0-9][a-z0-9-]{0,39}$/.test(id);
  for (const dag of plan) {
    if (!god(dag.id)) fejl.push(`ugyldigt id: ${dag.id}`);
    if (set.has(dag.id)) fejl.push(`dagen findes to gange: ${dag.id}`);
    set.add(dag.id);
    for (const t of dag.trin) {
      const id = `${dag.id}/${t.id}`;
      if (!god(t.id) || t.id === 'slut') fejl.push(`ugyldigt id: ${id}`);
      if (set.has(id)) fejl.push(`trinnet findes to gange: ${id}`);
      set.add(id);
    }
  }
  for (const id of udgivne) if (!set.has(id)) fejl.push(`har været udgivet, men mangler: ${id}`);
  return fejl;
}

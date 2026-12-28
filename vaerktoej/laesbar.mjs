// Skriver spillets tekst ud, så den kan læses og kontrolleres: node vaerktoej/laesbar.mjs
import {writeFileSync} from 'node:fs'; import {DAGE} from '../js/indhold/plan.js'; import {KILDER} from '../js/indhold/kilder.js';
let ud = '# Første bane, ord for ord\n\nLavet af `vaerktoej/laesbar.mjs` ud fra `js/indhold/`. **Ret ikke her.** Det rigtige svar står først her, men blandes i spillet. Teksten er ikke fagligt kontrolleret endnu.\n';
const FACIT = {op: 'rykker ud mod højre', ens: 'bliver stående', ned: 'rykker ind mod venstre', 'ens-eller-op': 'bliver stående eller rykker lidt mod højre'};
DAGE.forEach((d, i) => {
  ud += `\n## Dag ${i + 1}: ${d.titel}\n`;
  for (const t of d.trin) {
    ud += `\n### [${d.id}/${t.id}] ${t.titel ?? ({tale: 'Asta', vaekst: 'Orangeriet vokser', slut: 'Slut'})[t.type]}\n`;
    if (t.under) ud += `*${t.under}*\n\n`; ud += `${t.tekst}\n`; if (t.opgave) ud += `\n${t.opgave}\n`;
    for (const [a, b] of t.data ?? []) ud += `- ${a}: ${b}\n`; for (const s of t.steder ?? []) ud += `- ${s[1]}\n`;
    if (t.valg) ud += '\n' + t.valg.map(v => `- ${v[0] === t.rigtig ? '**Rigtigt:** ' : 'Forkert: '}${v[1]}`).join('\n') + '\n';
    if (t.facit) ud += `\n**Facit:** Højre side ${FACIT[t.facit.edv]}. Venstre side ${FACIT[t.facit.esv]}.\n`;
    if (t.svar !== undefined) ud += `\n**Svar:** ${String(t.svar).replace('.', ',')} ${t.enhed}\n`;
    if (t.punkter) ud += '\nTjekliste bagefter:\n' + t.punkter.map(p => `- ${p}`).join('\n') + '\n';
    if (t.hvorfor) ud += `\n**Forklaring:** ${t.hvorfor}\n`; if (t.efter) ud += `\n**Bagefter:** ${t.efter}\n`; if (t.faldgrube) ud += `\n**Pas på:** ${t.faldgrube}\n`; if (t.ekstra) ud += `\n**Ekstra:** ${t.ekstra}\n`;
    if (t.kilder) ud += `\nKilder: ${t.kilder.map(k => `[${KILDER[k][0]}](${KILDER[k][1]})`).join(', ')}\n`;
  }
});
writeFileSync(new URL('../start/02-foerste-bane.md', import.meta.url), ud);

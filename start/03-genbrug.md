# Hvad der allerede ligger klar

Alt er kopieret fra Medicinfirmaet (udkast-30, 28/12-2026), som selv har verdenen fra Min Praksis. Navnene i browserens lager er skiftet til `astas-orangeri`.

## Stil og 3D
| Fil | Hvad |
|---|---|
| `css/spil.css` | Farver, kort, knapper, skilte, domme, felter og vinduer. Skrifttypen Baloo 2 ligger i `css/skrift/` |
| `js/univers/kit.js` | Materialer og former. `k.box`, `k.cyl`, `k.ball`, `k.lathe` (god til glas), `k.tube` (god til rør), `k.text`. `k.bake(gruppe)` samler faste dele, så det kører på en telefon |
| `js/univers/scene.js` | Lys, himmel, kamera og fingre. Kælder og kropsture er taget ud. `villa.scene`, `villa.hvert` (kaldes ved hvert billede), `villa.nySyn(udsyn)`, `villa.daek(bund, højre, top)`, `villa.aften(true)` |
| `js/univers/villa.js`, `garage.js`, `haveliv.js`, `vejr.js` | Lægehuset, garagen, græs, sommerfugle og vejr |
| `js/univers/folk.js`, `figurer.js` | Personer, der taler, går og viser humør. `asta` og `svend` findes. `vibeke` er ny og ikke set i spillet endnu |
| `js/univers/hjerte.js` | Hjertet set udefra |
| `js/univers/gnister.js`, `lyd.js` | Stjerner og støv, og alle lyde |

Materialer i `kit.js`, der passer til orangeriet: `trim` (hvidmalet træ), `brick`, `wood`, `woodD`, `brass`, `glass`, `leaf`, `leaf2`, `granite`. Kobber findes ikke: lav det som messing med farven `#b8693d`. Klart glas er lavet i garagens kolber.

## Spillets rygrad
| Fil | Hvad |
|---|---|
| `js/gem.js`, `js/forloeb.js` | Gemt spil med formatnummer og kopi, og hvor langt man er. Egne ting, fx punkter, der skal øves igen, lægges i `spil.egne` |
| `js/feedback.js`, `js/skaermbillede.js` | Fejlknap med to lister: "Jeg er fagligt uenig" og "Noget virker ikke". Uden server: giv den en `send`, der gemmer beskeden i browseren, og ret teksterne i `tak`, så de er sande |
| `js/fortsaet.js`, `js/sti.js` | "Dit spil": begynd forfra og personligt link. Brug `server: false` indtil videre |
| `js/svar.js` | Bedømmer skrevne ord med én tastefejl. Bruges ikke i første bane |

Målingen af, hvor meget spillet bliver spillet, er ikke taget med. Den kræver samtykke og en server.

## Regler fra de to andre spil, der har kostet tid at lære
- Se bort fra tryk på knapper i 0,45 sekund efter et skærmskift. Ellers rammer et dobbelttryk næste skærm.
- Hent js og css med udgavens nummer, når spillet udgives, og lad siden selv være `no-store`. Ellers viser iPhones en gammel udgave.
- Safari kan slette gemte spil efter 7 dages brug uden besøg. Det personlige link skal derfor med, før andre end testere spiller.
- Vis en ny figur til en, der ikke har fået forklaringen. Kan personen ikke sige, hvad der er ændret, er forskellen for lille.
- Personer, der går på stedet, ser let ud, som om de går baglæns. Tjek flere billeder i træk.

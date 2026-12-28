# Hjertets tal, sammenhænge og kilder

**Status 28/12-2026: skrevet ud fra kilderne nedenfor, men IKKE kontrolleret af andre.** Regnestykkerne er efterregnet af `node --test`. Ingen fagperson har set det. Siderne er slået op på nettet som uddrag, så læs selve kilden ved kontrollen.

Reglerne ligger som ren matematik i `js/fysiologi/hjerte.js`. Se dem tegnet i `kurver.html`.

## De fem tilstande
| | Fyldt (EDV) | Tilbage (ESV) | Slagvolumen | Når frem | EF | Blodtryk | Minutvolumen frem |
|---|---|---|---|---|---|---|---|
| Rask | 125 mL | 50 mL | 75 mL | 75 mL | 60 % | 120/80 | 4,8 L |
| Mere fyldning alene | 150 | 50 | 100 | 100 | 67 % | holdt fast | 6,4 L |
| Højere tryk i aorta alene | 125 | 60 | 65 | 65 | 52 % | 150/100 | 4,2 L |
| Mere kraft alene | 125 | 40 | 85 | 85 | 68 % | holdt fast | 5,4 L |
| Utæt aortaklap, 40 % | 190 | 65 | 125 | 75 | 66 % | 160/55 | 4,8 L |

Puls 64 i alle. Middeltryk efter tommelfingerreglen nederste tryk + 1/3 af pulstrykket: 93 hos rask og 90 ved utæt klap. Reglen gælder kun ved rolig puls.

## Sammenhængene
1. Slagvolumen = EDV − ESV. EF = slagvolumen / EDV. Minutvolumen = slagvolumen × puls.
2. ESV = 10 + tryk i aorta ved slutningen af tømningen / kraft. Rask: 10 + 100 / 2,5 = 50. Det er den øverste linje (ESPVR), som løkken ikke kan komme over.
3. **Én ting ad gangen:** Når fyldningen ændres alene, står ESV stille. Når trykket ændres alene, står EDV stille. I kroppen følger de hinanden lidt, og det siger teksten.
4. **Utæt klap** er en anden tilstand: år senere, hvor hjertet er vokset og stadig følger med. Slagvolumen = 75 / (1 − lækagen). ESV stiger kun lidt. Ingen sider er lodrette, for rumfanget vokser, også når kammeret spænder og slapper af.
5. Aortaklappen åbner, når trykket i kammeret når det nederste tryk i aorta: 80 hos rask, 55 ved utæt klap.

## Hvad kilderne siger, og hvad der er valgt
| Påstand | Kilde |
|---|---|
| EDV omkring 130 mL, slagvolumen 70–80, rest 50–60. Fasernes rækkefølge. Forkamrene giver 20–30 % af fyldningen | [OpenStax 19.3](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle) |
| Minutvolumen = puls × slagvolumen, 4–8 L i hvile. EF 55–70 %. Frank-Starling. Sympatikus øger kraften og giver mindre rest | [OpenStax 19.4](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology) |
| Løkkens fire hjørner, bredden er slagvolumen, arealet er arbejdet | [Klabunde, løkken](https://cvphysiology.com/cardiac-function/cf024) |
| Fyldning alene: 75 → 100 mL og EF 60 → 67 % med uændret ESV. Modtryk øger ESV. Kraft sænker ESV | [Klabunde, ændringer](https://cvphysiology.com/cardiac-function/cf025) |
| Efter et højere modtryk stiger fyldningen bagefter og henter noget af slagvolumen | [Klabunde, samspil](https://cvphysiology.com/cardiac-function/cf026) |
| Utæt aortaklap: ingen ægte isovolumetriske faser, EDV op, ESV kun lidt op, før hjertet svigter | [Klabunde, utæt aortaklap](https://cvphysiology.com/heart-disease/hd009d) |
| Samlet slagvolumen = det, der når frem, + tilbageløb. Højt øverste og lavt nederste tryk. Mislyd i diastolen, 3. mellemrum ved venstre brystbenskant. Brystsmerter ved lavere drivtryk til hjertets kar. Svær lækage: mindst 50 % eller 60 mL | [StatPearls](https://www.ncbi.nlm.nih.gov/books/NBK555944/) |
| Pulstryk omkring 40. Vokser med slagvolumen | [StatPearls, pulstryk](https://www.ncbi.nlm.nih.gov/books/NBK482408/) |
| Hjertebanken, mislydens klang, følgerne på sigt | [MSD Manual](https://www.msdmanuals.com/professional/cardiovascular-disorders/valvular-disorders/aortic-regurgitation) |
| Snæver aortaklap og utæt mitralklap giver mislyd i systolen | [MSD, mislyde](https://www.msdmanuals.com/professional/multimedia/table/etiology-of-murmurs-by-timing) |
| Trykket i venstre kammer: højst 90–140, efter fyldning 5–12 mmHg | [Merck Manual, tabel](https://www.merckmanuals.com/en-ca/professional/multimedia/table/normal-pressures-in-the-heart-and-great-vessels) |
| Hjertets kar får mest blod i diastolen, drevet af trykket i aorta | [University of Minnesota](https://www.vhlab.umn.edu/atlas/physiology-tutorial/coronary-circulation.shtml) |

**Valgt af os og ikke hentet i en kilde:** Vibekes tal (190/65, 40 %, 160/55 og 12 mmHg), 100 mmHg ved slutningen af tømningen, V0 = 10 mL, fasernes længde (0,05, 0,26, 0,08 og 0,10 s), kurvernes nøjagtige bløde form, og hvordan tilbageløbet fordeler sig: 12 % mens kammeret spænder, 26 % mens det slapper af, resten under fyldningen.

## Se især efter ved kontrollen
- Er Vibekes tal troværdige sammen? Lækagen på 40 % er under grænsen for svær, men blodtrykket er tydeligt påvirket.
- Er det klart nok, at den utætte klap viser et hjerte, der har vænnet sig til det over år, og ikke en pludselig skade?
- Den utætte klap har samme puls og kraft som det raske hjerte. Er forenklingen i orden?
- "Mere kraft": sympatikus øger også pulsen. Det siger spillet ikke.
- Alle forkerte svar: Kan et af dem forsvares? Mangler der noget i en forklaring, som en censor ville spørge om?
- Modellens 3D: Passer klapper, strømretning og tidspunkter med kurven?

Slå hver påstand op i en lærebog eller tilsvarende. Skriv dato, fund og rettelser her bagefter. En rettelse skal også kontrolleres.

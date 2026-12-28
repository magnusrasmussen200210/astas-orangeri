# Opgaven: byg første bane

Læs `AGENTS.md` først. Byg derefter dag 1 og dag 2, så de kan spilles fra start til slut på en iPhone **senest 30. december 2026**. Dag 1 alene er bedre end to halve dage. Byg i rækkefølgen herunder, og commit efter hvert punkt.

## 1. Orangeriet
Et orangeri af glas og hvidmalet træ på en lav murstenssokkel, bygget ind i den have, der allerede står i `js/univers/scene.js`. Forslag til plads: til venstre for lægehuset, på linje med garagen på den anden side. Indeni: ét langt bord med træplade som garagens, fliser på gulvet, en smal vandrende, potter, et citrontræ og messinglamper. Fra start er det støvet og stille. `js/start.js` viser, hvordan scenen, Asta og et kort sættes op, og skal erstattes af spillets egen fil.

Kameraet skal kunne: vise orangeriet udefra, gå ind gennem døren og gå tæt på bordet. Mønstret findes allerede som `INDE`, `BORD` og `NAER` i scenen.

## 2. Hjertet på bordet
En model af venstre hjertekammer i glas og kobber på en træsokkel, skåret op, så man ser ind. Den skal have:
- venstre forkammer, mitralklap, kammer, aortaklap og begyndelsen af aorta
- væske i kammeret, der stiger og falder med `V`, og kammervæggen, der trækker sig sammen
- klapper, der åbner og lukker efter `mitralAaben` og `aortaAaben`
- små prikker i strømmens retning, og en tydelig stråle **tilbage** gennem aortaklappen, når `tilbageloeb` er sand
- fire messingskruer: fyldning, tryk i aorta, kraft og aortaklap. Kun den, der er i brug, kan drejes
- en lille trykmåler på aorta

Kald `slag(tilstand(skruer))` fra `js/fysiologi/hjerte.js`, og brug den samme række punkter til model, kurve og lyd i samme øjeblik. Vis slaget i langsom gengivelse (omkring 3 sekunder pr. slag), når spilleren skal følge det, og skriv det på skærmen.
`js/univers/hjerte.js` er Medicinfirmaets hjerte set udefra. Brug dets farver og overflade som forbillede, men det har ingen klapper indeni.

## 3. Kurven
Tryk-rumfang-løkken som SVG på kortet, i samme udtryk som `kurver.html`: ny tilstand rød, den raske stiplet bagved, prikken følger slaget.
- **Træk:** to lodrette greb, ét for hver side af løkken, mindst 44 px brede. De begynder på den raske løkkes sider. Spilleren trækker, trykker på knappen, og løkken glider derefter hen til facit med spillerens gæt synligt bagved.
- **Bedøm retningen, ikke præcisionen:** `op` = mere end 6 mL mod højre, `ned` = mere end 6 mL mod venstre, `ens` = inden for 6 mL, `ens-eller-op` = alt undtagen `ned`. Sig, hvilken side der var rigtig, og hvilken der ikke var.
- **Tryk på kurven** (`trykkurve`): hele siden kan trykkes, ikke kun stregen.

## 4. Skridtene
Alt indhold ligger i `js/indhold/dag1.js` og `dag2.js`. Byg én visning pr. `type`:

| type | hvad sker der |
|---|---|
| `tale` | En person taler. `data` vises som små skilte |
| `find` | Tryk på stederne i 3D. Hvert sted får sit navneskilt |
| `gaet` | Vælg et svar. Rigtigt eller forkert, og altid `hvorfor`. `skjulSkrue`: vis kurven, men lad ikke modellens skruer røbe svaret |
| `vaek` | Drej nøglen. Modellen går fra stille til levende, og løkken tegnes for første gang |
| `trykkurve` | Tryk på en af de rigtige sider af løkken |
| `regn` | Skriv et tal. Godtag både komma og punktum og alt inden for `tolerance`. Vis altid udregningen bagefter |
| `traek` | Som beskrevet ovenfor. Skruen drejer, og modellen ændrer sig samtidig med kurven |
| `lyt` | Afspil raskt og utæt hjerte, se punkt 5 |
| `papir` | Spilleren tegner på rigtigt papir, trykker på knappen, ser løsningen og krydser `punkter` af |
| `forklar` | Spilleren taler højt og trykker, når det er sagt. Først da vises `punkter`, som krydses ærligt af, og til sidst `faldgrube` og eventuelt `ekstra`. Intet optages |
| `vaekst` | Orangeriet ændrer sig foran spilleren, se `js/indhold/orangeri.js` |
| `slut` | Lampen slukkes, det bliver aften, og dagen er forbi |

Punkter, der ikke blev krydset af, og forkerte svar gemmes, så de kan komme igen en anden dag. Selve repetitionen bygges først senere, men det skal gemmes nu.

## 5. Lyden
Lav den med WebAudio som resten af lydene, uden lydfiler. 1. hjertelyd, når `fase` skifter til `spaend`, og 2. hjertelyd, når den skifter til `slip`. Ved utæt klap begynder en lys, blød susen ved 2. hjertelyd og dør ud gennem diastolen. Vis samtidig en tidslinje med de to lyde og et rødt felt for susen, så opgaven kan løses uden lyd. Feltet må ikke have en tekst, der røber svaret.

## 6. Gemt spil og fejlknap
Filerne ligger klar i `js/`. Brug `PLAN` fra `js/indhold/plan.js` med `js/forloeb.js`. Der er ingen server endnu: beskeder fra fejlknappen gemmes på telefonen, og det personlige link vises ikke. `start/03-genbrug.md` siger hvordan.

## Færdig, når
- [ ] Dag 1 kan spilles fra start til slut med både rigtige og forkerte svar, og derefter dag 2
- [ ] Model, kurve, lyd og tal viser det samme i alle fem tilstande
- [ ] Forskellen på raskt og utæt hjerte kan ses på modellen uden at læse teksten
- [ ] Genindlæsning midt i en dag fortsætter samme sted
- [ ] Skærmbilleder er holdt op mod `referencer/`, og det ligner samme spil
- [ ] Det kører roligt på en telefon. Startpunktet bruger cirka 240 tegnekald, så hold orangeriet under 150 ekstra, og skjul det udenfor, når man er indenfor
- [ ] `node --test` består
- [ ] Magnus har fået et link, der kan åbnes på iPhone på samme wi-fi: `python3 vaerktoej/server.py --telefon`

Slut med et kort svar til Magnus: hvad der kan prøves, hvad der ikke er prøvet, og ét forslag til næste skridt.

## Byg ikke endnu
Flere organer, butik, penge, konto, server, udgivelse, lydoptagelse og repetition.

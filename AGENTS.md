# Astas Orangeri

Gratis dansk læringsspil i medicinsk fysiologi, bygget op om den mundtlige eksamen i 4. semester på Aarhus Universitet. Ejer: Magnus. Skriv dansk til Magnus: kort, uden kodesprog og med én anbefaling.

**Status 28. december 2026:** Startpunktet kører: haven, huset, garagen, Asta, kort, knapper og lyd. Hjertets tal og al tekst til dag 1 og 2 er skrevet. **Orangeriet, modellen på bordet og selve spillet er ikke bygget.** Teksten er ikke fagligt kontrolleret. Intet er prøvet på en rigtig telefon. Ret denne linje, når det ændrer sig.

## Læs først
1. `OPGAVE.md`: det, der skal bygges nu, og hvornår det er færdigt
2. `start/01-spillet.md`: hvad spillet er, og hvad der er besluttet
3. `start/02-foerste-bane.md`: dag 1 og 2, ord for ord
4. `start/03-genbrug.md`: hvad de færdige filer kan
5. `viden/hjerte.md`: tallene, sammenhængene og kilderne

## Stilen skal være den samme
Spillet er tredje del af ét univers. En spiller fra Min Praksis eller Medicinfirmaet skal føle sig hjemme med det samme.
- **Hold alt nyt op mod billederne i `referencer/`**, før du siger, at det er færdigt. Læg dit eget skærmbillede ved siden af i samme størrelse (390×780), og ret forskellene i farve, lys, form og afstand.
- Brug de farver, knapper, kort og den skrifttype, der ligger i `css/spil.css`. Lav ikke en ny palet, nye skygger eller en ny skrifttype.
- Byg 3D med `Kit` i `js/univers/kit.js` og dens materialer: runde kanter, varme farver, messing, træ, tegl. Lyset og kameraet i `js/univers/scene.js` skal blive, som de er.
- Personer laves med `js/univers/folk.js` og `figurer.js`. Lyde findes i `js/univers/lyd.js`.

## Faste regler
- **Tal kommer kun fra `js/fysiologi/hjerte.js`.** 3D, kurver, lyd og svar skal vise det samme. Skriv aldrig et tal ind et andet sted.
- **Tekst kommer kun fra `js/indhold/`.** Ret den ikke for at få den til at passe på skærmen. Er noget forkert eller for langt, så sig det til Magnus.
- **Fagtekst** skal have en kilde og være kontrolleret af en anden end den, der skrev den, før spillere ser den. Det gælder også forkerte svar og det, man ser i 3D.
- **Eksamensopgaver og andres noter** må aldrig ind i repoet, heller ikke omskrevet tæt på originalen. Skriv egne personer og tal.
- **Repoet er offentligt.** Ingen adgangskoder, nøgler, mailadresser eller oplysninger om rigtige personer.
- **Id'er** på dage, trin og svar ændres aldrig, når nogen har spillet. Gemte spil må aldrig gå tabt. Brug aldrig `localStorage.clear()`: de tre spil kan komme til at dele adresse. Alle vores navne begynder med `astas-orangeri`.
- **Rør ikke** repoerne `browser-game` og `medicinfirmaet`, siden learn.magnusrasmussen.dk eller deres lagre.
- **Udgiv intet** uden Magnus' ja. Arbejd på en gren, og commit små, færdige skridt med dansk tekst.
- Almindelig HTML, CSS og JavaScript med three.js. Intet byggetrin, ingen pakker, ingen betalte tjenester.

## Skærme og læring
- Ét skridt ad gangen. Én ting ændrer sig ad gangen, og forskellen skal være stor, tydelig og have et tal.
- Figuren og teksten før et spørgsmål må ikke røbe svaret. Bland svarmulighederne.
- Forklar altid hvorfor, også efter et rigtigt svar. Et forkert svar koster aldrig noget.
- Ingen dagsrækker, tidspres, ranglister eller notifikationer. En dag slutter tydeligt.
- Trykflader på mindst 44 px. Respektér "reducér bevægelse". Alt, der høres, skal også kunne ses.

## Test
- `node --test` prøver tal, tekst, id'er og gemt spil. Skal bestå før hver commit.
- `kurver.html` viser alle hjertets tilstande. Spillets kurver skal se sådan ud.
- `node vaerktoej/laesbar.mjs` skriver `start/02-foerste-bane.md` igen, hvis teksten er ændret.
- Se det ændrede på et billede i 390×780, 320×568 og på en computer. Sig ærligt, hvad der ikke er prøvet.

// Hvordan orangeriet vokser. Holdt for sig selv, fordi det er et FORSLAG, der let kan ændres. Intet andet må afhænge af det.
// Hver model har tre stande: 'stille' (mat glas, støv, irret kobber), 'klar' (rent glas, blankt kobber, den bevæger sig)
// og 'blomst' (planterne omkring den springer ud). 'blomst' kræver, at man husker stoffet en ANDEN dag. Intet går i stykker, hvis man holder pause.
export const VAEKST = [
  {id: 'hjerte-klart', efter: 'hjertet-vaagner', ser: 'Hjertet på bordet bliver klart og slår. Vand løber i renden, og de første lamper tændes.'},
  {id: 'aorta-roer', efter: 'utaet-klap', ser: 'Et glasrør vokser fra hjertet mod nabobordet, hvor kredsløbet kommer til at stå.'},
];
export const BLOMST = {hjerte: {husk: ['hjertet-vaagner', 'utaet-klap'], ser: 'Citrontræet bag hjertet blomstrer.'}};

// Dag 1, ord for ord. IKKE fagligt kontrolleret endnu, se viden/hjerte.md.
// Id'er må aldrig ændres, når spillere har set dem. Det rigtige svar står altid først her og blandes på skærmen.
// Alle tal kommer fra js/fysiologi/hjerte.js. test/indhold.test.mjs holder tekst og model op mod hinanden.
export const DAG1 = {
  id: 'hjertet-vaagner', titel: 'Hjertet vågner', trin: [
    {id: 'ankomst', type: 'tale', hvem: 'asta', scene: 'orangeri', tekst: '“Kom ind. Da jeg havde lægehuset, byggede jeg modeller her, så folk kunne se, hvad der foregik i dem. Nu står det hele stille. Skal vi vække hjertet?”', knap: 'Gå hen til bordet'},
    {id: 'klapper', type: 'find', scene: 'hjerte', titel: 'Venstre hjertekammer', tekst: 'Blodet kommer ind fra venstre forkammer og sendes ud i aorta. To klapper sørger for, at det kun løber den vej.', opgave: 'Tryk på de to klapper.',
      steder: [['mitral', 'Mitralklappen: fra forkammer til kammer'], ['aorta', 'Aortaklappen: fra kammer til aorta']], kilder: ['ox-cyklus']},
    {id: 'aabner', type: 'gaet', titel: 'Kammeret er fyldt og spænder', tekst: 'Mitralklappen er lige lukket. Hvad skal der til, før aortaklappen åbner?',
      valg: [['tryk', 'Trykket i kammeret skal blive højere end i aorta'], ['mindre', 'Kammeret skal først blive mindre og presse blodet'], ['forkammer', 'Forkammeret skal trække sig sammen en gang til']], rigtig: 'tryk',
      hvorfor: 'En klap åbner, når trykket bag den er højest. Indtil da er begge klapper lukket. Trykket stiger, men rumfanget er det samme.', kilder: ['ox-cyklus', 'kl-loekke']},
    {id: 'foerste-slag', type: 'vaek', scene: 'hjerte', kurve: 'loekke', titel: 'Drej nøglen', tekst: 'Følg prikken gennem ét slag. Vandret er rumfanget, lodret er trykket.', efter: 'Løkken løber mod uret: kammeret fyldes, spænder, tømmes og slapper af.', kilder: ['kl-loekke']},
    {id: 'lodret', type: 'trykkurve', kurve: 'loekke', titel: 'Find det på kurven', tekst: 'Tryk på en side af løkken, hvor begge klapper er lukket.', rigtige: ['spaend', 'slip'],
      hvorfor: 'De to lodrette sider. Når begge klapper er lukket, kan rumfanget ikke ændre sig, kun trykket.', kilder: ['kl-loekke']},
    {id: 'slagvolumen', type: 'regn', kurve: 'loekke', titel: 'Hvor meget sendes ud?', tekst: 'Aflæs løkken: Kammeret går fra 125 mL til 50 mL. Hvad er slagvolumen?', svar: 75, tolerance: 0, enhed: 'mL', hvorfor: '125 − 50 = 75 mL. Det er løkkens bredde.', kilder: ['kl-loekke', 'kl-aendring']},
    {id: 'uddrivning', type: 'regn', titel: 'Hvor stor en del?', tekst: 'Hvor mange procent af de 125 mL blev sendt ud?', svar: 60, tolerance: 1, enhed: '%', hvorfor: '75 / 125 = 0,60. Det er uddrivningsfraktionen, EF.', kilder: ['kl-aendring']},
    {id: 'minut', type: 'regn', titel: 'Og på et minut?', tekst: 'Hjertet slår 64 gange i minuttet. Hvad er minutvolumen?', svar: 4.8, tolerance: .1, enhed: 'L/min', hvorfor: '75 mL × 64 = 4800 mL, altså 4,8 L pr. minut.', kilder: ['ox-pumpe']},
    {id: 'fyldning', type: 'traek', scene: 'hjerte', skrue: {edv: 150}, titel: 'Skru op for fyldningen', tekst: 'Vi fylder 150 mL i. Trykket i aorta og hjertets kraft holder vi fast. Træk løkkens sider derhen, hvor du tror, de ender.',
      facit: {edv: 'op', esv: 'ens'}, knap: 'Skru', hvorfor: 'Kammeret tømmer sig ned til det samme som før, så slagvolumen vokser fra 75 til 100 mL. Fibrene er strakt mere og trækker kraftigere. Det er Frank-Starling.', kilder: ['kl-aendring', 'ox-pumpe']},
    {id: 'modtryk', type: 'traek', scene: 'hjerte', skrue: {tryk: 125}, titel: 'Skru op for trykket i aorta', tekst: 'Nu skal kammeret presse mod et højere tryk. Fyldning og kraft holder vi fast. Hvor ender siderne?',
      facit: {edv: 'ens', esv: 'op'}, knap: 'Skru', hvorfor: 'Klappen lukker tidligere, og der bliver mere blod tilbage: 60 mL i stedet for 50. Slagvolumen falder til 65 mL. I kroppen vil fyldningen bagefter stige lidt og hente noget af det igen.', kilder: ['kl-aendring', 'kl-samspil']},
    {id: 'skjult', type: 'gaet', scene: 'hjerte', skrue: {kraft: 100 / 30}, skjulSkrue: true, kurve: 'loekke', titel: 'Asta har drejet på en skrue', tekst: 'Højre side står stille på 125 mL. Venstre side er rykket fra 50 til 40 mL. Hvilken skrue var det?',
      valg: [['kraft', 'Hjertets kraft er skruet op'], ['fyldning', 'Fyldningen er skruet op'], ['modtryk', 'Trykket i aorta er skruet op']], rigtig: 'kraft',
      hvorfor: 'Et stærkere slag tømmer kammeret mere ved samme fyldning og samme tryk. Det kaldes øget kontraktilitet, og sympatikus gør netop det.', kilder: ['kl-aendring', 'ox-pumpe']},
    {id: 'papir', type: 'papir', titel: 'Tegn den på papir', tekst: 'Tegn løkken uden at kigge. Sæt navne på akserne, og skriv, hvor klapperne åbner og lukker.', knap: 'Vis løkken',
      punkter: ['Rumfang vandret og tryk lodret', 'To lodrette sider, hvor begge klapper er lukket', 'Mitralklappen lukker nederst til højre og åbner nederst til venstre', 'Aortaklappen åbner på højre side og lukker øverst til venstre'], kilder: ['kl-loekke']},
    {id: 'forklar', type: 'forklar', titel: 'Forklar det højt', tekst: 'Forklar, hvorfor mere fyldning gør slagvolumen større, mens et højere tryk i aorta gør det mindre. Tal, som om en censor sidder overfor.', knap: 'Jeg har sagt det',
      punkter: ['Mere fyldning strækker fibrene, så de trækker kraftigere', 'Kammeret tømmes ned til samme rumfang, når tryk og kraft er uændret', 'Mod et højere tryk lukker aortaklappen, mens der er mere blod tilbage'],
      faldgrube: 'Mere fyldning er ikke øget kontraktilitet. Kontraktilitet er mere kraft ved den samme fyldning.', kilder: ['kl-aendring']},
    {id: 'vaekst', type: 'vaekst', trin: 'hjerte-klart', tekst: 'Pumpen løber. For første gang i mange år er der vand i orangeriet.'},
    {id: 'slut', type: 'slut', hvem: 'asta', tekst: '“Godt gået. I morgen kommer Vibeke. Hun kan høre sit eget hjerte, når hun ligger i sengen.”', knap: 'Sluk lampen'},
  ]};

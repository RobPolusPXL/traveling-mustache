// Reis: costa-rica-september-2025. Zie data/README.md
export default {
  title: "Twee weken Costa Rica: van de Stille Oceaan naar de Caraïben",
  countries: ["costa-rica"],
  period: "4 – 19 september 2025",
  nights: 14,
  with: "Joke",
  tagline: "Met de huurauto van kust naar kust, langs nevelwoud, watervallen en de vulkaan Arenal.",
  cover: { src: "images/costa-rica/cocles-zonsopgang.webp", alt: "Zonsopgang op Playa Cocles" },
  intro:
    "Veertien nachten Costa Rica met een huurauto. We begonnen aan de Stille Oceaan bij Manuel Antonio, reden de bergen in naar Monteverde, bleven vier nachten bij de vulkaan Arenal in La Fortuna en sloten af aan de Caraïbische kust.",
  route: ["Frankfurt", "San José", "Manuel Antonio", "Monteverde", "La Fortuna", "Playa Cocles", "San José", "Frankfurt"],
  indeling: [1, [2, 3], [4, 5], [6, 7], [8, 9], [10, 11], [12, 13]],
  days: [
    {
      title: "Naar Costa Rica", date: "4 – 5 september",
      text: [
        "We vlogen met Lufthansa vanuit Frankfurt naar San José, een vlucht van ongeveer twaalf uur, en haalden er de huurauto op.",
        "De dag erna hingen we al in een hangmat tussen de palmen, met zicht op zee.",
      ],
      photos: [{ src: "images/costa-rica/hangmat-zeezicht.webp", alt: "In de hangmat met zicht op zee tussen de palmen" }],
    },
    {
      title: "Apen en stranden in Manuel Antonio", date: "6 september",
      places: ["nationaal-park-manuel-antonio"],
      text: [
        "Rond half acht stonden we aan de ingang van Nationaal Park Manuel Antonio. Over het plankenpad liepen we door het bos naar het strand, en van daar langs trappen en uitkijkpunten verder.",
        "De kapucijnaapjes deden alsof de zitbanken van hen waren. We zagen ook een hert en een brulaap. Tussendoor gingen we de zee in, Rob met zijn snorkelmasker op.",
      ],
      tips: ["Het park is op dinsdag gesloten en tickets koop je alleen online."],
      photos: [
        { src: "images/costa-rica/manuel-antonio-bord-aan-het-strand.webp", alt: "Het bord van Manuel Antonio aan het strand" },
        { src: "images/costa-rica/manuel-antonio-apen-op-de-bank.webp", alt: "Kapucijnaapjes op een zitbank" },
        { src: "images/costa-rica/manuel-antonio-uitzicht-kust.webp", alt: "Uitzicht op de kust van Manuel Antonio" },
        { src: "images/costa-rica/manuel-antonio-rob-met-snorkel.webp", alt: "Rob komt uit de zee met zijn snorkelmasker" },
      ],
    },
    {
      title: "Een walvis voor de kust", date: "7 september",
      places: ["walvissen-spotten-bij-manuel-antonio"],
      text: [
        "In de voormiddag gingen we met de boot de zee op, langs de landtongen en rotseilandjes van Manuel Antonio. En ja: er kwam een walvis boven.",
        "Daarna reden we de bergen in, naar Monteverde.",
      ],
      photos: [
        { src: "images/costa-rica/walvis-boven-water.webp", alt: "De rug van een walvis boven water" },
        { src: "images/costa-rica/klif-vanaf-de-boot.webp", alt: "Een rotseiland voor de kust" },
      ],
    },
    {
      title: "Wandelen in het nevelwoud", date: "8 september",
      places: ["nevelwoud-van-monteverde"],
      text: [
        "Om acht uur begonnen we aan de paden van het Monteverde Cloud Forest Reserve. Langs de kant was een neusbeer aan het graven, en even later liepen we over de rode hangbrug tussen de boomkruinen.",
        "Via het uitkijkpunt La Ventana en de waterval kwamen we rond de middag bij de kolibries uit.",
      ],
      photos: [
        { src: "images/costa-rica/nevelwoud-rode-brug.webp", alt: "De rode hangbrug in het nevelwoud" },
        { src: "images/costa-rica/nevelwoud-la-ventana.webp", alt: "Uitzicht vanaf La Ventana" },
        { src: "images/costa-rica/kolibrie-violet.webp", alt: "Een kolibrie bij de voederplaats" },
      ],
    },
    {
      title: "Vliegen als Superman", date: "9 september",
      places: ["ziplinen-in-monteverde-extremo-park"],
      text: ["Een voormiddag ziplinen in Monteverde Extremo Park: eerst tussen de bomen, daarna hoog over het dal en door een tunnel. Op het gebouw van het park zat een ara toe te kijken."],
      photos: [
        { src: "images/costa-rica/extremo-kabel-over-het-dal.webp", alt: "De kabels over het dal" },
        { src: "images/costa-rica/extremo-platform.webp", alt: "Op een platform tussen de bomen" },
        { src: "images/costa-rica/extremo-ara.webp", alt: "Een ara op het gebouw" },
      ],
    },
    {
      title: "Koffie, chocolade en een touw in de rivier", date: "10 september",
      places: ["koffie-en-chocoladetour-in-monteverde", "waterval-van-la-fortuna"],
      text: [
        "In de voormiddag volgden we de koffie- en chocoladetour van Don Juan in Santa Elena. We zagen hoe cacaobonen chocolade worden en hoe koffie gedroogd wordt.",
        "Daarna reden we langs het meer van Arenal naar La Fortuna. Op het einde van de dag slingerde Rob bij El Salto nog aan het touw de rivier in.",
      ],
      photos: [
        { src: "images/costa-rica/cacaovrucht.webp", alt: "Een opengesneden cacaovrucht" },
        { src: "images/costa-rica/koffiebonen-drogen.webp", alt: "Drogende koffiebonen met een hart erin" },
        { src: "images/costa-rica/meer-van-arenal.webp", alt: "Het meer van Arenal met de vulkaan erachter" },
      ],
    },
    {
      title: "Zwemmen onder de waterval", date: "11 september",
      places: ["waterval-van-la-fortuna"],
      text: ["Meer dan 500 treden naar beneden, een duik onder de waterval van La Fortuna, en dan diezelfde treden weer omhoog."],
      photos: [
        { src: "images/costa-rica/fortuna-waterval.webp", alt: "De waterval van La Fortuna" },
        { src: "images/costa-rica/fortuna-joke-in-het-water.webp", alt: "Joke zwemt voor de waterval" },
      ],
    },
    {
      title: "Hangbruggen en de vulkaan", date: "12 september",
      places: ["hangbruggen-van-mistico"],
      text: [
        "Rond acht uur waren we bij de hangbruggen van Místico. Na ruim twee uur tussen de boomkruinen kregen we de vulkaan Arenal te zien, met de top vrij.",
        "In de namiddag stond hij er nog altijd, deze keer aan het einde van de weg.",
      ],
      photos: [
        { src: "images/costa-rica/mistico-hangbrug.webp", alt: "Een hangbrug van Místico" },
        { src: "images/costa-rica/arenal-vulkaan.webp", alt: "De vulkaan Arenal boven het regenwoud" },
        { src: "images/costa-rica/arenal-vanaf-de-weg.webp", alt: "Arenal vanaf de weg" },
      ],
    },
    {
      title: "Een dag in de warme rivier", date: "13 september",
      places: ["warmwaterbronnen-van-tabacon"],
      text: ["Een hele dag Tabacón: van bad naar bad, nacho's aan de bar en weer het water in. We bleven tot het donker werd."],
      photos: [
        { src: "images/costa-rica/tabacon-bad-met-waterval.webp", alt: "De warme rivier van Tabacón" },
        { src: "images/costa-rica/tabacon-nachos.webp", alt: "Een bord nacho's" },
        { src: "images/costa-rica/tabacon-rob-in-de-rivier.webp", alt: "Rob in de warme rivier" },
        { src: "images/costa-rica/tabacon-avond.webp", alt: "De tuin als het donker wordt" },
      ],
    },
    {
      title: "Naar de Caraïben", date: "14 – 15 september",
      places: ["playa-cocles-en-manzanillo"],
      text: ["We reden dwars door het land naar de Caraïbische kust, en bleven er de laatste vier nachten bij Playa Cocles. De dag erna was er tijd voor het strand, met een schommel vlak boven het water."],
      photos: [{ src: "images/costa-rica/schommel-aan-zee.webp", alt: "Joke op een schommel aan zee" }],
    },
    {
      title: "Het wrak van Manzanillo", date: "16 september",
      places: ["playa-cocles-en-manzanillo"],
      text: ["In Manzanillo, waar de kustweg stopt, ligt een vrachtschip op het strand. De Yicel strandde er in 2017 en staat nu vol graffiti. Een donkere lucht erboven maakte het plaatje af."],
      photos: [
        { src: "images/costa-rica/manzanillo-wrak.webp", alt: "Het wrak op het strand bij Manzanillo" },
        { src: "images/costa-rica/manzanillo-wrak-van-ver.webp", alt: "Het wrak vanaf het strand" },
      ],
    },
    {
      title: "Wasberen en brulapen in Cahuita", date: "17 september",
      places: ["nationaal-park-cahuita"],
      text: [
        "De dag begon met een toekan in een boom. Daarna wandelden we de hele voormiddag door Nationaal Park Cahuita, tussen de jungle en de zee. Een wasbeer stak met haar jong het pad over, en boven ons hing een groep brulapen.",
        "In de namiddag kwamen we nog op een strand met zwart zand.",
      ],
      photos: [
        { src: "images/costa-rica/cahuita-op-de-palm.webp", alt: "Rob ligt op een palmboom" },
        { src: "images/costa-rica/cahuita-kustlijn.webp", alt: "De zee tussen de palmen" },
        { src: "images/costa-rica/cahuita-brulapen.webp", alt: "Brulapen in de bomen" },
        { src: "images/costa-rica/playa-negra.webp", alt: "Het strand met zwart zand" },
      ],
    },
    {
      title: "Nog één zonsopgang", date: "18 – 19 september",
      places: ["playa-cocles-en-manzanillo"],
      text: [
        "Op de laatste ochtend stonden we om half zes op het strand voor de zonsopgang.",
        "Daarna reden we terug naar San José voor de vlucht naar huis. Op 19 september landden we weer in Frankfurt.",
      ],
      photos: [
        { src: "images/costa-rica/cocles-zonsopgang.webp", alt: "Zonsopgang op Playa Cocles" },
        { src: "images/costa-rica/frankfurt-aankomst.webp", alt: "Neonletters met welkom in verschillende talen op de luchthaven" },
      ],
    },
  ],
  transport: [{ t: "Huurauto via Sunny Cars, opgehaald in San José" }],
  costPerDay: [
    { label: "Alles samen, zonder vluchten", amount: "€ 191", sub: "per dag, voor ons tweeën" },
    { label: "Verblijf", amount: "€ 55", sub: "gemiddeld per nacht, voor ons tweeën" },
    { label: "Uitstappen", amount: "€ 38", sub: "gemiddeld per dag, voor ons tweeën" },
  ],
  costNote: "Daarmee zitten we ruim onder het gemiddelde van ongeveer € 284 per dag voor twee dat Budget Your Trip voor Costa Rica opgeeft.",
  costSource: { t: "Budget Your Trip: Costa Rica", url: "https://www.budgetyourtrip.com/costa-rica" },
};

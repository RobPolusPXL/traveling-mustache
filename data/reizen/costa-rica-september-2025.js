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
    "Veertien nachten Costa Rica met een Suzuki Jimny, midden in het regenseizoen. Van de stranden van Manuel Antonio naar het nevelwoud van Monteverde, dan vier nachten bij de vulkaan Arenal en vier aan de Caraïbische kust. Met walvissen, een gordeldier, twaalf ziplines, veel modder en een valpartij aan een waterval.",
  route: ["Brussel", "San José", "Manuel Antonio", "Monteverde", "La Fortuna", "Playa Cocles", "San José"],
  indeling: [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10], 11, [12, 13], [14, 15]],
  kaart: {
    stops: [
      { t: "San José", pin: [9.935, -84.08], nachten: 1, dag: 1, kant: "right" },
      { t: "Manuel Antonio", pin: [9.395, -84.14], nachten: 2, dag: 2, kant: "left" },
      { t: "Monteverde", pin: [10.315, -84.825], nachten: 3, dag: 4, kant: "left" },
      { t: "La Fortuna", pin: [10.47, -84.645], nachten: 4, dag: 7, kant: "right" },
      { t: "Playa Cocles", pin: [9.645, -82.725], nachten: 4, dag: 11, kant: "bottom" },
    ],
    // de gereden wegen, met punten onderweg; een weg die we twee keer reden staat er één keer in
    wegen: [
      [[9.935, -84.08], [9.975, -84.3], [9.91, -84.52], [9.615, -84.625], [9.52, -84.32], [9.43, -84.16], [9.395, -84.14]],
      [[9.91, -84.52], [9.99, -84.72], [10.21, -84.85], [10.315, -84.825]],
      [[10.315, -84.825], [10.465, -84.97], [10.54, -84.895], [10.5, -84.75], [10.47, -84.645]],
      [[10.47, -84.645], [10.38, -84.43], [10.4, -84.15], [10.215, -83.785], [10.1, -83.51], [9.99, -83.05], [9.735, -82.845], [9.645, -82.725]],
      [[10.215, -83.785], [10.1, -83.96], [9.935, -84.08]],
    ],
  },
  days: [
    {
      title: "Een lange reisdag", date: "4 september", temp: 29,
      text: [
        "We werden heel goed op tijd afgezet in Zaventem. De bagage checkten we zelf in: ticket scannen, label printen, label rond de valies en de band op. Aan de controle werd Jokes rugzak eruit gepikt. Heksenkaas, yoghurt en mascarpone met chilisaus blijken vloeistoffen te zijn. We mochten terug om alles op te eten, met een vinger als lepel, want die was vergeten.",
        "Drie uur op voorhand aanwezig zijn bleek niet nodig: we vlogen eerst naar Frankfurt, dus binnen de EU, en daar pas kwam de paspoortcontrole. Die ging vlot, met een machine die je gezicht vergelijkt met je paspoort.",
        "Daarna twaalf uur vliegen naar San José. Serie kijken, lezen, muziek luisteren en proberen te slapen. We werden wel verwend, met minstens vier keer drinken, een warme maaltijd en chocolade.",
        "Aan de balie van de huurauto wachtten we minstens een half uur. Daarna reden we met onze Suzuki Jimny door het verkeer van San José naar onze B&B, met een mooie binnentuin. Om kwart voor negen lagen we bijna in bed.",
      ],
      tips: [
        "Zachte kaas en yoghurt tellen als vloeistof: eet ze op voor de controle of steek ze in je valies.",
        "Reken op een wachttijd aan de balie van de huurauto.",
      ],
    },
    {
      title: "Op stekkerjacht naar de kust", date: "5 september", temp: 24,
      text: [
        "Om half vier waren we allebei klaarwakker. Ons lichaam zat nog in België. Het ontbijt was sober: toast met confituur, ananas en een soort meloen.",
        "Onze reisstekker bleek niet op alle stekkers te passen, dus die van de haardroger en de laptop gingen er niet in. In de Walmart hadden ze er geen. In een tweede winkel, een soort Makro, ging een vriendelijke verkoper het nog aan zijn baas vragen, maar ook niets. In de derde, eerder een Gamma, was het prijs.",
        "Hoe verder van de stad, hoe meer natuur en hoe meer vakantiegevoel. We stonden wel lang stil aan een brug waar ze aan het werken waren.",
        "In Manuel Antonio waren we te vroeg om in te checken, dus doken we eerst de zee in. Heerlijk water en een fenomenaal uitzicht. Daarna naar ons appartementje, een beetje retro, met een hangmat op het terras en de geluiden van de jungle erbij. Een avondtocht door de mangrove had ons ook wat geleken, maar we hadden geen cash meer en geen tijd om het te gaan halen.",
      ],
      tips: [
        "Controleer voor je vertrekt of je reisstekker ook op de dikkere stekkers past.",
        "Zorg dat je cash bij hebt: niet elke uitstap kan je met de kaart betalen.",
      ],
      photos: [
        { src: "images/costa-rica/hangmat-zeezicht.webp", alt: "In de hangmat met zicht op zee tussen de palmen" },
      ],
    },
    {
      title: "Apen en stranden in Manuel Antonio", date: "6 september", temp: 28,
      places: ["nationaal-park-manuel-antonio"],
      text: [
        "We zagen het licht worden op ons terras, en kregen er kleine aapjes bij die door de bomen slingerden. Het ontbijt was typisch Costa Ricaans: rijst met zwarte bonen, roerei en watermeloen. Er kwam een agoeti kijken, een knaagdier dat op een grote marmot lijkt.",
        "Het park was tien minuten rijden. Aan de ingang controleren ze alle tassen: geen eten, geen alcohol, geen sigaretten, en alleen zonnecrème die veilig is voor het koraal. Om half acht waren we binnen.",
        "We kozen het pad tussen de bomen. Het leek een beetje op Jurassic Park, gelukkig zonder dino's. Plots stond er een hertje vlak naast ons, en kapucijnaapjes liepen op nog geen meter over de leuning. Leguanen kropen over het pad en op de stranden liepen krabben met een huisje rond.",
        "Tussendoor gingen we de zee in. Het water is zo warm dat je er uren in kan blijven, en de golven zijn soms indrukwekkend hoog. Rond vier uur waren we terug aan de auto, met bijna twaalf kilometer op de teller.",
        "Tegen half zes begon het voor de eerste keer te regenen. Het was dan ook regenseizoen. Kletterend op het dak was dat best gezellig.",
      ],
      tips: [
        "Het park is op dinsdag gesloten en tickets koop je alleen online.",
        "Neem een hervulbare fles water mee. Eten mag niet binnen.",
      ],
      photos: [
        { src: "images/costa-rica/manuel-antonio-uitzicht-kust.webp", alt: "Uitzicht op de kust van Manuel Antonio" },
        { src: "images/costa-rica/manuel-antonio-apen-op-de-bank.webp", alt: "Kapucijnaapjes op een zitbank" },
        { src: "images/costa-rica/manuel-antonio-loopbrug.webp", alt: "Het plankenpad door het bos" },
        { src: "images/costa-rica/manuel-antonio-strand-ochtend.webp", alt: "Het strand van Manuel Antonio in de ochtend" },
        { src: "images/costa-rica/manuel-antonio-rob-met-snorkel.webp", alt: "Rob komt uit de zee met zijn snorkelmasker" },
      ],
    },
    {
      title: "Walvissen en een glijbaan op zee", date: "7 september", temp: 26,
      places: ["walvissen-spotten-bij-manuel-antonio"],
      text: [
        "We hadden een tour met een catamaran geboekt. In de haven bleek dat er buiten ons maar één gezin had ingeschreven, en dat was niet komen opdagen. De tour ging niet door. We mochten meteen mee met een andere, grotere boot, een uur wachten op nog een andere, of ons geld terugkrijgen. Wij kozen voor meteen.",
        "Die teleurstelling waren we snel vergeten. Na tien minuten hadden we al prijs: twee walvissen. Daarna voeren we verder om te snorkelen, tussen koraal, mooie vissen en een zee-egel.",
        "Aan de zijkant van de boot hing een glijbaan, recht de zee in. En we sprongen van het tweede dek, best hoog. Eten en drinken waren inbegrepen. Rob wilde dat hij de groentjes thuis zo lekker kon maken.",
        "Na drieënhalf uur waren we terug in de haven. Daarna reden we de bergen in, naar een houten huisje in Monteverde.",
      ],
      tips: [
        "Bij weinig inschrijvingen kan een boottocht op de dag zelf wegvallen. Vraag dan naar een andere boot.",
        "Toiletpapier gooi je in Costa Rica in het vuilbakje naast het toilet, niet erin.",
      ],
      photos: [
        { src: "images/costa-rica/walvis-boven-water.webp", alt: "De rug van een walvis boven water" },
        { src: "images/costa-rica/klif-vanaf-de-boot.webp", alt: "Een rotseiland voor de kust" },
        { src: "images/costa-rica/kust-vanaf-de-boot.webp", alt: "De kust van Manuel Antonio vanaf de boot" },
      ],
    },
    {
      title: "Regen in het nevelwoud", date: "8 september", temp: 25,
      places: ["nevelwoud-van-monteverde"],
      text: [
        "Om zes uur is het hier licht en om zes uur 's avonds weer donker, dus waren we vroeg op pad. Met de Jimny reden we naar het nevelwoud van Monteverde. Het is er minder tropisch dan aan de kust, en het regende geregeld. Onder het dichte bladerdak was dat net gezellig.",
        "We wandelden alle paden af, op één afgesloten route na: ruim twaalf kilometer in drie uur en veertig minuten. Het was er zo rustig dat we vaak alleen leken. Zelfs op de rode hangbrug, de grote trekpleister, stonden we de eerste keer helemaal alleen.",
        "Langs het pad was een witsnuitneusbeer aan het graven, en in de bomen zaten twee grijze hokko's, grote vogels. Bij het café vlogen de kolibries af en aan.",
        "In de namiddag regende het zo hard dat we in ons huisje bleven. 's Avonds aten we een burger in Tree House, een restaurant dat rond een levende boom gebouwd is, met livemuziek en een cocktail in een fluokleur.",
      ],
      tips: [
        "Ga vroeg: dan heb je de hangbrug voor jezelf.",
        "Neem een regenjas mee, zeker in het regenseizoen.",
      ],
      photos: [
        { src: "images/costa-rica/nevelwoud-rode-brug.webp", alt: "De rode hangbrug in het nevelwoud" },
        { src: "images/costa-rica/nevelwoud-tunnel-van-groen.webp", alt: "Het pad als een tunnel van groen" },
        { src: "images/costa-rica/nevelwoud-la-ventana.webp", alt: "Uitzicht vanaf La Ventana" },
        { src: "images/costa-rica/nevelwoud-vogel.webp", alt: "Een grote vogel op een tak" },
        { src: "images/costa-rica/kolibrie-violet.webp", alt: "Een kolibrie bij de voederplaats" },
      ],
    },
    {
      title: "Vliegen als Superman", date: "9 september", temp: 27,
      places: ["ziplinen-in-monteverde-extremo-park"],
      text: [
        "Een stralende zon en gezonde zenuwen. De weg naar het avonturenpark was al een avontuur: onverhard en heel steil. Gelukkig kon onze Jimny dat aan.",
        "Eerst tekenden we een papier dat alles op eigen risico is, en vulden we in wie ze moesten bellen als het misging. Daarna vertrokken we met nog twee koppels en bijna evenveel begeleiders.",
        "Op bijna alle kabels moet je zelf remmen, door met een dikke handschoen op de kabel achter je te duwen. We deden er twaalf. Op twee ervan hingen we met ons tweetjes, met Robs benen als een aapje rond Joke. Twee andere waren Superman-kabels: plat op je buik, eerst een kilometer lang hoog boven de bomen en daarna door een donkere tunnel.",
        "Als afsluiter was er de Tarzan-swing. Je hangt hoog in je gordel, ze laten los, je valt even en dan slinger je door het bos. Wat een ervaring.",
        "In de namiddag deden we rustig aan. De 'mall' van het dorp stelde niets voor, maar het avondeten wel: shakshuka met chorizo voor Rob en chili con carne met guacamole voor Joke.",
      ],
      tips: [
        "Kies voor het ziplinen een droge dag en wandel in het nevelwoud als het regent.",
      ],
      photos: [
        { src: "images/costa-rica/extremo-kabel-over-het-dal.webp", alt: "De kabels over het dal" },
        { src: "images/costa-rica/extremo-door-het-bos.webp", alt: "Een kabel door het bos" },
        { src: "images/costa-rica/extremo-platform.webp", alt: "Op een platform tussen de bomen" },
        { src: "images/costa-rica/extremo-tunnel.webp", alt: "De ingang van de tunnel met Extremo Park erboven" },
        { src: "images/costa-rica/extremo-ara.webp", alt: "Een ara op het gebouw" },
      ],
    },
    {
      title: "Koffie, chocolade en een gordeldier", date: "10 september", temp: 28,
      places: ["koffie-en-chocoladetour-in-monteverde", "waterval-van-la-fortuna"],
      text: [
        "Om acht uur stonden we bij een plantage in Monteverde voor een tour over koffie, chocolade en suikerriet. Niemand anders had geboekt, dus het werd een privétour.",
        "We maakten zelf chocolade, met water in plaats van melk, en persten sap uit suikerriet, dat je met citroen drinkt. Daarna zagen we hoe koffie geteeld en gedroogd wordt, en mochten we proeven zoveel we wilden.",
        "Onderweg liep er een gordeldier voorbij. Onze gids had er zelf nog nooit een gezien. Het zat zo snel in zijn hol dat we alleen zijn snuit op de foto hebben.",
        "Daarna reden we langs het meer van Arenal naar La Fortuna. Mooie landschappen, maar de wegen zijn een uitdaging. We stopten nog voor een luiaard die de weg overstak.",
        "Ons huisje had twee terrassen, met de vulkaan Arenal in de verte. Op het einde van de dag slingerde Rob in El Salto nog aan een touw de rivier in. Joke paste: na zes uur, als het donker wordt, zouden de slangen er tevoorschijn komen.",
      ],
      tips: [
        "Reken voor de rit naar La Fortuna meer tijd dan de afstand doet vermoeden: de wegen zijn slecht.",
      ],
      photos: [
        { src: "images/costa-rica/meer-van-arenal.webp", alt: "Het meer van Arenal met de vulkaan erachter" },
        { src: "images/costa-rica/cacaobonen-pellen.webp", alt: "Gedroogde cacaobonen op tafel" },
        { src: "images/costa-rica/koffiebonen-drogen.webp", alt: "Drogende koffiebonen met een hart erin" },
      ],
    },
    {
      title: "Zwemmen onder de waterval", date: "11 september", temp: 29,
      places: ["waterval-van-la-fortuna"],
      text: [
        "Op ons gemak opgestaan, ontbeten en tien minuten gereden naar de waterval van La Fortuna. Je ziet hem eerst van boven, dan van wat dichter en ten slotte van heel dichtbij, na meer dan 500 treden.",
        "Je mag er zwemmen, helemaal omringd door groen. De stroming was te sterk om onder de waterval zelf te geraken, maar in hetzelfde bad lukte het wel. Rob oefende zijn duikkunsten.",
        "Het einde was minder leuk. Rob gleed uit op de gladde rotsen, met een pijnlijk been en flinke bulten op zijn scheenbeen en onderrug. De rest van de dag hielden we platte rust.",
      ],
      tips: [
        "De rotsen aan het water zijn spekglad. Neem je tijd.",
      ],
      photos: [
        { src: "images/costa-rica/fortuna-waterval.webp", alt: "De waterval van La Fortuna" },
        { src: "images/costa-rica/fortuna-waterval-van-ver.webp", alt: "De waterval in de verte tussen het groen" },
        { src: "images/costa-rica/fortuna-joke-in-het-water.webp", alt: "Joke zwemt voor de waterval" },
      ],
    },
    {
      title: "Hangbruggen en de vulkaan", date: "12 september", temp: 28,
      places: ["hangbruggen-van-mistico"],
      text: [
        "Geen wekker, en Rob voelde zich goed genoeg om eropuit te trekken. We reden 35 minuten naar Místico, een park met zes hangbruggen.",
        "Aan de kassa vroeg Rob naar studentenkorting. Die hadden ze niet, maar we kregen allebei 15% korting, zonder een studentenkaart te tonen. Durven vragen dus.",
        "We begonnen met de hikeroute, tussen glooiende heuvels. We kwamen er geen enkele toerist tegen, alleen werkmannen met een machete. Daarna liepen we over de hangbruggen en langs de waterval, met twee apen hoog in de bomen.",
        "De lunch was eggs Benedict met huisgemaakt briochebrood, met passievruchtensap erbij. Daarna was het platte rust, terwijl buiten de ene bui na de andere viel. De vulkaan zat een deel van de dag in de wolken, maar liet zich toch nog zien.",
      ],
      tips: [
        "Vraag naar korting aan de kassa: bij ons ging er 15% af.",
        "Doe ook de hikeroute. Daar was het nog rustiger dan op de bruggen.",
      ],
      photos: [
        { src: "images/costa-rica/mistico-hangbrug.webp", alt: "Een hangbrug van Místico" },
        { src: "images/costa-rica/mistico-op-de-hangbrug.webp", alt: "Op de hangbrug tussen de boomkruinen" },
        { src: "images/costa-rica/mistico-waterval.webp", alt: "Een waterval langs het pad" },
        { src: "images/costa-rica/arenal-vulkaan.webp", alt: "De vulkaan Arenal boven het regenwoud" },
        { src: "images/costa-rica/arenal-vanaf-de-weg.webp", alt: "Arenal vanaf de weg" },
      ],
    },
    {
      title: "Een dag in de warme rivier", date: "13 september", temp: 29,
      places: ["warmwaterbronnen-van-tabacon"],
      text: [
        "'s Ochtends konden we online plots geen dagpas voor Tabacón meer kopen. We waagden het er toch op en reden erheen, een half uur. Er was nog plaats genoeg.",
        "De vulkaan warmt het water op tot 36 à 38 graden, en sommige baden zijn nog warmer. Ze liggen midden in de tropische tuin, met hutjes met ligbedden ertussen. Meestal hadden we een bad voor ons alleen.",
        "Aan de poolbar deelden we nacho's en een mocktail, met een groen salamandertje als gezelschap. Toen begon het te regenen, en zo hard dat de baden een tijd dicht moesten: er stroomde te veel water naar beneden. We wachtten een uur in het zwembad.",
        "De regen bleef, maar in een warm bad stoort dat niet. Stomende baden in de regen hebben zelfs iets. Toen het donker werd, gingen de lichtjes aan. We sloten af met een burger.",
      ],
      tips: [
        "Is de online dagpas op, rij dan toch eens langs: bij ons was er nog plaats.",
        "Bij zware regen gaan de baden even dicht.",
      ],
      photos: [
        { src: "images/costa-rica/tabacon-bad-met-waterval.webp", alt: "De warme rivier van Tabacón" },
        { src: "images/costa-rica/tabacon-nachos.webp", alt: "Een bord nacho's" },
        { src: "images/costa-rica/tabacon-rob-in-de-rivier.webp", alt: "Rob in de warme rivier" },
        { src: "images/costa-rica/tabacon-tuin.webp", alt: "De tropische tuin" },
        { src: "images/costa-rica/tabacon-avond.webp", alt: "De tuin als het donker wordt" },
      ],
    },
    {
      title: "Naar de Caraïben", date: "14 september", temp: 30,
      text: [
        "Een reisdag van ongeveer vijf uur. Onderweg waren er veel wegenwerken, en de signalisatie is hier soms onduidelijk. Zo reden we op het rijvak van de tegenliggers, recht over de pijlen in de andere richting. Dat was de bedoeling, maar het leek alsof iedereen tegelijk aan het spookrijden was.",
        "Aan de Caraïbische kust is het in september droger dan in de rest van het land. In Puerto Viejo was het ook druk, drukker, drukst: op een zonnige zondag trekken veel Costa Ricanen naar zee, zoals Belgen naar de kust.",
        "Na een plons in zee zaten we in de avondspits van alle badgasten: 35 minuten voor drie kilometer.",
      ],
      tips: [
        "Rij op zondagavond niet langs de stranden van Puerto Viejo: dan vertrekt iedereen tegelijk.",
      ],
    },
    {
      title: "Snorkelen in Gandoca-Manzanillo", date: "15 september", temp: 29,
      places: ["playa-cocles-en-manzanillo"],
      text: [
        "Rob was vroeg wakker en zag het licht worden, met de geluiden van de jungle erbij. Na de pannenkoeken vertrokken we naar Gandoca-Manzanillo, een beschermd stuk kust iets verderop. Onze zonnecrème waren we kwijt, dus kochten we onderweg nieuwe. Factor 80, want hier gaan ze tot 90.",
        "De inkom is een vrije bijdrage. We wandelden en snorkelden tussen mooi koraal en heel veel vissen. Er zwom zelfs een grote platte vis met een lange pijlstaart. Daar bleven we veilig vandaan.",
        "De paden zijn niet zo duidelijk aangegeven. We verdwaalden even in de jungle, tussen de muggen en de mieren, maar vonden de weg terug. Hoog in de bomen hingen twee luiaards.",
        "Op het strand koos een hond ons uit alle mensen om bij te liggen. Hij liep nog een heel stuk mee. In de namiddag doken we in ons eigen zwembadje.",
      ],
      tips: [
        "Parkeren kostte ons 2.000 colones (€ 3,38), te betalen aan een man in een fluovestje.",
        "Neem muggenspray mee en let goed op de weg.",
      ],
      photos: [
        { src: "images/costa-rica/schommel-aan-zee.webp", alt: "Joke op een schommel aan zee" },
      ],
    },
    {
      title: "Het wrak en de modder van Manzanillo", date: "16 september", temp: 27,
      places: ["playa-cocles-en-manzanillo"],
      text: [
        "Het plan was Cahuita, maar hoe dichter we kwamen, hoe donkerder de lucht werd. We wachtten even in de auto en keerden toen om, terug naar Gandoca-Manzanillo. Deze keer met lunch in herbruikbare doosjes, want wegwerpverpakking mag het park niet in.",
        "Onderweg stopten we bij het scheepswrak op het strand van Manzanillo. De Yicel strandde er in 2017 en staat nu vol graffiti. Indrukwekkend, met die donkere lucht erboven.",
        "De wandeling was stevig en vooral modderig. Rob ging twee keer onderuit en Joke vier keer. Een van zijn schoenen moest Rob met zijn handen uitgraven.",
        "Het was de moeite: op het strandje aan het einde waren we helemaal alleen, en we konden weer heerlijk snorkelen. Onderweg zagen we aapjes, een luiaard en drie toekans, allemaal te hoog voor een foto.",
      ],
      tips: [
        "Draag dichte schoenen die vuil mogen worden.",
        "Neem je lunch mee in een herbruikbaar doosje.",
      ],
      photos: [
        { src: "images/costa-rica/manzanillo-wrak.webp", alt: "Het wrak op het strand bij Manzanillo" },
        { src: "images/costa-rica/manzanillo-wrak-van-ver.webp", alt: "Het wrak vanaf het strand" },
      ],
    },
    {
      title: "Wasberen en brulapen in Cahuita", date: "17 september", temp: 29,
      places: ["nationaal-park-cahuita"],
      text: [
        "Tweede poging, en nu scheen de zon. Bij ons huisje zaten er al drie toekans in de bomen. Onderweg dronk Joke een cappuccino met vanille mee, een primeur.",
        "Aan het park moesten onze snorkelmaskers terug naar de auto: snorkelen mag er alleen met een gids, om het koraalrif te beschermen. De inkom is een vrije gift.",
        "We zagen nergens zoveel dieren als hier: een luiaard, kapucijnaapjes, een eekhoorn en een wasbeer die met haar jong het pad overstak. Boven ons hing een groep brulapen. Die waren gelukkig uitgebruld, want 's morgens hoorden we ze altijd goed.",
        "Na een ijsje reden we naar een strand met zwart zand. Rob rolde er van kop tot teen in, Joke paste. Daarna was het inpakken.",
      ],
      tips: [
        "Laat je snorkelmasker in de auto als je geen gids hebt.",
      ],
      photos: [
        { src: "images/costa-rica/cahuita-op-de-palm.webp", alt: "Rob ligt op een palmboom" },
        { src: "images/costa-rica/cahuita-kustlijn.webp", alt: "De zee tussen de palmen" },
        { src: "images/costa-rica/cahuita-brulapen.webp", alt: "Brulapen in de bomen" },
        { src: "images/costa-rica/cahuita-kapucijnaap.webp", alt: "Een kapucijnaap in de struiken" },
        { src: "images/costa-rica/playa-negra.webp", alt: "Het strand met zwart zand" },
      ],
    },
    {
      title: "Nog één zonsopgang", date: "18 – 19 september", temp: 26,
      places: ["playa-cocles-en-manzanillo"],
      text: [
        "Op de laatste ochtend stonden we om half zes op het strand voor de zonsopgang, met mooie kleuren en een afscheidsplons voor Rob. Vanop ons terras zagen we nog een specht aan het werk.",
        "Om acht uur vertrokken we, met meer dan vier uur rijden voor de boeg en een paar keer stilstaande file. We leverden de auto af en namen de shuttle naar de luchthaven.",
        "Een kwartier voor het instappen werd Robs naam omgeroepen. Er zat nog een powerbank in zijn valies, en dat mag niet. Die moest hij er zelf gaan uithalen.",
        "Daarna twaalf uur vliegen naar Frankfurt en nog een uurtje naar Brussel. Op 19 september waren we thuis.",
      ],
      tips: [
        "Een powerbank hoort in je handbagage, nooit in je valies.",
      ],
      photos: [
        { src: "images/costa-rica/cocles-zonsopgang.webp", alt: "Zonsopgang op Playa Cocles" },
        { src: "images/costa-rica/cocles-eilandje.webp", alt: "Het strand met het eilandje voor de kust" },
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

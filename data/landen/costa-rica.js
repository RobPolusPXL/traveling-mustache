// Bestemming: costa-rica. Zie data/README.md
export default {
  iso: "188", werelddeel: "Midden-Amerika", vlag: "cr",
  name: "Costa Rica",
  done: true,
  pin: [9.9, -84.1],
  visited: "september 2025",
  facts: [
    { icon: "pin", label: "Hoofdstad", v: "San José" },
    { icon: "plane", label: "Vliegtijd", v: "± 12 u vanaf Frankfurt" },
    { icon: "talk", label: "Taal", v: "Spaans" },
    { icon: "coin", label: "Munt", v: "Costa Ricaanse colón" },
    { icon: "clock", label: "Tijdzone", tz: "America/Costa_Rica" },
  ],
  tagline: "Apen op het strand, hangbruggen in het nevelwoud, een vulkaan met warme rivieren en palmen aan de Caraïben.",
  intro:
    "Costa Rica ligt tussen de Stille Oceaan en de Caraïbische Zee, en ongeveer een kwart van het land is beschermde natuur. " +
    "In september 2025 reden wij er met een huurauto van de ene kust naar de andere: van de stranden van Manuel Antonio naar het nevelwoud van Monteverde, langs de vulkaan Arenal in La Fortuna en door naar de Caraïbische kust bij Cocles en Cahuita. " +
    "Onderweg zagen we apen, een neusbeer, wasberen, kolibries en een walvis.",
  cover: { src: "images/costa-rica/manuel-antonio-uitzicht-kust.webp", alt: "Uitzicht op de groene kust van Manuel Antonio tussen de palmen" },
  activities: [
    {
      t: "Nationaal Park Manuel Antonio",
      indeling: ["inleiding", 0, [1, 2], 3, { midden: ["praktisch", "tips"] }],
      text: "Stranden, uitkijkpunten en kapucijnaapjes in het meest bezochte park van het land.",
      photos: [
        { src: "images/costa-rica/manuel-antonio-bord-aan-het-strand.webp", alt: "Het houten bord van Manuel Antonio aan het strand" },
        { src: "images/costa-rica/manuel-antonio-kapucijnaapjes.webp", alt: "Kapucijnaapjes op een bank in het park" },
      ],
      hero: { src: "images/costa-rica/manuel-antonio-bord-aan-het-strand.webp", alt: "Het houten bord van Manuel Antonio aan het strand" },
      body: [
        { h: "Regenwoud tot aan het zand", p: [
          "Manuel Antonio ligt aan de Stille Oceaan, 7 kilometer ten zuiden van Quepos. Met 1.983 hectare land is het een klein park, maar het is wel het meest bezochte van Costa Rica. Daarbij hoort nog eens zo'n 25.000 hectare zee. Het regenwoud loopt er door tot aan het strand: je wandelt van uitkijkpunt naar uitkijkpunt en gaat tussendoor de zee in.",
          "Er leven meer dan 100 soorten zoogdieren en meer dan 300 soorten vogels, en drie van de vier apensoorten van Costa Rica: de kapucijnaap, de brulaap en het kleine doodshoofdaapje, dat bedreigd is. Ook luiaards, neusberen, wasberen en leguanen zitten er.",
          "Wij stonden rond half acht aan de ingang en bleven tot na de middag.",
        ] },
        { h: "Een park dat het dorp zelf afdwong", p: [
          "Voor de Spanjaarden kwamen, woonden hier de Quepoa. In de jaren 60 waren de stranden in handen van buitenlandse eigenaars. Die zetten er hekken en bewakers, en de mensen uit de buurt mochten er niet meer zwemmen. In 1971 haalden jongeren uit Quepos de poort neer. De eigenaar zette ze terug en haalde er honden bij, maar de dag erna lag ze opnieuw plat. Een jaar later, in november 1972, werd het gebied een nationaal park, open voor iedereen.",
          "En wie was Manuel Antonio? Dat weet niemand zeker. Volgens het bekendste verhaal was het een oude man die in de jaren 30 water en koffie verkocht aan mensen die door de jungle naar het strand kwamen. Ze gingen 'naar Manuel Antonio', en die naam is gebleven.",
        ] },
        { h: "Wat kost het?", p: [
          "Een ticket kost ongeveer €17 voor volwassenen en €5 voor kinderen van 2 tot en met 12 jaar (december 2026). Je koopt het alleen online, op de website van de Costa Ricaanse parkdienst SINAC. Wij betaalden in september 2025 samen €32.",
        ] },
      ],
      gallery: [
        { section: { h: "Het park in", p: [
          "Van de ingang loop je over een breed plankenpad door het bos en de mangrove. Dat pad, El Manglar, is ook toegankelijk voor rolstoelen. Het andere hoofdpad is El Perezoso, de luiaard, van 1,3 kilometer.",
          "Op het plan bij de start staat per pad hoe zwaar het is. Onderaan staat ook een waarschuwing voor de manzanillo de playa, een boom op het strand met giftig sap en giftige vruchten.",
        ] } },
        { src: "images/costa-rica/manuel-antonio-plattegrond.webp", alt: "Het plan van het park met alle wandelpaden" },
        { src: "images/costa-rica/manuel-antonio-loopbrug.webp", alt: "Het plankenpad door het bos" },
        { section: { h: "De stranden", p: [
          "Het park heeft twee grote stranden, rug aan rug. Playa Manuel Antonio is bijna 600 meter lang, ligt beschut in de baai en is het beste strand om te zwemmen en te snorkelen. Playa Espadilla Sur is 900 meter lang en heeft meer golven.",
          "Tussen de twee ligt een smalle strook zand, een tombolo. Die verbindt het vasteland met Punta Catedral, een rots die vroeger een eiland was.",
          "Bij laagwater zie je op het uiteinde van Playa Manuel Antonio een halve cirkel van stenen. Volgens archeologen is dat een eeuwenoude val voor schildpadden: bij hoogwater zwommen ze erin, en als het water zakte, raakten ze niet meer over de muur.",
        ] } },
        { src: "images/costa-rica/manuel-antonio-strand-ochtend.webp", alt: "Het strand van Manuel Antonio in de ochtend", span: 6 },
        { src: "images/costa-rica/manuel-antonio-strand-rots.webp", alt: "Het strand met rotsen en bos tot aan het zand" },
        { src: "images/costa-rica/manuel-antonio-baai.webp", alt: "De baai met helder water" },
        { src: "images/costa-rica/manuel-antonio-strand-middag.webp", alt: "Het strand rond de middag" },
        { src: "images/costa-rica/manuel-antonio-rob-met-snorkel.webp", alt: "Rob komt met zijn snorkelmasker uit de zee" },
        { section: { h: "Apen, een hert en meer apen", p: [
          "De kapucijnaapjes zijn niet bang van mensen. Eentje zat op de trap te eten, een groepje nam een zitbank over. Ze zijn zo gewend aan bezoekers dat ze op het strand naar eten komen zoeken.",
          "In de bomen zagen we een brulaap. Die hoor je meestal eerder dan je hem ziet. En langs het pad stond een hert.",
        ] } },
        { src: "images/costa-rica/manuel-antonio-kapucijnaapjes.webp", alt: "Kapucijnaapjes op een bank", span: 2, tall: true },
        { src: "images/costa-rica/manuel-antonio-aap-op-de-trap.webp", alt: "Een kapucijnaap eet op de trap", span: 2, tall: true },
        { src: "images/costa-rica/manuel-antonio-kapucijnaap-kijkt.webp", alt: "Een kapucijnaap kijkt rond", span: 2, tall: true },
        { src: "images/costa-rica/manuel-antonio-hert.webp", alt: "Een hert tussen de bomen", span: 2, tall: true },
        { src: "images/costa-rica/manuel-antonio-brulaap.webp", alt: "Een brulaap hoog in de bomen", span: 4, fill: true },
        { section: { h: "Trappen en uitkijkpunten", p: [
          "De paden naar de uitkijkpunten gaan op en neer, met veel trappen door het bos. De Sendero Miradores is 1,3 kilometer lang en eindigt bij een uitkijkpunt over Punta Serrucho, een kaap met de vorm van een zaagblad.",
          "Onderweg kijk je uit op Isla Olocuita. Volgens het bord bij het uitkijkpunt komt die naam van de sterke geur van vogelpoep, die vissers ruiken als ze voorbijvaren. Er zitten onder andere pelikanen, fregatvogels en ibissen.",
        ] } },
        { src: "images/costa-rica/manuel-antonio-pad-in-het-groen.webp", alt: "Het pad tussen het groen", span: 2, tall: true },
        { src: "images/costa-rica/manuel-antonio-uitkijkpunt.webp", alt: "Het uitkijkpunt met zicht op Isla Olocuita", span: 4, fill: true },
        { src: "images/costa-rica/manuel-antonio-trappen-bos.webp", alt: "Trappen door het bos", span: 2, tall: true },
        { src: "images/costa-rica/manuel-antonio-doorkijk-zee.webp", alt: "Doorkijk op zee tussen de bomen", span: 4, fill: true },
        { src: "images/costa-rica/manuel-antonio-uitzicht-kust.webp", alt: "De blauwe baai en de groene kust", span: 6 },
      ],
      practical: [
        { label: "Ligging", t: "Aan de Stille Oceaan, 7 km ten zuiden van Quepos en ongeveer 3 uur rijden van San José." },
        { label: "Open", t: "Woensdag tot maandag van 7 tot 16 uur. Dinsdag gesloten." },
        { label: "Tickets", t: "Alleen online, op de website van SINAC. Neem je paspoort mee naar de ingang." },
        { label: "Drukte", t: "Er mogen hoogstens 2.501 mensen per dag binnen." },
        { label: "Parkeren", t: "Het park heeft zelf geen parking. Er zijn privéparkings bij de ingang: vraag vooraf of de prijs per uur of per dag is." },
        { label: "Met de bus", t: "Vanuit Quepos rijdt er ongeveer om het half uur een bus naar het park." },
      ],
      tips: [
        "Koop je ticket op voorhand. Aan de ingang worden geen tickets verkocht.",
        "Kom vroeg. Om 7 uur is het nog rustig en minder warm.",
        "Neem geen snacks of wegwerpplastic mee, dat mag niet binnen. In het park is er een cafetaria.",
        "Hou je tas dicht bij de apen en geef ze niets.",
        "Schuil niet onder de manzanillo de playa en raak de groene vruchten niet aan.",
        "Wil je een gids, neem er dan een binnen de poort van het park, en spreek de prijs vooraf af.",
        "Het pad naar Punta Catedral (1,4 km) stond in oktober 2026 als tijdelijk gesloten vermeld. Kijk dat na als je er naartoe wil.",
      ],
    },
    {
      t: "Walvissen spotten bij Manuel Antonio",
      indeling: ["inleiding", [0, 1], { midden: ["praktisch", "tips"] }],
      text: "Met de boot langs de kust, op zoek naar bultruggen.",
      photos: [
        { src: "images/costa-rica/walvis-boven-water.webp", alt: "De rug van een walvis boven water" },
        { src: "images/costa-rica/kust-vanaf-de-boot.webp", alt: "De kust van Manuel Antonio vanaf de boot" },
      ],
      hero: { src: "images/costa-rica/kust-vanaf-de-boot.webp", alt: "De kust van Manuel Antonio vanaf de boot" },
      body: [
        { h: "Van Antarctica naar Costa Rica", p: [
          "Bultruggen zwemmen elk jaar van de wateren rond Antarctica naar het warme water voor de kust van Costa Rica om te paren en hun jongen te krijgen. Dat is een tocht van zo'n 8.300 kilometer, een van de langste van alle zoogdieren. Bij Manuel Antonio en Quepos zie je ze vooral van midden juli tot eind oktober.",
          "Een tweede groep komt van december tot maart uit het noorden, vanaf de kust van Noord-Amerika. Omdat er twee groepen langskomen, duurt het walvisseizoen hier langer dan bijna overal elders.",
          "Een volwassen bultrug is ongeveer 15 meter lang en kan tot 40 ton wegen. Toch springt hij soms helemaal uit het water. Wij gingen op 7 september met de boot de zee op en kregen er een te zien.",
        ] },
      ],
      gallery: [
        { section: { h: "Daar is er een", p: [
          "Eerst zie je niets dan water, en dan komt er ineens een donkere rug met een kleine vin boven. Een walvis moet naar boven om te ademen, dus je zoekt eigenlijk naar een wolkje water boven de golven.",
          "De boten moeten zich aan regels houden. Ze blijven op afstand, varen de dieren niet achterna en liggen nooit met te veel tegelijk bij dezelfde walvis.",
        ] } },
        { src: "images/costa-rica/walvis-boven-water.webp", alt: "De rug van een walvis boven water", span: 6 },
        { section: { h: "De kust vanaf het water", p: [
          "Vanaf de boot zie je de groene landtongen en de rotseilandjes die je in het park van bovenaf bekijkt. Op de rotsen zitten zeevogels.",
        ] } },
        { src: "images/costa-rica/kust-vanaf-de-boot.webp", alt: "Een groene landtong vanaf de boot" },
        { src: "images/costa-rica/klif-vanaf-de-boot.webp", alt: "Een rotseiland voor de kust" },
      ],
      practical: [
        { label: "Vertrek", t: "Vanuit Quepos, vlak bij Manuel Antonio." },
        { label: "Seizoen", t: "Midden juli tot eind oktober, en opnieuw van december tot maart." },
        { label: "Meer kans", t: "Uvita, verder naar het zuiden. Daar ligt Nationaal Park Marino Ballena, met een zandbank in de vorm van een walvisstaart die bij laagwater boven komt." },
      ],
      tips: [
        "Augustus en september zijn de beste maanden om hier walvissen te zien.",
        "Een walvis zien is nooit zeker. Vraag vooraf wat er gebeurt als je er geen ziet.",
        "Neem zonnecrème en een petje mee, en iets tegen zeeziekte als je daar last van hebt.",
      ],
    },
    {
      t: "Nevelwoud van Monteverde",
      indeling: ["inleiding", [0, 1], [2, 3], { midden: ["praktisch", "tips"] }],
      text: "Een rode hangbrug, een waterval en kolibries in een bos dat bijna altijd in de wolken hangt.",
      photos: [
        { src: "images/costa-rica/nevelwoud-rode-brug.webp", alt: "De rode hangbrug tussen de boomkruinen" },
        { src: "images/costa-rica/kolibrie-violet.webp", alt: "Een kolibrie bij de voederplaats" },
      ],
      hero: { src: "images/costa-rica/nevelwoud-rode-brug.webp", alt: "De rode hangbrug tussen de boomkruinen van het nevelwoud" },
      body: [
        { h: "Een bos in de wolken", p: [
          "Het Monteverde Cloud Forest Reserve ligt op zo'n 1.550 meter hoogte, een kwartier rijden van Santa Elena. Het ligt op de waterscheiding: aan de ene kant stroomt het water naar de Stille Oceaan, aan de andere naar de Caraïbische Zee. De wolken blijven er in de bomen hangen, en alles is begroeid met mos, varens en orchideeën.",
          "In het bos leeft ook de quetzal, een groene vogel met een lange staart. Hij is een van de redenen waarom vogelliefhebbers naar hier komen, maar tussen de bladeren zie je hem amper.",
          "Wij begonnen rond acht uur en liepen er tot de middag rond.",
        ] },
        { h: "Gered door quakers en een student", p: [
          "Monteverde begon met 41 quakers uit Alabama. Zij wilden in vrede leven en kozen in 1951 voor Costa Rica, dat net zijn leger had afgeschaft. Ze begonnen er een boerendorp, en lieten een derde van hun grond als bos staan om hun water te beschermen.",
          "In 1972 kwam de jonge bioloog George Powell langs. Hij zag hoe het bos werd ingenomen door kolonisten en hoe er overal gejaagd werd. Samen met Wilford Guindon, een van de quakers, richtte hij het reservaat op. Het begon met 328 hectare en is nu meer dan 10.000 hectare groot. Er komen zo'n 70.000 bezoekers per jaar.",
          "Voor de gouden pad kwam de bescherming te laat. Dat feloranje padje leefde alleen hier, en is uitgestorven.",
        ] },
        { h: "Wat kost het?", p: [
          "Wij betaalden in september 2025 €38 voor ons tweeën. Sindsdien zijn de paden ingedeeld in drie circuits met elk een eigen ticket. Kijk vooraf welk circuit langs de plekken komt die je wil zien.",
        ] },
      ],
      gallery: [
        { section: { h: "De rode hangbrug", p: [
          "De brug is 100 meter lang en hangt tussen de boomkruinen. Je kijkt er van bovenaf op het bos, waar je anders tussen de stammen loopt. Op de takken naast je groeien weer andere planten: een boom in een nevelwoud is een tuin op zich.",
        ] } },
        { src: "images/costa-rica/nevelwoud-plattegrond.webp", alt: "Het plan met de wandelpaden van het reservaat" },
        { src: "images/costa-rica/nevelwoud-hangbrug-zon.webp", alt: "De hangbrug wanneer de zon doorkomt" },
        { src: "images/costa-rica/nevelwoud-brug-in-de-mist.webp", alt: "De brug tussen de boomkruinen", span: 6 },
        { section: { h: "Onder de bomen", p: [
          "Vlak langs het pad was een neusbeer druk aan het graven. Dat is een familielid van de wasbeer, met een lange snuit waarmee hij insecten en wormen uit de grond haalt.",
          "De paden zijn goed aangelegd, met roosters en trappen op de natte stukken. Op het einde kwamen we langs een waterval.",
        ] } },
        { video: "images/costa-rica/nevelwoud-neusbeer-video.mp4", poster: "images/costa-rica/nevelwoud-neusbeer-video.webp", alt: "Een neusbeer graaft naar eten langs het pad", span: 2, tall: true },
        { src: "images/costa-rica/nevelwoud-pad.webp", alt: "Het pad door het nevelwoud", span: 2, tall: true },
        { src: "images/costa-rica/nevelwoud-rode-brug-staand.webp", alt: "Over de rode hangbrug", span: 2, tall: true },
{ src: "images/costa-rica/nevelwoud-waterval.webp", alt: "De waterval in het nevelwoud", span: 2, tall: true },
        { src: "images/costa-rica/nevelwoud-tunnel-van-groen.webp", alt: "Het pad als een tunnel van groen", span: 4, fill: true },
        { src: "images/costa-rica/nevelwoud-vogel.webp", alt: "Een grote vogel op een tak" },
        { src: "images/costa-rica/nevelwoud-houten-brug.webp", alt: "Een kleine brug in het bos" },
        { section: { h: "La Ventana", p: [
          "La Ventana betekent het venster. Het uitkijkpunt ligt op de waterscheiding, en bij helder weer kijk je er ver over de bergen. Bij ons hingen er wolken, maar het uitzicht was er wel.",
        ] } },
        { src: "images/costa-rica/nevelwoud-la-ventana.webp", alt: "Uitzicht over de beboste bergen vanaf La Ventana" },
        { src: "images/costa-rica/nevelwoud-la-ventana-bloemen.webp", alt: "Bloemen en wolken bij La Ventana" },
        { section: { h: "De kolibries", p: [
          "Bij de ingang hangen voederplaatsen voor kolibries. Ze vliegen vlak langs je hoofd en blijven net lang genoeg stilzitten voor een foto. Je hoort ze vaak eerst: hun vleugels gaan zo snel dat ze zoemen.",
        ] } },
        { src: "images/costa-rica/kolibrie-aan-het-drinken.webp", alt: "Een kolibrie drinkt bij de voederplaats", span: 6 },
        { src: "images/costa-rica/kolibrie-violet.webp", alt: "Een kolibrie van dichtbij" },
        { src: "images/costa-rica/kolibrie-voederplaats.webp", alt: "Kolibries bij de voederplaats" },
      ],
      practical: [
        { label: "Ligging", t: "6 km van Santa Elena, ongeveer een kwartier rijden." },
        { label: "Open", t: "Elke dag van 7 tot 16 uur." },
        { label: "Paden", t: "Samen 8,3 km, verdeeld over drie circuits." },
        { label: "Hoogte", t: "Ongeveer 1.550 meter, dus frisser dan aan de kust." },
      ],
      tips: [
        "Ga in de voormiddag, dan heb je de meeste kans op helder zicht.",
        "Neem een regenjas en een trui mee, ook als de zon schijnt.",
        "Draag gesloten schoenen, de paden kunnen glad zijn.",
        "Wil je de quetzal zien, neem dan een gids. Die weten waar ze zitten.",
        "Sla de kolibries bij de ingang niet over.",
      ],
    },
    {
      t: "Ziplinen in Monteverde Extremo Park",
      indeling: ["inleiding", 0, 1, { midden: ["praktisch", "tips"] }],
      text: "Als Superman boven het dal: een voormiddag aan de kabels.",
      photos: [
        { src: "images/costa-rica/extremo-kabel-over-het-dal.webp", alt: "De kabels over het groene dal" },
        { src: "images/costa-rica/extremo-door-het-bos.webp", alt: "Een kabel door het bos" },
      ],
      hero: { src: "images/costa-rica/extremo-kabel-over-het-dal.webp", alt: "De kabels over het groene dal van Monteverde" },
      body: [
        { h: "Aan de kabel over het dal", p: [
          "In Monteverde kan je op verschillende plekken ziplinen, en Extremo Park staat bekend om zijn lange kabels. Je doet er een tiental kabels, samen goed voor ongeveer 4 kilometer, door het bos en over het dal. Op het hoogste punt hang je ruim 100 meter boven de grond.",
          "De langste kabel is een kilometer. Die doe je als Superman: je hangt plat op je buik, met je armen vooruit. Een andere gaat door een tunnel van zo'n 200 meter onder de grond.",
          "Daarnaast is er een afdaling aan een touw van 30 meter, en wie durft, sluit af met de Tarzan-schommel: een sprong van een platform van 50 meter hoog. Reken op ongeveer drie uur.",
        ] },
        { h: "Wat kost het?", p: [
          "Tickets zijn er vanaf ongeveer €62 per persoon. Wij betaalden in september 2025 €119 voor ons tweeën.",
        ] },
      ],
      gallery: [
        { section: { h: "Door het bos en over het dal", p: [
          "Je krijgt een harnas en een helm, en uitleg over hoe je moet hangen en remmen. Bij elk platform staan gidsen die je vast- en losmaken. Je begint tussen de bomen. Daarna gaan de kabels het dal over, en dan zie je pas hoe hoog je hangt.",
        ] } },
        { src: "images/costa-rica/extremo-door-het-bos.webp", alt: "Een zipline door het bos" },
        { src: "images/costa-rica/extremo-platform.webp", alt: "Op een platform tussen de bomen" },
        { src: "images/costa-rica/extremo-kabel-over-het-dal.webp", alt: "De kabels over het dal", span: 6 },
        { section: { h: "Superman en de tunnel", p: [
          "In de video komt er iemand vanaf de overkant over het dal gevlogen. Na de vlucht door de tunnel kwamen we terug bij het gebouw, waar een ara op de rand zat.",
        ] } },
{ video: "images/costa-rica/extremo-superman-video.mp4", poster: "images/costa-rica/extremo-superman-video.webp", alt: "Een zipliner komt over het dal gevlogen", tall: true, center: true },
        { src: "images/costa-rica/extremo-tunnel.webp", alt: "De ingang van de tunnel met Extremo Park erboven", span: 6 },
        { src: "images/costa-rica/extremo-tunnel-uitgang.webp", alt: "De kabel verdwijnt in de tunnel" },
        { src: "images/costa-rica/extremo-ara.webp", alt: "Een ara op het gebouw van het park" },
        { src: "images/costa-rica/extremo-bord.webp", alt: "Het bord van Monteverde Extremo Park", span: 6 },
      ],
      practical: [
        { label: "Duur", t: "Ongeveer drie uur." },
        { label: "Leeftijd", t: "Vanaf 8 jaar." },
        { label: "Gewicht", t: "Hoogstens 115 kg voor de ziplines. Voor Superman en de Tarzan-schommel minstens 50 en hoogstens 100 kg." },
        { label: "Foto's", t: "Je kan ter plaatse foto's en video's van je tour kopen." },
        { label: "Vervoer", t: "Het park haalt je op bij je hotel in Monteverde of Santa Elena." },
      ],
      tips: [
        "Reserveer vooraf, en vraag de gewichtslimieten na als je er dicht bij zit: ze verschillen per verkoper.",
        "Draag gesloten schoenen en bind lang haar vast.",
        "De tour gaat ook door bij regen. Neem dus een regenjas mee.",
        "Hang alles vast wat uit je zakken kan vallen, ook je gsm.",
      ],
    },
    {
      t: "Koffie- en chocoladetour in Monteverde",
      indeling: ["inleiding", 0, [1, 2], { midden: ["praktisch", "tips"] }],
      text: "Van cacaovrucht tot chocolade en van koffiebes tot kop koffie, bij Don Juan.",
      photos: [
        { src: "images/costa-rica/koffiebonen-in-de-hand.webp", alt: "Koffiebonen in de hand" },
        { src: "images/costa-rica/cacaovrucht.webp", alt: "Een opengesneden cacaovrucht" },
      ],
      hero: { src: "images/costa-rica/koffiezakken.webp", alt: "Zakken koffie uit Monteverde" },
      body: [
        { h: "Drie tours in één", p: [
          "Bij Don Juan in Santa Elena leer je op ongeveer twee uur hoe koffie, chocolade en rietsuiker gemaakt worden. De gids loopt met je door de plantage en laat elke stap zien, en je mag onderweg meedoen en proeven.",
          "De plantage is van een familie en is genoemd naar Don Juan Cruz, uit een van de eerste boerenfamilies van Monteverde. De koelte en de hoogte zijn hier goed voor koffie: de bessen rijpen traag en krijgen zo meer smaak.",
        ] },
        { h: "Wat kost het?", p: [
          "Reken op €44 tot €60 per persoon, naargelang waar je boekt. Wij betaalden in september 2025 €69 voor ons tweeën.",
        ] },
      ],
      gallery: [
        { section: { h: "Van cacaovrucht tot chocolade", p: [
          "Een cacaoboon komt uit een vrucht met wit, zoet vruchtvlees. Dat vruchtvlees kan je opeten, en het smaakt helemaal niet naar chocolade. De bonen erin zijn bitter. Ze moeten eerst gisten, en worden dan gedroogd, gebrand, gepeld en gemalen.",
          "Door het malen smelt het vet in de boon, en krijg je een warme, donkere pasta. Dat vet is cacaoboter. Pas met suiker erbij wordt het de chocolade die je kent.",
        ] } },
{ src: "images/costa-rica/cacaovrucht.webp", alt: "Een opengesneden cacaovrucht", span: 2, tall: true },
        { src: "images/costa-rica/cacaobonen-drogen.webp", alt: "Cacaobonen drogen", span: 4, fill: true },
        { src: "images/costa-rica/cacaobonen-pellen.webp", alt: "Gedroogde cacaobonen op tafel", span: 2, tall: true },
        { src: "images/costa-rica/cacao-proeverij.webp", alt: "Cacaoboter op een schaaltje", span: 4, fill: true },
        { src: "images/costa-rica/cacao-kopjes.webp", alt: "Beschilderde kopjes op tafel" },
        { src: "images/costa-rica/cacao-malen.webp", alt: "De cacaobonen gaan door de molen" },
        { section: { h: "Suikerriet en bananen", p: [
          "Het suikerriet gaat door een houten pers, en het sap dat eruit komt, wordt ingekookt tot suiker. Ernaast staat een beschilderde ossenkar. Zulke karren brachten vroeger de koffie van de bergen naar de kust. Ze zijn een nationaal symbool van Costa Rica en staan op de UNESCO-lijst van immaterieel erfgoed.",
        ] } },
{ src: "images/costa-rica/suikerrietpers.webp", alt: "De suikerrietpers bij een beschilderde ossenkar" },
        { src: "images/costa-rica/bananenplanten.webp", alt: "Bananenplanten op de plantage" },
        { section: { h: "Van bes tot koffie", p: [
          "Koffie groeit als rode bes aan een struik, en wordt met de hand geplukt. In elke bes zitten meestal twee bonen. De machine haalt het vruchtvlees eraf, en daarna liggen de bonen te drogen, hier zelfs in de vorm van een hart. Pas bij het branden krijgen ze hun bruine kleur en hun geur.",
        ] } },
        { src: "images/costa-rica/koffiebonen-in-de-hand.webp", alt: "Koffiebonen in de hand" },
        { src: "images/costa-rica/koffiemachine.webp", alt: "De machine die de koffiebessen verwerkt" },
        { src: "images/costa-rica/koffiebonen-drogen.webp", alt: "Drogende koffiebonen met een hart erin" },
        { src: "images/costa-rica/koffieplantage.webp", alt: "Het groen rond de plantage" },
      ],
      practical: [
        { label: "Duur", t: "Ongeveer twee uur." },
        { label: "Vertrek", t: "Meestal om 8, 10, 13 en 15 uur." },
        { label: "Taal", t: "Engels of Spaans." },
        { label: "Kledij", t: "Gesloten schoenen en iets tegen de muggen." },
      ],
      tips: [
        "Neem de tour in de voormiddag en combineer hem met de rit naar La Fortuna. Dat deden wij ook.",
        "Koffie en chocolade van de plantage kan je in het winkeltje kopen. Een mooi en licht souvenir.",
      ],
    },
    {
      t: "Waterval van La Fortuna",
      indeling: ["inleiding", "waarschuwing", [0, 1], 2, { midden: ["praktisch", "tips"] }],
      text: "Meer dan 500 treden naar beneden voor een duik onder een waterval van 70 meter.",
      photos: [
        { src: "images/costa-rica/fortuna-waterval.webp", alt: "De waterval van La Fortuna" },
        { src: "images/costa-rica/fortuna-joke-in-het-water.webp", alt: "Joke zwemt voor de waterval" },
      ],
      hero: { src: "images/costa-rica/fortuna-waterval.webp", alt: "De waterval van La Fortuna stort in een groen bekken" },
      body: [
        { h: "70 meter naar beneden", p: [
          "De waterval van La Fortuna stort 70 meter naar beneden in een turquoise bekken, midden in het regenwoud. Hij ligt op 5,5 kilometer van het dorp, aan de voet van de Cerro Chato, een slapende vulkaan naast Arenal. Rond de waterval ligt een reservaat van 85 hectare.",
          "Om er te komen neem je ongeveer 530 treden. Naar beneden doe je er een kwartier tot twintig minuten over, naar boven tot een half uur. Beneden mag je zwemmen, en er zijn redders.",
        ] },
        { h: "Van het dorp zelf", p: [
          "De waterval wordt niet uitgebaat door een bedrijf of door de staat, maar door het dorp zelf. Dat gebeurt via ADIFORT, een vereniging van inwoners die al sinds 1969 bestaat. Met de opbrengst van de tickets betalen ze onder andere wegen, scholen, sport en cultuur in La Fortuna. Er komen meer dan 120.000 bezoekers per jaar.",
        ] },
        { h: "Wat kost het?", p: [
          "Reken op ongeveer €17 tot €19 per persoon. Wij betaalden in september 2025 samen €35. Parkeren is gratis.",
        ] },
      ],
      warn: { label: "Opgelet", h: "El Salto is niet zonder gevaar", p: "Bij de touwschommel van El Salto is er geen toezicht en zijn al meerdere mensen verdronken, ook in 2026. Ga nooit het water in na regen of als de rivier hoog staat of snel stroomt. Buitenlandse Zaken raadt af om in het regenseizoen, van mei tot december, in rivieren te zwemmen." },
      gallery: [
        { section: { h: "De trappen af", p: [
          "Rond kwart over negen begonnen we aan de afdaling. Boven heb je eerst een uitkijkpunt, waar je de waterval in de verte tussen het groen ziet vallen.",
          "Onderweg zijn er rustpunten, en die zijn op de terugweg geen overbodige luxe. Bij een ervan hangt een bord dat liefdesscènes verbiedt. Niet kussen dus.",
        ] } },
        { src: "images/costa-rica/fortuna-waterval-van-ver.webp", alt: "De waterval in de verte tussen het groen", span: 6 },
{ src: "images/costa-rica/fortuna-brug.webp", alt: "Het bruggetje op het pad" },
        { src: "images/costa-rica/fortuna-trappen.webp", alt: "De trappen naar beneden" },
        { src: "images/costa-rica/fortuna-rustpunt.webp", alt: "Een kraantje met drinkwater en een bord dat liefdesscènes verbiedt", span: 6 },
        { section: { h: "Zwemmen onder de waterval", p: [
          "Beneden ligt een groot bekken met keien eromheen. Vlak bij de waterval is de stroming sterk en waait het water in je gezicht. Je kan er vanaf de rotsen in springen, met de waterval vlak achter je. Zoek je het rustiger, dan ga je iets verder in de rivier zitten.",
        ] } },
{ src: "images/costa-rica/fortuna-waterval.webp", alt: "De waterval stort in het bekken" },
        { src: "images/costa-rica/fortuna-joke-in-het-water.webp", alt: "Joke zwemt voor de waterval" },
        { video: "images/costa-rica/fortuna-sprong-video.mp4", poster: "images/costa-rica/fortuna-sprong-video.webp", alt: "Een sprong van de rots in het bekken onder de waterval", tall: true, center: true },
        { section: { h: "De touwschommel van El Salto", p: ["Bij La Fortuna ligt El Salto, een gratis zwemplek in de rivier met een touw aan een boom. Wij waren er de avond voordien, en Rob waagde zijn kans."] } },
        { video: "images/costa-rica/el-salto-touwschommel-video.mp4", poster: "images/costa-rica/el-salto-touwschommel-video.webp", alt: "Rob slingert aan het touw de rivier in bij El Salto", span: 6 },
      ],
      practical: [
        { label: "Ligging", t: "5,5 km van La Fortuna, ongeveer een kwartier rijden." },
        { label: "Open", t: "Elke dag van 7 tot 17 uur. De laatste bezoekers mogen om 16 uur binnen." },
        { label: "Trappen", t: "Ongeveer 530 treden naar beneden, en evenveel terug." },
        { label: "Parkeren", t: "Gratis, bij de ingang." },
      ],
      tips: [
        "Kom bij opening, rond 7 uur. Dan is het nog rustig.",
        "Draag schoenen die nat mogen worden: de oever ligt vol keien.",
        "Neem water mee voor de klim terug. Langs de trap kan je je fles bijvullen.",
        "Na veel regen kan zwemmen verboden zijn. Vraag het aan de kassa voor je naar beneden gaat.",
      ],
    },
    {
      t: "Hangbruggen van Místico",
      indeling: ["inleiding", [0, 1], { midden: ["praktisch", "tips"] }],
      text: "Zestien bruggen door het regenwoud, met zicht op de vulkaan Arenal.",
      photos: [
        { src: "images/costa-rica/mistico-hangbrug.webp", alt: "Een lange hangbrug door het regenwoud" },
        { src: "images/costa-rica/arenal-vulkaan.webp", alt: "De vulkaan Arenal boven het bos" },
      ],
      hero: { src: "images/costa-rica/mistico-hangbrug.webp", alt: "Een lange hangbrug door het regenwoud van Místico" },
      body: [
        { h: "Tussen de boomkruinen", p: [
          "Místico Arenal Hanging Bridges is een privéreservaat van zo'n 250 hectare bij het meer van Arenal. Het pad is 3,2 kilometer lang en gaat over zestien bruggen: tien vaste en zes hangbruggen. De langste hangbrug is bijna 100 meter, en op de hoogste hang je zo'n 50 meter boven de grond.",
          "Het regenwoud van het laagland loopt hier over in dat van de bergen, en daardoor leeft er veel. Er zijn zo'n 350 soorten vogels geteld, en met wat geluk zie je apen, luiaards, neusberen of een slang.",
          "Wij waren er rond acht uur en deden er ruim twee uur over, met veel stops.",
        ] },
        { h: "Nog altijd van de familie", p: [
          "De grond was van Adrian Castillo en Landelina Rodríguez, een boerenkoppel uit La Fortuna. Het park aanleggen duurde twaalf jaar, en vandaag houden hun kleinkinderen het open.",
        ] },
        { h: "Wat kost het?", p: [
          "Een ticket zonder gids kost ongeveer €30 per persoon. Wij betaalden in september 2025 €58 voor ons tweeën.",
        ] },
      ],
      gallery: [
        { section: { h: "Van brug naar brug", p: [
          "De hangbruggen wiebelen een beetje, zeker als er nog iemand op loopt. Door het rooster zie je het bos onder je voeten. Onderweg kom je langs een waterval.",
        ] } },
        { src: "images/costa-rica/mistico-hangbrug.webp", alt: "Een hangbrug tussen de bomen", span: 6 },
        { src: "images/costa-rica/mistico-op-de-hangbrug.webp", alt: "Op de hangbrug tussen de boomkruinen" },
        { src: "images/costa-rica/mistico-plattegrond.webp", alt: "Het plan met de bruggen van Místico" },
        { src: "images/costa-rica/mistico-uitzicht.webp", alt: "Uitzicht over het regenwoud" },
        { src: "images/costa-rica/mistico-waterval.webp", alt: "Een waterval langs het pad" },
        { section: { h: "De vulkaan Arenal", p: [
          "Arenal is 1.670 meter hoog en heeft de vorm van een perfecte kegel. Eeuwenlang was hij stil en stond hij vol bos. Tot hij op 29 juli 1968 om half acht 's ochtends uitbarstte. Drie dorpen verdwenen: Tabacón, Pueblo Nuevo en San Luis. Er vielen 87 doden. La Fortuna, aan de andere kant van de berg, bleef gespaard.",
          "Daarna bleef de vulkaan meer dan veertig jaar actief, met lava en vallende rotsen die je 's nachts zag gloeien. Zo kwamen de eerste toeristen. Sinds 2010 is hij rustig. De top zit vaak in de wolken, maar wij hadden geluk.",
        ] } },
        { src: "images/costa-rica/arenal-vulkaan.webp", alt: "De vulkaan Arenal boven het regenwoud", span: 6 },
        { src: "images/costa-rica/arenal-vanaf-de-weg.webp", alt: "Arenal vanaf de weg in de namiddag" },
        { src: "images/costa-rica/meer-van-arenal.webp", alt: "Het meer van Arenal met de vulkaan erachter" },
      ],
      practical: [
        { label: "Ligging", t: "20 km van La Fortuna, ongeveer een half uur rijden." },
        { label: "Duur", t: "Twee tot tweeënhalf uur zonder gids." },
        { label: "Parkeren", t: "Gratis. Je hebt geen 4x4 nodig." },
        { label: "Met kinderen", t: "Je kan er een buggy huren." },
      ],
      tips: [
        "Ga in de vroege ochtend. Dan zijn de dieren actiever en heb je de meeste kans om de vulkaan zonder wolken te zien.",
        "Kom je vanuit Monteverde naar La Fortuna, dan rij je langs het meer van Arenal. Stop daar zeker even.",
        "Voor de tocht heb je geen gids nodig, maar met een gids zie je meer dieren.",
      ],
    },
    {
      t: "Warmwaterbronnen van Tabacón",
      indeling: ["inleiding", "goud", [0, 1], 2, { midden: ["praktisch", "tips"] }],
      text: "Een dag drijven in een warme rivier die door de vulkaan wordt opgewarmd.",
      photos: [
        { src: "images/costa-rica/tabacon-bad-met-waterval.webp", alt: "Een warme waterval in de tuin van Tabacón" },
        { src: "images/costa-rica/tabacon-warm-bad.webp", alt: "Een warm bad tussen de planten" },
      ],
      hero: { src: "images/costa-rica/tabacon-bad-met-waterval.webp", alt: "Een warme waterval tussen de palmen van Tabacón" },
      body: [
        { h: "Een warme rivier door de jungle", p: [
          "Tabacón ligt aan de voet van de vulkaan Arenal, 12 kilometer van La Fortuna. Regenwater zakt er diep in de grond, wordt opgewarmd door het hete gesteente onder de vulkaan en komt als een warme rivier weer naar boven. Die stroomt hier door een tropische tuin. Er zijn meer dan twintig baden, van lauw tot heet, met watervallen waar je onder kan zitten.",
          "Wij waren er van de late voormiddag tot het donker werd.",
        ] },
        { h: "Een naam met een geschiedenis", p: [
          "Tabacón was vroeger een dorp. In juli 1968 merkten de bewoners dat de rivier plots zo warm werd dat het vee er niet meer uit wilde drinken. Kort daarna barstte Arenal uit, en het dorp verdween samen met Pueblo Nuevo en San Luis.",
          "De rivier bleef warm. Mensen kwamen er 's avonds baden met zicht op de gloeiende lava, en in 1993 ging op die plek het resort open.",
        ] },
        { h: "Wat kost het?", p: [
          "Goedkoop is het niet. Wij betaalden in september 2025 €174 voor ons tweeën, en nog €67 voor eten en drinken. De prijs hangt af van het seizoen en van het pakket.",
        ] },
      ],
      goldTip: { label: "Gratis alternatief", p: ["Vlak bij Tabacón stroomt dezelfde soort warme rivier ook gewoon langs de weg: El Choyín. Daar is geen toezicht en er zijn geen voorzieningen, maar je betaalt er niets."] },
      gallery: [
        { section: { h: "Baden en watervallen", p: [
          "Elk pad in de tuin komt uit bij een ander bad. Dicht bij de bron is het water het warmst, verder naar beneden koelt het af. Onder sommige watervallen kan je gaan zitten, en dat voelt als een stevige massage.",
        ] } },
        { src: "images/costa-rica/tabacon-bad-met-waterval.webp", alt: "De warme rivier valt in een bad", span: 6 },
        { src: "images/costa-rica/tabacon-waterval.webp", alt: "Een waterval in de tuin" },
        { src: "images/costa-rica/tabacon-warm-bad.webp", alt: "Een warm bad tussen de planten" },
        { src: "images/costa-rica/tabacon-brug-en-waterval.webp", alt: "Een brug bij de waterval" },
        { src: "images/costa-rica/tabacon-trap-naar-bad.webp", alt: "Een trap naar een van de baden" },
        { section: { h: "De tuin", p: [
          "Ook als je niet in het water zit, is het er mooi: palmen, bloemen en overal het geluid van de rivier. Tussen de planten staan ligbedden waar je kan uitrusten.",
        ] } },
        { video: "images/costa-rica/tabacon-tuin-video.mp4", poster: "images/costa-rica/tabacon-tuin-video.webp", alt: "De rivier door de tuin van Tabacón", span: 6 },
        { src: "images/costa-rica/tabacon-tuin.webp", alt: "De tropische tuin" },
        { src: "images/costa-rica/tabacon-tussen-de-palmen.webp", alt: "Een pad tussen de palmen" },
        { src: "images/costa-rica/tabacon-rivier.webp", alt: "De rivier tussen het groen" },
        { src: "images/costa-rica/tabacon-rivier-in-het-groen.webp", alt: "De rivier onder de bomen" },
        { section: { h: "Tot het donker wordt", p: ["Tussen het baden door aten we nacho's aan de bar. In de late namiddag gingen we nog eens in de rivier zitten, en na zonsondergang gaan de lichtjes aan."] } },
        { src: "images/costa-rica/tabacon-ligbed.webp", alt: "Een ligbed tussen de planten", span: 2, tall: true },
        { src: "images/costa-rica/tabacon-nachos.webp", alt: "Een bord nacho's aan de bar", span: 4, fill: true },
        { src: "images/costa-rica/tabacon-joke-in-de-rivier.webp", alt: "Joke onder een warme waterval", span: 2, tall: true },
        { src: "images/costa-rica/tabacon-rob-in-de-rivier.webp", alt: "Rob in de warme rivier", span: 4, fill: true },
        { src: "images/costa-rica/tabacon-schemering.webp", alt: "Tabacón bij schemering" },
        { src: "images/costa-rica/tabacon-avond.webp", alt: "Lichtjes in de tuin als het donker wordt" },
      ],
      practical: [
        { label: "Ligging", t: "12 km van La Fortuna, op de weg naar het meer van Arenal." },
        { label: "Open", t: "Elke dag van 10 tot 22 uur." },
        { label: "Tickets", t: "Een dagticket kost vanaf ongeveer €92. Vooraf reserveren." },
      ],
      tips: [
        "Kom in de voormiddag en blijf tot het donker is. In de avond is de sfeer helemaal anders.",
        "Drink genoeg water en wissel af met een kouder bad.",
        "Doe waterschoenen of slippers aan: de stenen zijn glad.",
      ],
    },
    {
      t: "Nationaal Park Cahuita",
      indeling: ["inleiding", [0, 1], [2, 3], { midden: ["praktisch", "tips"] }],
      text: "Een wandeling onder de palmen langs de Caraïbische Zee, met brulapen, wasberen en kapucijnaapjes.",
      photos: [
        { src: "images/costa-rica/cahuita-kustlijn.webp", alt: "Palmen aan de kust van Cahuita" },
        { src: "images/costa-rica/cahuita-op-de-palm.webp", alt: "Rob ligt op een palmboom boven het strand" },
      ],
      hero: { src: "images/costa-rica/cahuita-kustlijn.webp", alt: "Palmen aan de kust van Nationaal Park Cahuita" },
      body: [
        { h: "Tussen jungle en zee", p: [
          "Cahuita ligt aan de zuidelijke Caraïbische kust, op 43 kilometer van Limón. Het park beschermt het belangrijkste koraalrif van Costa Rica en het stuk regenwoud erachter. Het rif is 600 hectare groot en telt 35 soorten koraal. Er loopt één vlak pad van acht tot negen kilometer langs de kust, met aan de ene kant de jungle en aan de andere kant de zee.",
          "Wij gingen rond half negen binnen in het dorp en waren er rond één uur weer uit.",
        ] },
        { h: "Een park van het dorp", p: [
          "De eerste bewoners kwamen naar Cahuita voor de zeeschildpadden, die bij het rif kwamen eten. Later kwamen er families uit Jamaica, die aan de spoorlijn naar Limón hadden gewerkt. Je merkt het aan de muziek, het eten en het Engels dat je er op straat hoort.",
          "In 1970 werd het rif beschermd, en in 1978 werd het een nationaal park. Sinds 1998 beheert het dorp het park mee, en dat is uniek in Costa Rica. Daarom betaal je aan de kant van het dorp geen vaste prijs, maar geef je wat je wil.",
        ] },
        { h: "Wat kost het?", p: [
          "Aan de ingang in het dorp, Kelly Creek, geef je een vrije bijdrage. Aan de andere kant, bij Puerto Vargas, betaal je ongeveer €5.",
        ] },
      ],
      gallery: [
        { section: { h: "Vanuit het dorp het park in", p: ["De ingang ligt in het dorp zelf, en je loopt er al snel onder de palmen."] } },
        { src: "images/costa-rica/cahuita-ingang.webp", alt: "De ingang van het park in Cahuita", span: 6 },
        { section: { h: "Palmen boven het water", p: [
          "De palmen groeien hier schuin over het strand. Eentje lag precies goed voor een pauze. Je kan onderweg op verschillende plekken de zee in, en bij Punta Cahuita ligt het rif vlak voor de kust.",
        ] } },
        { src: "images/costa-rica/cahuita-op-de-palm.webp", alt: "Rob ligt op een schuine palmboom", span: 6 },
        { src: "images/costa-rica/cahuita-kustlijn.webp", alt: "De zee tussen de palmen" },
        { src: "images/costa-rica/cahuita-in-zee.webp", alt: "Rob in het ondiepe water" },
        { section: { h: "Wat er allemaal rondloopt", p: [
          "Een wasbeer stak met haar jong het pad over, een kapucijnaap zat te eten op een tak en boven ons hing een hele groep brulapen. Hun gebrul draagt kilometers ver, en klinkt eerder als een monster dan als een aap.",
          "In het park leven ook luiaards, neusberen en leguanen.",
        ] } },
        { video: "images/costa-rica/cahuita-pad-video.mp4", poster: "images/costa-rica/cahuita-pad-video.webp", alt: "Een wasbeer met jong op het pad", span: 6 },
        { video: "images/costa-rica/cahuita-kapucijnaap-video.mp4", poster: "images/costa-rica/cahuita-kapucijnaap-video.webp", alt: "Een kapucijnaap eet op een tak" },
        { video: "images/costa-rica/cahuita-brulapen-video.mp4", poster: "images/costa-rica/cahuita-brulapen-video.webp", alt: "Een groep brulapen in de bomen" },
        { src: "images/costa-rica/cahuita-kapucijnaap.webp", alt: "Een kapucijnaap in de struiken" },
        { src: "images/costa-rica/toekan.webp", alt: "Een toekan in een boom, die ochtend gezien" },
        { src: "images/costa-rica/cahuita-brulapen.webp", alt: "Brulapen boven het pad", span: 6 },
        { section: { h: "Pura vida en zwart zand", p: ["Pura vida hoor je overal in Costa Rica: het is hallo, dankjewel en alles goed in één. In de namiddag kwamen we nog op een strand met zwart zand."] } },
        { src: "images/costa-rica/cahuita-pura-vida.webp", alt: "Een kar met het opschrift Pura Vida", span: 6 },
        { src: "images/costa-rica/playa-negra.webp", alt: "Het strand met zwart zand" },
        { src: "images/costa-rica/playa-negra-zwart-zand.webp", alt: "Zwart zand en de zee" },
      ],
      practical: [
        { label: "Ligging", t: "In het dorp Cahuita, 43 km ten zuiden van Limón." },
        { label: "Open", t: "Vanaf 8 uur. Na 16 uur moet je het park uit zijn." },
        { label: "Pad", t: "Acht tot negen kilometer in één richting, helemaal vlak." },
        { label: "Snorkelen", t: "Mag alleen met een lokale gids." },
      ],
      tips: [
        "Kom vroeg, dan zie je de meeste dieren.",
        "Het pad gaat maar in één richting. Loop een stuk en keer om, of regel vooraf hoe je vanaf Puerto Vargas terugkomt.",
        "Laat geen eten zichtbaar liggen. De wasberen en apen weten perfect wat een rugzak is.",
        "Neem muggenspray, water en zwemkledij mee.",
        "Neem wat cash mee voor de bijdrage aan de ingang.",
      ],
    },
    {
      t: "Playa Cocles en Manzanillo",
      indeling: ["inleiding", [0, 1], 2, { midden: ["praktisch", "tips"] }],
      text: "Een gestrand schip, een schommel boven zee en zonsopgang aan de Caraïben.",
      photos: [
        { src: "images/costa-rica/manzanillo-wrak.webp", alt: "Het wrak van de Yicel op het strand bij Manzanillo" },
        { src: "images/costa-rica/cocles-zonsopgang.webp", alt: "Zonsopgang op Playa Cocles" },
      ],
      hero: { src: "images/costa-rica/manzanillo-wrak.webp", alt: "Het wrak van de Yicel op het strand bij Manzanillo" },
      body: [
        { h: "De rustige kant van het land", p: [
          "Ten zuiden van Puerto Viejo loopt een weg van 13 kilometer langs de ene na de andere baai: Playa Cocles, Playa Chiquita, Punta Uva en op het einde Manzanillo. Daar stopt de weg. Erachter begint het natuurgebied Gandoca-Manzanillo, dat sinds 1985 beschermd is en doorloopt tot aan de grens met Panama.",
          "De sfeer is hier Caraïbisch. Veel bewoners stammen af van families uit Jamaica en andere eilanden, en in de heuvels wonen de Bribri, een van de inheemse volken van Costa Rica. Het gerecht van de streek is rice and beans: rijst met bonen, gekookt in kokosmelk.",
          "En er is nog een verschil: terwijl het in september en oktober aan de Stille Oceaan het hardst regent, zijn dat hier net de droogste maanden.",
        ] },
      ],
      gallery: [
        { section: { h: "Het wrak van de Yicel", p: [
          "In december 2017 maakte het vrachtschip Yicel water, varend onder de vlag van Panama. De kapitein zette het met opzet op het strand, en niemand raakte gewond. Het schip van 41 meter ligt er nog altijd. Het zakt weg in het zand en staat vol graffiti.",
        ] } },
        { src: "images/costa-rica/manzanillo-wrak.webp", alt: "Het wrak vol graffiti op het strand", span: 6 },
        { src: "images/costa-rica/manzanillo-wrak-van-ver.webp", alt: "Het wrak vanaf het strand", span: 6 },
        { section: { h: "Een schommel boven het water", p: ["Aan een van de stranden hangt een schommel aan een boom, vlak boven de golven."] } },
        { src: "images/costa-rica/schommel-aan-zee.webp", alt: "Joke op een schommel aan zee", span: 6 },
        { section: { h: "Zonsopgang op Playa Cocles", p: [
          "Aan deze kust komt de zon op boven zee. Op onze laatste ochtend stonden we er om half zes voor op.",
          "Playa Cocles is het eerste strand na Puerto Viejo, ongeveer anderhalve kilometer lang, met een klein eilandje voor de kust. Het is een bekend strand om te surfen, en dat betekent ook: sterke stroming.",
        ] } },
        { src: "images/costa-rica/cocles-zonsopgang.webp", alt: "Zonsopgang op Playa Cocles", span: 6 },
        { src: "images/costa-rica/cocles-eilandje.webp", alt: "Het strand met het eilandje voor de kust", span: 6 },
      ],
      practical: [
        { label: "Ligging", t: "Playa Cocles ligt 3 km ten zuiden van Puerto Viejo, Manzanillo 13 km." },
        { label: "Beste tijd", t: "September en oktober, de droogste maanden aan deze kust." },
        { label: "In de buurt", t: "Het Jaguar Rescue Center in Playa Chiquita vangt gewonde dieren op. Rondleidingen van maandag tot zaterdag om 9:30 en 11:30, ongeveer €22. Een jaguar zie je er niet: het centrum is genoemd naar een weesje van vroeger." },
      ],
      tips: [
        "De stroming is op Playa Cocles erg sterk. Zwem alleen tussen de vlaggen, bij de redders.",
        "Klim niet op het wrak: het staal is doorgeroest en scherp.",
        "Huur een fiets. De weg van Puerto Viejo naar Manzanillo is vlak.",
      ],
    },
  ],
  getThere: {
    stand: "juni 2026",
    from: [
      { from: "Vanuit België", routes: [], note: "Er zijn geen rechtstreekse vluchten. Je stapt over, bijvoorbeeld in Frankfurt, Amsterdam of Parijs." },
      { from: "Vanuit Nederland", routes: [{ airport: "Amsterdam (AMS)", airline: "KLM", to: "San José", seasonal: true }] },
      { from: "Buurlanden", routes: [
        { airport: "Frankfurt (FRA)", airline: "Lufthansa", to: "San José", ours: true },
        { airport: "Parijs Charles de Gaulle (CDG)", airline: "Air France", to: "San José" },
        { airport: "Zürich (ZRH)", airline: "Edelweiss", to: "San José" },
      ] },
    ],
  },
  weetjes: [
    { label: "Geen leger", t: "Costa Rica schafte op 1 december 1948 zijn leger af, en heeft er sindsdien geen meer." },
    { label: "Natuur", t: "Het land beslaat 0,03% van de aarde, maar herbergt ongeveer 5% van alle soorten planten en dieren." },
    { label: "Twee klimaten", t: "In september en oktober regent het aan de Stille Oceaan het hardst, en is het aan de Caraïbische kust net het droogst." },
  ],
  tips: [
    "Plan je rijtijden ruim. De afstanden lijken klein, maar je rijdt door bergen en achter vrachtwagens.",
    "Reis je in september? Doe dan ook de Caraïbische kust: daar is het dan de droogste tijd van het jaar.",
    "Voor de bekende parken en Tabacón reserveer je best vooraf online.",
  ],
  practical: [
    { label: "Inreis", group: "Voor je vertrekt", t: "Je hebt een paspoort nodig. Voor een vakantie heb je als Belg geen visum nodig, wel een ticket voor je terug- of doorreis: dat kunnen ze bij aankomst vragen. Sommige luchtvaartmaatschappijen willen dat je paspoort nog zes maanden geldig is. Check de regels vlak voor vertrek." },
    { label: "Beste reistijd", group: "Voor je vertrekt", t: "Aan de Stille Oceaan en in het binnenland is het droog van december tot april. Van mei tot november is het regenseizoen. Aan de Caraïbische kust zijn september en oktober het droogst." },
    { label: "Reisadvies België", group: "Voor je vertrekt", t: "Veilig met voorzorgen", tone: "warn", link: { href: "https://diplomatie.belgium.be/nl/landen/costa-rica/reizen-naar-costa-rica-reisadvies", label: "Reisadvies van Buitenlandse Zaken" } },
    { label: "Diefstal", group: "Voor je vertrekt", t: "Diefstal komt het meest voor in toeristische gebieden en nationale parken. Laat niets in de auto liggen en vermijd in het donker te wandelen in de stad of op het strand." },
    { label: "Munt", group: "Ter plaatse", t: "De Costa Ricaanse colón. Amerikaanse dollars en bankkaarten worden op veel plaatsen aanvaard. Voor kleine winkels en eetplekken heb je cash nodig." },
    { label: "Prijzen", group: "Ter plaatse", t: "Niet goedkoop. Vooral uitstappen en inkomgelden tikken aan." },
    { label: "Fooien", group: "Ter plaatse", t: "Restaurants zetten 10% bediening op de rekening. Extra geven hoeft niet. Voor een gids is een fooi wel gebruikelijk." },
    { label: "Kraanwater", group: "Ter plaatse", t: "In de steden en toeristische plaatsen is het kraanwater doorgaans drinkbaar. Neem in afgelegen dorpen flessenwater." },
    { label: "Verkeer", group: "Ter plaatse", t: "Er wordt rechts gereden. Je Belgisch rijbewijs is 90 dagen geldig. Een internationaal rijbewijs wordt niet erkend." },
    { label: "Zwemmen", group: "Ter plaatse", t: "Aan beide kusten zijn er gevaarlijke onderstromingen. Zwem waar er redders zijn." },
    { label: "Stekker", group: "Ter plaatse", t: "Net als in de VS: 120 volt en platte stekkers. Neem een reisstekker mee." },
    { label: "Noodnummer", group: "In nood", t: "911." },
  ],
};

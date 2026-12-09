// Dutch content overlay. Lists mirror the order of lib/content.js and carry
// only the translatable fields; case studies are keyed by slug. Structural
// data (slugs, stacks, images, links) lives once, in lib/content.js.

const nl = {
  services: [
    { title: 'Webontwikkeling', description: 'Full-stack applicaties en marketingsites gebouwd om te schalen, van React-frontends tot API’s op Postgres.' },
    { title: 'Mobiele apps', description: 'Native iOS-/Android- en cross-platform apps die in de store belanden, niet alleen in een Figma-bestand.' },
    { title: 'Desktopsoftware', description: 'Cross-platform desktoptools voor interne processen, engineering en gereguleerde omgevingen.' },
    { title: 'DevOps', description: 'CI/CD, containerorkestratie en infrastructure as code, met deploys in minuten.' },
    { title: 'Cybersecurity', description: 'Dreigingsanalyse, hardening en een architectuur die standaard veilig is, voor teams die zich geen datalek kunnen veroorloven.' },
    { title: 'AI-/ML-oplossingen', description: 'Toegepaste ML: aanbevelingen, voorspellingen en workflows met LLM’s, in productie gebracht.' },
    { title: 'Automatisering', description: 'Vervang handwerk door robuuste pipelines: datasynchronisatie, rapportage, interne tooling.' },
    { title: 'UI/UX-ontwerp', description: 'Interfaces ontworpen voor de mensen die er dagelijks mee werken, niet alleen voor de demo.' },
    { title: 'Projectadvies', description: 'Technische due diligence, architectuurreview en roadmapplanning voor directieteams.' },
  ],

  process: [
    { title: 'Verkennen', description: 'Scope, randvoorwaarden en succesmaatstaven: een korte technische audit, geen verkooppraatje.' },
    { title: 'Ontwerpen', description: 'Systeemontwerp, risicoregister en een opleverplan dat je team regel voor regel kan nakijken.' },
    { title: 'Bouwen', description: 'Iteratief opleveren in wekelijkse stappen, vanaf week één zichtbaar op een stagingomgeving.' },
    { title: 'Live zetten', description: 'Uitrol naar productie met terugrolplan, monitoring en een draaiboek dat bij je team blijft.' },
    { title: 'Begeleiden', description: 'Bereikbaarheidsdienst en een onderhoudscontract, of een nette overdracht. Jij kiest.' },
  ],

  values: [
    { title: 'Eén team dat ervoor instaat', description: 'Geen overdrachten tussen onbekenden. De engineers die je project begroten, leveren het ook op.' },
    { title: 'Gedocumenteerd als uitgangspunt', description: 'Architectuurbeslissingen, draaiboeken en API-contracten staan op papier, niet alleen in iemands hoofd.' },
    { title: 'Gebouwd om over te dragen', description: 'Elk traject eindigt ermee dat je team het systeem zonder ons kan draaien, of je ons nu aanhoudt of niet.' },
  ],

  team: [
    {
      role: 'Oprichter & technisch leider',
      bio: 'Hatem begroot en leidt elk traject van THODZ. Zijn achtergrond ligt in cryptografie en systeembeveiliging, en hij werkte als technisch leider aan web-, mobiele en toegepaste ML-projecten: precies de drie gebieden waar de meeste THODZ-projecten in landen.',
      credentials: [
        'Master in cryptografie & informatiebeveiliging',
        'Technisch leider in web-, mobiele en toegepaste ML-projecten',
        'Werkt in het Frans, Engels en Arabisch',
      ],
    },
  ],

  engagements: [
    {
      name: 'Project met vaste prijs',
      placeholderPrice: 'Vanaf € 6.000',
      bestFor: 'Een afgebakend systeem met een bekende scope: een product bouwen, herbouwen of migreren.',
      billing: 'Op basis van mijlpalen. Een aanbetaling om te starten, de rest verdeeld over afgesproken opleveringen.',
      includes: [
        'Verkennende audit en scope op papier',
        'Architectuurdocument en risicoregister',
        'Wekelijkse tussenversies op een stagingomgeving',
        'Draaiboek en overdracht bij oplevering',
        '30 dagen foutherstel na de livegang',
      ],
    },
    {
      name: 'Maandelijks contract',
      placeholderPrice: 'Vanaf € 2.500 / maand',
      bestFor: 'Doorlopend productwerk waarin de scope beweegt: een roadmap in plaats van één oplevering.',
      billing: 'Een vast maandbedrag voor een afgesproken capaciteit. Opzegbaar met 30 dagen opzegtermijn.',
      includes: [
        'Afgesproken engineeringcapaciteit per maand',
        'Roadmapplanning en prioritering',
        'Doorlopend opleveren naar je omgevingen',
        'Rechtstreekse lijn met de engineers die het bouwen',
        'Maandelijkse voortgangssamenvatting op papier',
      ],
    },
    {
      name: 'Support & beheer',
      placeholderPrice: 'Vanaf € 600 / maand',
      bestFor: 'Een systeem dat al in productie draait, van jou of van ons: gepatcht, bewaakt en in de lucht.',
      billing: 'Een vast maandbedrag per responsniveau. Geen minimumduur na de eerste drie maanden.',
      includes: [
        'Monitoring, alertering en bijwerken van afhankelijkheden',
        'Afgesproken responstijd bij incidenten',
        'Kleine wijzigingen en fixes binnen een maandelijks tegoed',
        'Elk kwartaal een security- en afhankelijkhedenreview',
        'Escalatiepad naar het team dat het bouwde',
      ],
    },
    {
      name: 'Advies & audit',
      placeholderPrice: 'Vanaf € 1.200',
      bestFor: 'Je hebt een beslissing nodig, geen bouwproject: architectuurreview, technische due diligence, een second opinion.',
      billing: 'Vaste prijs voor een afgebakend traject, of een dagtarief voor doorlopend advies.',
      includes: [
        'Review van codebase en architectuur',
        'Beoordeling van security en infrastructuur',
        'Bevindingen op papier met geprioriteerde maatregelen',
        'Toelichtingssessie met je team of bestuur',
      ],
    },
  ],

  faq: [
    {
      q: 'Van wie is de code die jullie schrijven?',
      a: 'Van jou. Bij de slotbetaling gaan alle broncode, ontwerpen en documentatie die voor je project zijn gemaakt volledig op jou over, inclusief de geschiedenis van de repository. We houden geen licentie op je product en hergebruiken je code niet in het systeem van een andere klant. Waar een project opensourcecomponenten gebruikt, blijven hun eigen licenties gelden, en we noemen ze allemaal in de overdrachtsdocumentatie.',
    },
    {
      q: 'Hoe werkt de facturatie?',
      a: 'Projecten met vaste prijs worden gefactureerd op opleveringsmijlpalen: een aanbetaling om te starten, daarna de rest zodra elke mijlpaal is geaccepteerd. Contracten en supportplannen worden maandelijks vooraf gefactureerd. Facturen zijn betaalbaar in EUR, USD of DZD per overboeking. Elke factuur vermeldt precies wat erin zit.',
    },
    {
      q: 'Wat dekt het contract?',
      a: 'Een schriftelijke overeenkomst voordat er werk begint, over scope, mijlpalen, betaalvoorwaarden, overdracht van intellectueel eigendom, vertrouwelijkheid en hoe beide partijen het traject kunnen beëindigen. Wijzigingsverzoeken worden geoffreerd en schriftelijk afgesproken voordat ze gebouwd worden, zodat de scope nooit stilletjes je factuur in groeit.',
    },
    {
      q: 'Tekenen jullie een geheimhoudingsverklaring?',
      a: 'Ja, en we tekenen die van jou in plaats van op de onze te staan. Vink het vakje aan op het contactformulier en we regelen het voordat je ons iets gevoeligs stuurt. Elk traject valt onder wederzijdse vertrouwelijkheid, of er nu een aparte verklaring is getekend of niet.',
    },
    {
      q: 'Wat gebeurt er na de livegang?',
      a: 'Elk project wordt geleverd met een draaiboek, een architectuurdocument en een overdrachtssessie, zodat je team het systeem zonder ons kan draaien. Projecten met vaste prijs bevatten 30 dagen foutherstel na de livegang. Daarna kun je overstappen op een supportplan, of het volledig in eigen beheer nemen: allebei normale eindes, en we houden je infrastructuur niet vast om jou vast te houden.',
    },
    {
      q: 'Hoe snel reageren jullie?',
      a: 'Binnen één werkdag na je eerste bericht, van een engineer en niet van een salesteam. Daarna volgt een eerste gesprek om het werk af te bakenen, meestal nog diezelfde week.',
    },
    {
      q: 'Waar zitten jullie, en welke tijdzones dekken jullie?',
      a: 'We zitten in Algiers, Algerije (UTC+1) en werken remote met klanten in Europa, het Midden-Oosten en Noord-Amerika. Onze werktijden overlappen de hele Europese werkdag en een groot deel van de ochtend aan de Amerikaanse oostkust.',
    },
    {
      q: 'In welke talen werken jullie?',
      a: 'Frans, Engels en Arabisch. Dat geldt voor overleg, schriftelijke documentatie en het product zelf: we bouwen meertalige interfaces, inclusief rechts-naar-links-layouts voor het Arabisch, als normaal onderdeel van de oplevering en niet als iets dat er later bij komt.',
    },
  ],

  disciplines: ['Web', 'Mobiel', 'Desktop', 'DevOps', 'Cybersecurity', 'AI / ML', 'Automatisering', 'UI/UX', 'Advies'],

  problems: [
    {
      title: 'Ik wil online verkopen of boekingen aannemen',
      build: 'Een webwinkel of boekingsplatform met online betalen én betalen bij levering, bezorgkosten, en een beheeromgeving die je team zelf bedient.',
      gets: ['Catalogus, winkelwagen en afrekenen', 'Beheer voor bestellingen, voorraad en prijzen', 'Hosting, back-ups en monitoring'],
      first: 'Een gesprek van 30 min, daarna een scope op papier in week één.',
      refLabel: 'SADJIA CERAM: catalogus + live prijsberekening',
    },
    {
      title: 'Onze processen draaien nog op spreadsheets en telefoontjes',
      build: 'Eén interne tool voor wat je nu met de hand bijhoudt (bestellingen, zendingen, facturen, personeel), met rapportages ingebouwd.',
      gets: ['Desktop- of webapplicatie, jij kiest', 'Facturatie en rapportage op één plek', 'Rollen zodat iedereen zijn eigen deel ziet'],
      first: 'We kijken mee hoe je team nu werkt en brengen het in kaart.',
      refLabel: 'Distributiedashboard: desktop + web, één codebase',
    },
    {
      title: 'We hebben een app-idee en willen het uitbrengen',
      build: 'Je product van idee naar de App Store en Google Play: iOS, Android en web vanuit één codebase.',
      gets: ['Klikbaar ontwerp vóór de code', 'Wekelijkse builds die je kunt installeren', 'Publicatie in de stores geregeld'],
      first: 'Een sessie om versie één terug te brengen tot wat telt.',
      refLabel: 'Little Hafiz: Flutter-app, werkt offline',
    },
    {
      title: 'Ons huidige systeem is traag, broos of onveilig',
      build: 'Een audit, daarna een beslissing op papier: repareren wat er is of opnieuw bouwen, gevolgd door hardening, CI/CD en monitoring.',
      gets: ['Security- en performanceaudit', 'Geprioriteerde lijst met fixes en kosten', 'Geautomatiseerde deploys en alerts'],
      first: 'Leestoegang en een kort auditrapport.',
      refLabel: null,
    },
    {
      title: 'We willen AI inzetten waar het echt helpt',
      build: 'AI ingebouwd in één echte workflow, met een menselijke goedkeuringsstap: opstellen, classificeren, voorspellen of aanbevelen.',
      gets: ['Eén workflow, gemeten voor en na', 'Menselijke controle waar het ertoe doet', 'Je data blijft onder jouw controle'],
      first: 'Kies één workflow en bepaal wat „beter” betekent.',
      refLabel: 'Platform voor chronische zorg: AI stelt op, artsen keuren goed',
    },
    {
      title: 'We hebben een technische second opinion nodig',
      build: 'Een onafhankelijke beoordeling van een architectuur, een leveranciersvoorstel of een codebase, op papier en in gewone taal.',
      gets: ['Architectuur- en codereview', 'Risico’s gerangschikt op impact', 'Een roadmap die je team kan volgen'],
      first: 'Deel wat je hebt; wij bevestigen scope en prijs.',
      refLabel: null,
    },
  ],

  timeline: [
    { title: 'Je praat met een engineer, niet met een verkoper.', text: 'Degene die je bericht leest, begrijpt de techniek. Die belt je om je bedrijf te begrijpen en wat je nodig hebt.' },
    { title: 'Een helder plan op papier.', text: 'We bestuderen je project en zetten alles op papier: wat we bouwen, wat er mis kan gaan, en hoe we succes meten. Geen vage beloftes.' },
    { title: 'Eén vaste prijs.', text: 'Je krijgt het volledige plan en een vaste prijs. Er begint niets voordat je akkoord geeft.' },
    { title: 'Probeer het zelf terwijl we bouwen.', text: 'Al vroeg krijg je een privéversie van je product die je kunt openen en gebruiken. Die wordt regelmatig bijgewerkt, zodat je feedback geeft terwijl wijzigingen nog makkelijk en goedkoop zijn.' },
    { title: 'Veilig live gaan.', text: 'We zetten het live voor je klanten en houden het scherp in de gaten. Gaat er iets mis, dan schakelen we binnen minuten terug naar de vorige versie, nog voordat je klanten het merken. Je krijgt ook een eenvoudige handleiding om het te draaien.' },
    { title: 'Foutherstel inbegrepen, daarna kies jij.', text: 'Elke fout na de livegang wordt opgelost als onderdeel van het project, binnen de inbegrepen supportperiode. Daarna hou je ons aan voor support, of neem je het volledig over, met alles overgedragen.' },
  ],

  openSource: [
    {
      tagline: 'Je klant betaalt één keer. Nooit twee keer.',
      description: 'Een klant tikt op „Betalen” precies wanneer de verbinding wegvalt. Is de betaling doorgekomen? De meeste apps gokken, en gokken betekent dubbele afschrijvingen, boze telefoontjes en terugbetalingen. De onze vraagt het na bij je systeem en krijgt elke keer het echte antwoord. Je geld en je reputatie blijven beschermd, ook bij het slechtste bereik.',
    },
    {
      tagline: 'Actuele data, zonder de vertraging.',
      description: 'Prijzen veranderen, voorraad raakt op, bestellingen worden bijgewerkt. De meeste apps tonen óf verouderde informatie óf laden zo vaak opnieuw dat ze de batterij leegtrekken en traag worden. De onze werkt alles op het juiste moment bij, in één nette verversing. Je klanten zien altijd de werkelijkheid, en de app blijft snel.',
    },
    {
      tagline: 'Je berichten komen echt aan.',
      description: 'Je geeft geld uit om klanten terug te halen met acties, herinneringen en updates over hun bestelling. Maar op nieuwere Android-toestellen en iPhones verliezen veel apps stilletjes het recht om meldingen te sturen, en die berichten komen nooit aan. De onze handelt elk geval correct af, zodat elk bericht waarvoor je betaalt een echt mens bereikt.',
    },
    { tagline: 'Niemand typt het twee keer.', description: 'Een klant vult een lang formulier in, neemt een telefoontje aan en de telefoon sluit de app. Alles wat hij typte is weg, en vaak de klant ook. Het onze bewaart het concept tijdens het typen en zet het terug als hij terugkomt: het formulier staat precies klaar zoals hij het achterliet.' },
    { tagline: 'Uw app weet nog waar ze waren.', description: 'Een klant scrolt diep in uw catalogus, opent een product, gaat terug en staat weer bovenaan. Het onze onthoudt scrollpositie, open tabbladen, pagina’s en uitgeklapte secties, zelfs na een herstart van de app. Zo gaat iedereen verder waar hij was, in plaats van af te haken.' },
    { tagline: 'Belangrijk nieuws komt op het scherm.', description: 'Als de server meldt dat een bestelling is verzonden of een betaling mislukt, moet de klant dat meteen zien, waar hij ook is in de app. Het onze maakt van die berichten automatisch duidelijke meldingen en bewaart ze zolang de telefoon offline is. Niets belangrijks glipt erdoor.' },
    { tagline: 'De data waar uw klanten naar leven.', description: 'Ramadan-aanbiedingen, leveringen rond Eid, afspraken rond gebed en feestdagen: veel van uw klanten plannen volgens de Hijri-kalender. Het onze rekent om tussen Hijri- en Gregoriaanse data en schrijft ze in het Arabisch of Engels, nauwkeurig en zonder uw app zwaarder te maken.' },
    { tagline: 'Ook na een uur nog snel.', description: 'Sommige apps worden trager naarmate ze langer openstaan, tot ze vastlopen of crashen. De oorzaak is meestal een geheugenlek dat niemand zag. Het onze vindt die lekken al tijdens de bouw, zodat ze verholpen zijn voordat een klant er iets van merkt. In de uitgebrachte versie schakelt het zichzelf uit.' },
    { tagline: 'Knoppen die levendig aanvoelen.', description: 'Elke tik reageert met een soepele veerbeweging in de nieuwste Material 3 Expressive-stijl, toegevoegd met één regel en zonder de app zwaarder te maken. Zo’n detail dat niemand benoemt, maar waardoor een app premium aanvoelt in plaats van goedkoop.' },
    { tagline: 'Geen verrassingen op de lanceerdag.', description: 'Eén verkeerde Android- of iOS-instelling kan een release blokkeren of een store-review op het laatste moment laten mislukken. Het onze controleert de projectconfiguratie en wijst elk probleem vroeg aan. Zo bepaalt u de lanceerdatum, niet een afgewezen build.' },
    { tagline: 'Gebouwd om over te dragen.', description: 'Een commandoregeltool die elke nieuwe functie met dezelfde schone, gelaagde structuur aanmaakt. Uw app blijft overzichtelijk terwijl hij groeit, en elke ontwikkelaar die u later inhuurt vindt vanaf dag één zijn weg, in plaats van dat u betaalt om de knoop te ontwarren.' },
  ],

  caseStudies: {
    'dentidz-dental-booking': {
      tag: 'Zorg · SaaS',
      title: 'DentiDZ: tandartsafspraken voor klinieken in Algerije',
      metaTitle: 'DentiDZ: tandartsafspraken in Algerije',
      metaDescription: 'Multi-tenant platform voor tandartsafspraken in Algerije: Flutter-app voor patiënten, Arabisch dashboard en aanbetalingen tegen no-shows.',
      summary: 'Een multi-tenant afsprakenplatform voor tandartsen in Algerije: patiënten boeken in een Flutter-app, klinieken plannen hun dag in een Arabisch dashboard, en een aanbetaling maakt een geboekt tijdslot het nakomen waard.',
      metric: '5 rollen · 3 apps · 1 backend',
      before: 'Patiënten boekten telefonisch, en een gemiste afspraak kostte de kliniek het hele tijdslot.',
      after: 'Patiënten boeken en betalen een aanbetaling in de app; de kliniek ziet elk slot en elke betaling op één plek.',
      challenge: 'Tandartsklinieken in Algerije verliezen elke week uren aan afspraken waar niemand op komt dagen. Er wordt telefonisch geboekt, de patiënt heeft niets te verliezen, en de kliniek merkt pas dat het slot leeg is als de stoel leeg is. Een boekingstool alleen lost dat niet op, en een tool voor één kliniek schaalt niet: het platform moest veel zelfstandige klinieken huisvesten, hun patiënten en geld strikt gescheiden houden en een patiënt toch over alle klinieken laten zoeken op wilaya, behandeling en beschikbaarheid.',
      approach: 'We bouwden één FastAPI-backend op PostgreSQL met drie clients: een Flutter-app voor patiënten, een Next.js-dashboard voor het praktijkteam en een Super Admin-console voor het platform. Elk verzoek draagt zijn kliniek, en rolgebaseerde toegang scheidt eigenaar, tandarts, secretariaat, patiënt en platformbeheerder, zodat de scheiding op de server wordt afgedwongen en niet aan de interface wordt overgelaten. Slots zijn vergrendeld tegen dubbele boekingen en elke afspraak doorloopt een expliciete levenscyclus: betaling open, bevestigd, afgerond, geannuleerd, niet verschenen, terugbetaald of verlopen. Een betaallaag ontvangt de aanbetaling, waarbij BaridiMob handmatig wordt bevestigd tot kaartbetalingen zijn gekoppeld. Klinieken betalen een abonnement dat het platform afdwingt. De hele interface is Arabisch, van rechts naar links.',
      result: 'Het platform is klaar voor demonstratie en voorbereid op livegang: de backendtests slagen, migraties en startdata draaien op Supabase en een smoketest controleert de productieconfiguratie voor elke livegang. Aanbetaling, afsprakencyclus en abonnementen zijn van begin tot eind getest. Wat overblijft hangt af van externe contracten in plaats van code: echte CIB- en Edahabia-betalingen, herinneringen via sms en WhatsApp, echte kaarten en publicatie in de app-stores.',
      outcomes: [
        'Meerdere klinieken, op de server gescheiden per lidmaatschap',
        'Vijf rollen: Super Admin, eigenaar, tandarts, secretariaat en patiënt',
        'Zoeken op wilaya, tandarts, behandeling en beschikbaarheid',
        'Dubbele boekingen geblokkeerd, levenscyclus met zeven statussen',
        'Aanbetalingen via een betaallaag, BaridiMob handmatig bevestigd',
        'SaaS-abonnementen, per kliniek afgedwongen',
        'JWT-authenticatie met roterende refresh-tokens',
        'Arabisch webdashboard en mobiele app, van rechts naar links',
      ],
      images: [
        { alt: 'Arabisch DentiDZ-klinikdashboard met afspraken van vandaag, bevestigde boekingen, omzet en no-showpercentage', caption: 'Het klinikdashboard: boekingen, omzet en no-shows van vandaag' },
        { alt: 'Drie schermen van de DentiDZ-patiëntenapp: zoeken op wilaya en behandeling, tandartsen in de buurt en een tijd kiezen', caption: 'De patiëntenapp: zoeken, tandarts kiezen, tijd kiezen' },
        { alt: 'Tandartsprofiel, aanbetaling via CIB, Edahabia, BaridiMob of in de kliniek, en de komende afspraken van de patiënt', caption: 'Profiel, aanbetaling en eigen afspraken' },
        { alt: 'DentiDZ-afsprakenbeheer met betaalstatus, accepteren en weigeren, en aanwezigheid per boeking', caption: 'Afspraken: accepteren of weigeren, aanwezigheid noteren' },
        { alt: 'DentiDZ Super Admin-dashboard met platformomzet, klinieken, boekingen en abonnementen', caption: 'Super Admin: klinieken, abonnementen en platformomzet' },
      ],
    },
    'education-centre-management': {
      tag: 'Onderwijs · Web',
      title: 'Een platform voor bijles- en opleidingscentra',
      metaTitle: 'Platform voor opleidingscentra',
      metaDescription: 'Platform voor bijles- en opleidingscentra: cursussen, docenten, mededelingen en een openbare site, beheerd vanuit één Arabisch dashboard.',
      summary: 'Een beheerplatform voor bijles- en opleidingscentra: een openbare website met cursussen en nieuws, een beheeromgeving voor cursussen, docenten en inhoud, en een portaal waar docenten hun eigen profiel bijhouden.',
      metric: 'Website + beheer + docentenportaal',
      before: 'Cursussen, docenten en mededelingen stonden in spreadsheets, WhatsApp-groepen en op papier.',
      after: 'Eén beheeromgeving publiceert cursussen en nieuws, en de website volgt vanzelf.',
      challenge: 'Een bijles- of opleidingscentrum draait op informatie die elke week verandert: welke cursussen starten, wat ze kosten, wie ze geeft, hoeveel plaatsen er over zijn en welke mededeling leerlingen niet mogen missen. De meeste centra verdelen dat over spreadsheets, WhatsApp-groepen en een Facebookpagina die nooit helemaal actueel is, waardoor ouders bellen om te vragen wat de website al zou moeten zeggen. Het centrum had een website nodig die klopt omdat hij uit dezelfde gegevens komt waarmee het team werkt, en een beheeromgeving die eenvoudig genoeg is om zonder ontwikkelaar een cursus te publiceren.',
      approach: 'We bouwden een React- en TypeScript-applicatie op Vite, met Tailwind en shadcn/ui voor de interface en Supabase voor database en bestandsopslag. De openbare kant toont cursussen met prijs, rooster, lokaal, docent en status, publiceert mededelingen met vier prioriteitsniveaus en een doelgroep, en bevat een blog voor eigen artikelen. Het beheer maakt, wijzigt en verwijdert cursussen, docenten, mededelingen en berichten, en vat inschrijvingen, omzet en bezetting in één oogopslag samen. Docenten hebben een eigen portaal voor hun profiel en berichten aan hun leerlingen. De interface is eerst Arabisch, met Engels en een donker thema, en elke tabel valt onder de row-level security van Supabase.',
      result: 'Het centrum publiceert vanaf één plek en de website toont het zodra het is opgeslagen: een nieuwe cursus, een gewijzigde prijs of een dringende mededeling bereikt ouders zonder dat iemand een pagina bewerkt. Docenten houden hun eigen profiel bij in plaats van wijzigingen naar kantoor te sturen. De screenshots komen uit een versie met demonstratiegegevens; de getoonde cijfers zijn illustratief en geen resultaten van een klant.',
      outcomes: [
        'Openbare cursuscatalogus met prijs, rooster, lokaal, docent en vrije plaatsen',
        'Mededelingen met vier prioriteitsniveaus en een doelgroep',
        'Blog met weergaven, likes en leestijd per artikel',
        'Beheer van cursussen, docenten, mededelingen en berichten',
        'Inschrijvingen, omzet en bezetting samengevat op het dashboard',
        'Docentenportaal voor profielen en mededelingen',
        'Arabisch en Engels, van rechts naar links, met licht en donker thema',
      ],
      images: [
        { alt: 'Arabisch beheerdashboard met omzet, ingeschreven leerlingen, bezetting en recente activiteit', caption: 'Het beheerdashboard, met demonstratiegegevens' },
        { alt: 'Openbare cursuscatalogus met zoeken, filters en kaarten met prijs, rooster, lokaal en docent', caption: 'De openbare catalogus: prijs, rooster en docent bij elke cursus' },
        { alt: 'Drie mobiele schermen van de website: cursuslijst, mededelingen met een dringend bericht en de blog', caption: 'Op de telefoon: cursussen, mededelingen en blog' },
        { alt: 'Cursusbeheer met inschrijvingen tegenover capaciteit en prijs per cursus', caption: 'Cursusbeheer: inschrijvingen tegenover capaciteit' },
        { alt: 'Beheer van mededelingen met prioriteit, doelgroep, weergaven, reacties en likes per bericht', caption: 'Mededelingen: prioriteit, doelgroep en interactie' },
      ],
    },
    'surgeon-digital-clinic': {
      tag: 'Zorg · Web',
      title: 'De digitale praktijk van een chirurg, met AI-triage',
      metaTitle: 'Digitale praktijk van een chirurg met AI-triage',
      metaDescription: 'De website van een chirurg die afspraken boekt, patiënten helpt met een AI-triageassistent en hun gegevens versleutelt, met een eigen dashboard.',
      summary: 'Een website en patiëntenplatform voor een maag-darmchirurg in Algerije: kwalificaties en chirurgische voorlichting vooraan, een AI-assistent die vragen triageert, online afspraken en een privédashboard voor de praktijk.',
      client: 'Een maag-darmchirurg, Algerije',
      metric: 'Website, AI-triage en dashboard in één',
      before: 'Patiënten vonden de chirurg via via en stelden elke vraag telefonisch.',
      after: 'Ze lezen, vragen de assistent en boeken online; de chirurg werkt vanuit één dashboard.',
      challenge: 'Patiënten kiezen hun chirurg tegenwoordig online, vaak voordat ze bellen, en komen met vragen die de balie niet kan beantwoorden en waar de chirurg geen tijd voor heeft. Een visitekaartjessite verandert daar niets aan. De praktijk had een website nodig die op het eerste scherm vertrouwen wekt, routinevragen veilig beantwoordt, de andere herkent en een bezoek omzet in een geboekte afspraak. Omdat het om medische gegevens gaat, moesten namen, telefoonnummers en berichten onleesbaar blijven voor iedereen behalve de chirurg.',
      approach: 'We bouwden het op Next.js 14 met TypeScript en Tailwind, met Framer Motion voor een rustige, hoogwaardige uitstraling in marineblauw en goud. De openbare kant toont kwalificaties, ziekenhuizen en specialismen, een chirurgische videotheek, een interactieve anatomiegids, voor-en-na-resultaten en handleidingen voor en na de operatie. Een assistent op basis van Google Gemini praat met patiënten, beantwoordt algemene vragen en verwijst alles wat dringend lijkt naar de spoedeisende hulp in plaats van naar een boeking. Afspraken, berichten, beoordelingen en video’s staan in Supabase achter row-level security; namen, telefoonnummers en berichten worden vóór opslag versleuteld met AES-256-GCM, formulieren worden opgeschoond en herhaalde verzoeken begrensd. De site is als app te installeren op Android en iPhone.',
      result: 'De chirurg beheert het online deel van de praktijk vanuit één privédashboard: afspraken bevestigen, annuleren of naar Excel exporteren, patiëntberichten, beoordelingen goedkeuren en de video’s en casussen op de site. Patiënten krijgen op elk moment antwoord en boeken zonder te bellen. De openbare pagina’s in deze screenshots zijn de live site; het dashboard is getoond met demonstratiegegevens, omdat het echte patiëntendossiers bevat.',
      outcomes: [
        'Hoogwaardige, Arabischtalige website met kwalificaties, ziekenhuizen en specialismen',
        'AI-assistent die triageert en dringende gevallen naar de spoedeisende hulp verwijst',
        'Online afspraken met serverzijdig gecontroleerde beschikbaarheid',
        'Chirurgische videotheek, interactieve anatomie en handleidingen voor en na de operatie',
        'Patiëntgegevens vóór opslag versleuteld met AES-256-GCM',
        'Opgeschoonde invoer en rate limiting op elk openbaar formulier',
        'Als app te installeren op Android en iPhone',
        'Privédashboard voor afspraken, berichten, beoordelingen en inhoud',
      ],
      images: [
        { alt: 'Homepage van de chirurgensite in marineblauw en goud met monogram, specialisme, jaren ervaring en boekingsknoppen', caption: 'De live homepage: kwalificaties en boeken op het eerste scherm' },
        { alt: 'Drie mobiele schermen van de site: home, chirurgische videotheek en contactpagina', caption: 'Op de telefoon: home, videotheek en contact' },
        { alt: 'Privédashboard van de chirurg met openstaande, bevestigde en afspraken van vandaag, Excel-export en bevestigen of annuleren', caption: 'Het privédashboard, met demonstratiegegevens' },
        { alt: 'Handleiding voor de operatie over nuchter zijn, medicatie en vereiste onderzoeken, met pdf-download en link naar de medische chat', caption: 'Patiëntenhandleiding: wat te doen vóór de operatie' },
        { alt: 'Inbox in het dashboard met patiëntberichten, onderwerp en datum', caption: 'Patiëntberichten in één inbox' },
      ],
    },
    'sadjia-ceram': {
      tag: 'Retail · Web',
      title: 'SADJIA CERAM: digitale showroom',
      metaDescription: 'Een digitale productcatalogus en prijsberekening in realtime voor een tegelhandel in Oran, in zelfbediening.',
      client: 'SADJIA CERAM, Es Senia, Oran',
      summary: 'Een digitale productcatalogus en een prijsberekening in realtime voor een tegelhandel in Oran, die telefonisch offreren vervangt door zelf bladeren en berekenen.',
      metric: 'Catalogus, calculator en beheer in één oplevering',
      before: 'Klanten belden de winkel voor een prijs, tegel voor tegel en project voor project.',
      after: 'Ze bladeren door de catalogus en krijgen zelf een realtime schatting in DZD voor hun ruimte.',
      challenge: 'SADJIA CERAM verkoopt hoogwaardige vloer- en wandtegels vanuit een showroom in Es Senia, Oran. Elke aanvraag liep door hetzelfde knelpunt: een klant zag ergens een tegel, belde de showroom, beschreef hem, en wachtte terwijl iemand uitrekende wat een hele kamer zou kosten. Noch de catalogus noch de prijzen bestonden ergens waar een klant zelf bij kon, dus bracht het team de dag door met offreren aan de telefoon in plaats van verkopen, en klanten kwamen binnen zonder enig idee van hun budget.',
      approach: 'We hebben de showroom gebouwd als een product dat klanten kunnen gebruiken vóór ze bellen. De catalogus filtert op collectie, tegelmaat en type, zodat een klant terugbrengt tot de vier tegels die het overwegen waard zijn in plaats van door een spreadsheet te scrollen. Elke productpagina draagt de echte afmetingen en de echte vierkantemeterprijs. Daarbovenop zit de calculator: voer een oppervlak in, voeg meerdere tegels toe aan een project, en hij geeft een opgemaakt totaal in Algerijnse dinar, berekend met dezelfde regels die de showroom met de hand hanteert. Daarachter laat een beheeromgeving het team producten toevoegen, afbeeldingen uploaden en maten en prijzen wijzigen zonder code aan te raken of op ons te wachten. WhatsApp, Instagram en de Google Maps-locatie van de showroom zitten op elke pagina, want in deze markt eindigt de aanvraag op WhatsApp of je dat nu inplant of niet.',
      result: 'De showroom draait nu een levende catalogus en een offertetool die klanten gebruiken voordat ze de telefoon pakken, plus een beheeromgeving die het team dagelijks bedient. Een prijswijziging kost één persoon een minuut in plaats van een telefoontje naar een ontwikkelaar, wat telt in een categorie waar de prijs per vierkante meter meebeweegt met de wisselkoers.',
      outcomes: [
        'Zelfbedieningscatalogus met filters op maat, type en collectie',
        'Realtime projectcalculator per m², opgemaakt in DZD',
        'Beheer voor producten, afbeeldingen, maten en prijzen',
        'WhatsApp, social en Maps naar de fysieke showroom op elke pagina',
        'Responsief op mobiel, tablet en desktop',
      ],
      images: [
        { alt: 'Homepagina van SADJIA CERAM: collecties en uitgelichte producten met prijs per vierkante meter', caption: 'Home: collecties en uitgelichte producten, geprijsd per m²' },
        { alt: 'Productcatalogus gefilterd op tegelmaat en type', caption: 'Catalogus filteren op maat en type' },
        { alt: 'Productpagina van één tegel met afmetingen en prijs', caption: 'Productdetail met afmetingen en prijs' },
        { alt: 'Beheeromgeving voor producten, maten en prijzen', caption: 'De beheeromgeving die het showroomteam dagelijks bedient' },
      ],
    },
    'logistics-dashboard': {
      tag: 'Logistiek · Desktop',
      title: 'Dashboard voor logistiek- en distributiebeheer',
      summary: 'Een desktop- en webdashboard om transport- en distributieactiviteiten te volgen, geleverd als native app naast een webversie op Supabase.',
      metric: 'Desktop en web uit één codebase',
      before: 'Transport en distributie werden bijgehouden in losse tools en spreadsheets.',
      after: 'Eén native app, plus een webversie uit dezelfde codebase, houdt alles bij.',
      challenge:
        'Een transport- en distributiebedrijf had één systeem nodig voor wagenpark, leveringen en de financiële kant, uit te rollen als geïnstalleerd desktopgereedschap én als gehoste webtoepassing. De financiële kant is wat gewoonlijk ontsnapt: ritten worden op de ene plek ingepland, voorschotten aan chauffeurs op een andere afgerekend, leveranciersfacturen komen op papier, en wat een klant werkelijk schuldig is wordt aan het eind van de maand gereconstrueerd uit meerdere spreadsheets die elkaar tegenspreken. Niemand kan de enige vraag beantwoorden die telt: hoeveel geld zit er nu in het bedrijf en wie houdt de rest vast. Het wagenpark is zichtbaar; het geld niet.',
      approach:
        'We bouwden het dashboard één keer in Vite en TypeScript en leverden het op twee manieren: een Electron-build voor geïnstalleerd, netwerk-tolerant gebruik, en een Supabase-gedragen webdeployment, vanuit dezelfde codebase en dezelfde datalaag. Het geld is gemodelleerd als een afstemming en niet als een rapport: de kaspositie wordt afgeleid uit ontvangsten van klanten, min betalingen aan chauffeurs, min betalingen aan leveranciers, min bedrijfskosten, en het bedrag wordt als die vergelijking getoond in plaats van als totaal, zodat een getal dat fout oogt te herleiden is tot de kant die bewoog. Daaromheen staan klantrekeningen met gefactureerd, geïnd, openstaand en vooruitbetaald; de afrekening van chauffeursrekeningen; leveranciersrekeningen; en overige wagenparkkosten, elk filterbaar op een datumbereik. De interface is volledig Arabisch, van rechts naar links opgemaakt.',
      result:
        'Eén dashboard dat de distributieactiviteiten dekt en de financiën eronder, verpakt voor installatie zowel als voor het web, waarin de kaspositie een afgeleid getal is dat een leidinggevende kan controleren en niet een getal dat iemand intypte. Voorschotten en schulden staan op de klantkaart en niet in een apart boek, dus de vraag \'wat is deze klant ons schuldig\' heeft één antwoord, en dat is hetzelfde op beide builds. De maandafsluiting is geen reconstructie meer.',
      outcomes: [
        'Eén TypeScript-codebase, twee leverdoelen',
        'Electron-build voor geïnstalleerd, lokaal-eerst gebruik',
        'Supabase-gedragen webdeployment met dezelfde datalaag',
        'Kaspositie afgeleid uit een vergelijking, herleidbaar tot de boeking',
        'Klantrekeningen met gefactureerd, geïnd, openstaand en vooruitbetaald',
        'Chauffeursafrekening en leveranciersrekeningen in hetzelfde periodefilter',
        'Arabische interface, van rechts naar links door en door',
      ],
      images: [
        { alt: 'Gecombineerd financieel dashboard met cashflow, klantsaldi en chauffeursafrekeningen', caption: 'Het gecombineerde dashboard: cashflow, klantrekeningen, chauffeursafrekeningen' },
      ],
    },
    'ability-beyond-disability': {
      tag: 'Maatschappelijk · Web',
      title: 'Ability Beyond Disability',
      // The project name is the same in every language; this keeps the
      // <title> distinct from the other locales' versions of the page.
      metaTitle: 'Ability Beyond Disability: talentenplatform',
      client: 'رغم إعاقتي أبدع: landelijk talentpodium, Algerije',
      summary: 'Een tweetalige pagina (Arabisch/Engels) die de talenten en prestaties toont van mensen met een beperking in heel Algerije.',
      metric: 'Landelijk talentpodium',
      before: 'Talentvolle mensen met een beperking in heel Algerije hadden geen gezamenlijk podium.',
      after: 'Een tweetalige Arabisch-Engelse pagina die hun talenten en prestaties landelijk toont.',
      challenge:
        'Mensen met een beperking in Algerije hadden een publiek platform nodig om hun creatieve en professionele werk te tonen: een dat leest als een verzorgde etalage en niet als een liefdadigheidspagina. Dat onderscheid ís de hele opdracht, en het wordt vooral in ontwerpkeuzes beslist, niet in woorden. Een liefdadigheidspagina begint met de nood, gebruikt zachte kleuren en stockfoto\'s, en zet een donatieknop waar het werk zou moeten staan. Een etalage begint met het werk, noemt de persoon en het vakgebied zoals een portfoliosite dat zou doen, en behandelt de lezer als iemand die hen zou kunnen inhuren. Het tweede is moeilijker, want het vraagt dat het materiaal zichzelf draagt.',
      approach:
        'We ontwierpen een toegankelijke, visueel sterke statische site: een talentengalerij met vakgebied en plaats per persoon, landelijke cijfers over geregistreerde talenten en vertegenwoordigde wilaya\'s, een evenementensectie voor workshops en exposities, en een nieuwsbriefinschrijving. De galerij ís de pagina: elke kaart draagt een naam, een vakgebied, een wilaya en labels — precies de informatie die een bezoeker nodig heeft om iemand serieus te nemen in plaats van meewarig. De landelijke tellers staan onder de kop als context, niet als pleidooi. Gebouwd om snel te laden zonder backend, en geschreven in zowel het Arabisch als het Engels zodat het in beide talen natuurlijk leest in plaats van als vertaling van de ander.',
      result:
        'Een online, toegankelijke etalagesite die talent uit alle wilaya\'s van Algerije laat zien. Zonder backend is er niets draaiende te houden en niets dat uit kan vallen op de dag dat een expositie er verkeer heen stuurt — wat telt voor een platform waarvan de drukste momenten juist de ongeplande zijn. De site is bovendien goedkoop genoeg om onbeperkt te hosten, en dat is voor een gemeenschapsproject geen detail: de projecten die verdwijnen doen dat meestal omdat iemand stopte met het betalen van een server, niet omdat het materiaal op was.',
      outcomes: [
        'Talentengalerij met vakgebied, plaats en labels per persoon',
        'Landelijke cijfers: geregistreerde talenten, wilaya\'s, werken, evenementen',
        'Evenementensectie voor workshops, exposities en wedstrijden',
        'Natuurlijk geschreven in het Arabisch en het Engels, niet vertaald uit één',
        'Statische build: niets te beheren, niets dat uitvalt op een drukke dag',
        'Tweetalig Arabisch/Engels, zonder backend-afhankelijkheid',
      ],
      images: [
        { alt: 'Homepagina van Ability Beyond Disability: hero, talent van de week en landelijke cijfers', caption: 'Home: talent van de week, met de landelijke tellers eronder' },
        { alt: 'Kaarten in de talentgalerij met specialisatie, provincie en labels', caption: 'De galerij: specialisatie, provincie en labels per persoon' },
        { alt: 'Evenementensectie met workshops, exposities en wedstrijden', caption: 'Evenementen: workshops, exposities en wedstrijden' },
      ],
    },
    'little-hafiz': {
      tag: 'EdTech · Mobiel',
      title: 'Little Hafiz: app om de Koran te memoriseren',
      metaDescription: 'Flutter-app om de Koran te memoriseren, met luisteren per vers, voortgang en een installeerbare webversie.',
      summary: 'Een Flutter-app om de Koran te memoriseren voor kinderen en volwassenen, met luisteren per vers, voortgang bijhouden en een installeerbare webversie die offline werkt.',
      metric: 'Web, iOS en Android uit één codebase',
      before: 'Oefenen met memoriseren hing af van een leraar of een gedrukt exemplaar in de buurt.',
      after: 'Luisteren per vers en voortgang bijhouden op elke telefoon, ook offline.',
      challenge:
        'Apps om de Koran te memoriseren zijn er genoeg, maar weinig zijn specifiek voor kinderen gebouwd, met voortgang die ouders echt kunnen volgen. Een kinder-app heeft beperkingen die een app voor volwassenen niet heeft: het beginscherm moet bestemmingen tonen en geen menu, de knoppen moeten passen bij een hand van zes, en niets mag een verkeerde tik afstraffen. De ouder heeft een ingang nodig waar het kind niet in verdwaalt. En audio is hier geen functie maar het product: memoriseren gaat via luisteren en herhalen, dus een vers dat stopt om te bufferen verslechtert de sessie niet, het beëindigt haar — en de plekken waar deze apps gebruikt worden zijn niet altijd online. Een kind probeert een mislukte laadpoging niet opnieuw; het legt de telefoon weg.',
      approach:
        'Eén Flutter-codebase dekt het geheel: luisteren per vers, meerdere memorisatiemethodes, voortgang bijhouden, en builds voor iOS, Android en web uit dezelfde bron. Het beginscherm toont vier bestemmingen in plaats van een menu — een soera leren, luisteren en herhalen, spelletjes, en oudermodus achter een slot — in het Arabisch, van rechts naar links, met knoppen op kindermaat in plaats van verkleind uit een desktoplayout. Audio wordt gecachet zodat de luister-en-herhaallus zonder verbinding doorloopt, want de lus ís de methode. Voortgang wordt per soera vastgelegd; daar kan een ouder iets mee, met schermtijd niet.',
      result:
        'Een platformonafhankelijke memorisatie-app die rechtstreeks vanuit de browser te installeren is, zonder tussenkomst van een appwinkel. Voor bereik telt dat zwaarder dan het klinkt: een ouder gebruikt hem een minuut na het openen van een gedeelde link, zonder account, zonder beoordelingswachtrij tussen een fix en het kind dat hem nodig heeft, en zonder grote download over een mogelijk gelimiteerde verbinding. Dezelfde bron levert nog steeds de iOS- en Android-builds voor gezinnen die liever uit een winkel installeren.',
      outcomes: [
        'Luisteren per vers met navigatie door soera\'s',
        'Meerdere memorisatiemethodes en voortgang bijhouden',
        'Vier bestemmingen op het beginscherm, geen menu',
        'Gecachete audio: luisteren en herhalen werkt offline door',
        'Oudermodus achter een slot, voortgang per soera vastgelegd',
        'Arabische interface, van rechts naar links, op kindermaat',
        'Installeerbare, offline werkende PWA plus iOS- en Android-builds',
      ],
      images: [
        { alt: 'Beginscherm van Little Hafiz met memoriseren, luisteren en herhalen, spellen en oudermodus', caption: 'Home: memoriseren, luisteren en herhalen, spellen en oudermodus' },
        { alt: 'Oudermodus op de telefoon, achter een slot', caption: 'Oudermodus in de mobiele versie' },
      ],
    },
    'sahafood': {
      tag: "Foodtech · Mobiel",
      title: "SahaFood: platform voor maaltijdbezorging",
      summary: "Een platform voor maaltijdbezorging met één Flutter-app voor klanten, restaurantkoks en bezorgers, ondersteund door een NestJS-API met PostgreSQL en Redis.",
      metric: "Klanten, koks en bezorgers in één app",
      before: "Bestellingen kwamen telefonisch binnen of via platforms die op elke verkoop commissie nemen.",
      after: "Klanten bestellen in de app, koks beheren de keukenwachtrij en bezorgers leveren, op één platform.",
      challenge: "Maaltijdbezorging loopt in de doelmarkt via telefonische bestellingen en apps van derden die op elke verkoop commissie nemen en de klantrelatie bezitten. SahaFood had een eigen kanaal nodig: een app die klanten echt gebruiken, en de tools die restaurants en bezorgers daarachter nodig hebben, zonder drie aparte producten om te onderhouden.",
      approach: "Eén Flutter-app bedient alle drie de rollen; personeelsaccounts kiezen hun rol na het inloggen. Klanten registreren zich met een Algerijns telefoonnummer en OTP, vinden restaurants in de buurt op OpenStreetMap, bestellen, betalen met kaart of contant bij levering en volgen de bestelling tot aan de deur. Daarachter beheert een NestJS-API op PostgreSQL en Redis de levenscyclus van de bestelling van ‘in afwachting’ tot ‘bezorgd’, met een rolcontrole bij elke stap, een logboek van elke statuswijziging en meldingen voor de klant.",
      result: "De klant-app werkt van begin tot eind met de API: bladeren, winkelwagen, afrekenen, vouchers, beoordelingen, favorieten, meldingen en het volgen van bestellingen. De apps voor koks en bezorgers zijn gebouwd en worden op dezelfde API aangesloten.",
      outcomes: [
        "Eén Flutter-app voor klanten, koks en bezorgers",
        "Registratie per telefoon met OTP, JWT-toegangs- en verversingstokens",
        "Bestellevenscyclus met rolcontrole en een logboek van elke statuswijziging",
        "Restaurants in de buurt op OpenStreetMap, kaart of contant bij levering",
        "NestJS-, Prisma-, PostgreSQL- en Redis-API met Swagger-documentatie",
      ],
    },
    'id-verification-pipeline': {
      tag: 'Computer vision · AI/ML',
      title: 'Pipeline voor detectie en segmentatie van identiteitskaarten',
      metaTitle: 'Detectie en segmentatie van identiteitskaarten',
      metaDescription: 'Een computervisionpipeline die Algerijnse identiteitskaarten detecteert en rechttrekt, klaar voor OCR.',
      summary: 'Een computervisionpipeline die Algerijnse identiteitskaarten detecteert, segmenteert en perspectivisch rechttrekt vanuit een camerabeeld, en zo een uitsnede oplevert die klaar is voor OCR.',
      metric: 'Van camerabeeld naar OCR-klare uitsnede, op het toestel',
      challenge:
        'Een identiteitskaart betrouwbaar lezen uit een telefoonfoto betekent rotatie, halve uitsnedes en wisselend licht oplossen voordat de OCR überhaupt draait. De foto aan de balie is nooit de foto waarop een dataset is gebouwd: de kaart ligt scheef op het bureau, een hoek valt buiten beeld, een raam werpt een weerspiegeling op het laminaat, en de hand die de telefoon vasthoudt beweegt bij het afdrukken. Geef dat ongefilterd aan een OCR-engine en hij faalt niet — hij geeft plausibele onzin terug, tekens die op een naam en een nummer lijken en geen van beide zijn. Dat is erger dan niets teruggeven: niets is zichtbaar een fout, plausibele onzin belandt in een database.',
      approach:
        'We trainden een YOLOv8-segmentatiemodel op de MIDV-500-dataset om de kaart te vinden en te maskeren, met daarnaast een lichte detector met georiënteerde kaders voor live kadrering op een bewegende camera. De detectie gaat eerst en draagt een betrouwbaarheidsscore: een beeld waarover het model onzeker is wordt verworpen in plaats van doorgegeven — de goedkoopste plek om een slechte lezing te stoppen is vóór hij begint. De segmentatie levert dan het masker en daaruit de vier hoeken. Die hoeken zijn het hele punt van de tweede stap: ze laten de derde een perspectiefcorrectie toepassen die de kaart op een rechthoek projecteert, zodat een schuin gefotografeerd document plat uitkomt en niet trapeziumvormig. De uitvoer is een vaste uitsnede van 1024 × 646, rechtgetrokken en gecontroleerd op weerspiegeling voordat hij de keten verlaat. Beide modellen exporteren naar ONNX en TFLite: de inferentie draait op de telefoon.',
      result:
        'Een keten van camera naar uitsnede — detecteren, segmenteren, rechttrekken — die de OCR-engine een plat beeld van constant formaat geeft in plaats van een foto, en dat is het verschil tussen OCR die werkt en OCR die ongeveer werkt. Dat het op het toestel draait telt om twee aparte redenen: geen rekening per aanroep bij een cloud-vision-API als het volume stijgt, en een identiteitsdocument verlaat nooit de telefoon waarmee het is gefotografeerd — een veel korter antwoord aan een toezichthouder dan een verwerkersovereenkomst.',
      outcomes: [
        'YOLOv8-segmentatie getraind op de MIDV-500-dataset',
        'Detector met georiënteerde kaders voor live mobiele kadrering',
        'Betrouwbaarheidsdrempel: een onzeker beeld wordt verworpen, niet doorgegeven',
        'Extractie van vier hoeken die de perspectiefcorrectie voedt',
        'Vaste uitvoer 1024 × 646, rechtgetrokken en gecontroleerd op weerspiegeling',
        'ONNX- en TFLite-export: inferentie op het toestel, documenten nooit geüpload',
      ],
      images: [
        { alt: 'De stappen van de pipeline: detectie, segmentatie en perspectivisch rechttrekken van een identiteitskaart', caption: 'Detecteren, segmenteren, rechttrekken: van camerabeeld naar OCR-klare uitsnede' },
      ],
    },
    'tradevirtual': {
      tag: 'Fintech · Web',
      title: 'TradeVirtual: platform om met cryptohandel te oefenen',
      metaTitle: 'TradeVirtual: oefenen met cryptohandel',
      summary: 'Een speels platform om cryptohandel te oefenen met gesimuleerd geld: live koersen, XP en ranglijsten, zonder echt geld in het spel.',
      metric: '6 gevolgde assets · live koersen',
      challenge: 'Wie begint met handelen wil leren hoe cryptohandel echt voelt zonder echt geld te riskeren, en de meeste oefentools voelen als spreadsheets, niet als producten.',
      approach: 'We bouwden een volledige handelssimulator op Next.js en Prisma: live koersen die elke vijf seconden bij Binance worden opgehaald voor BTC, ETH, BNB, SOL, ADA en DOGE, een echt koop- en verkoopproces met volledige handelsgeschiedenis, en een spellaag (XP per transactie, niveaus, een wereldwijde ranglijst en XP inwisselen voor saldo) om het boeiend te houden. Inloggen gaat via Telegram in plaats van nóg een wachtwoord om te vergeten.',
      result: 'Een draaiend platform voor gesimuleerde handel met realtime koersen en een competitieve ranglijst, niet zomaar een statische demo.',
      outcomes: [
        'Live koersen van zes assets, elke vijf seconden ververst vanaf Binance',
        'Volledig koop- en verkoopproces met portefeuille en handelsgeschiedenis',
        'XP, niveaus, wereldwijde ranglijst en XP inwisselen voor saldo',
        'Inloggen via Telegram in plaats van nóg een wachtwoord',
      ],
    },
    'smart-hunter': {
      metaTitle: "SMART-HUNTER: ML-gestuurde webscanner",
      metaDescription: "ML-gestuurde scanner voor webkwetsbaarheden bij geautoriseerde pentests: brengt de app in kaart en bevestigt SQLi, XSS en CSRF.",
      tag: "Cybersecurity · AI/ML",
      title: "SMART-HUNTER: ML-gestuurde scanner voor webkwetsbaarheden",
      summary: "Een geautomatiseerde scanner voor webkwetsbaarheden voor geautoriseerde penetratietests: hij brengt de applicatie in kaart, voorspelt met een getraind model de waarschijnlijke zwakke plekken en bevestigt die met gerichte scanners.",
      metric: "Van verkenning tot risicorapport in één run",
      before: "Een assessment betekende een dozijn tools met de hand draaien en hun uitvoer aan elkaar knopen.",
      after: "Eén run brengt het doelwit in kaart, voorspelt de zwakke plekken, bevestigt de bevindingen en scoort het risico.",
      challenge: "Een webassessment betekent meestal een crawler, een fuzzer, sqlmap, een XSS-scanner en een handvol scripts na elkaar draaien en de uitvoer met de hand op elkaar afstemmen. De meeste tijd gaat naar payloads die worden verstuurd waar ze nooit kunnen werken. We wilden een tool die eerst naar de applicatie kijkt en zijn inspanning richt waar het bewijs naar wijst.",
      approach: "SMART-HUNTER crawlt pagina’s, formulieren en parameters, herkent het framework en een eventuele WAF en haalt 36 kenmerken uit wat hij ziet. Een gradient-boostingmodel, getraind op onze eigen scandata, voorspelt de waarschijnlijkste kwetsbaarheidsklassen, en de scanners draaien met die sturing: SQL-injectie (op basis van fouten, UNION, booleaans, tijdgebaseerd en out-of-band), XSS, command injection, CSRF met proof-of-conceptpagina’s, IDOR, XXE, SSRF en path traversal. Een tweede voorspelling na het testen combineert de live kenmerken met de bevestigde resultaten. Gangbare tools als sqlmap, nmap, ffuf en Commix haken in waar ze diepgang toevoegen.",
      result: "Eén terminalworkflow die van een URL naar bevestigde bevindingen en een rapport met risicoscore gaat, waarbij elke scanner ook los te gebruiken is. Elke run vult de data aan waarvan het model leert. Hij is uitsluitend bedoeld voor geautoriseerde tests.",
      outcomes: [
        "Verkenning: crawlen, parameters ontdekken, framework- en WAF-detectie",
        "ML-voorspelling in twee fasen op basis van 36 live kenmerken, voor en na het testen",
        "Scanners voor SQLi, XSS, command injection, CSRF, IDOR, XXE, SSRF en path traversal",
        "Bevestigde bevindingen en een beoordelingsrapport met risicoscore per run",
        "Integreert sqlmap, nmap, ffuf, Commix en Metasploit",
      ],
    },

    'thodz-builder': {
      tag: 'SaaS · Web',
      title: 'THODZ Builder: portfoliobouwer zonder code',
      client: 'THODZ SOLUTIONS (eigen product)',
      summary: 'Een websitebouwer met slepen en neerzetten waarmee iedereen een professionele portfoliosite in elkaar zet uit aanpasbare sjablonen, zonder code.',
      metric: '5 sjablonen · editor met slepen en neerzetten',
      before: 'Een professionele portfoliosite betekende een ontwikkelaar inhuren.',
      after: 'Kies een sjabloon, sleep blokken op hun plek, publiceer, zonder code.',
      challenge:
        'Zzp\'ers die een portfoliosite nodig hebben willen die zelden met de hand schrijven, en kunnen dat vaak ook niet. De tools die op hen mikken vallen uiteen in twee teleurstellende helften: bouwers die zo generiek zijn dat elk resultaat hetzelfde oogt, en bouwers die zo dichtgetimmerd zijn dat het eerste wat je wilt wijzigen precies het ding is dat niet kan. Wij wilden het midden: echte templates die werkelijk te bewerken zijn, zonder iemand in een code-editor te zetten. Het moeilijke is niet het slepen. Het is dat \'bewerkbaar\' en \'verwisselbaar\' tegen elkaar in trekken: hoe meer een template laat veranderen, hoe sterker je werk aan dat template vastzit, en hoe minder je een ander kunt proberen zonder opnieuw te beginnen.',
      approach:
        'We bouwden de editor rond directe manipulatie. Secties worden met slepen herordend (@dnd-kit), en elk element wordt ter plekke bewerkt: klik op de tekst en typ, klik op de afbeelding en vervang hem, open het stijlpaneel en wijzig kleuren, lettertypen en witruimte. Er zijn vijf templates met een echt standpunt in plaats van kleurvarianten op één opmaak: Modern Minimal, Creative Bold, Developer Tech, Designer Elegant en Business Professional, en wisselen ertussen laat je inhoud intact. Die laatste eigenschap is waar het datamodel voor is: inhoud leeft los van de presentatie die hem toont, zodat een template een manier is om te laten zien wat je schreef en niet de plek waar het staat. Alles slaat automatisch op. Accounts, opslag en bestanden draaien op Supabase met Prisma over Postgres, zodat een half afgemaakte site er morgen nog is.',
      result:
        'Een werkende no-code bouwer, van templatekeuze via slepen en stijlaanpassing tot aanmelden en accountbeheer, van begin tot eind. \'Van begin tot eind\' is de bewering die je bij een bouwer moet narekenen, want de demo toont altijd de editor, terwijl of iemand zijn site áf krijgt door al het andere bepaald wordt: aanmelden, een week later terugkomen bij een concept dat precies staat waar je het liet, en alsnog van template wisselen zonder een avond schrijfwerk kwijt te raken.',
      outcomes: [
        'Secties herordenen met slepen, op @dnd-kit',
        'Vijf onderscheiden templates, verwisselbaar zonder inhoudsverlies',
        'Inhoud los van presentatie opgeslagen, wat het wisselen veilig maakt',
        'Ter plekke bewerken van tekst, afbeeldingen, kleuren, lettertypen en witruimte',
        'Secties toevoegen, verwijderen, herordenen en verbergen',
        'Automatisch opslaan met Supabase-accounts op Prisma + Postgres',
      ],
      images: [
        { alt: 'Editor met het sjabloon Developer Tech en het stijlpaneel open', caption: 'Editor: het sjabloon Developer Tech met het stijlpaneel open' },
        { alt: 'Sjabloonkeuze met vijf verschillende startpunten', caption: 'Sjabloonkeuze: vijf verschillende startpunten' },
        { alt: 'Scherm voor registreren en een account aanmaken', caption: 'Registreren en een account aanmaken' },
      ],
    },
    'chronic-disease-monitoring': {
      tag: 'Healthtech · Web',
      title: 'Platform voor het volgen van chronische aandoeningen',
      summary: 'Een webapplicatie met rollen waarin patiënten metingen vastleggen en behandeladvies terugkrijgen dat door AI is opgesteld en door een arts is nagekeken.',
      metric: 'Rollen voor patiënt en arts · door een arts goedgekeurd',
      before: 'Metingen van patiënten en vervolgadvies stonden verspreid in losse aantekeningen.',
      after: 'Patiënten leggen metingen vast; AI stelt advies op dat een arts nakijkt voordat het verstuurd wordt.',
      challenge:
        'Wie een chronische aandoening beheert, heeft een eenvoudige manier nodig om metingen vast te leggen en er advies voor terug te krijgen. Een AI-model kan dat advies in seconden opstellen, en dat is nu juist het probleem: ongecontroleerde medische suggesties die rechtstreeks bij de patiënt terechtkomen zijn een aansprakelijkheid, geen functie. Het systeem moest nuttig genoeg zijn dat patiënten blijven invoeren, en veilig genoeg dat niets hen bereikt zonder dat een arts het heeft gelezen. Die tweede eis bepaalt de architectuur, want een regel volstaat niet. Een afspraak dat een arts moet goedkeuren vóór verzending is een afspraak die iemand op een drukke avond overslaat; de garantie houdt alleen stand als overslaan iets is dat het systeem niet kán uitdrukken.',
      approach: 'We bouwden de klinische controlestap in het datamodel in plaats van er bovenop. Patiënten sturen metingen in, afkomstig van medische sensoren, via een proces dat eerst voor de telefoon is ontworpen, en zien hun volledige geschiedenis. Elke inzending genereert een door AI opgesteld rapport, uitsluitend in de backend en nooit in de browser, en dat concept belandt in de wachtrij van een arts, niet in de inbox van de patiënt. Het artsaccount beoordeelt, bewerkt en keurt elk rapport en elk recept goed voordat de patiënt iets ziet; een ongecontroleerd concept heeft geen enkele route naar de patiënt. De authenticatie draait op Firebase met e-mailverificatie via eenmalige code en inloggen met Google, boven op een Realtime Database die beide kanten van de geschiedenis synchroon houdt.',
      result:
        'Een werkende patiënt-artslus (invoeren, AI-concept, klinische toetsing, vrijgave) met volledige historie aan beide kanten en geen route waarlangs ongetoetste uitvoer een patiënt bereikt. Die laatste zin ís het ontwerp: de klinische toetsing is geen stap in een werkstroom die je zou kunnen herschikken of onder druk overslaan, het is de enige verbinding tussen een concept en het patiëntscherm. Het verschil telt juist wanneer het systeem druk is en niet wanneer het wordt gedemonstreerd — en dat is het enige moment waarop een veiligheidseigenschap echt wordt beproefd.',
      outcomes: [
        'Twee rollen in één systeem: invoer door de patiënt, toetsing door de arts',
        'AI-concept beperkt tot de backend, achter klinische goedkeuring',
        'De arts bewerkt en keurt elk rapport en recept goed vóór vrijgave',
        'Toetsing afgedwongen door het datamodel, niet door een overslaanbare procedure',
        'Volledige meet- en behandelhistorie voor beide rollen',
        'Firebase Auth met e-mailverificatie via code en inloggen met Google',
        'Mobile-first responsive op elk scherm',
      ],
      images: [
        { alt: 'Patiëntendashboard met vastgelegde metingen en geschiedenis', caption: 'Patiëntendashboard: metingen en geschiedenis' },
        { alt: 'Formulier waarmee een patiënt nieuwe metingen instuurt', caption: 'Een nieuwe set metingen insturen' },
        { alt: 'Controlescherm van de arts om een door AI opgesteld rapport te bewerken en goed te keuren', caption: 'Artscontrole: elk concept wordt bewerkt en goedgekeurd vóór vrijgave' },
      ],
    },
    'giftili': {
      tag: 'Productontwerp · Web',
      title: 'Giftili: een cadeau naar huis sturen, naar Algerije',
      summary: 'Een productontwerp van 25 schermen voor een cadeaudienst voor de diaspora: kies vanuit het buitenland een cadeau, ontwerp de kaart erbij, en laat het in Algerije persoonlijk bezorgen.',
      metric: '13 klantschermen · 12 beheerschermen',
      challenge: 'Iemand in Parijs, Montreal of Dubai wil de eerste zijn die zijn moeder in Batna feliciteert. Elk onderdeel daarvan is lastig: betalen vanuit het buitenland, iets kiezen dat ook echt aankomt, een kaart schrijven in een taal die de winkel misschien niet leest, en weten dat het bezorgd is. Een webwinkel alleen lost dat niet op, want de helft van het probleem speelt zich ná de bestelling af.',
      approach: 'Van begin tot eind ontworpen, niet als winkel. De klantkant dekt de cadeaucatalogus en productpagina’s, een kaartontwerper waarin de boodschap op een echte kaart wordt gezet die gedrukt en in het pakket gestopt wordt, groepscadeaus waar meerdere mensen aan meebetalen, herinneringen voor gelegenheden, het volgen van de bestelling en een reactiemuur voor het moment van bezorging. De operationele kant is met evenveel gewicht ontworpen: bestellingen en bezorging, koeriers, klanten, producten en voorraad, bezorggebieden en kortingscodes, marketing, site-inhoud, teamrollen met inloggen in twee stappen, en analyses. Elk scherm is opgezet in het Engels, Frans en Arabisch, want de afzender en de ontvanger lezen zelden dezelfde taal.',
      result: 'Een compleet, klikbaar prototype dat beide kanten van de dienst dekt, van de afzender in de diaspora tot de koeriersrit in Algerije.',
      outcomes: [
        'Kaartontwerper met voorkant en binnenkant, stickers, foto’s en drukafwerkingen',
        'Groepscadeaus waar meerdere mensen aan bijdragen',
        'Bezorging in 67 wilaya’s met koerierstoewijzing per bestelling',
        'Beheer voor bestellingen, voorraad, koeriers, acties, inhoud en teamrollen',
        'Overal drietalig, inclusief rechts-naar-links Arabisch',
      ],
      images: [
        { alt: 'Homepagina van Giftili: kies een cadeau, schrijf een paar woorden, bezorgd in Algerije', caption: 'Home: ontvanger, gelegenheid en budget kiezen' },
        { alt: 'Kaartontwerper met kant-en-klare ontwerpen, tekst- en stickergereedschap en drukafwerkingen', caption: 'De kaartontwerper: wat gedrukt en bij het cadeau gestopt wordt' },
        { alt: 'Productpagina van een boeket met maat, kleur, extra’s en keuze van bezorgdatum', caption: 'Product: maat, extra’s, wilaya en bezorgdatum' },
        { alt: 'Beheerbord voor bestellingen en bezorging met land van afzender, wilaya, koerier en status', caption: 'Operatie: bestellingen uit het buitenland, toegewezen aan koeriers in Algerije' },
      ],
    },
    'djalil-location': {
      before: 'Boekingen in een schrift, en een dubbele boeking kwam pas aan het licht als twee klanten dezelfde auto kwamen halen.',
      after: 'Eén offline desktopapp beheert vloot, klanten en boekingen, en weigert elke overlap nog vóór het opslaan.',
      tag: 'Verhuur · Desktop',
      title: 'Djalil Location: dashboard voor een autoverhuurbedrijf',
      metaTitle: 'Djalil Location: dashboard voor autoverhuur',
      metaDescription: 'Een Windows-desktopapplicatie die eerst offline werkt: wagenpark, klanten, reserveringen en beschikbaarheid lokaal.',
      summary:
        'Een Windows-desktopapplicatie die eerst offline werkt: wagenpark, klanten, reserveringen en beschikbaarheid op een lokale database, zodat het kantoor doorwerkt zonder verbinding.',
      metric: 'Offline eerst · dubbele boeking twee keer geblokkeerd',
      challenge:
        'Een verhuurkantoor draait op een balie, niet op de cloud. Het systeem moet meteen openen, blijven werken als de verbinding wegvalt, en klant- en contractgegevens bewaren op een machine die de eigenaar beheert in plaats van op andermans server. De dure fout in dit vak is dezelfde auto twee keer voor dezelfde uren verhuren, dus de boekingsregels moeten standhouden, ook als twee reserveringen minuten na elkaar worden ingevoerd.',
      approach:
        'Gebouwd als Electron-desktopapplicatie met een interface in Vue 3 en SQLite op schijf, benaderd via een getypte IPC-laag met een vergrendeling, zodat de interface de database nooit rechtstreeks aanraakt. De toegang ligt bij de eigenaar: een wachtwoord dat bij de eerste start wordt ingesteld, Argon2-hashing, een opgeschreven herstelcode, een limiet van vijf pogingen en automatisch vergrendelen als de machine stil ligt of Windows vergrendelt. Overlap wordt twee keer gecontroleerd: live in het boekingsformulier, dat de botsende reservering of onderhoudsperiode bij naam noemt en Opslaan uitgeschakeld houdt, en nog eens binnen de schrijftransactie. De regel is halfopen tot op de minuut, dus een auto die om 10:00 terugkomt mag om 10:00 weer weg. Beschikbaarheid is een tijdlijn met balken op de minuut geplaatst en een datumbereik dat in de URL blijft staan. Back-ups draaien elke dag lokaal en naar elke S3-compatibele opslag, gecomprimeerd en versleuteld met AES-256-GCM voordat ze de machine verlaten.',
      result:
        'Alle zes fasen staan er: de schil en de database, auto’s en klanten, reserveringen met overlapbescherming, beschikbaarheid en het dashboard, instellingen en back-ups, en een ondertekend installatieprogramma per gebruiker met updates op de achtergrond. Het cloudpad voor back-ups is getest tegen een lokale server die S3 spreekt; tegen een echt account bij een aanbieder draaide het nog niet.',
      outcomes: [
        'Werkt offline tegen een lokale SQLite-database',
        'Dubbele boeking twee keer geblokkeerd: live in het formulier en nog eens in de schrijftransactie',
        'Beschikbaarheidstijdlijn tot op de minuut, met de datum waarop elke auto vrijkomt',
        'Arabisch, Frans en Engels met een echte RTL-layout, plus een licht en een donker thema',
        'Dagelijkse lokale back-ups en versleutelde S3-compatibele cloudkopieën, teruggezet via een beveiligde herstart',
        'Windows-installatieprogramma per gebruiker met automatische updates op de achtergrond',
      ],
      images: [
        { alt: 'Dashboard van de eigenaar in het Frans: tellers van het wagenpark, komende reserveringen, ophalen en terugbrengen van vandaag en de live status van het wagenpark', caption: 'Het dashboard: wagenpark, omzet van de maand en wat er vandaag beweegt' },
        { alt: 'Raster van het wagenpark in het Frans met categoriefilters en een statuslabel op elke auto', caption: 'Het wagenpark, gefilterd op categorie, elke auto gemarkeerd als vrij, verhuurd of in onderhoud' },
        { alt: 'Hetzelfde wagenparkscherm in het Arabisch, gespiegeld van rechts naar links met de zijbalk rechts', caption: 'Hetzelfde scherm in het Arabisch, gespiegeld van rechts naar links' },
        { alt: 'Beschikbaarheidsscherm met vaste periodes en een tijdlijn van reserveringen per auto over vier dagen', caption: 'Beschikbaarheid: periodes, een tijdlijn per auto en wanneer elke auto vrijkomt' },
        { alt: 'Venster voor een nieuwe reservering met klant, auto, data en tijden, een groene bevestiging dat de auto vrij is, en een geschat totaal', caption: 'Het boekingsformulier: de conflictcontrole loopt mee terwijl de data worden gekozen' },
        { alt: 'Detailpagina van een reservering met een statusverloop in drie stappen, kaarten voor klant en auto, en de data en het bedrag', caption: 'Eén reservering: statusverloop, klant, auto en bedrag' },
        { alt: 'Hetzelfde dashboard in donkere modus', caption: 'Hetzelfde dashboard in donkere modus' },
      ],
    },
    'onyxia-jewelry': {
      tag: 'Retail · Web',
      title: 'Onyxia: sieradenwinkel en orderbalie',
      metaDescription: 'Een Arabischtalige webwinkel voor een sieradenmerk, met winkelwagen, bezorging per wilaya en een beheeromgeving.',
      summary: 'Een Arabischtalige webwinkel voor een sieradenmerk, met winkelwagen, afrekenen, bezorging per wilaya en een beheeromgeving waarin de winkel bestellingen afhandelt.',
      metric: 'Winkel, beheer en bezorgtarieven',
      challenge:
        'Sieraden online verkopen in Algerije betekent de delen oplossen die een gehoste winkelwagen niet oplost: bezorging geprijsd per wilaya, telefonisch bevestigde bestellingen, en een winkelteam dat voorraad en orders moet beheren zonder code aan te raken. Een gehost platform gaat uit van één verzendtarief, een kaartbetaling en een klant die met niemand praat. Niets daarvan klopt hier: de bezorgkosten verschillen over achtenveertig wilaya\'s, de meeste bestellingen worden bij levering afgerekend na een bevestigingsgesprek, en wie de winkel runt is juwelier, geen softwarebeheerder. Alles wat een ontwikkelaar vereist om een prijs of een bezorgtarief te wijzigen is een systeem dat de winkel op den duur niet meer gebruikt.',
      approach:
        'De storefront is in de frontend bewust zonder afhankelijkheden: met de hand geschreven HTML, CSS en JavaScript zodat pagina\'s snel blijven op mobiele verbindingen, met overal een Arabische rechts-naar-links-opmaak en een taalwisselaar in de kop. Die keuze is niet stilistisch. Sieraden verkopen op fotografie, dus de pagina\'s zijn gebouwd rond grote beelden, en het budget dat die beelden op een mobiele verbinding opsouperen kan een framework er niet ook bij nemen. Daarachter staat een Express- en MongoDB-dienst voor producten, bestellingen, steden en taal, met beelduploads aan de serverkant. Het beheer hoort bij dezelfde build: producten aanmaken en bewerken, een orderlijst, en een weergave per bestelling waarmee de winkel door de dag werkt, achter een sessiegebaseerde login.',
      result:
        'Een volledige verkooplus die de winkel zelf bedient, van een klant die de catalogus doorbladert tot het team dat een bestelling als afgehandeld markeert. De delen die normaal een ontwikkelaar vragen — een product toevoegen, de foto\'s vervangen, wijzigen wat bezorging naar een wilaya kost, een bestelling door haar statussen bewegen — doet de juwelier allemaal vanuit het beheer, en dat is het verschil tussen een storefront die actueel blijft en een die een maand klopt en daarna stilletjes onjuist is. De winkel wacht op niemand om iets nieuws te verkopen.',
      outcomes: [
        'Catalogus, productpagina\'s, winkelwagen en afrekenen in het Arabisch',
        'Bezorging per stad in plaats van één vast tarief',
        'Beeldgedreven catalogus, zonder frontend-framework dat bandbreedte opeist',
        'Arabisch en Engels, met een wisselaar in de kop',
        'Beheer voor producten, afbeeldingen en orderstatus',
        'Sessiegebaseerde login voor het winkelteam',
      ],
      images: [
        { alt: 'Startpagina van Onyxia met het merkteken op een donkere sterrenhemel', caption: 'De startpagina' },
      ],
    },
    'sotex': {
      tag: 'Retail · Web',
      title: 'Sotex: één winkel, elk product, elke bestelling bijgehouden',
      metaTitle: 'Sotex: één winkel, elk product',
      metaDescription: 'Een Arabischtalige winkel voor één product tegelijk, opnieuw ingericht voor wat er verkocht wordt, met beheeromgeving.',
      summary: 'Een Arabischtalige winkel voor één product tegelijk, die opnieuw wordt ingericht voor wat er ook verkocht wordt, van een beautyset tot voertuigisolatie, waarbij elke bestelling in een beheeromgeving belandt.',
      metric: 'Dezelfde winkel, elk product · 58 wilaya’s',
      challenge:
        'Kleine verkopers in Algerije duwen vaak één product tegelijk en wisselen zodra het volgende binnenkomt. Voor elke lancering een winkel opnieuw bouwen is traag, en bestellingen die per bericht of e-mail binnenkomen raken zoek voordat iemand de klant terugbelt. De verkoper gaat ook geen catalogus bijhouden: er is één product, dat is de hele pagina, en als het product wisselt wisselt de pagina mee. Wat tussen lanceringen verschilt is niet de opmaak maar de commerciële voorwaarden — wat het ding kost, hoe die prijs tot stand komt, en welke bezorging erbij zit — dus dát zijn de delen die configuratie moeten zijn en geen code.',
      approach: 'De winkel is gebouwd rond één product tegelijk: een galerij, een prijsblok en een bestelformulier die op desktop naast elkaar staan en op de telefoon onder elkaar. Het product, de prijsregel en het bezorgaanbod veranderen met elke lancering, dus dezelfde pagina verkocht een beautyset voor een vaste 5.900 DA met gratis bezorging, en voertuigisolatie voor 750 DA per vierkante meter, zakkend naar 700 DA boven de tien, met bezorging op kantoor of thuis daar bovenop. De adresstap dekt alle 58 wilaya’s en hun baladiyat, en het telefoonnummer wordt tegen Algerijnse formaten gecontroleerd voordat de bestelling wordt aangenomen. Bestellingen worden naar Firestore geschreven, en een aparte beheerpagina achter Firebase Auth toont ze met tellers voor openstaand en afgerond en de totale omzet.',
      result:
        'Een winkel die snel op een nieuw product gericht kan worden, met alle bestellingen op één plek in plaats van verspreid over berichten. Omdat de prijsstelling een regel is en geen getal, heeft dezelfde pagina al iets per stuk verkocht en iets per vierkante meter met een volumestaffel, zonder dat een van beide een speciaal geval was dat ervoor geschreven moest worden. De winkel op het volgende product richten is een inhoudswijziging — en dat is het verschil tussen een lancering deze week en een die wacht tot een ontwikkelaar tijd heeft.',
      outcomes: [
        'Eén storefront hergebruikt voor verschillende producten en prijsregels',
        'Vaste prijs en prijs per vierkante meter, met een volumestaffel',
        'Prijsstelling als regel uitgedrukt: een nieuwe lancering is configuratie, geen code',
        'Volledige keuze van wilaya en baladiya over alle 58 wilaya\'s',
        'Validatie van Algerijnse telefoonnummers bij verzending',
        'Beheerdashboard met orderstatus en verkooptotalen',
        'Mobile-first rechts-naar-links opmaak',
      ],
      images: [
        { alt: 'Eerste lancering: een beautyset voor een vaste prijs met gratis bezorging', caption: 'Lancering één: een beautyset voor een vaste prijs, gratis bezorgd' },
        { alt: 'Dezelfde pagina die isolatie per vierkante meter verkoopt', caption: 'Lancering twee: dezelfde pagina verkoopt isolatie per vierkante meter' },
        { alt: 'Bestelling van 12 m² die in de staffel van 700 DA valt, met bezorging bij het totaal opgeteld', caption: 'Bestelling: 12 m² valt in de staffel van 700 DA, bezorging komt bij het totaal' },
        { alt: 'Beheeromgeving met elke bestelling, de status ervan en de omzettotalen', caption: 'Beheer: elke bestelling met status, en de omzettotalen' },
        { alt: 'Inlogscherm van de beheeromgeving, op Firebase Auth', caption: 'Inloggen op het beheer, op Firebase Auth' },
      ],
    },
    'gensior': {
      tag: 'Zorg · Web',
      title: 'Gensior: een Duitstalige site voor farmaceutische diensten',
      metaTitle: 'Gensior: Duitstalige farmaceutische diensten',
      summary: 'Een Duitstalige site voor een farmaceutisch adviesbureau dat werkt in het beheer van geneeskrachtig water, met een productcatalogus en een aanvraagproces.',
      metric: 'Catalogus en aanvragen, zonder server',
      challenge:
        'Een adviespraktijk in een gereguleerd veld heeft een site nodig die geloofwaardig overkomt bij apothekers en gemeenten, een productassortiment toont en aanvragen aanneemt, zonder een backend op te tuigen die onderhouden moet worden. Het publiek is smal en deskundig: bottelarijen, thermale bronnen en gemeentelijke waterbedrijven, die de praktijk al in de eerste alinea beoordelen op of het vocabulaire van de bevoegde persoon en van GMP-audits in het Duits klopt. Algemene bureautaal zakt direct voor die toets. De tweede beperking is stiller: de praktijk is één adviseur, dus wat gebouwd wordt moet jaren blijven werken zonder dat iemand het bedient — wat het gebruikelijke antwoord uitsluit, een CMS met een beheer dat gepatcht en een database die geback-upt moet worden.',
      approach:
        'Gebouwd als React single-page applicatie op Vite, met de dienstenpagina\'s, de productcatalogus en de winkelwagen als losse componenten en Framer Motion voor de overgangen, zodat wisselen tussen secties geen roundtrip kost en leest als een bedoelde beweging in plaats van herladende pagina\'s. Het contact- en bestelpad loopt via een Netlify-functie in plaats van een server, en die bestaat om precies één reden: de API-sleutel van de mailprovider moet ergens leven dat niet de browser is, en een functie is het kleinste dat daarvoor volstaat. Al het overige zijn statische bestanden op een CDN. De Duitse tekst is opgebouwd rond de belofte die de praktijk werkelijk doet — veiligheid, compliance en kwaliteit, van de bron tot de vrijgave — en niet rond een functielijst.',
      result:
        'Een site die de praktijk en haar producten in het Duits presenteert en aanvragen naar het team leidt, uitgerold zonder infrastructuur om te beheren. Het hele oppervlak waar een beheerder aan hoeft te denken is een Git-repository en één omgevingsvariabele. Er is geen server die ongepatcht kan blijven, geen beheeromgeving die gecompromitteerd kan worden en geen database die hersteld moet worden — voor een eenpersoonspraktijk minder een besparing dan het verschil tussen een site die over drie jaar nog werkt en een die stilletjes gestopt is.',
      outcomes: [
        'Diensten-, over- en productsecties in het Duits',
        'Productcatalogus met winkelwagenstroom',
        'Single-page applicatie: van sectie wisselen kost geen roundtrip',
        'Aanvragen via een serverless functie, de enige plek voor een API-sleutel',
        'Geen database, geen beheeromgeving, niets periodiek te patchen',
        'Statische uitrol, geen server te onderhouden',
      ],
      images: [
        { alt: 'Homepagina van Gensior: hero over farmaceutische diensten boven een afbeelding van water', caption: 'Home: positionering in het beheer van geneeskrachtig water' },
      ],
    },
    'focuslock': {
      tag: 'Productiviteit · Desktop',
      title: 'Focus Lock: verdien je speeltijd',
      metaDescription: 'Een Windows-applicatie die games en gekozen programma’s vergrendelt tot de taken van de dag klaar zijn.',
      summary: 'Een Windows-desktopapplicatie die games en gekozen programma’s vergrendeld houdt tot de taken van de dag klaar zijn, met XP en niveaus voor het afronden ervan.',
      metric: 'Vergrendeling gekoppeld aan taken, met XP en niveaus',
      challenge:
        'Blockers die een applicatie simpelweg verbieden worden binnen een week uitgezet. Het gedrag houdt alleen stand als wat geblokkeerd wordt iets is dat je terug kunt verdienen. Alle blockers falen op dezelfde manier: ze werken zolang het nieuw is, daarna zet de gebruiker ze uit, want het enige tussen hem en het spel is zijn eigen voornemen en de software heeft zichzelf tot tegenstander gemaakt. Strenger handhaven lost dat niet op — op je eigen machine win je die discussie uiteindelijk altijd. Wat overleeft is veranderen wát de beloning is: iets dat je verdient in plaats van iets dat je onthouden wordt.',
      approach:
        'Focus Lock keert de gebruikelijke blocker om: in plaats van games te verbieden houdt het ze achter de takenlijst en geeft ze vrij als het werk af is. De framing staat in de eerste regel van de interface — verdien je speeltijd — en focusmodus is een knop die je indrukt, geen opgelegd schema, waardoor de gebruiker auteur van de beperking blijft in plaats van onderwerp. Taken hebben een prioriteit en leveren XP op bij afronding, wat niveaus en prestaties voedt. Boven de lijst staan drie tellers: huidig niveau, XP-voortgang en afgeronde taken van die van vandaag, zodat de staat van de poort zichtbaar is vóór je begint en niet ontdekt wordt wanneer iets weigert te starten. Het is een Electron-app met een React- en TypeScript-renderer, state in Zustand, en SQLite voor duurzame lokale opslag: er verlaat niets de machine.',
      result:
        'Een werkende Windows-build, gepubliceerd onder MIT met een bijdragegids en een gedragscode. Open source is voor juist dit gereedschap de goede standaard: software die bepaalt wat je op je eigen computer mag draaien is software die je moet kunnen lezen. Er is bovendien geen account, geen synchronisatie en geen server, dus niets dat onbereikbaar kan zijn op het moment dat je iets wilt ontgrendelen — een storing die het vertrouwen in een productiviteitstool definitief zou beëindigen.',
      outcomes: [
        'Takenlijst met prioriteiten en voortgang bij afronding',
        'XP, niveaus en prestaties gekoppeld aan afgerond werk',
        'Focusmodus die de gekozen applicaties vergrendelt',
        'Drie tellers boven de lijst: niveau, XP-voortgang, taken van vandaag',
        'Focusmodus bewust gestart, niet opgelegd door een schema',
        'Lokale SQLite-opslag, zonder account en zonder synchronisatie',
        'Open source onder MIT, met een bijdragegids',
      ],
      images: [
        { alt: 'Dashboard van Focus Lock met niveau, XP-voortgang, afgeronde taken en een takenlijst', caption: 'Het dashboard: niveau, XP en de takenlijst van de dag' },
      ],
    },
  },
};

export default nl;

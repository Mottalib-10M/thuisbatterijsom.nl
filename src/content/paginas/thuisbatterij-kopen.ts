import { definePage } from '../../lib/guide-types';
import { NA_SALDEREN } from '../../lib/today';

const basis = (h: any) => h.M.batterij({ verbruik: h.P.huishouden.verbruik, panelen: h.P.huishouden.panelen, capaciteit: 5, prijs: 5000, netto: h.M.gemiddeldNetto() });

export default definePage({
  id: 'thuisbatterij-kopen', group: 'batterij', order: 90, mini: 'maxprijs',
  related: ['thuisbatterij-kosten', 'beste-thuisbatterij', 'slimme-thuisbatterij'],
  sources: ['mcBatterij', 'cbBatterij', 'btwBatterij', 'stb2025', 'stcrt2026', 'mcVerbruik'],
  nl: {
    slug: 'thuisbatterij-kopen', nav: 'Thuisbatterij kopen', card: 'Van jaarafrekening tot offerte: zeven stappen voor u tekent.',
    title: 'Thuisbatterij kopen in 2027: zeven stappen voor u tekent',
    description: 'Thuisbatterij kopen in 2027: zeven stappen van jaarafrekening tot offerte, met de hoogste prijs die zich terugverdient, vragen aan de installateur, valkuilen.',
    h1: 'Thuisbatterij kopen: zeven stappen voor u tekent',
    intro: 'Een thuisbatterij is een aankoop van duizenden euro\'s die zich vaak niet terugverdient. Met deze stappen weet u voor het tekenen of dat bij u anders is.',
    resume: (h) => `Een thuisbatterij kopen begint niet bij de winkel maar bij uw jaarafrekening. Daar staan de drie getallen die bepalen of de aankoop zich terugverdient: uw verbruik, uw teruglevering en uw leverancier. ${NA_SALDEREN ? `Sinds 1 januari 2027 is het salderen gestopt (Staatsblad 2025, 17) en levert` : `Vanaf 1 januari 2027 stopt het salderen (Staatsblad 2025, 17) en levert`} elke kWh die u opslaat in plaats van teruglevert het verschil op tussen de all-in prijs (${h.ct(h.M.allIn('2027'))}) en de netto terugleververgoeding van uw leverancier. <!--ex-->Voor een gemiddeld huishouden met ${h.num(h.P.huishouden.panelen)} panelen en een batterij van 5 kWh is dat ongeveer ${h.eur(basis(h).perJaar)} per jaar, zodat een batterij hooguit ${h.eur(h.M.maxPrijs(basis(h).perJaar, h.P.batterij.aanname.levensduur_jaar))} mag kosten om zich in ${h.num(h.P.batterij.aanname.levensduur_jaar)} jaar terug te verdienen.<!--/ex--> De Consumentenbond noemt winkelprijzen van ${h.eur(h.P.batterij.prijs_laag)} tot ${h.eur(h.P.batterij.prijs_hoog)}. De zeven stappen hieronder helpen u die twee bedragen voor uw eigen huis te bepalen, offertes te vergelijken en de valkuilen bij de aankoop te vermijden.`,
    faqs: (h) => [
      { q: 'Wanneer kan ik het best een thuisbatterij kopen: voor of na 2027?', a: `${NA_SALDEREN ? `De batterij levert pas iets op sinds 1 januari 2027. Wie in 2026 kocht, verloor dat jaar` : `De batterij gaat pas iets opleveren vanaf 1 januari 2027. Wie in 2026 koopt, verliest dat jaar`} alleen wat bij laden en ontladen weglekt, in ons voorbeeld ${h.eur(-basis(h).zon2026)}. ${NA_SALDEREN ? `Haast is er ook nu niet: eerst uw tarieven voor 2027 opvragen kost niets.` : `Er is dus geen haast: wachten tot u uw tarieven voor 2027 kent, kost niets.`}` },
      { q: 'Heb ik een vergunning of melding nodig voor een thuisbatterij?', a: 'Voor een gewone thuisbatterij binnenshuis is geen omgevingsvergunning nodig. Meld de batterij wel bij uw opstalverzekeraar en vraag of er voorwaarden zijn voor plaats en installatie. Een erkende installateur zorgt voor een eigen groep in de meterkast. Bij een appartement kijkt u ook naar de regels van de VvE.' },
      { q: 'Wat moet er in de offerte staan?', a: 'Bruikbare capaciteit, merk en type, garantie in jaren en cycli met de restcapaciteit aan het eind, rendement, omvormer, installatie, eventuele abonnementen en de totaalprijs met btw. Ontbreekt een van deze, vraag het na voor u tekent. Een volledige offerte hebt u ook nodig om aanbiedingen te vergelijken met de vergelijker op deze site.' },
      { q: 'Kan ik een thuisbatterij zelf installeren?', a: 'Stekkerbatterijen bestaan, maar een thuisbatterij met een eigen omvormer hoort door een installateur te worden aangesloten, op een eigen groep. Zelf installeren kan gevolgen hebben voor de garantie en uw verzekering. Vraag de installateur om een bewijs van de aansluiting en bewaar het bij de garantiepapieren.' },
      { q: 'Kan ik een thuisbatterij leasen of huren?', a: 'Sommige leveranciers bieden een batterij met een maandbedrag aan, vaak gekoppeld aan hun eigen contract. Tel het maandbedrag over de looptijd op en vergelijk het met de opbrengst per jaar uit de rekenhulp; kijk ook of u nog vrij kunt overstappen.' },
    ],
    body: (h) => `<h2>Stap 1: pak uw jaarafrekening</h2>
<p>Op de jaarafrekening staan twee getallen die u nodig hebt: het verbruik (afname normaal plus dal) en de teruglevering. Het werkelijke verbruik van uw huis is de afname plus de zonnestroom die u direct gebruikt; die laatste staat niet op de factuur, maar de omvormer-app toont de totale opbrengst. Trek de teruglevering af van de opbrengst en u hebt het directe verbruik. Gemiddeld verbruikt een Nederlands huishouden ${h.num(h.P.huishouden.verbruik)} kWh per jaar, volgens ${h.src('mcVerbruik', 'Milieu Centraal')}, maar de spreiding is groot.</p>
<h2>Stap 2: zoek uw tarieven voor 2027</h2>
<p>Wat de batterij oplevert, hangt af van wat uw leverancier vanaf 2027 betaalt voor teruglevering en rekent aan terugleverkosten. Leveranciers moeten die kosten vanaf januari 2027 per kWh op de factuur zetten (${h.src('stcrt2026', 'Staatscourant 2026, 28208')}). De bedragen die al gepubliceerd zijn, staan op de pagina ${h.a('terugleververgoeding', 'terugleververgoeding 2027')}. Hoe lager de netto vergoeding, hoe meer de batterij oplevert.</p>
<h2>Stap 3: bereken de hoogste prijs</h2>
<p>Vul uw eigen getallen in de rekenhulp bovenaan deze pagina in. Die geeft de hoogste prijs die zich binnen de levensduur terugverdient. Dat is uw plafond: elke offerte daarboven is een uitgave voor comfort of onafhankelijkheid, geen investering die zich terugbetaalt. Ook dat kan een goede reden zijn, als u het maar weet.</p>
${h.table(['Huishouden', 'Per jaar vanaf 2027', `Hoogste prijs (${h.num(h.P.batterij.aanname.levensduur_jaar)} jaar)`], [
  ['Gemiddeld, 10 panelen, 5 kWh', h.eur(basis(h).perJaar), h.eur(h.M.maxPrijs(basis(h).perJaar, h.P.batterij.aanname.levensduur_jaar))],
  ['Warmtepomp, 14 panelen, 10 kWh', h.eur(h.M.batterij({ verbruik: 5000, panelen: 14, capaciteit: 10, prijs: 0, netto: h.M.gemiddeldNetto() }).perJaar), h.eur(h.M.maxPrijs(h.M.batterij({ verbruik: 5000, panelen: 14, capaciteit: 10, prijs: 0, netto: h.M.gemiddeldNetto() }).perJaar, h.P.batterij.aanname.levensduur_jaar))],
  ['Elektrische auto, 20 panelen, 10 kWh', h.eur(h.M.batterij({ verbruik: 7000, panelen: 20, capaciteit: 10, prijs: 0, netto: h.M.gemiddeldNetto() }).perJaar), h.eur(h.M.maxPrijs(h.M.batterij({ verbruik: 7000, panelen: 20, capaciteit: 10, prijs: 0, netto: h.M.gemiddeldNetto() }).perJaar, h.P.batterij.aanname.levensduur_jaar))],
], 'Gemiddelde netto vergoeding, vast of variabel contract', ['l', 'r', 'r'])}
<h2>Stap 4: kies de capaciteit</h2>
<p>De batterij levert alleen wat u na zonsondergang verbruikt en vult zich alleen met wat u overdag overhoudt. Een grotere batterij dan het kleinste van die twee staat het grootste deel van het jaar half leeg. Milieu Centraal noemt ${h.num(h.P.batterij.mc_capaciteit)} kWh als gangbare maat. De tabel op ${h.a('thuisbatterij-10-kwh', 'thuisbatterij 10 kWh')} laat zien hoe snel de opbrengst per extra kWh afvlakt.</p>
<h2>Stap 5: vraag drie offertes</h2>
<p>Vraag offertes bij installateurs die geen eigen energiecontract verkopen, en bij minstens één die dat wel doet, zodat u het verschil ziet. Let op wat er in elke offerte staat: bruikbare capaciteit, cycli en jaren garantie, rendement, de omvormer, de installatie en eventuele abonnementen voor de app of de sturing. Vergelijk ze op prijs per geleverde kWh met ${h.a('beste-thuisbatterij', 'de vergelijker')}, niet op prijs per kWh capaciteit.</p>
<h2>Stap 6: controleer btw en subsidie</h2>
<p>Op een thuisbatterij betaalt u 21% btw. Terugvragen kan volgens de ${h.src('btwBatterij', 'Belastingdienst')} alleen als u er als ondernemer stroom mee inkoopt en verkoopt, met een dynamisch contract en een energiebeheersysteem; u wordt dan btw-ondernemer, met aangiften. Een landelijke subsidie is er niet, schrijft ${h.src('mcBatterij', 'Milieu Centraal')}. Sommige gemeenten hebben een lening of tijdelijke regeling: vraag het na, maar reken eerst zonder.</p>
<h2>Stap 7: plaats en veiligheid</h2>
<p>Een lithium-batterij hoort op een droge, geventileerde plek, niet in de slaapkamer en niet in de vluchtroute. Laat de installateur een eigen groep aanleggen en meld de batterij bij uw opstalverzekeraar. Kies een batterij die met elk energiecontract werkt, zodat u later vrij kunt overstappen naar een leverancier met betere voorwaarden.</p>
<h2>Thuisbatterij kopen in 2027: de valkuilen</h2>
<ul>
<li><strong>Een terugverdientijd zonder huishouden.</strong> Een verkoper die « terugverdiend in vijf jaar » belooft zonder uw verbruik te vragen, rekent met iemand anders zijn huis.</li>
<li><strong>Capaciteit zonder cycli.</strong> Een lage prijs per kWh capaciteit zegt niets als de garantie maar weinig cycli dekt.</li>
<li><strong>Gebonden aan één contract.</strong> Een batterij die alleen met de app van één leverancier stuurt, kost u vrijheid.</li>
<li><strong>Kopen in 2026 voor het salderen.</strong> ${NA_SALDEREN ? `Tot het einde van 2026 leverde opslaan niets op: de batterij verloor alleen` : `Tot het einde van 2026 levert opslaan niets op: de batterij verliest alleen`} wat bij laden en ontladen weglekt.</li>
</ul>
<p>Wat de batterij per jaar oplevert met al uw gegevens en uw leverancier, rekent de ${h.a('home', 'startpagina')}.</p>`,
  },
  en: {
    slug: 'buying-a-home-battery', nav: 'Buying a home battery', card: 'From annual statement to quote: seven steps before you sign.',
    title: 'Buying a Home Battery in the Netherlands 2027: Seven Steps',
    description: 'Buying a home battery in the Netherlands in 2027: seven steps from annual statement to quote, the highest price that pays back, installer questions, pitfalls.',
    h1: 'Buying a home battery: seven steps before you sign',
    intro: 'Buying a home battery is a purchase of thousands of euros that often does not pay back. With these steps you know before signing whether yours is different.',
    resume: (h) => `Buying a home battery does not start in a shop but with your annual statement. It holds the three figures that decide whether the purchase pays back: your use, your exports and your supplier. ${NA_SALDEREN ? `Since 1 January 2027 Dutch net metering has ended (` : `From 1 January 2027 Dutch net metering ends (`}Bulletin of Acts 2025, 17) and every kWh you store instead of exporting earns the gap between the all-in price (${h.ct(h.M.allIn('2027'))}) and your supplier's net feed-in tariff. <!--ex-->For an average household with ${h.num(h.P.huishouden.panelen)} panels and a 5 kWh battery that is about ${h.eur(basis(h).perJaar)} a year, so a battery may cost at most ${h.eur(h.M.maxPrijs(basis(h).perJaar, h.P.batterij.aanname.levensduur_jaar))} to pay back in ${h.num(h.P.batterij.aanname.levensduur_jaar)} years.<!--/ex--> The Dutch consumer association Consumentenbond quotes shop prices of ${h.eur(h.P.batterij.prijs_laag)} to ${h.eur(h.P.batterij.prijs_hoog)}. The seven steps below help you set both figures for your own home, compare quotes and avoid the pitfalls of buying.`,
    faqs: (h) => [
      { q: 'When is the best time to buy a home battery: before or after 2027?', a: `${NA_SALDEREN ? `The battery has only been earning since 1 January 2027. If you bought in 2026, that year you only lost` : `The battery only starts earning from 1 January 2027. If you buy in 2026, that year you only lose`} what leaks away in charging and discharging, ${h.eur(-basis(h).zon2026)} in our example. ${NA_SALDEREN ? `There is still no rush: asking for your 2027 rates first costs nothing.` : `There is no rush: waiting until you know your 2027 rates costs nothing.`}` },
      { q: 'Do I need a permit or notification for a home battery?', a: 'An ordinary indoor home battery needs no environmental permit. Do tell your home insurer and ask whether there are conditions on location and installation. A certified installer fits a dedicated circuit in the meter cupboard. For a flat, also check the rules of the owners’ association before installing.' },
      { q: 'What must the quote include?', a: 'Usable capacity, brand and model, warranty in years and cycles with the remaining capacity at the end, efficiency, inverter, installation, any subscriptions and the total price with VAT. If any is missing, ask before you sign. A complete quote is also what you need to compare offers with the comparison tool on this site.' },
      { q: 'Can I install a home battery myself?', a: 'Plug-in batteries exist, but a home battery with its own inverter should be connected by an installer, on a dedicated circuit. Installing it yourself can affect the warranty and your insurance. Ask the installer for a certificate of the connection and keep it with the warranty papers.' },
      { q: 'Can I lease or rent a home battery?', a: 'Some suppliers offer a battery for a monthly fee, often tied to their own contract. Add up the monthly fee over the term and compare it with the yearly gain from the calculator; also check whether you can still switch supplier freely.' },
    ],
    body: (h) => `<h2>Step 1: get your annual statement</h2>
<p>Your annual statement shows two figures you need: consumption (normal plus off-peak import) and feed-in. Your home's real use is the import plus the solar power you use straight away; the latter is not on the bill, but the inverter app shows the total yield. Subtract the feed-in from the yield and you have direct use. An average Dutch household uses ${h.num(h.P.huishouden.verbruik)} kWh a year, according to ${h.src('mcVerbruik', 'Milieu Centraal')}, but the spread is wide.</p>
<h2>Step 2: find your 2027 rates</h2>
<p>What the battery earns depends on what your supplier pays for exports from 2027 and charges in feed-in costs. Suppliers must show those costs per kWh on the bill from January 2027 (${h.src('stcrt2026', 'Government Gazette 2026, 28208')}). Rates already published are on the ${h.a('terugleververgoeding', 'feed-in tariff 2027')} page. The lower the net tariff, the more the battery earns.</p>
<h2>Step 3: work out the highest price</h2>
<p>Enter your own figures in the calculator at the top of this page. It gives the highest price that pays back within the battery's life. That is your ceiling: any quote above it is spending on comfort or independence, not an investment that pays for itself. That can be a fine reason too, as long as you know it.</p>
${h.table(['Household', 'Per year from 2027', `Highest price (${h.num(h.P.batterij.aanname.levensduur_jaar)} years)`], [
  ['Average, 10 panels, 5 kWh', h.eur(basis(h).perJaar), h.eur(h.M.maxPrijs(basis(h).perJaar, h.P.batterij.aanname.levensduur_jaar))],
  ['Heat pump, 14 panels, 10 kWh', h.eur(h.M.batterij({ verbruik: 5000, panelen: 14, capaciteit: 10, prijs: 0, netto: h.M.gemiddeldNetto() }).perJaar), h.eur(h.M.maxPrijs(h.M.batterij({ verbruik: 5000, panelen: 14, capaciteit: 10, prijs: 0, netto: h.M.gemiddeldNetto() }).perJaar, h.P.batterij.aanname.levensduur_jaar))],
  ['Electric car, 20 panels, 10 kWh', h.eur(h.M.batterij({ verbruik: 7000, panelen: 20, capaciteit: 10, prijs: 0, netto: h.M.gemiddeldNetto() }).perJaar), h.eur(h.M.maxPrijs(h.M.batterij({ verbruik: 7000, panelen: 20, capaciteit: 10, prijs: 0, netto: h.M.gemiddeldNetto() }).perJaar, h.P.batterij.aanname.levensduur_jaar))],
], 'Average net feed-in tariff, fixed or variable contract', ['l', 'r', 'r'])}
<h2>Step 4: choose the capacity</h2>
<p>The battery only delivers what you use after sunset and only fills with what you have left over in the day. A battery bigger than the smaller of those two sits half empty most of the year. Milieu Centraal mentions ${h.num(h.P.batterij.mc_capaciteit)} kWh as a common size. The table on ${h.a('thuisbatterij-10-kwh', '10 kWh home battery')} shows how fast the gain per extra kWh flattens.</p>
<h2>Step 5: get three quotes</h2>
<p>Ask for quotes from installers that sell no energy contract of their own, and from at least one that does, so you see the difference. Check what each quote contains: usable capacity, warranted cycles and years, efficiency, the inverter, installation and any subscriptions for the app or control. Compare them on price per kWh delivered with ${h.a('beste-thuisbatterij', 'the comparison tool')}, not on price per kWh of capacity.</p>
<h2>Step 6: check VAT and subsidy</h2>
<p>You pay 21% VAT on a home battery. According to the ${h.src('btwBatterij', 'Dutch Tax Administration')} you can only reclaim it if you buy and sell power with it as a business, with a dynamic contract and an energy management system; you then become VAT-registered, with returns to file. There is no national subsidy, writes ${h.src('mcBatterij', 'Milieu Centraal')}. Some municipalities offer a loan or a temporary scheme: ask, but work it out without first.</p>
<h2>Step 7: location and safety</h2>
<p>A lithium battery belongs in a dry, ventilated place, not in a bedroom and not on an escape route. Have the installer fit a dedicated circuit and tell your home insurer. Choose a battery that works with any energy contract, so you can later switch freely to a supplier with better terms.</p>
<h2>Buying a home battery: the pitfalls</h2>
<ul>
<li><strong>A payback time without a household.</strong> A seller promising « pays back in five years » without asking your use is working with someone else's home.</li>
<li><strong>Capacity without cycles.</strong> A low price per kWh of capacity means nothing if the warranty covers few cycles.</li>
<li><strong>Tied to one contract.</strong> A battery that only steers with one supplier's app costs you freedom.</li>
<li><strong>Buying in 2026 for net metering.</strong> ${NA_SALDEREN ? `Until the end of 2026 storing earned nothing: the battery only lost` : `Until the end of 2026 storing earns nothing: the battery only loses`} what leaks away in charging and discharging.</li>
</ul>
<p>What the battery earns each year with all your figures and your supplier is worked out on the ${h.a('home', 'home page')}.</p>`,
  },
});

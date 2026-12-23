import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'salderingsregeling-zonnepanelen', group: 'terugleveren', order: 30, tool: 'salderen',
  related: ['terugleververgoeding', 'home', 'batterij-zonnepanelen'],
  sources: ['stb2025', 'rijksSalderen', 'eersteKamer', 'mcPanelen', 'cbs', 'sleuteltabel2027', 'coolblue', 'innova', 'essentStaffel', 'delta2026'],
  nl: {
    slug: 'salderingsregeling-zonnepanelen', nav: 'Einde salderingsregeling', card: 'Wat het einde van salderen op 1 januari 2027 u per jaar kost.',
    title: 'Salderingsregeling zonnepanelen 2027: wat kost het einde?',
    description: 'Salderingsregeling zonnepanelen stopt op 1 januari 2027: bereken wat uw teruglevering in 2026 en 2027 waard is en hoeveel u per jaar misloopt zonder batterij.',
    h1: 'Einde salderingsregeling: wat kost het u per jaar?',
    intro: 'De salderingsregeling voor zonnepanelen stopt. Vul uw verbruik, het aantal panelen en uw leverancier in: u ziet wat uw teruggeleverde stroom in 2026 en in 2027 waard is.',
    resume: (h) => { const s = h.M.salderen({ verbruik: h.P.huishouden.verbruik, panelen: h.P.huishouden.panelen, netto: h.M.gemiddeldNetto() }); return `De salderingsregeling laat huishoudens met zonnepanelen de stroom die ze teruggeven wegstrepen tegen de stroom die ze afnemen. Elke gesaldeerde kWh is daardoor de volle prijs waard: kale stroomprijs, energiebelasting en btw, samen ${h.ct(h.M.allIn('2026'))} in 2026. De Eerste Kamer heeft de wet die salderen beëindigt aangenomen; ze staat in Staatsblad 2025, 17 en geldt vanaf ${h.date(h.P.salderen.einde)}. Daarna krijgt u voor elke teruggeleverde kWh alleen nog de vergoeding van uw leverancier min zijn terugleverkosten. <!--ex-->Voor een gemiddeld huishouden met ${h.num(h.P.huishouden.panelen)} panelen gaat de waarde van de teruglevering van ${h.eur(s.waarde2026)} naar ${h.eur(s.waarde2027)} per jaar: een verlies van ongeveer ${h.eur(-s.verschil)}.<!--/ex--> Stroom die u op het moment zelf verbruikt, blijft even veel waard. De rekenhulp hierboven rekent het verlies uit voor uw verbruik, uw panelen en uw leverancier.`; },
    faqs: (h) => [
      { q: 'Is het einde van de salderingsregeling definitief?', a: `Ja. De wet is gepubliceerd in Staatsblad 2025, 17 en treedt in werking op ${h.date(h.P.salderen.einde)}. Er is geen afbouw in stappen meer: salderen stopt in één keer. Alles wat u vanaf die datum teruglevert, levert alleen de vergoeding van uw leverancier min zijn terugleverkosten op.` },
      { q: 'Wat gebeurt er met salderen bij een jaarafrekening die over de jaarwisseling loopt?', a: 'De leverancier moet het verbruik en de teruglevering tot 31 december 2026 nog salderen. Hij doet dat met de meterstanden op die datum of, als die er niet zijn, met een schatting naar rato. Controleer daarom de meterstand rond de jaarwisseling op uw factuur.' },
      { q: 'Moet ik mijn zonnepanelen nu nog laten plaatsen?', a: `Zonnepanelen blijven lonen voor de stroom die u zelf verbruikt. Milieu Centraal rekent met een terugverdientijd die na 2027 langer wordt, omdat de teruggeleverde stroom minder oplevert. Hoe groter het deel dat u direct gebruikt, hoe kleiner het verlies. Reken het voor uw eigen huis door met de rekenhulp op deze pagina.` },
      { q: 'Blijft de energiebelasting gelijk als salderen stopt?', a: `Nee, het tarief verandert los daarvan. In het Belastingplan 2027 gaat het van ${h.ct(h.P.eb['2026'].tarief_excl)} naar ${h.ct(h.P.eb['2027'].tarief_excl)} per kWh zonder btw. De Eerste Kamer heeft het Belastingplan 2027 op 15 december 2026 aangenomen (Staatsblad 2026, 484). De rekenhulp gebruikt het tarief uit de sleuteltabel van dat Belastingplan; de Belastingdienst had zijn tarieventabel voor 2027 op 23 december 2026 nog niet gepubliceerd.` },
    ],
    body: (h) => { const s = h.M.salderen({ verbruik: h.P.huishouden.verbruik, panelen: h.P.huishouden.panelen, netto: h.M.gemiddeldNetto() }); return `<h2>Hoe salderen tot eind 2026 werkt</h2>
<p>Uw meter telt twee stromen: wat u afneemt en wat u teruglevert. Bij salderen trekt de leverancier de teruglevering af van de afname, tot het niveau van uw afname. Hebt u ${h.num(s.tekort)} kWh afgenomen en ${h.num(s.overschot)} kWh teruggeleverd, dan betaalt u voor ${h.num(Math.max(0, s.tekort - s.overschot))} kWh. Elke weggestreepte kWh bespaart de volle prijs.</p>
<h2>Wat er op 1 januari 2027 verandert</h2>
${h.table(['', '2026', '2027'], [
  ['Waarde van een teruggeleverde kWh', `${h.ct(h.M.allIn('2026'))} (gesaldeerd)`, `${h.ct(h.M.gemiddeldNetto())} (netto gemiddeld)`],
  ['Waarde van een zelf verbruikte kWh', h.ct(h.M.allIn('2026')), h.ct(h.M.allIn('2027'))],
  ['Teruglevering voorbeeldhuishouden per jaar', h.eur(s.waarde2026), h.eur(s.waarde2027)],
], `Gemiddeld huishouden, ${h.num(h.P.huishouden.panelen)} panelen; 2026 met de vergoeding en terugleverkosten van 2026, 2027 met de netto vergoeding, beide als gemiddelde van de leveranciers met een gepubliceerd 2027-tarief`, ['l', 'r', 'r'])}
<p>Ook in 2026 is de teruglevering minder waard dan de volle prijs maal de kWh: de vier leveranciers in onze tabel rekenen nu al terugleverkosten over alles wat u teruglevert, ook over het deel dat wordt weggestreept. In het voorbeeld is dat gemiddeld ${h.eur(s.kosten2026)} per jaar. Wat u boven uw verbruik teruglevert, krijgt de vergoeding van 2026 (gemiddeld ${h.ct(s.vergoeding2026)} per kWh).</p>
<p>Tot ${h.date(h.P.salderen.min_vergoeding_tot)} moet de vergoeding minstens ${h.pct(h.P.salderen.min_vergoeding_aandeel)} van de kale leveringsprijs zijn. Daar mogen de terugleverkosten nog af. Wat de leveranciers concreet betalen, staat op de pagina ${h.a('terugleververgoeding', 'terugleververgoeding 2027')}.</p>
<h2>Het verlies beperken</h2>
<p>Alles wat u op het moment zelf verbruikt, valt buiten de regeling en houdt zijn waarde: zet de wasmachine, de vaatwasser en het laden van de auto op het middaguur. Een ${h.a('batterij-zonnepanelen', 'batterij bij uw zonnepanelen')} verschuift een deel van het overschot naar de avond. Of die zich terugverdient, rekent de ${h.a('home', 'startpagina')} uit.</p>`; },
  },
  en: {
    slug: 'net-metering-solar-panels', nav: 'End of net metering', card: 'What the end of net metering on 1 January 2027 costs you each year.',
    title: 'Net Metering Netherlands 2027: What Solar Owners Lose',
    description: 'Dutch net metering for solar panels (salderingsregeling) ends on 1 January 2027: what your exported power is worth in 2026 and 2027 and what you lose a year.',
    h1: 'End of Dutch net metering: what it costs you a year',
    intro: 'Dutch net metering ends. Enter your use, the number of panels and your supplier: you see what your exported power is worth in 2026 and in 2027.',
    resume: (h) => { const s = h.M.salderen({ verbruik: h.P.huishouden.verbruik, panelen: h.P.huishouden.panelen, netto: h.M.gemiddeldNetto() }); return `The Dutch net metering scheme, salderingsregeling, lets households with solar panels offset the power they export against the power they import. Each netted kWh is therefore worth the full price: the bare power price, energy tax and VAT, together ${h.ct(h.M.allIn('2026'))} in 2026. Parliament has passed the act that ends net metering; it is in the Bulletin of Acts 2025, 17 and applies from ${h.date(h.P.salderen.einde)}. After that every exported kWh only earns your supplier's feed-in tariff minus its feed-in costs. <!--ex-->For an average household with ${h.num(h.P.huishouden.panelen)} panels the value of its exports falls from ${h.eur(s.waarde2026)} to ${h.eur(s.waarde2027)} a year: a loss of about ${h.eur(-s.verschil)}.<!--/ex--> Power you use at the moment it is generated keeps its value. The calculator above works out the loss for your use, your panels and your supplier.`; },
    faqs: (h) => [
      { q: 'Is the end of Dutch net metering final?', a: `Yes. The act was published in the Bulletin of Acts 2025, 17 and takes effect on ${h.date(h.P.salderen.einde)}. There is no stepwise phase-out any more: net metering stops all at once. Everything you export from that date earns only your supplier’s feed-in tariff minus its feed-in costs.` },
      { q: 'What about an annual bill that runs across New Year?', a: 'The supplier must still net consumption and feed-in up to 31 December 2026. It uses the meter readings on that date or, failing those, a pro-rata estimate. Check the meter reading around New Year on your bill. If the reading is estimated, you can submit your own reading to the supplier.' },
      { q: 'Should I still install solar panels?', a: 'Solar panels still pay for the power you use yourself. Milieu Centraal expects a longer payback after 2027 because exported power earns less. The bigger the share you use straight away, the smaller the loss. Work out the effect for your own home with the net metering calculator on this page.' },
      { q: 'Does the energy tax stay the same when net metering ends?', a: `No, the rate changes separately. In the 2027 Tax Plan it goes from ${h.ct(h.P.eb['2026'].tarief_excl)} to ${h.ct(h.P.eb['2027'].tarief_excl)} per kWh before VAT. The Senate adopted the 2027 Tax Plan on 15 December 2026 (Bulletin of Acts and Decrees 2026, 484). The calculator uses the rate from the key table of that Tax Plan; on 23 December 2026 the Tax Administration had not yet published its 2027 rate table.` },
    ],
    body: (h) => { const s = h.M.salderen({ verbruik: h.P.huishouden.verbruik, panelen: h.P.huishouden.panelen, netto: h.M.gemiddeldNetto() }); return `<h2>How net metering works until the end of 2026</h2>
<p>Your meter counts two flows: what you import and what you export. With net metering the supplier deducts your exports from your imports, up to the level of your imports. If you imported ${h.num(s.tekort)} kWh and exported ${h.num(s.overschot)} kWh, you pay for ${h.num(Math.max(0, s.tekort - s.overschot))} kWh. Each offset kWh saves the full price.</p>
<h2>What changes on 1 January 2027</h2>
${h.table(['', '2026', '2027'], [
  ['Value of an exported kWh', `${h.ct(h.M.allIn('2026'))} (netted)`, `${h.ct(h.M.gemiddeldNetto())} (average net)`],
  ['Value of a kWh you use yourself', h.ct(h.M.allIn('2026')), h.ct(h.M.allIn('2027'))],
  ['Example household exports per year', h.eur(s.waarde2026), h.eur(s.waarde2027)],
], `Average household, ${h.num(h.P.huishouden.panelen)} panels; 2026 with the 2026 feed-in tariff and costs, 2027 with the net tariff, both as the average of suppliers with a published 2027 rate`, ['l', 'r', 'r'])}
<p>Even in 2026 your exports are worth less than the full price times the kWh: the four suppliers in our table already charge feed-in costs on everything you export, including the part that is netted. In the example that is ${h.eur(s.kosten2026)} a year on average. What you export above your use earns the 2026 feed-in tariff (on average ${h.ct(s.vergoeding2026)} per kWh).</p>
<p>Until ${h.date(h.P.salderen.min_vergoeding_tot)} the tariff must be at least ${h.pct(h.P.salderen.min_vergoeding_aandeel)} of the bare supply price. Feed-in costs may still be deducted. What suppliers actually pay is on the ${h.a('terugleververgoeding', 'feed-in tariff 2027')} page.</p>
<h2>Limiting the loss</h2>
<p>Everything you use at the moment it is generated falls outside the scheme and keeps its value: run the washing machine, dishwasher and car charging at midday. A ${h.a('batterij-zonnepanelen', 'battery next to your solar panels')} moves part of the surplus to the evening. Whether it pays back is worked out on the ${h.a('home', 'home page')}.</p>`; },
  },
});

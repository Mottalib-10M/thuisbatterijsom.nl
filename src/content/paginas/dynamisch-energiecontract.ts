import { definePage } from '../../lib/guide-types';

const r = (h: any, dyn: boolean) => h.M.batterij({ verbruik: h.P.huishouden.verbruik, panelen: h.P.huishouden.panelen, capaciteit: 5, prijs: 5000, netto: h.M.gemiddeldNetto(), dynamisch: dyn });

export default definePage({
  id: 'dynamisch-energiecontract', group: 'batterij', order: 40, tool: 'batterij', outil: { modus: 'standaard', dynamisch: true },
  related: ['slimme-thuisbatterij', 'terugleververgoeding', 'home'],
  sources: ['energyCharts', 'cbs', 'zonneplan', 'anwb', 'acmTijd', 'btwBatterij'],
  nl: {
    slug: 'dynamisch-energiecontract', nav: 'Dynamisch contract en batterij', card: 'Wat een thuisbatterij met een dynamisch contract extra oplevert vanaf 2027.',
    title: 'Dynamisch energiecontract met thuisbatterij: opbrengst 2027',
    description: 'Dynamisch energiecontract met thuisbatterij: wat laden bij lage en ontladen bij hoge uurprijzen vanaf 2027 extra oplevert, naast het opslaan van zonnestroom.',
    h1: 'Dynamisch energiecontract met een thuisbatterij',
    intro: 'Met een dynamisch energiecontract kan de thuisbatterij ook op de winterdagen werken: laden in het goedkope uur, ontladen in het dure. Hier rekent u wat dat toevoegt.',
    resume: (h) => `Een dynamisch energiecontract rekent per uur de groothandelsprijs van de day-aheadmarkt, plus energiebelasting, een opslag van de leverancier en btw. Een thuisbatterij kan dan op twee manieren verdienen. Eén: zonnestroom van de middag opslaan voor de avond, zoals bij elk contract. Twee: op dagen zonder zonne-overschot laden in een goedkoop uur en ontladen in een duur uur. Wij rekenen met het prijsverschil tussen het goedkoopste en het duurste uur van elke dag op de Nederlandse markt, uit de cijfers van Energy-Charts over de afgelopen twaalf maanden: gemiddeld ${h.ct(h.P.dynamisch.aanname.spread_winter)} per kWh in de winter en ${h.ct(h.P.dynamisch.aanname.spread_zomer)} in de zomer. <!--ex-->Voor een batterij van 5 kWh voegt dat in ons voorbeeld ongeveer ${h.eur(r(h, true).dyn)} per jaar toe.<!--/ex--> Belangrijk: wat bij laden en ontladen verloren gaat, kost energiebelasting, want u koopt die stroom met belasting in. Een dynamisch contract maakt de batterij dus wel interessanter, maar zelden snel terugverdiend.`,
    faqs: (h) => [
      { q: 'Hoeveel levert handelen op uurprijzen met een thuisbatterij op?', a: `In ons voorbeeld met 5 kWh ongeveer ${h.eur(r(h, true).dyn)} per jaar extra, bovenop het opslaan van zonnestroom. We nemen één volle cyclus per dag zonder zonne-overschot (${h.num(365 - h.P.batterij.aanname.zonnecycli_per_jaar)} dagen) en het gemiddelde winterverschil tussen het goedkoopste en duurste uur. Dat is een schatting op basis van het afgelopen jaar.` },
      { q: 'Waarom is de kale prijs bij een dynamisch contract hoger?', a: `Het CBS meet voor ${h.maand(h.P.kaal.maand)} een gemiddelde kale prijs van ${h.ct(h.P.kaal.dynamisch_excl)} per kWh bij dynamische contracten, tegen ${h.ct(h.P.kaal.gemiddeld_excl)} gemiddeld voor alle contracten. Dat komt door de opslag van de leverancier en doordat de duurste uren 's avonds vallen, als de meeste mensen verbruiken.` },
      { q: 'Kan ik de btw op de batterij terugkrijgen met een dynamisch contract?', a: 'Alleen als u met de batterij als ondernemer stroom inkoopt en verkoopt, volgens de Belastingdienst. Dat vraagt een dynamisch contract én een energiebeheersysteem dat automatisch handelt, en u wordt dan btw-ondernemer met de administratie die daarbij hoort. Voor de meeste huishoudens weegt dat niet op tegen de administratie.' },
      { q: 'Wat als de uurprijzen minder schommelen?', a: 'Dan levert handelen minder op. Meer batterijen in het net drukken de verschillen. Pas de schatting aan in de rekenhulp onder « andere gegevens » om te zien hoe gevoelig de uitkomst is. Ons cijfer is een gemiddelde over de afgelopen twaalf maanden; een rustiger jaar levert minder op, een onrustiger meer.' },
    ],
    body: (h) => `<h2>Dynamisch energiecontract met thuisbatterij: opslaan tegenover handelen</h2>
${h.table(['', 'Vast of variabel', 'Dynamisch'], [
  ['Opbrengst zonnestroom per jaar', h.eur(r(h, false).zon2027), h.eur(r(h, true).zon2027)],
  ['Handelen op uurprijzen', '–', h.eur(r(h, true).dyn)],
  ['Totaal per jaar', h.eur(r(h, false).perJaar), h.eur(r(h, true).perJaar)],
], `Gemiddeld huishouden, ${h.num(h.P.huishouden.panelen)} panelen, batterij 5 kWh; uitkomst van de rekenhulp`, ['l', 'r', 'r'])}
<p>Het handelen vindt vooral plaats in de maanden dat de zon de batterij niet vult. In de zomer is het verschil per dag groter, maar dan zit de batterij al vol met zonnestroom. Dynamische leveranciers zoals ${h.P.dynamischeLeveranciers.map((d) => h.src(d.source as any, d.naam)).join(' en ')} bieden een sturing aan die dat automatisch doet; meer daarover op de pagina ${h.a('slimme-thuisbatterij', 'slimme thuisbatterij')}.</p>
<h2>Waarom de winst kleiner is dan het prijsverschil</h2>
<p>Op de uurprijs komt bij een dynamisch contract de energiebelasting (${h.ct(h.P.eb['2027'].tarief_excl)} per kWh in 2027) plus btw. Laadt u 10 kWh om er 9 terug te krijgen, dan betaalt u belasting over 10 en bespaart u die over 9. Bij een klein prijsverschil eet dat verlies de winst op. Onze rekenhulp telt dat mee.</p>
<h2>Wat er later kan veranderen</h2>
<p>De ACM werkt aan nettarieven die per uur verschillen, vanaf 2029 (${h.src('acmTijd', 'voorstel van de ACM')}). Dan wordt het ook voor het net interessant om buiten de piek te laden. Dat zit niet in onze berekening, omdat de tarieven nog niet vastliggen.</p>`,
  },
  en: {
    slug: 'dynamic-energy-contract', nav: 'Dynamic contract and battery', card: 'What a home battery adds on a Dutch dynamic contract from 2027.',
    title: 'Dynamic Energy Contract with Home Battery: 2027 Gains (NL)',
    description: 'Dutch dynamic energy contract with a home battery: what charging in cheap hours and discharging in dear hours adds from 2027, on top of storing solar power.',
    h1: 'Dynamic energy contract with a home battery',
    intro: 'On a dynamic contract the battery can work on winter days too: charge in the cheap hour, discharge in the dear one. Work out what that adds.',
    resume: (h) => `A dynamic energy contract charges the hourly day-ahead wholesale price, plus energy tax, a supplier margin and VAT. A home battery can then earn in two ways. First, storing midday solar power for the evening, as on any contract. Second, on days without a solar surplus, charging in a cheap hour and discharging in a dear one. We use the gap between the cheapest and dearest hour of each day on the Dutch market, from Energy-Charts data over the past twelve months: on average ${h.ct(h.P.dynamisch.aanname.spread_winter)} per kWh in winter and ${h.ct(h.P.dynamisch.aanname.spread_zomer)} in summer. <!--ex-->For a 5 kWh battery that adds about ${h.eur(r(h, true).dyn)} a year in our example.<!--/ex--> Note that what is lost in charging and discharging carries energy tax, because you buy that power with tax. A dynamic contract makes the battery more attractive, but rarely quick to pay back.`,
    faqs: (h) => [
      { q: 'How much does trading on hourly prices with a home battery earn?', a: `In our 5 kWh example about ${h.eur(r(h, true).dyn)} a year extra, on top of storing solar power. We assume one full cycle per day without a solar surplus (${h.num(365 - h.P.batterij.aanname.zonnecycli_per_jaar)} days) and the average winter gap between the cheapest and dearest hour.` },
      { q: 'Why is the bare price higher on a dynamic contract?', a: `Statistics Netherlands measured an average bare price of ${h.ct(h.P.kaal.dynamisch_excl)} per kWh on dynamic contracts in ${h.maand(h.P.kaal.maand)}, against ${h.ct(h.P.kaal.gemiddeld_excl)} across all contracts. That is down to the supplier margin and to the dearest hours falling in the evening, when most people use power.` },
      { q: 'Can I reclaim VAT on the battery with a dynamic contract?', a: 'Only if you buy and sell power with the battery as a business, according to the Dutch Tax Administration. That requires a dynamic contract and an energy management system that trades automatically, and you become a VAT-registered business with the paperwork that comes with it.' },
      { q: 'What if hourly prices swing less?', a: 'Then trading earns less. More batteries on the grid narrow the gaps. Change the estimate in the calculator under « other figures » to see how sensitive the result is. Our figure is an average over the past twelve months; a calmer year earns less, a more volatile one more.' },
    ],
    body: (h) => `<h2>Dynamic energy contract with a home battery: storing versus trading</h2>
${h.table(['', 'Fixed or variable', 'Dynamic'], [
  ['Solar storage gain per year', h.eur(r(h, false).zon2027), h.eur(r(h, true).zon2027)],
  ['Trading on hourly prices', '–', h.eur(r(h, true).dyn)],
  ['Total per year', h.eur(r(h, false).perJaar), h.eur(r(h, true).perJaar)],
], `Average household, ${h.num(h.P.huishouden.panelen)} panels, 5 kWh battery; calculator result`, ['l', 'r', 'r'])}
<p>Trading mainly happens in the months when the sun does not fill the battery. In summer the daily gap is wider, but the battery is already full of solar power. Dynamic suppliers such as ${h.P.dynamischeLeveranciers.map((d) => h.src(d.source as any, d.naam)).join(' and ')} offer control that does this automatically; more on the ${h.a('slimme-thuisbatterij', 'smart home battery')} page.</p>
<h2>Why the gain is smaller than the price gap</h2>
<p>On a dynamic contract the hourly price carries energy tax (${h.ct(h.P.eb['2027'].tarief_excl)} per kWh in 2027) plus VAT. Charge 10 kWh to get 9 back and you pay tax on 10 while saving it on 9. With a small price gap that loss eats the gain. Our calculator counts it.</p>
<h2>What may change later</h2>
<p>The regulator ACM is working on network tariffs that differ by hour, from 2029 (${h.src('acmTijd', 'ACM proposal')}). Charging outside the peak would then also suit the grid. That is not in our calculation because the tariffs are not set yet.</p>`,
  },
});

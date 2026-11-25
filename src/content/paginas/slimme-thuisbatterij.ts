import { definePage } from '../../lib/guide-types';

const r = (h: any, dyn: boolean, c = 5) => h.M.batterij({ verbruik: h.P.huishouden.verbruik, panelen: h.P.huishouden.panelen, capaciteit: c, prijs: 5000, netto: h.M.gemiddeldNetto(), dynamisch: dyn });

export default definePage({
  id: 'slimme-thuisbatterij', group: 'batterij', order: 100, mini: 'slim',
  related: ['dynamisch-energiecontract', 'beste-thuisbatterij', 'thuisbatterij-kopen'],
  sources: ['energyCharts', 'acmTijd', 'acmNet', 'btwBatterij', 'zonneplan', 'anwb', 'cbs'],
  nl: {
    slug: 'slimme-thuisbatterij', nav: 'Slimme thuisbatterij', card: 'Wat slim sturen op uurprijzen toevoegt, en wanneer het niets doet.',
    title: 'Slimme thuisbatterij 2027: wat sturen op uurprijzen oplevert',
    description: 'Slimme thuisbatterij vanaf 2027: wat sturen op uurprijzen met een dynamisch contract toevoegt aan opslag van zonnestroom, hoe de software werkt, waar u op let.',
    h1: 'Slimme thuisbatterij: wat voegt de sturing toe?',
    intro: 'Een slimme thuisbatterij beslist zelf wanneer hij laadt en ontlaadt. Hier ziet u wat dat oplevert bovenop het gewone opslaan van zonnestroom.',
    resume: (h) => `Een slimme thuisbatterij is een batterij met software die beslist wanneer hij laadt en ontlaadt. Zonder sturing doet een batterij één ding: hij laadt als de panelen meer leveren dan het huis verbruikt, en ontlaadt als het huis meer verbruikt dan de panelen leveren. Met sturing kijkt de software ook naar de uurprijzen van de volgende dag, die op de day-aheadmarkt rond het middaguur bekend worden. Dat heeft alleen zin met een dynamisch energiecontract, waarin u per uur een andere prijs betaalt. Volgens onze berekening met de Nederlandse uurprijzen van de afgelopen twaalf maanden (${h.src('energyCharts', 'Energy-Charts')}) voegt slim sturen voor een batterij van 5 kWh ongeveer ${h.eur(r(h, true).dyn)} per jaar toe aan de ${h.eur(r(h, false).zon2027)} die het opslaan van zonnestroom vanaf 2027 oplevert. De winst zit vooral in de wintermaanden, als de zon de batterij niet vult. In de zomer is de batterij al vol met eigen zonnestroom. Hieronder: hoe de sturing werkt, wat ze kost, wanneer ze niets toevoegt en waarop u let bij de keuze.`,
    faqs: (h) => [
      { q: 'Heeft een slimme thuisbatterij zin met een vast contract?', a: 'Nauwelijks. Bij een vast of variabel contract kost elk uur hetzelfde, dus er valt niets te verschuiven. De sturing kan dan alleen het eigen verbruik van zonnestroom regelen, en dat doet elke batterij al zonder slimme software. Overstappen naar een dynamisch contract is een aparte keuze met eigen risico’s.' },
      { q: 'Moet ik een abonnement nemen voor de slimme sturing?', a: 'Dat verschilt per merk en per leverancier. Sommige rekenen een vast bedrag per maand, andere een deel van de opbrengst, andere niets. Trek een abonnement af van de extra opbrengst per jaar die de rekenhulp hierboven geeft: blijft er weinig over, dan is de sturing het niet waard.' },
      { q: 'Mag de batterij stroom aan het net verkopen?', a: 'Ja, maar teruggeleverde stroom uit de batterij krijgt na 2027 dezelfde vergoeding als zonnestroom, min de terugleverkosten. Bij een dynamisch contract is dat de uurprijs. Btw terugvragen op de batterij kan alleen als ondernemer, volgens de Belastingdienst, met de administratie die daarbij hoort.' },
      { q: 'Wat gebeurt er bij negatieve uurprijzen?', a: 'Op zonnige middagen is de uurprijs soms negatief. Een slimme batterij laadt dan uit het net, en de sturing kan ook de omvormer van de panelen terugregelen zodat u niet betaalt om terug te leveren. Let op: energiebelasting betaalt u ook bij een negatieve uurprijs.' },
    ],
    body: (h) => `<h2>Hoe de sturing werkt</h2>
<p>Elke dag rond het middaguur publiceert de Europese day-aheadmarkt de prijzen per uur voor de volgende dag. Een slimme batterij of zijn app haalt die op en maakt een plan: laden in de goedkoopste uren, ontladen in de duurste, en daarbij ruimte houden voor de zonnestroom die volgens de weersvoorspelling komt. In de praktijk zijn de goedkoopste uren 's nachts en op zonnige middagen, de duurste in de vroege ochtend en de vroege avond.</p>
<p>Wij rekenen met één volle laad- en ontlaadbeurt per dag op de dagen dat de zon de batterij niet vult: ${h.num(365 - h.P.batterij.aanname.zonnecycli_per_jaar)} dagen per jaar. Per beurt verdient de batterij het verschil tussen het goedkoopste en het duurste uur, min het verlies bij laden en ontladen, waarover u wel energiebelasting en btw betaalt. Het gemiddelde winterverschil op de Nederlandse markt was ${h.ct(h.P.dynamisch.aanname.spread_winter)} per kWh over ${h.P.dynamisch.aanname.periode}; in de zomer ${h.ct(h.P.dynamisch.aanname.spread_zomer)}.</p>
<h2>Wat het oplevert per batterijgrootte</h2>
${h.table(['Capaciteit', 'Alleen zonnestroom', 'Met slim sturen', 'Verschil'], [3, 5, 10].map((c) => [`${h.num(c)} kWh`, h.eur(r(h, false, c).perJaar), h.eur(r(h, true, c).perJaar), h.eur(r(h, true, c).perJaar - r(h, false, c).perJaar)]), `Gemiddeld huishouden, ${h.num(h.P.huishouden.panelen)} panelen, gemiddelde netto vergoeding; prijsverschil is een eigen berekening, geen officieel cijfer`, ['l', 'r', 'r', 'r'])}
<p>Het handelen schaalt mee met de capaciteit, omdat het niet afhangt van uw zonnestroom maar van het net. Een grote batterij met slimme sturing kan dus meer opleveren dan de tabel op ${h.a('thuisbatterij-10-kwh', 'thuisbatterij 10 kWh')} voor alleen zonnestroom laat zien. Daar staat tegenover dat het prijsverschil kleiner wordt naarmate meer huishoudens hetzelfde doen.</p>
<h2>Wanneer slimme sturing niets toevoegt</h2>
<ul>
<li><strong>Zonder dynamisch contract.</strong> Elk uur kost hetzelfde; er valt niets te verschuiven.</li>
<li><strong>Met een klein prijsverschil.</strong> Is het verschil tussen het goedkoopste en duurste uur kleiner dan het verlies bij laden en ontladen plus de belasting daarover, dan verliest de batterij met elke beurt.</li>
<li><strong>Met een duur abonnement.</strong> Een abonnement van een paar euro per maand eet een groot deel van de extra opbrengst op.</li>
<li><strong>Als de batterij al vol zit met zonnestroom.</strong> In de zomermaanden is er geen ruimte om te handelen.</li>
</ul>
<h2>Waar u op let bij de keuze</h2>
<p>Kijk of de sturing met uw eigen leverancier werkt of alleen met die van de fabrikant. Een batterij die u alleen met één contract kunt sturen, maakt overstappen duur. Vraag of de software de prijzen van de volgende dag en de weersvoorspelling gebruikt, en of u zelf een minimum kunt instellen dat altijd in de batterij blijft, voor een stroomstoring. Vergelijk twee batterijen met sturing op de prijs per geleverde kWh op ${h.a('beste-thuisbatterij', 'beste thuisbatterij')}: een batterij die meer cycli maakt, slijt ook sneller.</p>
<h2>Leveranciers met een dynamisch contract</h2>
<p>Dynamische contracten volgen de uurprijs; de vergoeding voor teruglevering ook. ${h.P.dynamischeLeveranciers.map((d) => `${h.src(d.source as any, d.naam)}: ${d.regel.nl}`).join('. ')}. De kale prijs bij dynamische contracten lag in ${h.maand(h.P.kaal.maand)} gemiddeld op ${h.ct(h.P.kaal.dynamisch_excl)} per kWh volgens het ${h.src('cbs', 'CBS')}, hoger dan het gemiddelde van alle contracten. Meer over deze contracten op ${h.a('dynamisch-energiecontract', 'dynamisch energiecontract')}.</p>
<h2>Wat er na 2027 kan veranderen</h2>
<p>De nettarieven voor huishoudens gaan in 2027 omhoog (${h.src('acmNet', 'ACM')}), maar blijven een vast bedrag per jaar: ze maken een batterij niet meer of minder waard. De ACM werkt aan nettarieven die per uur verschillen vanaf 2029 (${h.src('acmTijd', 'voorstel')}). Dan kan een slimme batterij ook op de nettarieven besparen. Dat rekenen wij nog niet mee, omdat de bedragen niet vastliggen.</p>`,
  },
  en: {
    slug: 'smart-home-battery', nav: 'Smart home battery', card: 'What smart control on hourly prices adds, and when it does nothing.',
    title: 'Smart Home Battery Netherlands 2027: What Price Control Adds',
    description: 'Smart home battery in the Netherlands from 2027: what hourly price control on a dynamic contract adds to solar storage, how the software works, what to check.',
    h1: 'Smart home battery: what does the control add?',
    intro: 'A smart home battery decides by itself when to charge and discharge. Here you see what that earns on top of ordinary solar storage.',
    resume: (h) => `A smart home battery is a battery with software that decides when it charges and discharges. Without control a battery does one thing: it charges when the panels produce more than the house uses, and discharges when the house uses more than the panels produce. With control the software also looks at the next day's hourly prices, which become known on the day-ahead market around midday. That only makes sense on a dynamic energy contract, where each hour has its own price. By our calculation with Dutch hourly prices over the past twelve months (${h.src('energyCharts', 'Energy-Charts')}), smart control adds about ${h.eur(r(h, true).dyn)} a year for a 5 kWh battery to the ${h.eur(r(h, false).zon2027)} that storing solar power earns from 2027. The gain is mostly in the winter months, when the sun does not fill the battery. In summer the battery is already full of your own solar power. Below: how the control works, what it costs, when it adds nothing and what to check when choosing.`,
    faqs: (h) => [
      { q: 'Does a smart home battery make sense on a fixed contract?', a: 'Hardly. On a fixed or variable contract every hour costs the same, so there is nothing to shift. The control can then only manage how much solar power you use yourself, and every battery does that without smart software. Switching to a dynamic contract is a separate choice with its own risks.' },
      { q: 'Do I need a subscription for smart control?', a: 'That differs by brand and supplier. Some charge a fixed monthly fee, others a share of the gain, others nothing. Subtract any subscription from the extra yearly gain the calculator above gives: if little is left, the control is not worth it.' },
      { q: 'May the battery sell power to the grid?', a: 'Yes, but power exported from the battery earns the same tariff as solar power after 2027, minus feed-in costs. On a dynamic contract that is the hourly price. Reclaiming VAT on the battery is only possible as a business, according to the Dutch Tax Administration, with the paperwork that comes with it.' },
      { q: 'What happens at negative hourly prices?', a: 'On sunny afternoons the hourly price is sometimes negative. A smart battery then charges from the grid, and the control can also turn down the solar inverter so you do not pay to export. Note: you still pay energy tax when the hourly price is negative.' },
    ],
    body: (h) => `<h2>How the control works</h2>
<p>Every day around midday the European day-ahead market publishes hourly prices for the next day. A smart battery or its app fetches them and makes a plan: charge in the cheapest hours, discharge in the dearest, while keeping room for the solar power the weather forecast expects. In practice the cheapest hours are at night and on sunny afternoons, the dearest in the early morning and early evening.</p>
<p>We count one full charge and discharge per day on the days the sun does not fill the battery: ${h.num(365 - h.P.batterij.aanname.zonnecycli_per_jaar)} days a year. Per cycle the battery earns the gap between the cheapest and dearest hour, minus the loss in charging and discharging, on which you do pay energy tax and VAT. The average winter gap on the Dutch market was ${h.ct(h.P.dynamisch.aanname.spread_winter)} per kWh over ${h.P.dynamisch.aanname.periode.replace('tot en met', 'to')}; in summer ${h.ct(h.P.dynamisch.aanname.spread_zomer)}.</p>
<h2>What it earns by battery size</h2>
${h.table(['Capacity', 'Solar only', 'With smart control', 'Difference'], [3, 5, 10].map((c) => [`${h.num(c)} kWh`, h.eur(r(h, false, c).perJaar), h.eur(r(h, true, c).perJaar), h.eur(r(h, true, c).perJaar - r(h, false, c).perJaar)]), `Average household, ${h.num(h.P.huishouden.panelen)} panels, average net feed-in tariff; price gap is our own calculation, not an official figure`, ['l', 'r', 'r', 'r'])}
<p>Trading scales with capacity because it depends on the grid, not on your solar power. A big battery with smart control can therefore earn more than the table on ${h.a('thuisbatterij-10-kwh', '10 kWh home battery')} shows for solar alone. On the other hand, the price gap shrinks as more households do the same.</p>
<h2>When smart control adds nothing</h2>
<ul>
<li><strong>Without a dynamic contract.</strong> Every hour costs the same; there is nothing to shift.</li>
<li><strong>With a small price gap.</strong> If the gap between the cheapest and dearest hour is smaller than the charging loss plus the tax on it, the battery loses on every cycle.</li>
<li><strong>With a costly subscription.</strong> A few euros a month eats much of the extra gain.</li>
<li><strong>When the battery is already full of solar power.</strong> In the summer months there is no room to trade.</li>
</ul>
<h2>What to check when choosing</h2>
<p>Check whether the control works with your own supplier or only with the maker's. A battery you can only steer with one contract makes switching expensive. Ask whether the software uses next-day prices and the weather forecast, and whether you can set a minimum that always stays in the battery, for a power cut. Compare two batteries with control on price per kWh delivered at ${h.a('beste-thuisbatterij', 'best home battery')}: a battery that cycles more also wears faster.</p>
<h2>Suppliers with a dynamic contract</h2>
<p>Dynamic contracts follow the hourly price; so does the feed-in tariff. ${h.P.dynamischeLeveranciers.map((d) => `${h.src(d.source as any, d.naam)}: ${d.regel.en}`).join('. ')}. The bare price on dynamic contracts averaged ${h.ct(h.P.kaal.dynamisch_excl)} per kWh in ${h.maand(h.P.kaal.maand)} according to ${h.src('cbs', 'Statistics Netherlands')}, above the average of all contracts. More on these contracts at ${h.a('dynamisch-energiecontract', 'dynamic energy contract')}.</p>
<h2>What may change after 2027</h2>
<p>Household network tariffs rise in 2027 (${h.src('acmNet', 'ACM')}), but stay a fixed amount a year: they make a battery neither more nor less valuable. The regulator ACM is working on network tariffs that vary by hour from 2029 (${h.src('acmTijd', 'proposal')}). A smart battery could then also save on network charges. We do not count that yet, because the amounts are not set.</p>`,
  },
});

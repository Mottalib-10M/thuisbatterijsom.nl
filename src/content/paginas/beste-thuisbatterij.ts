import { definePage } from '../../lib/guide-types';

export default definePage({
  id: 'beste-thuisbatterij', group: 'batterij', order: 80, tool: 'vergelijk',
  related: ['thuisbatterij-kosten', 'thuisbatterij-10-kwh', 'thuisbatterij-kopen'],
  sources: ['cbBatterij', 'mcBatterij', 'stb2025'],
  nl: {
    slug: 'beste-thuisbatterij', nav: 'Beste thuisbatterij', card: 'Twee offertes vergelijken op prijs per kWh die de batterij echt levert.',
    title: 'Beste thuisbatterij 2027: vergelijk op prijs per kWh',
    description: 'Beste thuisbatterij in 2027: vergelijk twee offertes op wat telt, de prijs per kWh die de batterij over zijn garantie levert, met cycli, rendement en jaren.',
    h1: 'Beste thuisbatterij: twee offertes naast elkaar',
    intro: 'De beste thuisbatterij levert de goedkoopste kWh. Vul prijs, capaciteit, cycli, garantie en rendement van twee batterijen in. U ziet welke de goedkoopste kWh levert.',
    resume: (h) => `De beste thuisbatterij is niet die met de meeste capaciteit of de bekendste naam, maar die per geleverde kWh het minst kost. Een batterij levert over zijn leven een beperkte hoeveelheid stroom: de bruikbare capaciteit maal het aantal cycli dat de fabrikant garandeert, maal het rendement, en nooit meer dan wat de zon in de garantiejaren vult. Wij rekenen met hooguit ${h.num(h.P.batterij.aanname.zonnecycli_per_jaar)} volle cycli per jaar. Deel de prijs door die hoeveelheid en u hebt de prijs per geleverde kWh. Vergelijk die met wat een verschoven kWh vanaf 2027 oplevert: ${h.ct(h.M.waardeVerschoven(h.M.gemiddeldNetto()))} bij de gemiddelde netto vergoeding van de leveranciers met een gepubliceerd 2027-tarief. Ligt de prijs per geleverde kWh hoger, dan verdient de batterij zich met zonnestroom alleen niet terug. De Consumentenbond test merken op veiligheid en gebruiksgemak; deze rekenhulp vult dat aan met de rekensom die bij uw twee offertes hoort.`,
    faqs: (h) => [
      { q: 'Welk merk thuisbatterij is het beste?', a: 'Wij noemen geen merk: de Consumentenbond test merken in het lab. Voor uw keuze tellen vooral de prijs per geleverde kWh, of de batterij met elk energiecontract werkt, en de garantie. Vul twee offertes in de rekenhulp in om de eerste te vergelijken.' },
      { q: 'Wat betekent bruikbare capaciteit?', a: 'Het deel van de capaciteit dat de batterij echt mag gebruiken. Fabrikanten houden een marge om de cellen te sparen; op het datablad staat vaak nominale en bruikbare capaciteit. Vul de bruikbare in. Twee batterijen die als 10 kWh worden verkocht, kunnen een volle kWh of meer verschillen in bruikbare capaciteit.' },
      { q: 'Wat is een cyclus?', a: 'Eén keer volledig laden en ontladen. Twee keer half laden telt als één cyclus. De garantie noemt vaak een aantal cycli of jaren, en een minimale restcapaciteit aan het eind, bijvoorbeeld 70%. Hoe meer cycli de garantie dekt, hoe meer stroom de batterij over zijn leven levert en hoe lager de prijs per geleverde kWh.' },
      { q: 'Is een hoger rendement de moeite waard?', a: `Elk procent rendement scheelt bij elke kWh die u opslaat. Bij ${h.num(1000)} kWh per jaar is het verschil tussen 85% en 95% honderd kWh, zo'n ${h.eur(100 * h.M.allIn('2027'))} per jaar bij de all-in prijs van 2027. Kijk op het datablad naar het rendement over laden en ontladen samen, niet alleen naar dat van de omvormer.` },
    ],
    body: (h) => `<h2>Beste thuisbatterij: waarom capaciteit alleen misleidt</h2>
<p>Twee batterijen van 10 kWh kunnen per geleverde kWh sterk verschillen. Een goedkope batterij met weinig cycli in de garantie levert over zijn leven minder op dan een duurdere die twee keer zo lang meegaat. Daarom rekent deze vergelijking met wat er werkelijk uit de batterij komt.</p>
<h2>Waar u op let naast de prijs</h2>
<ul>
<li><strong>Werkt hij met elk contract?</strong> Sommige batterijen sturen alleen met de app of het contract van één leverancier. Dan kunt u niet meer vrij overstappen.</li>
<li><strong>Garantie in jaren én cycli.</strong> De garantie eindigt bij wat het eerst komt.</li>
<li><strong>Plaats en veiligheid.</strong> Vraag de installateur naar een plek met ventilatie, buiten de slaapkamer en de vluchtroute.</li>
<li><strong>Slimme sturing.</strong> Met een dynamisch contract telt de software mee, zie ${h.a('slimme-thuisbatterij', 'slimme thuisbatterij')}.</li>
</ul>
<p>Wat een batterij in uw huis per jaar oplevert, ongeacht het merk, rekent de ${h.a('home', 'startpagina')}; de hoogste prijs die zich terugverdient staat op ${h.a('thuisbatterij-kosten', 'thuisbatterij kosten')}.</p>`,
  },
  en: {
    slug: 'best-home-battery', nav: 'Best home battery', card: 'Compare two quotes on price per kWh the battery really delivers.',
    title: 'Best Home Battery Netherlands 2027: Compare per kWh Used',
    description: 'Best home battery in the Netherlands in 2027: compare two quotes on the price per kWh the battery delivers over its warranty, with cycles, efficiency and years.',
    h1: 'Best home battery: two quotes side by side',
    intro: 'The best home battery delivers the cheapest kWh. Enter price, capacity, cycles, warranty and efficiency of two batteries. You see which delivers the cheapest kWh.',
    resume: (h) => `The best home battery is not the one with the most capacity or the best-known name, but the one that costs least per kWh delivered. Over its life a battery delivers a limited amount of power: usable capacity times the cycles the maker guarantees, times efficiency, and never more than the sun fills in the warranty years. We count at most ${h.num(h.P.batterij.aanname.zonnecycli_per_jaar)} full cycles a year. Divide the price by that amount and you have the price per kWh delivered. Compare it with what a shifted kWh earns in the Netherlands from 2027: ${h.ct(h.M.waardeVerschoven(h.M.gemiddeldNetto()))} at the average net feed-in tariff of suppliers with a published 2027 rate. If the price per kWh delivered is higher, the battery does not pay back on solar power alone. The Dutch consumer association Consumentenbond tests brands for safety and ease of use; this calculator adds the sums that go with your two quotes.`,
    faqs: (h) => [
      { q: 'Which brand of home battery is best?', a: 'We name no brand: the Consumentenbond tests brands in its lab. For your choice what counts most is the price per kWh delivered, whether the battery works with any energy contract, and the warranty. Enter two quotes in the calculator to compare the first.' },
      { q: 'What does usable capacity mean?', a: 'The share of capacity the battery may actually use. Makers keep a margin to spare the cells; the data sheet often lists nominal and usable capacity. Enter the usable one. Two batteries sold as 10 kWh can differ by a full kWh or more in usable capacity, so compare like with like.' },
      { q: 'What is a cycle?', a: 'One full charge and discharge. Two half charges count as one cycle. Warranties often state a number of cycles or years, and a minimum remaining capacity at the end, for example 70%. The more cycles the warranty covers, the more power the battery can deliver over its life, and the lower its price per kWh delivered.' },
      { q: 'Is higher efficiency worth paying for?', a: `Every point of efficiency counts on every kWh you store. At ${h.num(1000)} kWh a year the gap between 85% and 95% is a hundred kWh, about ${h.eur(100 * h.M.allIn('2027'))} a year at the 2027 all-in price. Look for the round-trip figure on the data sheet, covering both charging and discharging, not the inverter figure alone.` },
    ],
    body: (h) => `<h2>Best home battery: why capacity alone misleads</h2>
<p>Two 10 kWh batteries can differ widely per kWh delivered. A cheap battery with few warranted cycles delivers less over its life than a dearer one that lasts twice as long. That is why this comparison uses what actually comes out of the battery.</p>
<h2>What to check besides price</h2>
<ul>
<li><strong>Does it work with any contract?</strong> Some batteries only steer with one supplier's app or contract. You then lose the freedom to switch.</li>
<li><strong>Warranty in years and cycles.</strong> The warranty ends at whichever comes first.</li>
<li><strong>Location and safety.</strong> Ask the installer for a ventilated spot, away from bedrooms and escape routes.</li>
<li><strong>Smart control.</strong> On a dynamic contract the software counts too, see ${h.a('slimme-thuisbatterij', 'smart home battery')}.</li>
</ul>
<p>What a battery earns in your home each year, whatever the brand, is on the ${h.a('home', 'home page')}; the highest price that pays back is on ${h.a('thuisbatterij-kosten', 'home battery cost')}.</p>`,
  },
});

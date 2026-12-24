import { definePage } from '../../lib/guide-types';
import { NA_SALDEREN } from '../../lib/today';

const met = (h: any, pan: number) => h.M.batterij({ verbruik: h.P.huishouden.verbruik, panelen: pan, capaciteit: 5, prijs: 5000, netto: h.M.gemiddeldNetto() });

export default definePage({
  id: 'batterij-zonnepanelen', group: 'batterij', order: 50, tool: 'batterij', outil: { modus: 'zonderPanelen' },
  related: ['home', 'thuisbatterij-10-kwh', 'salderingsregeling-zonnepanelen'],
  sources: ['mcBatterij', 'mcPanelen', 'mcVerbruik', 'stb2025'],
  nl: {
    slug: 'batterij-zonnepanelen', nav: 'Batterij bij zonnepanelen', card: 'Hoeveel panelen een batterij nodig heeft om iets op te leveren.',
    title: 'Batterij zonnepanelen 2027: hoeveel panelen zijn er nodig?',
    description: 'Batterij bij zonnepanelen vanaf 2027: bereken hoeveel uw thuisbatterij oplevert met uw aantal panelen, en waarom zonder overschot het opslaan weinig zin heeft.',
    h1: 'Batterij bij zonnepanelen: hoeveel panelen zijn nodig?',
    intro: 'Een batterij kan alleen opslaan wat uw panelen overhouden. Vul uw panelen en verbruik in en zie hoeveel er per jaar in de batterij past.',
    resume: (h) => `Een thuisbatterij bij zonnepanelen verdient geld met het overschot: de zonnestroom die u op het moment zelf niet gebruikt. Zonder overschot is er niets op te slaan, en met een klein overschot staat de batterij het grootste deel van het jaar half leeg. Milieu Centraal rekent met ongeveer ${h.num(h.P.huishouden.opbrengst_per_paneel)} kWh per paneel per jaar, en een huishouden gebruikt zonder batterij zo'n ${h.pct(h.P.huishouden.zelfverbruik)} van zijn zonnestroom direct. <!--ex-->Met ${h.num(h.P.huishouden.panelen)} panelen is het overschot ${h.num(met(h, h.P.huishouden.panelen).overschot)} kWh; met 4 panelen nog ${h.num(met(h, 4).overschot)} kWh. Een batterij van 5 kWh brengt in die twee gevallen ${h.eur(met(h, h.P.huishouden.panelen).perJaar)} en ${h.eur(met(h, 4).perJaar)} per jaar op na het einde van salderen op 1 januari 2027.<!--/ex--> Zonder panelen kan een batterij alleen op een dynamisch contract iets verdienen. De rekenhulp hierboven zet uw eigen situatie naast die zonder panelen.`,
    faqs: (h) => [
      { q: 'Heeft een thuisbatterij zin zonder zonnepanelen?', a: `Alleen met een dynamisch contract, om in goedkope uren te laden en in dure uren te ontladen. Met een vast of variabel contract levert hij niets op. In ons voorbeeld levert een batterij van 5 kWh zonder panelen met een dynamisch contract ${h.eur(h.M.batterij({ verbruik: h.P.huishouden.verbruik, panelen: 0, capaciteit: 5, prijs: 5000, netto: h.M.gemiddeldNetto(), dynamisch: true }).perJaar)} per jaar op.` },
      { q: 'Vanaf hoeveel panelen past een batterij?', a: `Pas als het overschot de batterij op zonnige dagen vult. Een vuistregel uit onze berekening: het overschot per jaar moet minstens ${h.num(h.P.batterij.aanname.zonnecycli_per_jaar)} keer de capaciteit zijn, want zo vaak per jaar geeft de zon genoeg om hem te vullen. De rekenhulp hierboven laat zien vanaf welk aantal de opbrengst bij u afvlakt.` },
      { q: 'Kan ik de batterij later bij mijn bestaande panelen plaatsen?', a: 'Ja. Een batterij met een eigen omvormer (AC-gekoppeld) werkt naast elke bestaande installatie. Een hybride omvormer die panelen en batterij samen regelt, is efficiënter maar vaak alleen zinvol als de oude omvormer toch vervangen moet worden. Vraag de installateur welke van de twee bij uw installatie past voor u prijzen vergelijkt.' },
      { q: 'Moet ik eerst meer panelen nemen of eerst een batterij?', a: 'Reken beide. Een extra paneel kost veel minder per kWh dan opslag, maar na 2027 is de extra teruglevering weinig waard. Als u al veel teruglevert, levert opslaan meer op dan nog een paneel. Uw jaarafrekening laat zien hoeveel u al teruglevert, en dat getal beslist.' },
    ],
    body: (h) => `<h2>Batterij bij zonnepanelen: opbrengst per aantal panelen</h2>
${h.table(['Panelen', 'Overschot per jaar', 'In de batterij', 'Per jaar vanaf 2027'], [4, 6, 8, 10, 14, 20].map((p) => { const x = met(h, p); return [h.num(p), `${h.num(x.overschot)} kWh`, `${h.num(x.geladen)} kWh`, h.eur(x.perJaar)]; }), `Verbruik ${h.num(h.P.huishouden.verbruik)} kWh, batterij 5 kWh, gemiddelde netto vergoeding`, ['r', 'r', 'r', 'r'])}
<p>Boven een bepaald aantal panelen groeit de opbrengst niet meer: de batterij is vol of het avondverbruik is gedekt. Een grotere batterij helpt dan alleen als u 's avonds meer verbruikt, zie ${h.a('thuisbatterij-10-kwh', 'thuisbatterij 10 kWh')}.</p>
<h2>Het overschot uit uw jaarafrekening</h2>
<p>Op de jaarafrekening staat de teruglevering: dat is uw overschot. Ligt die onder de duizend kWh, dan staat een batterij van 5 kWh een groot deel van het jaar half leeg. Het gemiddelde verbruik per huishouden in Nederland is volgens ${h.src('mcVerbruik', 'Milieu Centraal')} ${h.num(h.P.huishouden.verbruik)} kWh.</p>`,
  },
  en: {
    slug: 'battery-for-solar-panels', nav: 'Battery with solar panels', card: 'How many panels a battery needs to earn anything.',
    title: 'Battery for Solar Panels Netherlands 2027: How Many Panels?',
    description: 'Battery with solar panels in the Netherlands from 2027: what your home battery earns with your number of panels, and why storing is pointless without surplus.',
    h1: 'Battery with solar panels: how many panels do you need?',
    intro: 'A battery for solar panels can only store what your panels have left over. Enter your panels and use and see how much fits in the battery each year.',
    resume: (h) => `A home battery next to solar panels earns money from the surplus: the solar power you do not use at the moment it is generated. Without a surplus there is nothing to store, and with a small one the battery sits half empty most of the year. Milieu Centraal counts roughly ${h.num(h.P.huishouden.opbrengst_per_paneel)} kWh per panel per year, and a household without a battery uses about ${h.pct(h.P.huishouden.zelfverbruik)} of its solar power straight away. <!--ex-->With ${h.num(h.P.huishouden.panelen)} panels the surplus is ${h.num(met(h, h.P.huishouden.panelen).overschot)} kWh; with 4 panels it is ${h.num(met(h, 4).overschot)} kWh. A 5 kWh battery earns ${h.eur(met(h, h.P.huishouden.panelen).perJaar)} and ${h.eur(met(h, 4).perJaar)} a year in those two cases ${NA_SALDEREN ? `now that Dutch net metering has ended (1 January 2027).` : `once Dutch net metering ends on 1 January 2027.`}<!--/ex--> Without panels a battery can only earn on a dynamic contract. The calculator above puts your own situation next to one without panels.`,
    faqs: (h) => [
      { q: 'Does a home battery make sense without solar panels?', a: `Only on a dynamic contract, to charge in cheap hours and discharge in dear ones. On a fixed or variable contract it earns nothing. In our example a 5 kWh battery without panels on a dynamic contract earns ${h.eur(h.M.batterij({ verbruik: h.P.huishouden.verbruik, panelen: 0, capaciteit: 5, prijs: 5000, netto: h.M.gemiddeldNetto(), dynamisch: true }).perJaar)} a year.` },
      { q: 'From how many panels does a battery fit?', a: `Once the surplus fills the battery on sunny days. A rule of thumb from our calculation: the yearly surplus should be at least ${h.num(h.P.batterij.aanname.zonnecycli_per_jaar)} times the capacity, as that is how often a year the sun gives enough to fill it.` },
      { q: 'Can I add a battery to my existing panels later?', a: 'Yes. A battery with its own inverter (AC-coupled) works next to any existing system. A hybrid inverter that handles panels and battery together is more efficient, but often only worth it if the old inverter needs replacing anyway. Ask the installer which of the two suits your system before you compare prices.' },
      { q: 'More panels first, or a battery first?', a: 'Work out both. An extra panel costs far less per kWh than storage, but after 2027 the extra export is worth little. If you already export a lot, storing earns more than another panel. Your annual statement shows how much you already export, which is the figure that decides it.' },
    ],
    body: (h) => `<h2>Battery for solar panels: gain by number of panels</h2>
${h.table(['Panels', 'Surplus per year', 'Into the battery', 'Per year from 2027'], [4, 6, 8, 10, 14, 20].map((p) => { const x = met(h, p); return [h.num(p), `${h.num(x.overschot)} kWh`, `${h.num(x.geladen)} kWh`, h.eur(x.perJaar)]; }), `Use ${h.num(h.P.huishouden.verbruik)} kWh, 5 kWh battery, average net feed-in tariff`, ['r', 'r', 'r', 'r'])}
<p>Above a certain number of panels the gain stops growing: the battery is full or evening use is covered. A bigger battery then only helps if you use more in the evening, see ${h.a('thuisbatterij-10-kwh', '10 kWh home battery')}.</p>
<h2>Your surplus from the annual statement</h2>
<p>Your annual statement shows your feed-in: that is your surplus. Below a thousand kWh, a 5 kWh battery sits half empty much of the year. Average use per Dutch household is ${h.num(h.P.huishouden.verbruik)} kWh, according to ${h.src('mcVerbruik', 'Milieu Centraal')}.</p>`,
  },
});

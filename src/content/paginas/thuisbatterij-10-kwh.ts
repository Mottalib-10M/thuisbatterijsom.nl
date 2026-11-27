import { definePage } from '../../lib/guide-types';

const CAPS = [3, 5, 7, 10, 15];
const g = (h: any, c: number, v: number, p: number) => h.M.batterij({ verbruik: v, panelen: p, capaciteit: c, prijs: 0, netto: h.M.gemiddeldNetto() }).perJaar;

export default definePage({
  id: 'thuisbatterij-10-kwh', group: 'batterij', order: 70, tool: 'batterij', outil: { modus: 'capaciteit', capaciteit: 10, prijs: 7000 },
  related: ['batterij-zonnepanelen', 'thuisbatterij-kosten', 'beste-thuisbatterij'],
  sources: ['mcBatterij', 'cbBatterij', 'mcVerbruik'],
  nl: {
    slug: 'thuisbatterij-10-kwh', nav: 'Thuisbatterij 10 kWh', card: 'Of 10 kWh past bij uw verbruik, en wat elke extra kWh nog oplevert.',
    title: 'Thuisbatterij 10 kWh: past hij bij uw verbruik in 2027?',
    description: 'Thuisbatterij 10 kWh vanaf 2027: bereken of die capaciteit past bij uw verbruik en panelen, en zie van 3 tot 15 kWh wat elke extra kWh per jaar nog oplevert.',
    h1: 'Thuisbatterij 10 kWh: te groot of precies goed?',
    intro: 'Vul uw verbruik en panelen in. De tabel onder de uitkomst laat zien wat 3, 5, 7, 10 en 15 kWh per jaar opleveren.',
    resume: (h) => `Een thuisbatterij van 10 kWh is twee keer zo groot als de gangbare 5 kWh, maar levert zelden twee keer zoveel op. De batterij kan alleen opslaan wat u overdag overhoudt en alleen leveren wat u 's avonds verbruikt. <!--ex-->Bij een gemiddeld huishouden (${h.num(h.P.huishouden.verbruik)} kWh per jaar) met ${h.num(h.P.huishouden.panelen)} panelen brengt 5 kWh ${h.eur(g(h, 5, h.P.huishouden.verbruik, h.P.huishouden.panelen))} per jaar op en 10 kWh ${h.eur(g(h, 10, h.P.huishouden.verbruik, h.P.huishouden.panelen))}: het avondverbruik is de grens. Bij een gezin met warmtepomp of elektrische auto (${h.num(5000)} kWh, 14 panelen) is het verschil groter: ${h.eur(g(h, 5, 5000, 14))} tegen ${h.eur(g(h, 10, 5000, 14))}.<!--/ex--> Milieu Centraal noemt ${h.num(h.P.batterij.mc_capaciteit)} kWh als gangbare maat. Kies de capaciteit pas als u uw eigen overschot en avondverbruik kent: de rekenhulp hierboven zet de maten voor uw situatie naast elkaar, zodat u ziet waar een extra kWh nog iets toevoegt.`,
    faqs: (h) => [
      { q: 'Hoeveel kost een thuisbatterij van 10 kWh?', a: 'Offertes voor 10 kWh liggen hoger dan de prijsband van de Consumentenbond voor een gemiddelde batterij, maar per kWh capaciteit vaak lager. Vul de prijs uit uw offerte in de rekenhulp in: die rekent de terugverdientijd met precies die capaciteit.' },
      { q: 'Wanneer is 10 kWh de juiste maat?', a: 'Als u na zonsondergang ongeveer 10 kWh per dag verbruikt én op zonnige dagen minstens zoveel overhoudt. Dat zijn meestal huishoudens met een warmtepomp, een elektrische auto die thuis laadt, of een groot dak met veel panelen. Reken beide maten in de rekenhulp door voor u een offerte aanvraagt.' },
      { q: 'Kan ik later uitbreiden van 5 naar 10 kWh?', a: 'Bij veel modulaire batterijen wel, door extra modules bij te plaatsen. Vraag het na bij de installateur: niet elke omvormer kan meer modules aan, en een uitbreiding van een ouder type is soms niet meer te krijgen. Reken eerst beide maten door: als de extra kWh bij u weinig toevoegen, verdient ook de uitbreiding zich niet terug.' },
      { q: 'Waarom levert de tweede 5 kWh minder op dan de eerste?', a: 'De eerste kWh worden elke zonnige dag gevuld en elke avond leeg gebruikt. De laatste kWh van een grote batterij worden alleen gebruikt op dagen met veel zon en veel avondverbruik tegelijk. Dat zijn er minder. De tabel hieronder laat zien hoe sterk dat afvlakken bij u is.' },
    ],
    body: (h) => `<h2>Thuisbatterij 10 kWh tegenover andere maten</h2>
${h.table(['Capaciteit', 'Gemiddeld huishouden', 'Met warmtepomp of auto'], CAPS.map((c) => [`${h.num(c)} kWh`, h.eur(g(h, c, h.P.huishouden.verbruik, h.P.huishouden.panelen)), h.eur(g(h, c, 5000, 14))]), `Opbrengst per jaar vanaf 2027. Gemiddeld: ${h.num(h.P.huishouden.verbruik)} kWh en ${h.num(h.P.huishouden.panelen)} panelen; warmtepomp of auto: ${h.num(5000)} kWh en 14 panelen`, ['l', 'r', 'r'])}
<p>Voor een gemiddeld huishouden voegt alles boven 5 kWh weinig toe. Bij een hoger verbruik loopt de opbrengst door tot 10 kWh en vlakt daarna af. Wie twee offertes van verschillende maat heeft, vergelijkt ze het best op prijs per geleverde kWh: ${h.a('beste-thuisbatterij', 'beste thuisbatterij')}.</p>
<h2>Uw avondverbruik schatten</h2>
<p>Hebt u een slimme meter, dan ziet u in de app van uw leverancier het verbruik per uur. Tel het verbruik van zonsondergang tot zonsopgang op een gewone dag: dat is wat de batterij hooguit kan leveren. Zonder die gegevens rekent de rekenhulp met uw jaarverbruik min de zonnestroom die u direct gebruikt, verdeeld over het jaar.</p>`,
  },
  en: {
    slug: '10-kwh-home-battery', nav: '10 kWh home battery', card: 'Whether 10 kWh suits your use, and what each extra kWh still earns.',
    title: '10 kWh Home Battery Netherlands 2027: Does It Suit Your Use?',
    description: '10 kWh home battery in the Netherlands from 2027: check whether it suits your use and panels, and see for 3 to 15 kWh what each extra kWh still earns.',
    h1: '10 kWh home battery: too big or just right?',
    intro: 'Is a 10 kWh home battery right for you? Enter your use and panels. The table under the result shows what 3, 5, 7, 10 and 15 kWh earn each year.',
    resume: (h) => `A 10 kWh home battery is twice the common 5 kWh, but it rarely earns twice as much. A battery can only store what you have left over in the day and only deliver what you use in the evening. <!--ex-->For an average Dutch household (${h.num(h.P.huishouden.verbruik)} kWh a year) with ${h.num(h.P.huishouden.panelen)} panels, 5 kWh earns ${h.eur(g(h, 5, h.P.huishouden.verbruik, h.P.huishouden.panelen))} a year and 10 kWh ${h.eur(g(h, 10, h.P.huishouden.verbruik, h.P.huishouden.panelen))}: evening use is the limit. For a family with a heat pump or electric car (${h.num(5000)} kWh, 14 panels) the gap is bigger: ${h.eur(g(h, 5, 5000, 14))} against ${h.eur(g(h, 10, 5000, 14))}.<!--/ex--> Milieu Centraal mentions ${h.num(h.P.batterij.mc_capaciteit)} kWh as a common size. Only choose the capacity once you know your own surplus and evening use: the calculator above sets the sizes side by side for your home, so you see where an extra kWh still adds something.`,
    faqs: (h) => [
      { q: 'How much does a 10 kWh home battery cost?', a: 'Quotes for 10 kWh sit above the Consumentenbond price band for an average battery, but are often lower per kWh of capacity. Enter the price from your quote in the calculator: it works out the payback for exactly that capacity.' },
      { q: 'When is 10 kWh the right size?', a: 'When you use about 10 kWh a day after sunset and have at least that much left over on sunny days. That usually means households with a heat pump, an electric car charged at home, or a large roof with many panels.' },
      { q: 'Can I expand from 5 to 10 kWh later?', a: 'With many modular batteries, yes, by adding modules. Ask the installer: not every inverter handles more modules, and an expansion for an older model is sometimes no longer available. Run the calculator for both sizes first: if the extra kWh add little in your home, the expansion will not pay back either.' },
      { q: 'Why does the second 5 kWh earn less than the first?', a: 'The first kWh are filled every sunny day and emptied every evening. The last kWh of a large battery are only used on days with lots of sun and lots of evening use at once. There are fewer of those.' },
    ],
    body: (h) => `<h2>10 kWh home battery against other sizes</h2>
${h.table(['Capacity', 'Average household', 'With heat pump or car'], CAPS.map((c) => [`${h.num(c)} kWh`, h.eur(g(h, c, h.P.huishouden.verbruik, h.P.huishouden.panelen)), h.eur(g(h, c, 5000, 14))]), `Gain per year from 2027. Average: ${h.num(h.P.huishouden.verbruik)} kWh and ${h.num(h.P.huishouden.panelen)} panels; heat pump or car: ${h.num(5000)} kWh and 14 panels`, ['l', 'r', 'r'])}
<p>For an average household anything above 5 kWh adds little. With higher use the gain keeps rising up to 10 kWh and flattens after that. If you have two quotes of different sizes, compare them on price per kWh delivered: ${h.a('beste-thuisbatterij', 'best home battery')}.</p>
<h2>Estimating your evening use</h2>
<p>With a smart meter, your supplier's app shows use per hour. Add up use from sunset to sunrise on an ordinary day: that is the most the battery can deliver. Without that data the calculator uses your yearly use minus the solar power you use straight away, spread over the year.</p>`,
  },
});

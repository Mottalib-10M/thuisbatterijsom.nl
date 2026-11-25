import { definePage } from '../../lib/guide-types';

const r5 = (h: any, prijs: number) => h.M.batterij({ verbruik: h.P.huishouden.verbruik, panelen: h.P.huishouden.panelen, capaciteit: 5, prijs, netto: h.M.gemiddeldNetto() });

export default definePage({
  id: 'thuisbatterij-kosten', group: 'batterij', order: 60, tool: 'batterij', outil: { modus: 'prijs' },
  related: ['thuisbatterij-kopen', 'beste-thuisbatterij', 'home'],
  sources: ['cbBatterij', 'mcBatterij', 'btwBatterij', 'stb2025'],
  nl: {
    slug: 'thuisbatterij-kosten', nav: 'Thuisbatterij kosten', card: 'Wat een batterij mag kosten om zich binnen zijn levensduur terug te verdienen.',
    title: 'Thuisbatterij kosten 2027: welke prijs verdient zich terug?',
    description: 'Thuisbatterij kosten in 2027: de hoogste prijs die zich binnen de levensduur terugverdient, met uw verbruik, panelen en leverancier, naast uw eigen offerte.',
    h1: 'Thuisbatterij kosten: welke prijs verdient zich terug?',
    intro: 'Thuisbatterij kosten tegenover opbrengst: vul de prijs uit uw offerte in. U ziet de terugverdientijd en de hoogste prijs die zich binnen de levensduur terugverdient.',
    resume: (h) => `Een thuisbatterij kost volgens de Consumentenbond gemiddeld ${h.eur(h.P.batterij.prijs_laag)} tot ${h.eur(h.P.batterij.prijs_hoog)}, inclusief installatie en btw. Of dat te veel is, hangt niet af van de batterij maar van uw huis: hoeveel zonnestroom u overhoudt, hoeveel u 's avonds verbruikt en wat uw leverancier vanaf 2027 betaalt voor teruglevering. Wij draaien de vraag om: welke prijs verdient zich binnen de levensduur terug? Voor een gemiddeld huishouden met ${h.num(h.P.huishouden.panelen)} panelen en 5 kWh is dat ongeveer ${h.eur(h.M.maxPrijs(r5(h, 0).perJaar, h.P.batterij.aanname.levensduur_jaar))}, bij een levensduur van ${h.num(h.P.batterij.aanname.levensduur_jaar)} jaar. Dat ligt onder de prijzen in de winkel, en daarom schrijft Milieu Centraal dat een batterij zich nu hoogstwaarschijnlijk niet terugverdient. Bij hoger verbruik, een warmtepomp of een elektrische auto ligt de grens hoger. De rekenhulp hierboven geeft de grens voor uw eigen situatie en zet die naast de prijs in uw offerte.`,
    faqs: (h) => [
      { q: 'Wat kost een thuisbatterij van 5 kWh inclusief installatie?', a: `De Consumentenbond noemt ${h.eur(h.P.batterij.prijs_laag)} tot ${h.eur(h.P.batterij.prijs_hoog)} voor een gemiddelde thuisbatterij, inclusief installatie en btw. Grotere batterijen kosten meer, maar per kWh capaciteit vaak minder. De installatiekosten hangen af van de afstand tot de meterkast en van een eventuele nieuwe groep; vraag een offerte waarin ze apart staan.` },
      { q: 'Betaal ik btw op een thuisbatterij?', a: 'Ja, 21%. Het nultarief voor zonnepanelen geldt niet voor een losse batterij. Terugvragen kan alleen als u met de batterij als ondernemer stroom inkoopt en verkoopt, volgens de Belastingdienst. Reken de terugverdientijd daarom met de prijs inclusief btw, zoals de rekenhulp standaard doet.' },
      { q: 'Welke kosten komen er na de aankoop nog bij?', a: 'Soms een abonnement voor de slimme sturing of de app, en na de garantie mogelijk een nieuwe omvormer. Vraag bij de offerte naar beide; reken een abonnement mee als lagere opbrengst per jaar. Een lagere opbrengst per jaar maakt de terugverdientijd direct langer; vul daarom het netto bedrag in.' },
      { q: 'Hoe lang gaat een thuisbatterij mee?', a: `Fabrikanten geven meestal tien jaar garantie of een aantal cycli. Wij rekenen met ${h.num(h.P.batterij.aanname.levensduur_jaar)} jaar en ${h.num(h.P.batterij.aanname.cycli)} cycli. Dat is een aanname, geen officieel cijfer; pas haar aan in de rekenhulp. Een batterij die met een dynamisch contract elke dag een cyclus maakt, slijt sneller dan een die alleen zonnestroom opslaat.` },
    ],
    body: (h) => `<h2>Thuisbatterij kosten en terugverdientijd per prijs</h2>
${h.table(['Prijs batterij 5 kWh', 'Per jaar vanaf 2027', 'Terugverdiend na', `Binnen ${h.num(h.P.batterij.aanname.levensduur_jaar)} jaar?`], [3000, h.P.batterij.prijs_laag, 5000, h.P.batterij.prijs_hoog].map((p) => { const x = r5(h, p); return [h.eur(p), h.eur(x.perJaar), `${h.num(x.terugverdientijd, 0)} jaar`, x.terugverdiend ? 'ja' : 'nee']; }), `Gemiddeld huishouden, ${h.num(h.P.huishouden.panelen)} panelen, gemiddelde netto vergoeding`, ['r', 'r', 'r', 'l'])}
<p>De tabel laat zien waarom de prijs per kWh opslag de doorslag geeft. Wie een offerte voor een grotere batterij heeft, vergelijkt beter op prijs per geleverde kWh: ${h.a('beste-thuisbatterij', 'zo vergelijkt u twee batterijen')}.</p>
<h2>Wat de prijs bepaalt</h2>
<p>Een offerte bestaat uit de batterij zelf, de omvormer, de installatie, kabels en btw; vraag elk onderdeel apart op. Een batterij die u naast een bestaande omvormer plaatst, heeft een eigen omvormer nodig. Voor de stappen van offerte tot plaatsing, zie ${h.a('thuisbatterij-kopen', 'thuisbatterij kopen')}.</p>`,
  },
  en: {
    slug: 'home-battery-cost', nav: 'Home battery cost', card: 'What a battery may cost to pay back within its lifetime.',
    title: 'Home Battery Cost Netherlands 2027: Which Price Pays Back?',
    description: 'Home battery cost in the Netherlands in 2027: the top price that pays back within the battery’s life, with your use, panels and supplier, next to your quote.',
    h1: 'Home battery cost: which price pays back?',
    intro: 'Home battery cost against what it earns: enter the price in your quote. You see the payback time and the highest price that pays back within the battery’s life.',
    resume: (h) => `A home battery costs on average ${h.eur(h.P.batterij.prijs_laag)} to ${h.eur(h.P.batterij.prijs_hoog)} including installation and VAT, according to the Dutch consumer association Consumentenbond. Whether that is too much depends not on the battery but on your home: how much solar power you have left over, how much you use in the evening and what your supplier pays for exports from 2027. We turn the question round: which price pays back within the battery's life? For an average household with ${h.num(h.P.huishouden.panelen)} panels and 5 kWh it is about ${h.eur(h.M.maxPrijs(r5(h, 0).perJaar, h.P.batterij.aanname.levensduur_jaar))}, over a ${h.num(h.P.batterij.aanname.levensduur_jaar)}-year life. That is below shop prices, which is why Milieu Centraal writes that a battery will most probably not pay back at present. With higher use, a heat pump or an electric car the limit is higher. The calculator above gives the limit for your own home and sets it against the price in your quote.`,
    faqs: (h) => [
      { q: 'What does a 5 kWh home battery cost installed?', a: `The Consumentenbond quotes ${h.eur(h.P.batterij.prijs_laag)} to ${h.eur(h.P.batterij.prijs_hoog)} for an average home battery, installation and VAT included. Bigger batteries cost more, but often less per kWh of capacity. Installation costs depend on the distance to the meter cupboard and on whether a new circuit is needed, so ask for a quote that itemises them.` },
      { q: 'Do I pay VAT on a home battery?', a: 'Yes, 21%. The zero rate for solar panels does not cover a separate battery. You can only reclaim it if you buy and sell power with the battery as a business, according to the Dutch Tax Administration. Work out the payback with the price including VAT, as the calculator does by default.' },
      { q: 'What costs come after the purchase?', a: 'Sometimes a subscription for smart control or the app, and after the warranty possibly a new inverter. Ask about both with the quote; count a subscription as a lower yearly gain. A lower yearly gain lengthens the payback time straight away, so enter the net amount in the calculator.' },
      { q: 'How long does a home battery last?', a: `Makers usually give a ten-year warranty or a number of cycles. We use ${h.num(h.P.batterij.aanname.levensduur_jaar)} years and ${h.num(h.P.batterij.aanname.cycli)} cycles. That is an assumption, not an official figure; change it in the calculator. A battery that cycles once a day on a dynamic contract wears faster than one that only stores solar power.` },
    ],
    body: (h) => `<h2>Home battery cost and payback by price</h2>
${h.table(['Price of a 5 kWh battery', 'Per year from 2027', 'Pays back after', `Within ${h.num(h.P.batterij.aanname.levensduur_jaar)} years?`], [3000, h.P.batterij.prijs_laag, 5000, h.P.batterij.prijs_hoog].map((p) => { const x = r5(h, p); return [h.eur(p), h.eur(x.perJaar), `${h.num(x.terugverdientijd, 0)} years`, x.terugverdiend ? 'yes' : 'no']; }), `Average household, ${h.num(h.P.huishouden.panelen)} panels, average net feed-in tariff`, ['r', 'r', 'r', 'l'])}
<p>The table shows why the price per kWh of storage decides it. If your quote is for a bigger battery, compare on price per kWh delivered: ${h.a('beste-thuisbatterij', 'how to compare two batteries')}.</p>
<h2>What drives the price</h2>
<p>A quote is made up of the battery itself, the inverter, installation, cabling and VAT; ask for each item separately. A battery placed next to an existing inverter needs its own inverter. For the steps from quote to installation, see ${h.a('thuisbatterij-kopen', 'buying a home battery')}.</p>`,
  },
});

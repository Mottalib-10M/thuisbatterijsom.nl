/** Hoogste aankoopprijs die zich binnen de levensduur terugverdient (pagina thuisbatterij-kopen). */
import type { MiniSpec } from '../mini-types';
import { batterij, maxPrijs, gemiddeldNetto } from '../engine/batterij';
import { P } from '../engine/params';
import { T, eur, kwh, jaren, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Hoeveel mag uw thuisbatterij kosten?', 'How much may your home battery cost?'),
  cta: T(l, 'Volledige berekening met uw leverancier', 'Full calculation with your supplier'),
  exemple: T(l, `Voorbeeld voor een gemiddeld huishouden met ${P.huishouden.panelen} panelen`, `Example for an average household with ${P.huishouden.panelen} panels`),
  // Stcrt. 2026, 28208 (params : salderen.factuur_per_kwh_vanaf) : terugleverkosten per kWh op de factuur vanaf 2027.
  ensuite: {
    texte: T(l, 'Vraag uw leverancier vóór u een batterij koopt wat hij vanaf 1 januari 2027 per teruggeleverde kWh betaalt en rekent: dat bepaalt wat de batterij oplevert.', 'Before you buy a battery, ask your supplier what it pays and charges per exported kWh from 1 January 2027: that decides what the battery earns.'),
    lien: T(l, ['Terugleverkosten per leverancier', '/nl/terugleverkosten/'], ['Feed-in costs per supplier', '/en/feed-in-costs/']) as [string, string],
  },
  inputs: [
    { id: 'v', label: T(l, 'Stroomverbruik per jaar', 'Electricity use per year'), def: P.huishouden.verbruik, unit: 'kWh', max: 50000 },
    { id: 'p', label: T(l, 'Aantal zonnepanelen', 'Number of solar panels'), def: P.huishouden.panelen, max: 100 },
    { id: 'c', label: T(l, 'Capaciteit van de offerte', 'Capacity in the quote'), def: 5, unit: 'kWh', max: 100, decimals: 1 },
  ],
  run: (v) => {
    const r = batterij({ verbruik: v.v, panelen: v.p, capaciteit: v.c, prijs: 0, netto: gemiddeldNetto() });
    const max = maxPrijs(r.perJaar, r.levensduur);
    return {
      head: [T(l, `Hoogste prijs die zich in ${r.levensduur} jaar terugverdient`, `Highest price that pays back in ${r.levensduur} years`), eur(max, l)],
      // Regel 2026-11-27 : eerst het geld ; opslag en prijs per kWh batterij in « Details ».
      rows: [
        [T(l, 'Opbrengst per jaar vanaf 2027', 'Gain per year from 2027'), eur(r.perJaar, l)],
        [T(l, `Bij ${eur(P.batterij.prijs_laag, l)}: terugverdiend na`, `At ${eur(P.batterij.prijs_laag, l)}: pays back after`), jaren(r.perJaar > 0 ? P.batterij.prijs_laag / r.perJaar : Infinity, l)],
      ],
      details: [
        [T(l, 'Opgeslagen zonnestroom per jaar', 'Solar power stored per year'), kwh(r.geladen, l)],
        [T(l, 'Hoogste prijs per kWh batterij', 'Highest price per kWh of battery'), v.c > 0 ? eur(max / v.c, l) : '–'],
      ],
      alert: max < P.batterij.prijs_laag ? T(l, `Lager dan de ${eur(P.batterij.prijs_laag, l)} waar een gemiddelde batterij volgens de Consumentenbond begint.`, `Below the ${eur(P.batterij.prijs_laag, l)} where an average battery starts according to the Consumentenbond.`) : undefined,
      note: T(l, 'Gemiddelde netto teruglevering van de leveranciers met een gepubliceerd 2027-tarief, vast of variabel contract.', 'Average net feed-in of the suppliers with a published 2027 tariff, fixed or variable contract.'),
    };
  },
});

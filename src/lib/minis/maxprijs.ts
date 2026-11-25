/** Hoogste aankoopprijs die zich binnen de levensduur terugverdient (pagina thuisbatterij-kopen). */
import type { MiniSpec } from '../mini-types';
import { batterij, maxPrijs, gemiddeldNetto } from '../engine/batterij';
import { P } from '../engine/params';
import { T, eur, kwh, jaren, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Hoeveel mag uw thuisbatterij kosten?', 'How much may your home battery cost?'),
  cta: T(l, 'Volledige berekening met uw leverancier', 'Full calculation with your supplier'),
  exemple: T(l, `Voorbeeld voor een gemiddeld huishouden met ${P.huishouden.panelen} panelen`, `Example for an average household with ${P.huishouden.panelen} panels`),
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
      rows: [
        [T(l, 'Opbrengst per jaar vanaf 2027', 'Gain per year from 2027'), eur(r.perJaar, l)],
        [T(l, 'Opgeslagen zonnestroom per jaar', 'Solar power stored per year'), kwh(r.geladen, l)],
        [T(l, 'Per kWh capaciteit', 'Per kWh of capacity'), v.c > 0 ? eur(max / v.c, l) : '–'],
        [T(l, `Bij ${eur(P.batterij.prijs_laag, l)}: terugverdiend na`, `At ${eur(P.batterij.prijs_laag, l)}: pays back after`), jaren(r.perJaar > 0 ? P.batterij.prijs_laag / r.perJaar : Infinity, l)],
      ],
      alert: max < P.batterij.prijs_laag ? T(l, `Lager dan de ${eur(P.batterij.prijs_laag, l)} waar een gemiddelde batterij volgens de Consumentenbond begint.`, `Below the ${eur(P.batterij.prijs_laag, l)} where an average battery starts according to the Consumentenbond.`) : undefined,
      note: T(l, 'Gemiddelde netto teruglevering van de leveranciers met een gepubliceerd 2027-tarief, vast of variabel contract.', 'Average net feed-in of the suppliers with a published 2027 tariff, fixed or variable contract.'),
    };
  },
});

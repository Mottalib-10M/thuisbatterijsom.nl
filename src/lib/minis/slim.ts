/** Wat slim sturen op uurprijzen toevoegt aan een batterij die alleen zonnestroom opslaat (pagina slimme-thuisbatterij). */
import type { MiniSpec } from '../mini-types';
import { batterij, gemiddeldNetto } from '../engine/batterij';
import { P } from '../engine/params';
import { formatNumber } from '../format';
import { T, eur, kwh, type L } from './_kit';
export default (l: L): MiniSpec => ({
  title: T(l, 'Wat levert slim sturen op uurprijzen extra op?', 'What does smart control on hourly prices add?'),
  cta: T(l, 'Volledige terugverdientijd berekenen', 'Work out the full payback time'),
  exemple: T(l, `Voorbeeld met ${P.huishouden.panelen} panelen en een batterij van 5 kWh`, `Example with ${P.huishouden.panelen} panels and a 5 kWh battery`),
  ensuite: {
    texte: T(l, 'Sturen op uurprijzen kan alleen met een dynamisch energiecontract: kijk eerst wat zo’n contract met uw batterij oplevert.', 'Trading on hourly prices only works on a dynamic energy contract: first see what such a contract earns with your battery.'),
    lien: T(l, ['Dynamisch contract en batterij', '/nl/dynamisch-energiecontract/'], ['Dynamic contract and battery', '/en/dynamic-energy-contract/']) as [string, string],
  },
  inputs: [
    { id: 'c', label: T(l, 'Capaciteit batterij', 'Battery capacity'), def: 5, unit: 'kWh', max: 100, decimals: 1 },
    { id: 'p', label: T(l, 'Aantal zonnepanelen', 'Number of solar panels'), def: P.huishouden.panelen, max: 100 },
    { id: 's', label: T(l, 'Prijsverschil goedkoop en duur uur', 'Price gap cheap to dear hour'), def: Math.round(P.dynamisch.aanname.spread_winter * 1000) / 10, unit: 'ct', max: 100, decimals: 1, avance: true, help: T(l, 'Groothandelsprijs zonder belasting; winter in Nederland gemiddeld', 'Wholesale price before tax; Dutch winter average') },
  ],
  run: (v) => {
    const basis = { verbruik: P.huishouden.verbruik, panelen: v.p, capaciteit: v.c, prijs: 0, netto: gemiddeldNetto() };
    const zon = batterij(basis), slim = batterij({ ...basis, dynamisch: true, spread: v.s / 100 });
    return {
      head: [T(l, 'Extra per jaar met slim sturen', 'Extra per year with smart control'), eur(Math.round(slim.perJaar) - Math.round(zon.perJaar), l)],
      rows: [
        [T(l, 'Alleen zonnestroom opslaan, per jaar', 'Storing solar power only, per year'), eur(zon.perJaar, l)],
        [T(l, 'Zonnestroom plus handelen op uurprijzen', 'Solar plus trading on hourly prices'), eur(slim.perJaar, l)],
      ],
      // Testeurs tour 8 : « per cyclus verschoven » = jargon → klare woorden, in « Details ».
      details: [
        [T(l, 'Dagen zonder zonne-overschot', 'Days without solar surplus'), `${formatNumber(365 - P.batterij.aanname.zonnecycli_per_jaar, 0, l)}`],
        [T(l, 'Per dag goedkoop geladen en duur gebruikt', 'Charged cheap and used dear per day'), kwh(v.c, l)],
      ],
      note: T(l, 'Eén laad- en ontlaadbeurt per dag zonder zonne-overschot; energiebelasting betaalt u op het verlies bij laden en ontladen.', 'One charge and discharge per day without a solar surplus; you pay energy tax on what is lost in charging and discharging.'),
    };
  },
});

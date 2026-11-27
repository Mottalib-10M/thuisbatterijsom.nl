/** Gedeelde stukken van de rekenhulpen : taal, bedragen, leverancierskeuze. */
import { P } from '../../lib/engine/params';
import { gemiddeldNetto, nettoTerug } from '../../lib/engine/batterij';
import { formatMoney, formatNumber, formatEcart } from '../../lib/format';
export type L = 'nl' | 'en';
export const T = <A,>(l: L, nl: A, en: A) => (l === 'en' ? en : nl);
export const eur = (x: number, l: L) => formatMoney(x, 0, l);
export const ecart = (x: number, l: L) => formatEcart(x, 0, true, l);
export const kwh = (x: number, l: L) => `${formatNumber(x, 0, l)} kWh`;
export const ct = (x: number, l: L) => `${formatNumber(x * 100, 1, l)} ${l === 'en' ? 'cents' : 'cent'}`;
export const jaren = (x: number, l: L) => (x > 50 ? T(l, 'meer dan 50 jaar', 'over 50 years') : Number.isFinite(x) ? `${formatNumber(x, x < 10 ? 1 : 0, l)} ${T(l, 'jaar', 'years')}` : T(l, 'nooit', 'never'));
/** Keuzelijst van leveranciers : het gemiddelde, elke leverancier met een gepubliceerd 2027-tarief, of een eigen bedrag. */
export const leverancierOpties = (l: L) => [
  { value: 'gem', label: T(l, 'Weet ik niet (gemiddelde)', 'Don’t know (average)') },
  ...P.leveranciers.map((x) => ({ value: x.id, label: `${x.naam} (${ct(nettoTerug(x), l)} ${T(l, 'netto', 'net')})` })),
  { value: 'eigen', label: T(l, 'Ander contract', 'Other contract') },
];
export const nettoVan = (keuze: string, eigen: number) => keuze === 'eigen' ? eigen : keuze === 'gem' ? gemiddeldNetto() : nettoTerug(P.leveranciers.find((x) => x.id === keuze) ?? P.leveranciers[0]);
/** Links voor de « volgende stap » onder het resultaat (route() is server-side : de pagina geeft ze mee). */
export type Liens = { home?: string; kosten?: string; terug?: string; dyn?: string; vergoeding?: string };

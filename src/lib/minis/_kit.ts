/** Petits outils partagés des mini-rekenhulpen. */
import { formatMoney, formatNumber } from '../format';
export type L = 'nl' | 'en';
export const T = <A,>(l: L, nl: A, en: A) => (l === 'en' ? en : nl);
export const eur = (x: number, l: L) => formatMoney(x, 0, l);
export const kwh = (x: number, l: L) => `${formatNumber(x, 0, l)} kWh`;
export const jaren = (x: number, l: L) => (x > 50 ? T(l, 'meer dan 50 jaar', 'over 50 years') : Number.isFinite(x) ? `${formatNumber(x, x < 10 ? 1 : 0, l)} ${T(l, 'jaar', 'years')}` : T(l, 'nooit', 'never'));

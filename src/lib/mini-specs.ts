/** Mini-rekenhulpen (RECETTE §9.3) : één bestand per onderwerp in lib/minis/<kind>.ts, hier automatisch geladen.
 *  Elk bestand exporteert default (lang) => MiniSpec en roept de motor aan (lib/engine), nooit een tweede berekening. */
import type { MiniSpec } from './mini-types';
type Factory = (l: 'nl' | 'en') => MiniSpec;
const mods = import.meta.glob<{ default: Factory }>(['./minis/*.ts', '!./minis/_*.ts'], { eager: true });
export const MINIS: Record<string, Factory> = Object.fromEntries(Object.entries(mods).map(([f, m]) => [f.split('/').pop()!.replace(/\.ts$/, ''), m.default]));
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = MINIS[kind];
  if (!f) throw new Error(`Mini-rekenhulp onbekend : ${kind} (maak src/lib/minis/${kind}.ts)`);
  return f(lang === 'en' ? 'en' : 'nl');
}

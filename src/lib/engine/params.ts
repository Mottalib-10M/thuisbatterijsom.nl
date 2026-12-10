/** Paramètres du site, typés (RECETTE §4) : une seule source, src/data/params-2026.json. */
import raw from '../../data/params-2026.json';
export type SourceKey = keyof typeof raw.sources;
export type Jaar = '2026' | '2027';
export interface Leverancier {
  id: string; naam: string; contract: { nl: string; en: string }; vergoeding: number; kosten: number; source: SourceKey;
  /** Tot 1 januari 2027 : vergoeding voor de kWh boven het verbruik (zonder btw) ; kosten per kWh (met btw) of staffel (bedrag met btw tot en met « tot » kWh). */
  vergoeding2026: number; kosten2026?: number; staffel2026?: { per: 'dag' | 'jaar'; schalen: [number, number][] }; source2026: SourceKey;
}
export type Params = Omit<typeof raw, 'leveranciers'> & { leveranciers: Leverancier[] };
export const P = raw as unknown as Params;

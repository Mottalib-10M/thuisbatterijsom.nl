/** Paramètres du site, typés (RECETTE §4) : une seule source, src/data/params-2026.json. */
import raw from '../../data/params-2026.json';
export type SourceKey = keyof typeof raw.sources;
export type Jaar = '2026' | '2027';
export interface Leverancier { id: string; naam: string; contract: { nl: string; en: string }; vergoeding: number; kosten: number; source: SourceKey }
export type Params = typeof raw & { leveranciers: Leverancier[] };
export const P = raw as typeof raw & { leveranciers: Leverancier[] };

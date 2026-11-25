/** Eén pagina = één bestand in src/content/paginas : beide talen, tekst, FAQ, bronnen, rekenhulp, links. */
import type { SourceKey, Params } from './engine/params';
export type Lang = 'nl' | 'en';
export type Group = 'batterij' | 'terugleveren';
/** Hoofdrekenhulp van de pagina. */
export type Tool = 'batterij' | 'leverancier' | 'salderen' | 'vergelijk';
export interface FAQ { q: string; a: string }
export interface Helpers {
  lang: Lang;
  a: (id: string, text: string) => string;
  eur: (n: number, decimals?: number) => string;
  ct: (n: number) => string;
  num: (n: number, decimals?: number) => string;
  pct: (x: number, decimals?: number) => string;
  date: (iso: string) => string;
  /** « oktober 2026 » à partir de « 2026-10 ». */
  maand: (ym: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  src: (key: SourceKey, text?: string) => string;
  P: Params;
  lev: (id: string) => import('./engine/params').Leverancier;
  M: typeof import('./engine/index');
  today: string;
}
export interface PageText {
  slug: string; nav: string; card: string;
  /** 50 à 60 caractères, terme-clé en tête, année (RECETTE §11). */
  title: string;
  /** 150 à 160 caractères. */
  description: string;
  h1: string;
  intro: string | ((h: Helpers) => string);
  /** Bloc citable : UN paragraphe d'au moins 120 mots (RECETTE §21). */
  resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}
export interface PageDef {
  id: string; group: Group; order: number;
  mini?: string; tool?: Tool;
  outil?: Record<string, string | number | boolean>;
  related: string[]; sources: SourceKey[];
  nl: PageText; en: PageText;
}
export const definePage = (g: PageDef): PageDef => g;

import { makeRouter, type RouteDef } from './routes-core';
import { PAGES } from '../lib/guides';
export const LOCALES = ['nl', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'nl';
const R = (id: string, nl: string, en: string, noindex = false): RouteDef<Locale> => ({ id, paths: { nl: `/nl/${nl}/`, en: `/en/${en}/` }, ...(noindex ? { noindex } : {}) });
/** Kernpagina's ; de reken- en uitlegpagina's komen uit src/content/paginas (lib/guides.ts). */
const CORE: RouteDef<Locale>[] = [
  { id: 'home', paths: { nl: '/nl/', en: '/en/' } },
  R('method', 'methode', 'method'),
  R('about', 'over-ons', 'about'),
  R('widget', 'widget', 'widget', true),
  R('contact', 'contact', 'contact', true),
  R('editorial', 'redactiebeleid', 'editorial-policy', true),
  R('privacy', 'privacy', 'privacy', true),
  R('terms', 'colofon', 'legal-notice', true),
  R('cookies', 'cookies', 'cookies', true),
];
export const ROUTES: RouteDef<Locale>[] = [CORE[0], ...PAGES.map((p) => R(p.id, p.nl.slug, p.en.slug)), ...CORE.slice(1)];
export const { NOINDEX_PATHS, route, altPaths } = makeRouter(LOCALES, ROUTES);

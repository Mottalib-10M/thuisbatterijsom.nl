import { route, type Locale } from './routes';
import { PAGES, pageById } from '../lib/guides';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  nl: { home: 'Terugverdientijd berekenen', method: 'Methode en bronnen', about: 'Over ons', widget: 'Rekenhulp insluiten', contact: 'Contact', editorial: 'Redactiebeleid', privacy: 'Privacy', terms: 'Colofon', cookies: 'Cookies' },
  en: { home: 'Work out the payback', method: 'Method and sources', about: 'About', widget: 'Embed the calculator', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
/** Menu par situation du lecteur (trame 2026-11-25) : 3 rubriques, chaque lien dit la question qu'il règle
 *  (testeurs du tour 6 : « 10 pages aux noms proches »). Les libellés de page (`nav`) restent pour le fil d'Ariane. */
const MENU: Record<Locale, Record<string, string>> = {
  nl: { home: 'Levert een batterij mij iets op?', 'batterij-zonnepanelen': 'Genoeg panelen voor een batterij?', 'thuisbatterij-10-kwh': 'Welke maat: 5 of 10 kWh?', 'dynamisch-energiecontract': 'Met een dynamisch contract', 'slimme-thuisbatterij': 'Slim sturen op uurprijzen',
    'thuisbatterij-kosten': 'Wat mag een batterij kosten?', 'beste-thuisbatterij': 'Twee offertes vergelijken', 'thuisbatterij-kopen': 'Zeven stappen voor u tekent',
    'salderingsregeling-zonnepanelen': 'Wat kost het einde van salderen?', terugleververgoeding: 'Wat betaalt mijn leverancier terug?', terugleverkosten: 'Wat rekent mijn leverancier af?' },
  en: { home: 'Will a battery pay off for me?', 'batterij-zonnepanelen': 'Enough panels for a battery?', 'thuisbatterij-10-kwh': 'Which size: 5 or 10 kWh?', 'dynamisch-energiecontract': 'With a dynamic contract', 'slimme-thuisbatterij': 'Smart control on hourly prices',
    'thuisbatterij-kosten': 'What may a battery cost?', 'beste-thuisbatterij': 'Compare two quotes', 'thuisbatterij-kopen': 'Seven steps before you sign',
    'salderingsregeling-zonnepanelen': 'What does the end of net metering cost?', terugleververgoeding: 'What does my supplier pay back?', terugleverkosten: 'What does my supplier charge?' },
};
const SITUATIONS: Record<Locale, Array<{ label: string; sub: string; ids: string[] }>> = {
  nl: [
    { label: 'Ik twijfel over een batterij', sub: 'Levert hij iets op bij mij thuis?', ids: ['home', 'batterij-zonnepanelen', 'thuisbatterij-10-kwh', 'dynamisch-energiecontract', 'slimme-thuisbatterij'] },
    { label: 'Ik heb een offerte', sub: 'Is de prijs goed, wat moet ik checken?', ids: ['thuisbatterij-kosten', 'beste-thuisbatterij', 'thuisbatterij-kopen'] },
    { label: 'Ik heb alleen zonnepanelen', sub: 'Wat verandert er op 1 januari 2027?', ids: ['salderingsregeling-zonnepanelen', 'terugleververgoeding', 'terugleverkosten'] },
  ],
  en: [
    { label: 'I am weighing up a battery', sub: 'Will it earn anything in my home?', ids: ['home', 'batterij-zonnepanelen', 'thuisbatterij-10-kwh', 'dynamisch-energiecontract', 'slimme-thuisbatterij'] },
    { label: 'I have a quote', sub: 'Is the price right, what should I check?', ids: ['thuisbatterij-kosten', 'beste-thuisbatterij', 'thuisbatterij-kopen'] },
    { label: 'I only have solar panels', sub: 'What changes on 1 January 2027?', ids: ['salderingsregeling-zonnepanelen', 'terugleververgoeding', 'terugleverkosten'] },
  ],
};
// Chaque page du registre doit être dans une rubrique, avec un libellé de menu (sinon erreur au build).
for (const p of PAGES) for (const l of ['nl', 'en'] as Locale[]) if (!MENU[l][p.id] || !SITUATIONS[l].some((c) => c.ids.includes(p.id))) throw new Error(`nav.ts : page « ${p.id} » absente du menu ${l}`);
export const navCategories = (lang: Locale): Array<NavCategory & { sub: string }> => SITUATIONS[lang].map((c) => ({ label: c.label, sub: c.sub, links: c.ids.map((id) => ({ href: route(id, lang), label: MENU[lang][id] })) }));
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'nl' ? 'De site' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];

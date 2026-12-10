/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://thuisbatterijsom.nl";
export const SITE_NAMES: Record<string, string> = {"nl": "Thuisbatterijsom", "en": "Thuisbatterijsom"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "som";
export const LANG_TAGS: Record<string, string> = {"nl": "nl-NL", "en": "en-NL"};
export const OG_LOCALES: Record<string, string> = {"nl": "nl_NL", "en": "en_GB"};
export const LOCALE_TAG = 'nl-NL';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-25';
// Date du dernier commit qui touche src/ (scripts/date-maj.mjs, prebuild) : plus de date saisie à la main (MASTERFACTORY IV.8.2).
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"nl": "Onafhankelijke uitgever van een rekenhulp voor de thuisbatterij na het einde van salderen, met de terugleverkosten en terugleververgoeding per energieleverancier", "en": "Independent publisher of a home-battery calculator for the Netherlands after net metering ends, with feed-in costs and feed-in tariffs per energy supplier"};
export const AUTHOR_DESC: Record<string, string> = {"nl": "Radif Partners bouwt rekenhulpen op publieke regels. Op deze site: wat een thuisbatterij u oplevert vanaf 1 januari 2027, als salderen stopt. We lezen de energiebelasting bij de Belastingdienst, de regels voor terugleveren bij de Rijksoverheid en de tarieven op de sites van de leveranciers zelf, met datum. We verkopen geen batterij, geen contract en geven geen gegevens door. Alles rekent in uw browser.", "en": "Radif Partners builds calculators on public rules. On this site: what a home battery earns you from 1 January 2027, when net metering ends in the Netherlands. We read the energy tax at the Tax Administration, the feed-in rules at the central government and each supplier's tariffs on its own site, with the date. We sell no battery and no contract and pass on no data. Everything runs in your browser."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"nl": ["Einde van de salderingsregeling op 1 januari 2027", "Terugleverkosten en terugleververgoeding per energieleverancier", "Terugverdientijd van een thuisbatterij", "Dynamisch energiecontract met thuisbatterij", "Energiebelasting op elektriciteit 2026 en 2027"], "en": ["End of Dutch net metering (salderingsregeling) on 1 January 2027", "Feed-in costs and feed-in tariffs per Dutch energy supplier", "Payback time of a home battery in the Netherlands", "Dynamic energy contracts with a home battery", "Dutch energy tax on electricity 2026 and 2027"]};
export const CONTACT_EMAIL = "contact@thuisbatterijsom.nl";
export const THEME_COLOR = '#21468B';
export const LOGO_SYMBOL = 'kWh';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-HTX3X5WVG8';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkp04tawn6';
export const INDEXNOW_KEY = 'd42a56838294b8fc8a95e673fe35e23d';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Frankrijk / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "Btw-nummer",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;

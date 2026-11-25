import type { Locale } from './routes';
const nl = {
  updatedOn: 'Bijgewerkt op', editorialPolicy: 'Redactiebeleid', contactLabel: 'Contact', reviewedBy: 'Nagekeken door',
  skipToContent: 'Naar de inhoud', mainNav: 'Hoofdmenu', breadcrumbLabel: 'Kruimelpad', breadcrumbHome: 'Start', menuOpen: 'Menu openen',
  faqTitle: 'Veelgestelde vragen', relatedCalculators: 'Verwante pagina’s en rekenhulpen', sourcesTitle: 'Bronnen', writtenBy: 'Geschreven door',
  asOf: 'Tarieven gelezen', lastUpdated: 'tarieven nagekeken op', footerValidated: 'Bronnen: Staatsblad en Staatscourant, Belastingdienst, Rijksoverheid, CBS, Milieu Centraal en de tariefbladen van de leveranciers, op elke pagina genoemd', footerBrowser: 'Zonder account · geen e-mail, geen telefoonnummer · uitkomst meteen · gratis',
  footerDisclaimer: 'Onafhankelijke site van Radif Partners. Geen overheid, geen energieleverancier en geen batterijverkoper: we verkopen niets, geven geen gegevens door en krijgen geen provisie. De uitkomsten zijn schattingen op basis van gepubliceerde tarieven en regels; uw contract en uw meterstanden bepalen wat u werkelijk betaalt.', footerPopular: '', notFound: 'Deze pagina bestaat niet.',
  readMore: 'Verder lezen',
};
const en: typeof nl = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and calculators', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Tariffs read', lastUpdated: 'tariffs checked on', footerValidated: 'Sources: Dutch Bulletin of Acts and Government Gazette, Tax Administration, central government, Statistics Netherlands, Milieu Centraal and the suppliers’ tariff sheets, cited on every page', footerBrowser: 'No account · no email or phone number · instant result · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a government body, not an energy supplier and not a battery seller: we sell nothing, pass on no data and take no commission. Each result is an estimate built on published tariffs and rules and does not replace your contract: your meter readings decide what you actually pay.', footerPopular: '', notFound: 'This page does not exist.',
  readMore: 'Read more',
};
export function t(lang: Locale) { return lang === 'en' ? en : nl; }

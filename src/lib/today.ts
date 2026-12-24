/** Datum in Amsterdam op het moment van de build ; componenten corrigeren na hydratatie (RECETTE §17.5). */
// DATE_SIMULEE=JJJJ-MM-DD npm run build : de site zoals op een andere dag (alleen bij de build, niet in de browser).
const sim = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.DATE_SIMULEE;
const now = sim ? new Date(`${sim}T12:00:00Z`) : new Date();
export const BUILD_TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
/**
 * Salderen is gestopt (Staatsblad 2025, 17 : 1 januari 2027, P.salderen.einde ; de test in batterij.test.ts houdt beide gelijk).
 * Zinnen met twee vormen kiezen hiermee hun tijd ; deploy.yml bouwt de site op 1 januari opnieuw.
 */
export const NA_SALDEREN = BUILD_TODAY >= '2027-01-01';

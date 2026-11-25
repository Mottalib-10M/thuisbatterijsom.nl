/** Datum in Amsterdam op het moment van de build ; componenten corrigeren na hydratatie (RECETTE §17.5). */
const now = new Date();
export const BUILD_TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Amsterdam', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);

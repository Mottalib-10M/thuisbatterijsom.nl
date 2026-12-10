/**
 * Moteur : ce qu'une thuisbatterij rapporte par an, avec et sans salderen (fonctions pures, RECETTE §4).
 * Modèle annuel, dit en clair sur la page Methode :
 *  - productie = panelen × opbrengst per paneel ; direct verbruik = productie × zelfverbruik (≤ verbruik) ;
 *  - overschot = productie − direct (teruggeleverd zonder batterij) ; tekort = verbruik − direct (ingekocht) ;
 *  - de batterij laadt per jaar min(overschot, tekort / rendement, capaciteit × zonnecycli) en levert × rendement ;
 *  - 2027 (zonder salderen) : elke geleverde kWh bespaart de all-in prijs, elke geladen kWh kost de netto
 *    teruglevervaarde (vergoeding − terugleverkosten) ; 2026 (salderen) : teruggeleverd tot het verbruik telt
 *    tegen de all-in prijs, dus de batterij verliest alleen het rendement ;
 *  - dynamisch contract (optie) : op de dagen zonder zonne-overschot één cyclus netstroom goedkoop → duur.
 */
import { P, type Jaar, type Leverancier } from './params';

export const allIn = (jaar: Jaar, kaalExcl = P.kaal.gemiddeld_excl) => (kaalExcl + P.eb[jaar].tarief_excl) * (1 + P.btw);
/** Netto waarde van één teruggeleverde kWh : vergoeding (zonder btw) − terugleverkosten (met btw). */
export const nettoTerug = (l: Pick<Leverancier, 'vergoeding' | 'kosten'>) => l.vergoeding - l.kosten;
/** Gemiddelde netto waarde over de leveranciers met een gepubliceerd 2027-tarief (één functie, §17.9.4). */
export function gemiddeldNetto(lijst: Leverancier[] = P.leveranciers) {
  return lijst.reduce((s, l) => s + nettoTerug(l), 0) / lijst.length;
}

export interface Invoer {
  verbruik: number;        // kWh per jaar
  panelen: number;         // aantal panelen
  opbrengstPaneel?: number; // kWh per paneel per jaar
  zelfverbruik?: number;   // aandeel direct verbruikt zonder batterij
  capaciteit: number;      // kWh bruikbaar
  prijs: number;           // € incl. installatie en btw
  netto: number;           // € per teruggeleverde kWh (vergoeding − kosten)
  kaalExcl?: number;       // kale stroomprijs excl. btw
  dynamisch?: boolean;
  spread?: number;         // € per kWh, goedkoop → duur uur (groothandel)
  rendement?: number;
  levensduur?: number;     // jaar
  zonnecycli?: number;     // volle cycli per jaar uit zonnestroom
}

export function zonnebalans(v: Pick<Invoer, 'verbruik' | 'panelen' | 'opbrengstPaneel' | 'zelfverbruik'>) {
  const productie = Math.max(0, v.panelen) * (v.opbrengstPaneel ?? P.huishouden.opbrengst_per_paneel);
  const direct = Math.min(productie * (v.zelfverbruik ?? P.huishouden.zelfverbruik), Math.max(0, v.verbruik));
  return { productie, direct, overschot: productie - direct, tekort: Math.max(0, v.verbruik) - direct };
}

export function batterij(v: Invoer) {
  const A = P.batterij.aanname;
  const eta = v.rendement ?? A.rendement;
  const levensduur = v.levensduur ?? A.levensduur_jaar;
  const zc = v.zonnecycli ?? A.zonnecycli_per_jaar;
  const b = zonnebalans(v);
  const cap = Math.max(0, v.capaciteit);
  const geladen = Math.min(b.overschot, b.tekort / eta, cap * zc);
  const geleverd = geladen * eta;
  const pIn27 = allIn('2027', v.kaalExcl), pIn26 = allIn('2026', v.kaalExcl);
  const zon2027 = geleverd * pIn27 - geladen * v.netto;
  // 2026 : salderen tot het verbruik ; de batterij verliest alleen wat hij bij laden en ontladen kwijtraakt.
  const gesaldeerd = Math.min(b.overschot, b.tekort);
  const zon2026 = -(geladen - geleverd) * (geladen <= gesaldeerd ? pIn26 : v.netto);
  // Dynamisch : één cyclus per dag zonder zonne-overschot, in de winter-spreiding ; energiebelasting op het verlies.
  let dyn = 0;
  if (v.dynamisch && cap > 0) {
    const s = v.spread ?? P.dynamisch.aanname.spread_winter;
    const laag = P.dynamisch.aanname.groothandel_gem - s / 2;
    const eb = P.eb['2027'].tarief_excl;
    const perKwh = (eta * (laag + s + eb) - (laag + eb)) * (1 + P.btw);
    dyn = Math.max(0, perKwh) * cap * Math.max(0, 365 - zc);
  }
  const perJaar = zon2027 + dyn;
  const terugverdientijd = perJaar > 0 ? v.prijs / perJaar : Infinity;
  const saldoLevensduur = perJaar * levensduur - v.prijs;
  return { ...b, geladen, geleverd, pIn27, pIn26, zon2027, zon2026, dyn, perJaar, terugverdientijd, levensduur, saldoLevensduur, terugverdiend: terugverdientijd <= levensduur };
}

/** Terugleverkosten 2026 in € per jaar voor een teruglevering van `kwh` : per kWh, of de schaal waarin die valt. */
export function kosten2026(l: Leverancier, kwh: number) {
  if (!l.staffel2026) return kwh * (l.kosten2026 ?? 0);
  const { per, schalen } = l.staffel2026;
  const bedrag = (schalen.find(([tot]) => kwh <= tot) ?? schalen[schalen.length - 1])[1];
  return bedrag * (per === 'dag' ? 365 : 1);
}

/** Wat het einde van salderen kost, zonder batterij : waarde van de teruglevering in 2026 en in 2027.
 *  2026 (audit 2026-12-10) : gesaldeerd tegen de all-in prijs, de rest tegen de vergoeding 2026 van de leverancier,
 *  min zijn terugleverkosten 2026 over ALLE teruglevering (ook de gesaldeerde). Zonder gekozen leverancier : gemiddelde. */
export function salderen(v: Pick<Invoer, 'verbruik' | 'panelen' | 'opbrengstPaneel' | 'zelfverbruik' | 'netto' | 'kaalExcl'> & { leveranciers2026?: Leverancier[] }) {
  const b = zonnebalans(v);
  const gesaldeerd = Math.min(b.overschot, b.tekort);
  const lijst = v.leveranciers2026 ?? P.leveranciers;
  const vergoeding2026 = lijst.reduce((s, l) => s + l.vergoeding2026, 0) / lijst.length;
  const kosten = lijst.reduce((s, l) => s + kosten2026(l, b.overschot), 0) / lijst.length;
  const waarde2026 = gesaldeerd * allIn('2026', v.kaalExcl) + (b.overschot - gesaldeerd) * vergoeding2026 - kosten;
  const waarde2027 = b.overschot * v.netto;
  return { ...b, gesaldeerd, vergoeding2026, kosten2026: kosten, waarde2026, waarde2027, verschil: waarde2027 - waarde2026 };
}

/** Kosten per geleverde kWh over de levensduur van een batterij (vergelijken op specificaties). */
export function kostenPerKwh(x: { prijs: number; capaciteit: number; cycli: number; garantieJaar: number; rendement: number; zonnecycli?: number }) {
  const cycliGebruikt = Math.min(x.cycli, x.garantieJaar * (x.zonnecycli ?? P.batterij.aanname.zonnecycli_per_jaar));
  const doorvoer = x.capaciteit * cycliGebruikt * x.rendement;
  return { cycliGebruikt, doorvoer, perKwh: doorvoer > 0 ? x.prijs / doorvoer : Infinity };
}
/** Wat een verschoven kWh waard is in 2027 : all-in prijs min wat de geladen stroom anders had opgebracht. */
export const waardeVerschoven = (netto: number, eta = P.batterij.aanname.rendement, kaalExcl?: number) => allIn('2027', kaalExcl) - netto / eta;
/** Hoogste aankoopprijs die zich binnen de levensduur terugverdient. */
export const maxPrijs = (perJaar: number, levensduur: number) => Math.max(0, perJaar * levensduur);

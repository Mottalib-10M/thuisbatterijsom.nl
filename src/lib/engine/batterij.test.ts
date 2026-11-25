import { describe, it, expect } from 'vitest';
import { batterij, salderen, allIn, gemiddeldNetto, nettoTerug, kostenPerKwh, zonnebalans } from './batterij';
import { P } from './params';

const basis = { verbruik: 2430, panelen: 10, capaciteit: 5, prijs: 5000, netto: gemiddeldNetto() };

describe('parameters (audit §17.4)', () => {
  it('energiebelasting 2026 = Belastingdienst, 2027 = sleuteltabel (wetsvoorstel)', () => {
    expect(P.eb['2026'].tarief_excl).toBe(0.09161);
    expect(P.eb['2027'].tarief_excl).toBe(0.088);
    expect(P.eb['2027'].status).toBe('wetsvoorstel');
  });
  it('all-in prijs = (kaal + EB) × 1,21', () => {
    expect(allIn('2026')).toBeCloseTo((0.1323 + 0.09161) * 1.21, 6);
    expect(allIn('2027')).toBeCloseTo((0.1323 + 0.088) * 1.21, 6);
  });
  it('Essent 2027 netto = 0,1133 − 0,03117', () => {
    expect(nettoTerug(P.leveranciers.find((l) => l.id === 'essent')!)).toBeCloseTo(0.08213, 5);
  });
  it('Milieu Centraal : 10 panelen ≈ 3.800 kWh', () => {
    expect(zonnebalans({ verbruik: 2430, panelen: 10 }).productie).toBe(3800);
  });
});

describe('batterij', () => {
  it('basisgeval : wint in 2027, verliest in 2026', () => {
    const r = batterij(basis);
    expect(r.zon2027).toBeGreaterThan(0);
    expect(r.zon2026).toBeLessThan(0);
    expect(r.geladen).toBe(1000); // 5 kWh × 200 zonnecycli
  });
  it('geen panelen : geen zonnewinst, wel dynamisch', () => {
    const r = batterij({ ...basis, panelen: 0, dynamisch: true });
    expect(r.zon2027).toBe(0);
    expect(r.dyn).toBeGreaterThan(0);
  });
  it('grotere batterij levert nooit meer dan het tekort', () => {
    const r = batterij({ ...basis, capaciteit: 50 });
    expect(r.geleverd).toBeLessThanOrEqual(r.tekort + 1e-9);
  });
  it('capaciteit 0 : niets', () => {
    const r = batterij({ ...basis, capaciteit: 0 });
    expect(r.perJaar).toBe(0);
    expect(r.terugverdientijd).toBe(Infinity);
  });
  it('hogere netto teruglevering = minder winst van de batterij', () => {
    expect(batterij({ ...basis, netto: 0.08 }).perJaar).toBeLessThan(batterij({ ...basis, netto: 0 }).perJaar);
  });
  it('terugverdiend alleen binnen de levensduur', () => {
    const r = batterij({ ...basis, prijs: 1 });
    expect(r.terugverdiend).toBe(true);
    expect(batterij({ ...basis, prijs: 1e7 }).terugverdiend).toBe(false);
  });
});

describe('salderen', () => {
  it('2027 is minder waard dan 2026 zolang netto < all-in', () => {
    const s = salderen(basis);
    expect(s.verschil).toBeLessThan(0);
    expect(s.gesaldeerd).toBe(Math.min(s.overschot, s.tekort));
  });
});

describe('kosten per kWh', () => {
  it('cycli begrensd door garantie × zonnecycli', () => {
    const k = kostenPerKwh({ prijs: 5000, capaciteit: 5, cycli: 6000, garantieJaar: 10, rendement: 0.9 });
    expect(k.cycliGebruikt).toBe(2000);
    expect(k.perKwh).toBeCloseTo(5000 / (5 * 2000 * 0.9), 6);
  });
});

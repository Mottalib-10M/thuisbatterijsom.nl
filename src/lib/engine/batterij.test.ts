import { describe, it, expect, vi } from 'vitest';
import { batterij, salderen, allIn, gemiddeldNetto, nettoTerug, kostenPerKwh, zonnebalans, kosten2026 } from './batterij';
import { P } from './params';

const basis = { verbruik: 2430, panelen: 10, capaciteit: 5, prijs: 5000, netto: gemiddeldNetto() };

describe('parameters (audit §17.4)', () => {
  it('energiebelasting 2026 = Belastingdienst, 2027 = sleuteltabel (Belastingplan aangenomen 15-12-2026)', () => {
    expect(P.eb['2026'].tarief_excl).toBe(0.09161);
    expect(P.eb['2027'].tarief_excl).toBe(0.088);
    expect(P.eb['2027'].status).toBe('sleuteltabel');
  });
  it('all-in prijs = (kaal + EB) × 1,21', () => {
    expect(allIn('2026')).toBeCloseTo((0.1405 + 0.09161) * 1.21, 6);
    expect(allIn('2027')).toBeCloseTo((0.1405 + 0.088) * 1.21, 6);
  });
  it('Essent 2027 netto = 0,1133 − 0,03117', () => {
    expect(nettoTerug(P.leveranciers.find((l) => l.id === 'essent')!)).toBeCloseTo(0.08213, 5);
  });
  it('Milieu Centraal : 10 panelen ≈ 3.800 kWh', () => {
    expect(zonnebalans({ verbruik: 2430, panelen: 10 }).productie).toBe(3800);
  });
});

describe('zinnen met twee vormen (einde salderen)', () => {
  it('kiezen hun tijd op de bouwdatum, gelijk aan P.salderen.einde', async () => {
    expect(P.salderen.einde).toBe('2027-01-01');
    for (const [dag, na] of [['2026-12-31', false], ['2027-01-01', true]] as const) {
      vi.stubEnv('DATE_SIMULEE', dag); vi.resetModules();
      expect((await import('../today')).NA_SALDEREN, dag).toBe(na);
    }
    vi.unstubAllEnvs();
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
  const lev = (id: string) => P.leveranciers.find((l) => l.id === id)!;
  it('Coolblue 2026 : terugleverkosten over alle teruglevering, rest tegen de vergoeding 2026 (audit 2026-12-10)', () => {
    const c = lev('coolblue');
    const s = salderen({ ...basis, netto: nettoTerug(c), leveranciers2026: [c] });
    expect(s.overschot).toBe(2660);
    expect(s.gesaldeerd).toBe(1290);
    expect(s.waarde2026).toBeCloseTo(1290 * allIn('2026') + 1370 * 0.12 - 2660 * 0.11495, 6);
    expect(s.waarde2026).toBeGreaterThan(215); expect(s.waarde2026).toBeLessThan(225); // ≈ € 221 met CBS november 2026
    expect(s.waarde2027).toBeCloseTo(2660 * (0.0935 - 0.0885), 6);
  });
  it('staffels 2026 : Essent per dag, DELTA per jaar', () => {
    expect(kosten2026(lev('essent'), 2660)).toBeCloseTo(0.93485 * 365, 6); // 2.501 t/m 2.750 kWh
    expect(kosten2026(lev('essent'), 200)).toBe(0);
    expect(kosten2026(lev('delta'), 2660)).toBe(383.7); // schaal 24 : 2.600 tot 2.800 kWh
    expect(kosten2026(lev('delta'), 1e6)).toBe(13495.8);
  });
  it('gemiddelde 2026 = gemiddelde van de leveranciers', () => {
    const s = salderen(basis);
    const los = P.leveranciers.map((l) => salderen({ ...basis, leveranciers2026: [l] }).waarde2026);
    expect(s.waarde2026).toBeCloseTo(los.reduce((a, b) => a + b, 0) / los.length, 6);
    expect(s.gesaldeerd * allIn('2026') + (s.overschot - s.gesaldeerd) * s.vergoeding2026 - s.kosten2026).toBeCloseTo(s.waarde2026, 6);
  });
});

describe('kosten per kWh', () => {
  it('cycli begrensd door garantie × zonnecycli', () => {
    const k = kostenPerKwh({ prijs: 5000, capaciteit: 5, cycli: 6000, garantieJaar: 10, rendement: 0.9 });
    expect(k.cycliGebruikt).toBe(2000);
    expect(k.perKwh).toBeCloseTo(5000 / (5 * 2000 * 0.9), 6);
  });
});

/**
 * Teruglevering 2027 per leverancier : vergoeding, terugleverkosten en wat u netto per jaar overhoudt.
 * Alleen leveranciers met een gepubliceerd 2027-tarief op hun eigen site (params-2026.json, met datum en bron).
 * `modus` : 'vergoeding' (gesorteerd op netto opbrengst) of 'kosten' (gesorteerd op terugleverkosten).
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { annoncerSaisie } from '../../lib/mini-etat';
import { zonnebalans, nettoTerug, gemiddeldNetto } from '../../lib/engine/batterij';
import { P } from '../../lib/engine/params';
import { readParams, num, updateURL } from '../../lib/url-state';
import { T, eur, ecart, kwh, ct, type L, type Liens } from './common';

interface Props { lang: L; id: string; methodHref?: string; liens?: Liens; modus?: 'vergoeding' | 'kosten' }

export default function LeverancierTool({ lang: l, id, methodHref, modus = 'vergoeding' }: Props) {
  const standaard = Math.round(zonnebalans({ verbruik: P.huishouden.verbruik, panelen: P.huishouden.panelen }).overschot);
  const [terug, setTerug] = useState(standaard);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  useEffect(() => { const sp = readParams(window.location.search); if (sp.has('t')) { setTerug(num(sp, 't', terug)); setTouched({ link: true }); } }, []);
  useEffect(() => { updateURL({ t: terug }); }, [terug]);
  useEffect(() => { if (Object.values(touched).some(Boolean)) annoncerSaisie('leverancier'); }, [touched]);
  const lijst = P.leveranciers.map((x) => ({ ...x, netto: nettoTerug(x), jaarKosten: terug * x.kosten, jaarNetto: terug * nettoTerug(x) }))
    .sort((a, b) => (modus === 'kosten' ? a.kosten - b.kosten : b.netto - a.netto));
  const beste = lijst[0], slechtste = lijst[lijst.length - 1];
  const gem = gemiddeldNetto();
  const gemKosten = P.leveranciers.reduce((a, x) => a + x.kosten, 0) / P.leveranciers.length;
  const form = (
    <>
      <NumberField id={`${id}-t`} lang={l} label={T(l, 'Hoeveel stroom levert u per jaar terug?', 'How much power do you feed back per year?')} unit="kWh" value={terug} max={100000} onChange={(x) => { setTerug(x); setTouched({ t: true }); }} help={T(l, 'Op de jaarafrekening: teruglevering normaal plus dal. Weet u het niet? Laat het voorbeeld staan', 'On your annual bill: feed-in normal plus off-peak. Not sure? Keep the example')} />
      <div data-leveranciers>
        <table className="w-full text-sm">
          <caption className="mb-2 text-left text-sm font-semibold text-navy-900">{T(l, 'Tarieven vanaf 1 januari 2027, zoals de leverancier ze publiceert', 'Tariffs from 1 January 2027 as each supplier publishes them')}</caption>
          <thead><tr>
            <th scope="col" className="border-b border-navy-300 px-2 py-2 text-left">{T(l, 'Leverancier', 'Supplier')}</th>
            <th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">{T(l, 'Netto per jaar', 'Net per year')}</th>
          </tr></thead>
          <tbody>{lijst.map((x) => (
            <tr key={x.id}>
              <td className="border-b border-navy-100 px-2 py-2"><span className="font-medium">{x.naam}</span> <span className="block text-xs text-navy-700">{x.contract[l]} · {T(l, 'vergoeding', 'tariff')} {ct(x.vergoeding, l)} − {T(l, 'kosten', 'costs')} {ct(x.kosten, l)} = {ct(x.netto, l)}</span></td>
              <td className="tabular-nums border-b border-navy-100 px-2 py-2 text-right font-semibold">{ecart(x.jaarNetto, l)}</td>
            </tr>))}
          </tbody>
        </table>
      </div>
    </>
  );
  const result = (
    <>
      {modus === 'kosten'
        ? <Head label={T(l, `Terugleverkosten per jaar, gemiddeld`, `Feed-in costs per year, on average`)} value={eur(terug * gemKosten, l)} sub={T(l, `Van ${eur(beste.jaarKosten, l)} bij ${beste.naam} tot ${eur(slechtste.jaarKosten, l)} bij ${slechtste.naam}`, `From ${eur(beste.jaarKosten, l)} at ${beste.naam} to ${eur(slechtste.jaarKosten, l)} at ${slechtste.naam}`)} />
        : <Head label={T(l, 'Zonder batterij krijgt u vanaf 2027 per jaar voor uw teruggeleverde stroom gemiddeld', 'Without a battery, from 2027 you get a year for your exported power on average')} value={ecart(terug * gem, l)} sub={T(l, `Van ${ecart(slechtste.jaarNetto, l)} bij ${slechtste.naam} tot ${ecart(beste.jaarNetto, l)} bij ${beste.naam}`, `From ${ecart(slechtste.jaarNetto, l)} at ${slechtste.naam} to ${ecart(beste.jaarNetto, l)} at ${beste.naam}`)} />}
      <p className="mt-2 text-sm text-navy-900">{T(l, 'Krijgt u weinig voor teruggeleverde stroom? Dan levert een batterij méér op, want u gebruikt die stroom zelf in plaats van hem bijna gratis weg te geven. Kies uw leverancier wel op de totale rekening.', 'Get little for exported power? Then a battery earns more, because you use that power yourself instead of giving it away almost free. Still choose your supplier on the total bill.')}</p>
      {/* Regel 2026-11-27 : eerst het geld, hooguit 3 regels ; de teruglevering is uw eigen invoer. */}
      <Rows rows={[
        ...(modus === 'kosten' ? [[T(l, 'Netto per jaar, gemiddeld', 'Net per year, on average'), ecart(terug * gem, l), true] as [string, string, boolean]] : []),
        [T(l, 'Verschil beste en slechtste leverancier', 'Gap best to worst supplier'), eur(Math.abs(beste.jaarNetto - slechtste.jaarNetto), l)],
        [T(l, `Gemiddeld netto (${lijst.length} leveranciers)`, `Average net (${lijst.length} suppliers)`), `${ct(gem, l)} / kWh`],
      ]} />
      <Note>{T(l, 'Netto = vergoeding min terugleverkosten. Bedragen zoals de leveranciers ze vermelden (de vergoeding zonder btw, de kosten met btw). Dynamische contracten volgen de uurprijs en staan daarom niet in de tabel.', 'Net = tariff minus feed-in costs. Amounts as the suppliers state them (tariff without VAT, costs with VAT). Dynamic contracts follow the hourly price and are not in the table.')} {methodHref && <a href={methodHref} className="underline">{T(l, 'Bronnen en datum', 'Sources and dates')}</a>}</Note>
      <EtapeSuivante texte={T(l, 'Vanaf 1 januari 2027 moet uw leverancier de terugleverkosten per kWh op de factuur zetten (Energieregeling). Controleer op uw eerste factuur van 2027 of het bedrag klopt met deze tabel.', 'From 1 January 2027 your supplier must show the feed-in costs per kWh on the bill (Energieregeling). Check on your first 2027 bill that the amount matches this table.')} lien={[P.sources.stcrt2026.label[l].split(':')[0], P.sources.stcrt2026.url]} />
    </>
  );
  return <Shell id={id} lang={l} exemple={{ touched, suppose: T(l, `Voorbeeld: ${P.huishouden.panelen} zonnepanelen bij een gemiddeld verbruik, ${kwh(standaard, l)} teruggeleverd`, `Example: ${P.huishouden.panelen} solar panels with average use, ${kwh(standaard, l)} fed back`) }} form={form} result={result} />;
}

/**
 * Teruglevering 2027 per leverancier : vergoeding, terugleverkosten en wat u netto per jaar overhoudt.
 * Alleen leveranciers met een gepubliceerd 2027-tarief op hun eigen site (params-2026.json, met datum en bron).
 * `modus` : 'vergoeding' (gesorteerd op netto opbrengst) of 'kosten' (gesorteerd op terugleverkosten).
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note } from '../calc/kit';
import MentionExemple from '../calc/MentionExemple';
import { zonnebalans, nettoTerug, gemiddeldNetto } from '../../lib/engine/batterij';
import { P } from '../../lib/engine/params';
import { readParams, num, updateURL } from '../../lib/url-state';
import { T, eur, ecart, kwh, ct, type L } from './common';

interface Props { lang: L; id: string; methodHref?: string; modus?: 'vergoeding' | 'kosten' }

export default function LeverancierTool({ lang: l, id, methodHref, modus = 'vergoeding' }: Props) {
  const standaard = Math.round(zonnebalans({ verbruik: P.huishouden.verbruik, panelen: P.huishouden.panelen }).overschot);
  const [terug, setTerug] = useState(standaard);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  useEffect(() => { const sp = readParams(window.location.search); if (sp.has('t')) { setTerug(num(sp, 't', terug)); setTouched({ link: true }); } }, []);
  useEffect(() => { updateURL({ t: terug }); }, [terug]);
  const lijst = P.leveranciers.map((x) => ({ ...x, netto: nettoTerug(x), jaarKosten: terug * x.kosten, jaarNetto: terug * nettoTerug(x) }))
    .sort((a, b) => (modus === 'kosten' ? a.kosten - b.kosten : b.netto - a.netto));
  const beste = lijst[0], slechtste = lijst[lijst.length - 1];
  const gem = gemiddeldNetto();
  const form = (
    <>
      <MentionExemple lang={l} touched={touched} modifiables={1} suppose={T(l, `Voorbeeld: ${P.huishouden.panelen} zonnepanelen bij een gemiddeld verbruik, ${kwh(standaard, l)} teruggeleverd`, `Example: ${P.huishouden.panelen} solar panels with average use, ${kwh(standaard, l)} fed back`)} />
      <NumberField id={`${id}-t`} lang={l} label={T(l, 'Hoeveel stroom levert u per jaar terug?', 'How much power do you feed back per year?')} unit="kWh" value={terug} max={100000} onChange={(x) => { setTerug(x); setTouched({ t: true }); }} help={T(l, 'Op de jaarafrekening: teruglevering normaal plus dal (vóór salderen)', 'On your annual bill: feed-in normal plus off-peak (before netting)')} />
      <div className="overflow-x-auto" data-leveranciers>
        <table className="w-full text-sm">
          <caption className="mb-2 text-left text-sm font-semibold text-navy-900">{T(l, 'Tarieven vanaf 1 januari 2027, zoals de leverancier ze publiceert', 'Tariffs from 1 January 2027 as each supplier publishes them')}</caption>
          <thead><tr>
            <th scope="col" className="border-b border-navy-300 px-2 py-2 text-left">{T(l, 'Leverancier', 'Supplier')}</th>
            <th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">{T(l, 'Vergoeding', 'Feed-in tariff')}</th>
            <th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">{T(l, 'Terugleverkosten', 'Feed-in costs')}</th>
            <th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">{T(l, 'Netto per jaar', 'Net per year')}</th>
          </tr></thead>
          <tbody>{lijst.map((x) => (
            <tr key={x.id}>
              <td className="border-b border-navy-100 px-2 py-2">{x.naam} <span className="block text-xs text-navy-700">{x.contract[l]}</span></td>
              <td className="tabular-nums border-b border-navy-100 px-2 py-2 text-right">{ct(x.vergoeding, l)}</td>
              <td className="tabular-nums border-b border-navy-100 px-2 py-2 text-right">{ct(x.kosten, l)}</td>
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
        ? <Head label={T(l, `Terugleverkosten per jaar bij ${slechtste.naam}`, `Feed-in costs per year at ${slechtste.naam}`)} value={eur(slechtste.jaarKosten, l)} sub={T(l, `Bij ${beste.naam}: ${eur(beste.jaarKosten, l)}`, `At ${beste.naam}: ${eur(beste.jaarKosten, l)}`)} />
        : <Head label={T(l, `Netto opbrengst per jaar bij ${beste.naam}`, `Net income per year at ${beste.naam}`)} value={ecart(beste.jaarNetto, l)} sub={T(l, `Bij ${slechtste.naam}: ${ecart(slechtste.jaarNetto, l)}`, `At ${slechtste.naam}: ${ecart(slechtste.jaarNetto, l)}`)} />}
      <Rows rows={[
        [T(l, 'Teruggeleverd per jaar', 'Fed back per year'), kwh(terug, l)],
        [T(l, `Gemiddelde netto van ${lijst.length} leveranciers`, `Average net of ${lijst.length} suppliers`), `${ct(gem, l)} / kWh`],
        [T(l, 'Gemiddeld per jaar', 'Average per year'), ecart(terug * gem, l), true],
        [T(l, 'Verschil beste en slechtste', 'Gap best to worst'), eur(Math.abs(beste.jaarNetto - slechtste.jaarNetto), l)],
      ]} />
      <Note>{T(l, 'De vergoeding is zonder btw, de terugleverkosten met btw, zoals de leveranciers ze vermelden. Dynamische contracten volgen de uurprijs en staan daarom niet in de tabel.', 'The tariff is without VAT and the feed-in costs include VAT, as the suppliers state them. Dynamic contracts follow the hourly price and are not in the table.')} {methodHref && <a href={methodHref} className="underline">{T(l, 'Bronnen en datum', 'Sources and dates')}</a>}</Note>
    </>
  );
  return <Shell id={id} form={form} result={result} />;
}

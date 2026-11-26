/** Wat het einde van salderen op 1 januari 2027 kost, zonder batterij : waarde van de teruglevering 2026 tegen 2027. */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import { Shell, Head, Rows, Note } from '../calc/kit';
import MentionExemple from '../calc/MentionExemple';
import { salderen, allIn } from '../../lib/engine/batterij';
import { P } from '../../lib/engine/params';
import { readParams, num, str, updateURL } from '../../lib/url-state';
import { T, eur, ecart, kwh, ct, leverancierOpties, nettoVan, type L } from './common';

interface Props { lang: L; id: string; methodHref?: string }
export default function SalderenTool({ lang: l, id, methodHref }: Props) {
  const [verbruik, setVerbruik] = useState(P.huishouden.verbruik);
  const [pan, setPan] = useState(P.huishouden.panelen);
  const [lev, setLev] = useState('gem');
  const [eigen, setEigen] = useState(0);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  useEffect(() => { const sp = readParams(window.location.search); if (sp.has('p')) { setVerbruik(num(sp, 'v', verbruik)); setPan(num(sp, 'p', pan)); setLev(str(sp, 'lev', lev)); setEigen(num(sp, 'e', eigen)); setTouched({ link: true }); } }, []);
  useEffect(() => { updateURL({ v: verbruik, p: pan, lev, e: lev === 'eigen' ? eigen : undefined }); }, [verbruik, pan, lev, eigen]);
  const netto = nettoVan(lev, eigen / 100);
  const s = salderen({ verbruik, panelen: pan, netto });
  const form = (
    <>
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <NumberField id={`${id}-v`} lang={l} label={T(l, 'Uw stroomverbruik per jaar', 'Your electricity use per year')} unit="kWh" value={verbruik} max={50000} onChange={(x) => { setVerbruik(x); setTouched((t) => ({ ...t, v: true })); }} help={T(l, 'Alles wat u verbruikt, ook de eigen zonnestroom', 'Everything you use, own solar power included')} />
        <NumberField id={`${id}-p`} lang={l} label={T(l, 'Aantal zonnepanelen', 'Number of solar panels')} value={pan} max={100} onChange={(x) => { setPan(x); setTouched((t) => ({ ...t, p: true })); }} help={T(l, `Elk paneel ≈ ${kwh(P.huishouden.opbrengst_per_paneel, l)} per jaar`, `Each panel ≈ ${kwh(P.huishouden.opbrengst_per_paneel, l)} a year`)} />
      </div>
      <SelectField id={`${id}-lev`} label={T(l, 'Uw energieleverancier', 'Your energy supplier')} value={lev} options={leverancierOpties(l)} onChange={(x) => { setLev(x); setTouched((t) => ({ ...t, lev: true })); }} />
      {lev === 'eigen' && <NumberField id={`${id}-e`} lang={l} label={T(l, 'Netto per teruggeleverde kWh', 'Net per kWh fed back')} unit="ct" decimals={1} value={eigen} max={100} onChange={setEigen} />}
    </>
  );
  const result = (
    <>
      <MentionExemple lang={l} touched={touched} modifiables={3} suppose={T(l, `Voorbeeld: gemiddeld huishouden (${kwh(P.huishouden.verbruik, l)}) met ${P.huishouden.panelen} zonnepanelen`, `Example: average household (${kwh(P.huishouden.verbruik, l)}) with ${P.huishouden.panelen} solar panels`)} />
      <Head label={T(l, 'Zoveel minder krijgt u vanaf 2027 per jaar voor uw zonnestroom', 'This much less you get each year from 2027 for your solar power')} value={eur(Math.max(0, -s.verschil), l)} sub={T(l, `Uw teruglevering is ${eur(s.waarde2026, l)} waard in 2026 en ${eur(s.waarde2027, l)} in 2027`, `Your feed-in is worth ${eur(s.waarde2026, l)} in 2026 and ${eur(s.waarde2027, l)} in 2027`)} />
      <Rows rows={[
        [T(l, 'Opgewekt per jaar', 'Generated per year'), kwh(s.productie, l)],
        [T(l, 'Direct zelf verbruikt (≈ 30%)', 'Used straight away (≈ 30%)'), kwh(s.direct, l)],
        [T(l, 'Teruggeleverd', 'Fed back'), kwh(s.overschot, l)],
        [T(l, '2026: gesaldeerd tegen de volle prijs', '2026: netted at the full price'), `${kwh(s.gesaldeerd, l)} × ${ct(allIn('2026'), l)}`],
        ...(s.overschot > s.gesaldeerd ? [[T(l, '2026: de rest tegen de netto vergoeding', '2026: the rest at the net tariff'), `${kwh(s.overschot - s.gesaldeerd, l)} × ${ct(netto, l)}`] as [string, string]] : []),
        [T(l, '2027: alles tegen de netto vergoeding', '2027: everything at the net tariff'), `${kwh(s.overschot, l)} × ${ct(netto, l)}`],
        [T(l, 'Verschil per jaar', 'Difference per year'), ecart(s.verschil, l), true],
      ]} />
      <Note>{T(l, `Uw zonnestroom die u direct verbruikt blijft even veel waard. Met een thuisbatterij verbruikt u meer zelf: reken het door op de startpagina.`, `Solar power you use straight away keeps its value. A home battery lets you use more yourself: work it out on the home page.`)} {methodHref && <a href={methodHref} className="underline">{T(l, 'Zo rekenen we', 'How we calculate')}</a>}</Note>
    </>
  );
  return <Shell id={id} form={form} result={result} />;
}

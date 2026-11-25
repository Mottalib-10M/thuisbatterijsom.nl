/**
 * Hoofdrekenhulp : wat levert een thuisbatterij op vanaf 2027 (einde salderen), en wanneer is hij terugverdiend.
 * Motor : lib/engine/batterij.ts. Eerste weergave = standaardwaarden van de build (§17.5) ; de link wordt pas
 * daarna gelezen. `modus` : 'capaciteit' (tabel 3 tot 15 kWh), 'zonderPanelen' (vergelijking met en zonder panelen),
 * 'prijs' (hoogste prijs die zich terugverdient).
 */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import SelectField from '../ui/SelectField';
import Toggle from '../ui/Toggle';
import { Shell, Head, Rows, Note } from '../calc/kit';
import MentionExemple from '../calc/MentionExemple';
import { batterij, maxPrijs } from '../../lib/engine/batterij';
import { P } from '../../lib/engine/params';
import { readParams, num, str, updateURL } from '../../lib/url-state';
import { T, eur, ecart, kwh, ct, jaren, leverancierOpties, nettoVan, type L } from './common';

interface Props { lang: L; id: string; methodHref?: string; modus?: 'standaard' | 'capaciteit' | 'zonderPanelen' | 'prijs'; capaciteit?: number; prijs?: number; dynamisch?: boolean; panelen?: number }
const A = P.batterij.aanname;

const maand = (l: L) => new Date(`${P.kaal.maand}-01T12:00:00Z`).toLocaleDateString(l === 'en' ? 'en-GB' : 'nl-NL', { month: 'long', year: 'numeric', timeZone: 'UTC' });
export default function BatterijTool({ lang: l, id, methodHref, modus = 'standaard', capaciteit = 5, prijs = 5000, dynamisch = false, panelen = P.huishouden.panelen }: Props) {
  const [verbruik, setVerbruik] = useState(P.huishouden.verbruik);
  const [pan, setPan] = useState(panelen);
  const [cap, setCap] = useState(capaciteit);
  const [kost, setKost] = useState(prijs);
  const [lev, setLev] = useState('gem');
  const [eigen, setEigen] = useState(0);
  const [contract, setContract] = useState(dynamisch ? 'dyn' : 'vast');
  const [kaalCt, setKaalCt] = useState(Math.round(P.kaal.gemiddeld_excl * 10000) / 100);
  const [rend, setRend] = useState(A.rendement * 100);
  const [duur, setDuur] = useState(A.levensduur_jaar);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const t = (k: string) => setTouched((x) => ({ ...x, [k]: true }));
  useEffect(() => {
    const sp = readParams(window.location.search);
    if (!sp.has('cap')) return;
    setVerbruik(num(sp, 'v', verbruik)); setPan(num(sp, 'p', pan)); setCap(num(sp, 'cap', cap)); setKost(num(sp, 'k', kost));
    setLev(str(sp, 'lev', lev)); setEigen(num(sp, 'e', eigen)); setContract(str(sp, 'c', contract));
    setTouched({ link: true });
  }, []);
  useEffect(() => { updateURL({ v: verbruik, p: pan, cap, k: kost, lev, e: lev === 'eigen' ? eigen : undefined, c: contract }); }, [verbruik, pan, cap, kost, lev, eigen, contract]);

  const netto = nettoVan(lev, eigen / 100);
  const basis = { verbruik, panelen: pan, prijs: kost, netto, kaalExcl: kaalCt / 100, rendement: rend / 100, levensduur: duur, dynamisch: contract === 'dyn' };
  const r = batterij({ ...basis, capaciteit: cap });
  const verdict = r.terugverdiend
    ? T(l, `Terugverdiend na ${jaren(r.terugverdientijd, l)}, binnen de levensduur van ${duur} jaar.`, `Pays back after ${jaren(r.terugverdientijd, l)}, within its ${duur}-year life.`)
    : T(l, `Een batterij gaat ongeveer ${duur} jaar mee. Binnen die tijd verdient deze zich niet terug: u legt er ${eur(-r.saldoLevensduur, l)} op toe. Advies: betaal hooguit ${eur(maxPrijs(r.perJaar, duur), l)} voor deze batterij.`, `A battery lasts about ${duur} years. It does not pay back within that time: you are ${eur(-r.saldoLevensduur, l)} out of pocket. Advice: pay at most ${eur(maxPrijs(r.perJaar, duur), l)} for this battery.`);
  const rows: Array<[string, string] | [string, string, boolean]> = [
    [T(l, 'Zonnestroom die de batterij per jaar opslaat', 'Solar power the battery stores per year'), kwh(r.geladen, l)],
    [T(l, 'Minder stroom inkopen (2027)', 'Less power bought (2027)'), eur(r.geleverd * r.pIn27, l)],
    [T(l, 'Minder geld voor teruggeleverde stroom (2027)', 'Less money for exported power (2027)'), ecart(-r.geladen * netto, l)],
    ...(contract === 'dyn' ? [[T(l, 'Laden en ontladen op uurprijzen', 'Charging and discharging on hourly prices'), eur(r.dyn, l)] as [string, string]] : []),
    [T(l, 'Opbrengst per jaar vanaf 2027', 'Gain per year from 2027'), eur(r.perJaar, l), true],
    [T(l, 'Ter vergelijking, telt niet mee: dezelfde batterij in 2026, met salderen', 'For comparison, not counted: the same battery in 2026, with netting'), ecart(r.zon2026, l)],
    [T(l, `Saldo na ${duur} jaar`, `Balance after ${duur} years`), ecart(r.saldoLevensduur, l), true],
  ];
  const form = (
    <>
      <MentionExemple lang={l} touched={touched} modifiables={6} suppose={T(l, `Voorbeeld: gemiddeld huishouden (${kwh(P.huishouden.verbruik, l)} per jaar), ${panelen} zonnepanelen, batterij van ${capaciteit} kWh`, `Example: average household (${kwh(P.huishouden.verbruik, l)} a year), ${panelen} solar panels, ${capaciteit} kWh battery`)} />
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <NumberField id={`${id}-v`} lang={l} label={T(l, 'Uw stroomverbruik per jaar', 'Your electricity use per year')} unit="kWh" value={verbruik} max={50000} onChange={(x) => { setVerbruik(x); t('v'); }} help={T(l, `Op uw jaarafrekening bij « levering » (normaal en dal samen). Weet u het niet? Laat ${kwh(P.huishouden.verbruik, l)} staan, het gemiddelde`, `On your annual bill under « supply » (normal and off-peak together). Not sure? Keep ${kwh(P.huishouden.verbruik, l)}, the average`)} />
        <NumberField id={`${id}-p`} lang={l} label={T(l, 'Aantal zonnepanelen', 'Number of solar panels')} value={pan} max={100} onChange={(x) => { setPan(x); t('p'); }} help={T(l, `Elk paneel ≈ ${kwh(P.huishouden.opbrengst_per_paneel, l)} per jaar; 0 = geen panelen`, `Each panel ≈ ${kwh(P.huishouden.opbrengst_per_paneel, l)} a year; 0 = no panels`)} />
        <NumberField id={`${id}-cap`} lang={l} label={T(l, 'Grootte van de batterij', 'Battery size')} unit="kWh" value={cap} max={100} decimals={1} onChange={(x) => { setCap(x); t('cap'); }} help={T(l, 'Bruikbare capaciteit, staat op de offerte. Geen offerte? Laat 5 kWh staan, een gangbare maat', 'Usable capacity, in your quote. No quote? Keep 5 kWh, a common size')} />
        <NumberField id={`${id}-k`} lang={l} label={T(l, 'Prijs inclusief installatie en btw', 'Price including installation and VAT')} unit="€" value={kost} max={100000} onChange={(x) => { setKost(x); t('k'); }} help={T(l, 'Geen offerte? Laat het voorbeeld staan', 'No quote? Keep the example')} />
      </div>
      <SelectField id={`${id}-lev`} label={T(l, 'Uw energieleverancier in 2027', 'Your energy supplier in 2027')} value={lev} options={leverancierOpties(l)} onChange={(x) => { setLev(x); t('lev'); }} help={T(l, 'Kies uw leverancier: wat u netto krijgt voor teruggeleverde stroom verschilt sterk. Niet zeker of niet in de lijst? Laat « Weet ik niet » staan.', 'Choose your supplier: what you get net for exported power differs a lot. Not sure or not listed? Keep « Don’t know ».')} />
      {lev === 'eigen' && <NumberField id={`${id}-e`} lang={l} label={T(l, 'Netto per teruggeleverde kWh', 'Net per kWh fed back')} unit="ct" decimals={1} value={eigen} max={100} onChange={(x) => { setEigen(x); t('e'); }} help={T(l, 'Vergoeding min terugleverkosten, in cent; negatief kan niet in dit veld, vul dan 0 in', 'Tariff minus feed-in costs, in cents; enter 0 if negative')} />}
      <Toggle id={`${id}-c`} label={T(l, 'Dynamisch contract (prijs wisselt elk uur)? Niet zeker: Nee', 'Dynamic contract (price changes hourly)? Not sure: No')} value={contract} onChange={(x) => { setContract(x); t('c'); }} options={[{ value: 'vast', label: T(l, 'Nee', 'No') }, { value: 'dyn', label: T(l, 'Ja', 'Yes') }]} />
      <details className="rounded-lg border border-navy-200 px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium text-navy-900">{T(l, 'Andere gegevens aanpassen (facultatief, voorbeeldwaarden staan al ingevuld)', 'Change the other figures (optional, example values already filled in)')}</summary>
        <div className="mt-3 grid gap-x-4 gap-y-5 sm:grid-cols-2">
          <NumberField id={`${id}-kaal`} lang={l} label={T(l, 'Kale stroomprijs zonder btw', 'Bare power price excl. VAT')} unit="ct" decimals={2} value={kaalCt} max={100} onChange={setKaalCt} help={T(l, `CBS-gemiddelde, ${maand(l)}`, `CBS average, ${maand(l)}`)} />
          <NumberField id={`${id}-r`} lang={l} label={T(l, 'Rendement laden en ontladen', 'Round-trip efficiency')} unit="%" value={rend} max={100} onChange={setRend} />
          <NumberField id={`${id}-d`} lang={l} label={T(l, 'Levensduur', 'Lifetime')} unit={T(l, 'jaar', 'years')} value={duur} max={40} onChange={setDuur} />
        </div>
      </details>
    </>
  );
  const result = (
    <>
      <Head label={T(l, 'Terugverdientijd zonder salderen', 'Payback time without net metering')} value={jaren(r.terugverdientijd, l)} sub={T(l, `Opbrengst ${eur(r.perJaar, l)} per jaar vanaf 2027. Een batterij gaat ± ${duur} jaar mee`, `Gain ${eur(r.perJaar, l)} a year from 2027. A battery lasts about ${duur} years`)} />
      <p className={`mt-2 text-sm font-semibold ${r.terugverdiend ? 'text-green-800' : 'text-rood'}`} data-verdict>{verdict}</p>
      <Rows rows={rows} />
      <Note>{T(l, `All-in stroomprijs 2027: ${ct(r.pIn27, l)} per kWh (kale prijs plus energiebelasting 2027 uit het Belastingplan, met btw). Teruglevering: ${ct(netto, l)} netto per kWh.`, `All-in power price 2027: ${ct(r.pIn27, l)} per kWh (bare price plus 2027 energy tax from the Tax Plan, with VAT). Feed-in: ${ct(netto, l)} net per kWh.`)} {methodHref && <a href={methodHref} className="underline">{T(l, 'Zo rekenen we', 'How we calculate')}</a>}</Note>
    </>
  );
  let after = null;
  if (modus === 'capaciteit') {
    const perKwh = cap > 0 ? kost / cap : 0;
    const caps = [3, 5, 7, 10, 15];
    after = (
      <div className="mt-6 overflow-x-auto" data-capaciteit>
        <table className="w-full text-sm"><caption className="mb-2 text-left text-sm font-semibold text-navy-900">{T(l, `Zelfde huishouden, andere capaciteit (prijs ${eur(perKwh, l)} per kWh zoals hierboven)`, `Same household, other capacities (price ${eur(perKwh, l)} per kWh as above)`)}</caption>
          <thead><tr><th scope="col" className="border-b border-navy-300 px-2 py-2 text-left">{T(l, 'Capaciteit', 'Capacity')}</th><th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">{T(l, 'Prijs', 'Price')}</th><th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">{T(l, 'Per jaar', 'Per year')}</th><th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">{T(l, 'Terugverdientijd', 'Payback')}</th></tr></thead>
          <tbody>{caps.map((c) => { const x = batterij({ ...basis, capaciteit: c, prijs: perKwh * c }); return <tr key={c} className={c === cap ? 'bg-accent-50 font-semibold' : ''}><td className="border-b border-navy-100 px-2 py-2">{kwh(c, l)}</td><td className="tabular-nums border-b border-navy-100 px-2 py-2 text-right">{eur(perKwh * c, l)}</td><td className="tabular-nums border-b border-navy-100 px-2 py-2 text-right">{eur(x.perJaar, l)}</td><td className="tabular-nums border-b border-navy-100 px-2 py-2 text-right">{jaren(x.terugverdientijd, l)}</td></tr>; })}</tbody>
        </table>
      </div>
    );
  } else if (modus === 'zonderPanelen') {
    const zonder = batterij({ ...basis, panelen: 0, capaciteit: cap, dynamisch: true });
    const metDyn = batterij({ ...basis, capaciteit: cap, dynamisch: true });
    after = <p className="mt-6 rounded-lg border border-navy-200 bg-navy-50 px-3 py-2 text-sm text-navy-900" data-zonder-panelen>{T(l, `Ter vergelijking, dezelfde batterij met een dynamisch contract: met uw ${pan} panelen ${eur(metDyn.perJaar, l)} per jaar (terugverdiend na ${jaren(metDyn.terugverdientijd, l)}); zonder panelen alleen ${eur(zonder.perJaar, l)} per jaar (${jaren(zonder.terugverdientijd, l)}).`, `For comparison, the same battery on a dynamic contract: with your ${pan} panels ${eur(metDyn.perJaar, l)} a year (pays back after ${jaren(metDyn.terugverdientijd, l)}); without panels only ${eur(zonder.perJaar, l)} a year (${jaren(zonder.terugverdientijd, l)}).`)}</p>;
  } else if (modus === 'prijs') {
    after = <p className="mt-6 rounded-lg border border-navy-200 bg-navy-50 px-3 py-2 text-sm text-navy-900" data-max-prijs>{T(l, `Om zich binnen ${duur} jaar terug te verdienen mag deze batterij hooguit ${eur(maxPrijs(r.perJaar, duur), l)} kosten, installatie en btw inbegrepen.`, `To pay back within ${duur} years this battery may cost at most ${eur(maxPrijs(r.perJaar, duur), l)}, installation and VAT included.`)}</p>;
  }
  return <Shell id={id} form={form} result={result} after={after} />;
}

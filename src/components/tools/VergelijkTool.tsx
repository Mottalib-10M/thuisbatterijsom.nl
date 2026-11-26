/** Twee thuisbatterijen vergelijken op wat telt : prijs per kWh die ze over hun garantie werkelijk leveren. */
import { useState } from 'react';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note } from '../calc/kit';
import MentionExemple from '../calc/MentionExemple';
import { kostenPerKwh, waardeVerschoven, gemiddeldNetto } from '../../lib/engine/batterij';
import { P } from '../../lib/engine/params';
import { T, eur, kwh, ct, type L } from './common';

interface Props { lang: L; id: string; methodHref?: string }
type B = { prijs: number; capaciteit: number; cycli: number; garantieJaar: number; rendement: number };
export default function VergelijkTool({ lang: l, id, methodHref }: Props) {
  const [a, setA] = useState<B>({ prijs: 4000, capaciteit: 5, cycli: 6000, garantieJaar: 10, rendement: 90 });
  const [b, setB] = useState<B>({ prijs: 6500, capaciteit: 10, cycli: 6000, garantieJaar: 10, rendement: 90 });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const ka = kostenPerKwh({ ...a, rendement: a.rendement / 100 }), kb = kostenPerKwh({ ...b, rendement: b.rendement / 100 });
  const waarde = waardeVerschoven(gemiddeldNetto());
  const goedkoper = ka.perKwh <= kb.perKwh ? 'A' : 'B';
  const veld = (x: 'A' | 'B', v: B, set: (b: B) => void) => (
    <fieldset className="rounded-lg border border-navy-200 px-3 pb-3">
      <legend className="px-1 text-sm font-semibold text-navy-900">{T(l, `Batterij ${x}`, `Battery ${x}`)}</legend>
      <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <NumberField id={`${id}-${x}-p`} lang={l} label={T(l, 'Prijs met installatie', 'Price with installation')} unit="€" value={v.prijs} max={100000} onChange={(n) => { set({ ...v, prijs: n }); setTouched({ [x]: true }); }} />
        <NumberField id={`${id}-${x}-c`} lang={l} label={T(l, 'Bruikbare capaciteit', 'Usable capacity')} unit="kWh" decimals={1} value={v.capaciteit} max={100} onChange={(n) => { set({ ...v, capaciteit: n }); setTouched({ [x]: true }); }} />
        <NumberField id={`${id}-${x}-y`} lang={l} label={T(l, 'Cycli in de garantie', 'Cycles under warranty')} value={v.cycli} max={50000} onChange={(n) => { set({ ...v, cycli: n }); setTouched({ [x]: true }); }} />
        <NumberField id={`${id}-${x}-g`} lang={l} label={T(l, 'Garantie', 'Warranty')} unit={T(l, 'jaar', 'years')} value={v.garantieJaar} max={40} onChange={(n) => { set({ ...v, garantieJaar: n }); setTouched({ [x]: true }); }} />
        <NumberField id={`${id}-${x}-r`} lang={l} label={T(l, 'Rendement', 'Efficiency')} unit="%" value={v.rendement} max={100} onChange={(n) => { set({ ...v, rendement: n }); setTouched({ [x]: true }); }} help={T(l, 'Laden en ontladen samen, uit de specificaties', 'Charge and discharge together, from the data sheet')} />
      </div>
    </fieldset>
  );
  const form = (
    <>
      {veld('A', a, setA)}
      {veld('B', b, setB)}
    </>
  );
  const result = (
    <>
      <MentionExemple lang={l} touched={touched} modifiables={10} suppose={T(l, 'Voorbeeld: twee batterijen van 5 en 10 kWh; vul de gegevens van de offertes in', 'Example: two batteries of 5 and 10 kWh; enter the figures from your quotes')} />
      <Head label={Math.min(ka.perKwh, kb.perKwh) > waarde ? T(l, 'Geen van beide verdient zich terug; minst duur per geleverde kWh', 'Neither pays back; least dear per kWh delivered') : T(l, 'Goedkoopste per geleverde kWh', 'Cheapest per kWh delivered')} value={T(l, `Batterij ${goedkoper}`, `Battery ${goedkoper}`)} rappel={goedkoper} sub={T(l, `${ct(Math.min(ka.perKwh, kb.perKwh), l)} per kWh over de garantie`, `${ct(Math.min(ka.perKwh, kb.perKwh), l)} per kWh over the warranty`)} />
      <Rows rows={[
        [T(l, 'A: geleverd over de garantie', 'A: delivered over the warranty'), kwh(ka.doorvoer, l)],
        [T(l, 'A: prijs per geleverde kWh', 'A: price per kWh delivered'), ct(ka.perKwh, l), true],
        [T(l, 'B: geleverd over de garantie', 'B: delivered over the warranty'), kwh(kb.doorvoer, l)],
        [T(l, 'B: prijs per geleverde kWh', 'B: price per kWh delivered'), ct(kb.perKwh, l), true],
        [T(l, 'Wat een verschoven kWh in 2027 oplevert', 'What a shifted kWh earns in 2027'), ct(waarde, l)],
      ]} />
      <Note>{T(l, `Kost een geleverde kWh meer dan ${ct(waarde, l)}, dan verdient die batterij zich met zonnestroom alleen niet terug. We tellen hooguit ${P.batterij.aanname.zonnecycli_per_jaar} volle cycli per jaar.`, `If a delivered kWh costs more than ${ct(waarde, l)}, that battery does not pay back on solar power alone. We count at most ${P.batterij.aanname.zonnecycli_per_jaar} full cycles a year.`)} {methodHref && <a href={methodHref} className="underline">{T(l, 'Zo rekenen we', 'How we calculate')}</a>}</Note>
    </>
  );
  return <Shell id={id} form={form} result={result} />;
}

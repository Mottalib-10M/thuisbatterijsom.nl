/** Twee thuisbatterijen vergelijken op wat telt : prijs per kWh die ze over hun garantie werkelijk leveren. */
import { useEffect, useState } from 'react';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { annoncerSaisie } from '../../lib/mini-etat';
import { kostenPerKwh, waardeVerschoven, gemiddeldNetto } from '../../lib/engine/batterij';
import { P } from '../../lib/engine/params';
import { T, ct, type L, type Liens } from './common';

interface Props { lang: L; id: string; methodHref?: string; liens?: Liens }
type B = { prijs: number; capaciteit: number; cycli: number; garantieJaar: number; rendement: number };
export default function VergelijkTool({ lang: l, id, methodHref, liens = {} }: Props) {
  const [a, setA] = useState<B>({ prijs: 4000, capaciteit: 5, cycli: 6000, garantieJaar: 10, rendement: 90 });
  const [b, setB] = useState<B>({ prijs: 6500, capaciteit: 10, cycli: 6000, garantieJaar: 10, rendement: 90 });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  useEffect(() => { if (Object.values(touched).some(Boolean)) annoncerSaisie('vergelijk'); }, [touched]);
  const ka = kostenPerKwh({ ...a, rendement: a.rendement / 100 }), kb = kostenPerKwh({ ...b, rendement: b.rendement / 100 });
  const waarde = waardeVerschoven(gemiddeldNetto());
  const goedkoper = ka.perKwh <= kb.perKwh ? 'A' : 'B';
  const geen = Math.min(ka.perKwh, kb.perKwh) > waarde;
  const veld = (x: 'A' | 'B', v: B, set: (b: B) => void) => (
    <fieldset className="rounded-lg border border-navy-200 px-3 pb-3">
      <legend className="px-1 text-sm font-semibold text-navy-900">{T(l, `Batterij ${x}`, `Battery ${x}`)}</legend>
      <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <NumberField id={`${id}-${x}-p`} lang={l} label={T(l, 'Prijs met installatie', 'Price with installation')} unit="€" value={v.prijs} max={100000} onChange={(n) => { set({ ...v, prijs: n }); setTouched({ [x]: true }); }} />
        <NumberField id={`${id}-${x}-c`} lang={l} label={T(l, 'Bruikbare capaciteit', 'Usable capacity')} unit="kWh" decimals={1} value={v.capaciteit} max={100} onChange={(n) => { set({ ...v, capaciteit: n }); setTouched({ [x]: true }); }} />
        <NumberField id={`${id}-${x}-y`} lang={l} label={T(l, 'Cycli in de garantie', 'Cycles under warranty')} help={T(l, 'Eén cyclus = één keer helemaal laden en ontladen; het aantal staat in de garantievoorwaarden', 'One cycle = one full charge and discharge; the number is in the warranty terms')} value={v.cycli} max={50000} onChange={(n) => { set({ ...v, cycli: n }); setTouched({ [x]: true }); }} />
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
      {/* Testeurs tour 8 : « Batterij B » en gros malgré « geen van beide » → la réponse en gros (correctif D). */}
      <Head reponse={geen ? T(l, 'Geen van beide verdient zich terug', 'Neither pays back') : T(l, `Batterij ${goedkoper} is het goedkoopst`, `Battery ${goedkoper} is the cheapest`)}
        label={geen ? T(l, `Minst duur: batterij ${goedkoper}, per geleverde kWh`, `Least dear: battery ${goedkoper}, per kWh delivered`) : T(l, 'Per geleverde kWh', 'Per kWh delivered')} value={ct(Math.min(ka.perKwh, kb.perKwh), l)} rappel={goedkoper} />
      <Rows rows={[
        [T(l, 'A: prijs per geleverde kWh', 'A: price per kWh delivered'), ct(ka.perKwh, l), true],
        [T(l, 'B: prijs per geleverde kWh', 'B: price per kWh delivered'), ct(kb.perKwh, l), true],
        [T(l, 'Wat een opgeslagen kWh in 2027 oplevert', 'What a stored kWh earns in 2027'), ct(waarde, l)],
      ]} />
      <Note>{T(l, `Kost een geleverde kWh meer dan ${ct(waarde, l)}, dan verdient die batterij zich met zonnestroom alleen niet terug. We tellen hooguit ${P.batterij.aanname.zonnecycli_per_jaar} volle cycli per jaar.`, `If a delivered kWh costs more than ${ct(waarde, l)}, that battery does not pay back on solar power alone. We count at most ${P.batterij.aanname.zonnecycli_per_jaar} full cycles a year.`)} {methodHref && <a href={methodHref} className="underline">{T(l, 'Zo rekenen we', 'How we calculate')}</a>}</Note>
      <EtapeSuivante texte={geen ? T(l, `Vraag een lagere prijs: een batterij verdient zich terug als een geleverde kWh minder kost dan ${ct(waarde, l)}.`, `Ask for a lower price: a battery pays back when a delivered kWh costs less than ${ct(waarde, l)}.`) : T(l, `Leg de prijs van batterij ${goedkoper} naast de prijsgrens voor uw eigen huis.`, `Hold the price of battery ${goedkoper} against the price limit for your own home.`)} lien={liens.kosten ? [T(l, 'Wat mag een batterij kosten?', 'What may a battery cost?'), liens.kosten] : undefined} />
    </>
  );
  return <Shell id={id} lang={l} exemple={{ touched, suppose: T(l, 'Voorbeeld: twee batterijen van 5 en 10 kWh; vul de gegevens van de offertes in', 'Example: two batteries of 5 and 10 kWh; enter the figures from your quotes') }} form={form} result={result} />;
}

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
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { annoncerSaisie } from '../../lib/mini-etat';
import { batterij, maxPrijs } from '../../lib/engine/batterij';
import { P } from '../../lib/engine/params';
import { NA_SALDEREN } from '../../lib/today';
import { readParams, num, str, updateURL } from '../../lib/url-state';
import { T, eur, ecart, kwh, ct, jaren, leverancierOpties, nettoVan, type L, type Liens } from './common';

interface Props { lang: L; id: string; methodHref?: string; liens?: Liens; modus?: 'standaard' | 'capaciteit' | 'zonderPanelen' | 'prijs'; capaciteit?: number; prijs?: number; dynamisch?: boolean; panelen?: number }
const A = P.batterij.aanname;

const maand = (l: L) => new Date(`${P.kaal.maand}-01T12:00:00Z`).toLocaleDateString(l === 'en' ? 'en-GB' : 'nl-NL', { month: 'long', year: 'numeric', timeZone: 'UTC' });
export default function BatterijTool({ lang: l, id, methodHref, liens = {}, modus = 'standaard', capaciteit = 5, prijs = 5000, dynamisch = false, panelen = P.huishouden.panelen }: Props) {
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
  // Een <Exemple> van de pagina (tekst in het citeerbare blok) verdwijnt bij de eerste invoer (trame 2026-11-27).
  useEffect(() => { if (Object.values(touched).some(Boolean)) annoncerSaisie('batterij'); }, [touched]);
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
  const reponse = r.terugverdiend ? T(l, `Ja, terugverdiend na ${jaren(r.terugverdientijd, l)}`, `Yes, pays back after ${jaren(r.terugverdientijd, l)}`)
    : Number.isFinite(r.terugverdientijd) ? T(l, `Nee, pas terugverdiend na ${jaren(r.terugverdientijd, l)}`, `No, pays back only after ${jaren(r.terugverdientijd, l)}`)
    : T(l, 'Nee, nooit terugverdiend', 'No, never pays back');
  // Regel 2026-11-27 : eerst het geld (wat u ontvangt, dan het saldo), hooguit 3 regels.
  const rows: Array<[string, string] | [string, string, boolean]> = [
    [T(l, 'Opbrengst per jaar vanaf 2027', 'Gain per year from 2027'), eur(r.perJaar, l), true],
    ...(contract === 'dyn' ? [[T(l, 'waarvan laden en ontladen op uurprijzen', 'of which charging on hourly prices'), eur(r.dyn, l)] as [string, string]] : []),
    // Testeurs tour 8 : « € -1.870 » mal lu → le montant sans signe, le mot dit le sens.
    r.saldoLevensduur < 0 ? [T(l, `Tekort na ${duur} jaar`, `Shortfall after ${duur} years`), eur(-r.saldoLevensduur, l), true] : [T(l, `Winst na ${duur} jaar`, `Profit after ${duur} years`), eur(r.saldoLevensduur, l), true],
  ];
  // Banc 2026-11-27 : 4.100 kWh getypt, uitkomst onveranderd (de batterij was al vol). Zeggen welke grens telt.
  const grens = r.geladen >= cap * A.zonnecycli_per_jaar - 0.5 ? T(l, `de batterij is dan vol (${kwh(cap, l)} × ${A.zonnecycli_per_jaar} zonnige dagen), dus meer verbruik of meer panelen veranderen de uitkomst niet`, `the battery is then full (${kwh(cap, l)} × ${A.zonnecycli_per_jaar} sunny days), so more use or more panels do not change the result`)
    : r.geladen >= r.overschot - 0.5 ? T(l, 'meer kan niet: dat is uw hele zonne-overschot', 'that is your whole solar surplus')
    : T(l, "meer kan niet: dat is wat u 's avonds en 's nachts nog inkoopt", 'that is what you still buy in the evening and at night');
  const opgeslagen = T(l, `De batterij slaat ${kwh(r.geladen, l)} zonnestroom per jaar op; ${grens.replace('de batterij is', 'hij is')}.`, `The battery stores ${kwh(r.geladen, l)} of solar power a year; ${grens.replace('the battery is', 'it is')}.`);
  // Bouwdatum, niet de klok van de bezoeker : zelfde tekst bij de build en na hydratatie (deploy.yml bouwt op 1 januari opnieuw).
  const haast = NA_SALDEREN
    ? T(l, 'Sinds 1 januari 2027 saldeert u niet meer: wat u opslaat in plaats van teruglevert, telt nu mee.', 'Since 1 January 2027 you no longer net-meter: what you store instead of exporting now counts.')
    : T(l, 'Haast is niet nodig: tot 1 januari 2027 saldeert u nog. Tot die tijd levert een batterij bijna niets op.', 'No need to hurry: until 1 January 2027 you still net-meter. Until then a battery earns almost nothing.');
  const form = (
    <>
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <NumberField id={`${id}-v`} lang={l} label={T(l, 'Uw stroomverbruik per jaar', 'Your electricity use per year')} unit="kWh" value={verbruik} max={50000} onChange={(x) => { setVerbruik(x); t('v'); }} help={T(l, `Alles wat u verbruikt, ook eigen zonnestroom. Niet zeker? Laat ${kwh(P.huishouden.verbruik, l)} staan`, `Everything you use, own solar power included. Not sure? Keep ${kwh(P.huishouden.verbruik, l)}`)} />
        <NumberField id={`${id}-p`} lang={l} label={T(l, 'Aantal zonnepanelen', 'Number of solar panels')} value={pan} max={100} onChange={(x) => { setPan(x); t('p'); }} help={T(l, `Elk paneel ≈ ${kwh(P.huishouden.opbrengst_per_paneel, l)} per jaar; 0 = geen panelen`, `Each panel ≈ ${kwh(P.huishouden.opbrengst_per_paneel, l)} a year; 0 = no panels`)} />
        <NumberField id={`${id}-cap`} lang={l} label={T(l, 'Grootte van de batterij', 'Battery size')} unit="kWh" value={cap} max={100} decimals={1} onChange={(x) => { setCap(x); t('cap'); }} help={T(l, 'Hoeveel stroom de batterij kan opslaan, staat op de offerte. Geen offerte? Laat 5 kWh staan, een gangbare maat', 'Storage size, in your quote. No quote? Keep 5 kWh, a common size')} />
        <NumberField id={`${id}-k`} lang={l} label={T(l, 'Prijs inclusief installatie en btw', 'Price including installation and VAT')} unit="€" value={kost} max={100000} onChange={(x) => { setKost(x); t('k'); }} help={T(l, 'Geen offerte? Laat het voorbeeld staan', 'No quote? Keep the example')} />
      </div>
      <SelectField id={`${id}-lev`} label={T(l, 'Uw energieleverancier', 'Your energy supplier')} value={lev} options={leverancierOpties(l)} onChange={(x) => { setLev(x); t('lev'); }} help={T(l, 'Kies uw leverancier: wat u netto krijgt voor teruggeleverde stroom verschilt sterk. Niet zeker of niet in de lijst? Laat « Weet ik niet » staan.', 'Choose your supplier: what you get net for exported power differs a lot. Not sure or not listed? Keep « Don’t know ».')} />
      {lev === 'eigen' && <NumberField id={`${id}-e`} lang={l} label={T(l, 'Netto per teruggeleverde kWh', 'Net per kWh fed back')} unit="ct" decimals={1} value={eigen} max={100} onChange={(x) => { setEigen(x); t('e'); }} help={T(l, 'Vergoeding min terugleverkosten, in cent; negatief kan niet in dit veld, vul dan 0 in', 'Tariff minus feed-in costs, in cents; enter 0 if negative')} />}
      <Toggle id={`${id}-c`} label={dynamisch ? T(l, 'Dynamisch contract (prijs wisselt elk uur)? Deze pagina rekent met Ja', 'Dynamic contract (price changes hourly)? This page assumes Yes') : T(l, 'Dynamisch contract (prijs wisselt elk uur)? Niet zeker: Nee', 'Dynamic contract (price changes hourly)? Not sure: No')} value={contract} onChange={(x) => { setContract(x); t('c'); }} options={[{ value: 'vast', label: T(l, 'Nee', 'No') }, { value: 'dyn', label: T(l, 'Ja', 'Yes') }]} />
      <details className="rounded-lg border border-navy-200 px-3 py-2">
        <summary className="cursor-pointer text-sm font-medium text-navy-900">{T(l, 'Aannames van de berekening aanpassen: stroomprijs, rendement, levensduur', 'Change the assumptions: power price, efficiency, lifetime')}</summary>
        <div className="mt-3 grid gap-x-4 gap-y-5 sm:grid-cols-2">
          <NumberField id={`${id}-kaal`} lang={l} label={T(l, 'Kale stroomprijs zonder btw', 'Bare power price excl. VAT')} unit="ct" decimals={2} value={kaalCt} max={100} onChange={setKaalCt} help={T(l, `CBS-gemiddelde, ${maand(l)}`, `CBS average, ${maand(l)}`)} />
          <NumberField id={`${id}-r`} lang={l} label={T(l, 'Rendement laden en ontladen', 'Round-trip efficiency')} unit="%" value={rend} max={100} onChange={setRend} />
          <NumberField id={`${id}-d`} lang={l} label={T(l, 'Levensduur', 'Lifetime')} unit={T(l, 'jaar', 'years')} value={duur} max={40} onChange={setDuur} />
        </div>
      </details>
    </>
  );
  const max = maxPrijs(r.perJaar, duur);
  // Trame 2026-11-26 (§17.1) : geen oordeel (ja/nee) zolang de cijfers die van het voorbeeld zijn.
  const voorbeeld = !Object.values(touched).some(Boolean);
  // Pagina kosten : eigen vraag « wat mag hij kosten? » ; de grens is het antwoord, de offerte wordt ernaast gezet.
  const result = modus === 'prijs' ? (
    <>
      <Head label={T(l, `Hoogste prijs die zich in ${duur} jaar terugverdient`, `Highest price that pays back in ${duur} years`)} value={eur(max, l)} sub={T(l, `Batterij van ${kwh(cap, l)}, installatie en btw inbegrepen; ${eur(cap > 0 ? max / cap : 0, l)} per kWh batterij`, `${kwh(cap, l)} battery, installation and VAT included; ${eur(cap > 0 ? max / cap : 0, l)} per kWh of battery`)} />
      <p className={`mt-2 text-sm font-semibold ${kost <= max ? 'text-green-800' : 'text-rood'}`} data-verdict hidden={voorbeeld}>{kost <= max
        ? T(l, `${touched.k ? 'Uw prijs' : 'De voorbeeldprijs'} van ${eur(kost, l)} ligt ${eur(max - kost, l)} onder die grens: terugverdiend na ${jaren(r.terugverdientijd, l)}.`, `${touched.k ? 'Your price' : 'The example price'} of ${eur(kost, l)} is ${eur(max - kost, l)} below that limit: pays back after ${jaren(r.terugverdientijd, l)}.`)
        : T(l, `${touched.k ? 'Uw prijs' : 'De voorbeeldprijs'} van ${eur(kost, l)} ligt ${eur(kost - max, l)} boven die grens: de batterij verdient zich in ${duur} jaar niet terug.`, `${touched.k ? 'Your price' : 'The example price'} of ${eur(kost, l)} is ${eur(kost - max, l)} above that limit: the battery does not pay back in ${duur} years.`)}</p>
      <Rows rows={[[T(l, 'Opbrengst per jaar vanaf 2027', 'Gain per year from 2027'), eur(r.perJaar, l), true], [T(l, 'Prijzen in de winkel (Consumentenbond)', 'Shop prices (Consumentenbond)'), `${eur(P.batterij.prijs_laag, l)} – ${eur(P.batterij.prijs_hoog, l)}`]]} />
      <Note>{opgeslagen} {T(l, `Hoogste prijs = opbrengst per jaar × ${duur} jaar levensduur.`, `Highest price = gain per year × ${duur}-year life.`)} {methodHref && <a href={methodHref} className="underline">{T(l, 'Zo rekenen we', 'How we calculate')}</a>}</Note>
      <EtapeSuivante texte={voorbeeld || kost <= max
        ? T(l, `Leg elke offerte (met installatie en btw) naast deze grens van ${eur(max, l)}. ${haast}`, `Hold every quote (installation and VAT included) against this limit of ${eur(max, l)}. ${haast}`)
        : T(l, `Onderhandel tot onder ${eur(max, l)}, of wacht. ${haast}`, `Negotiate below ${eur(max, l)}, or wait. ${haast}`)} />
    </>
  ) : (
    <>
      {/* Testeurs tour 8 (3/3) : le verdict de l'exemple lu comme le sien → « Voorbeeld » dans la ligne même. */}
      {voorbeeld
        ? <Head label={T(l, 'Voorbeeld: terugverdientijd', 'Example: payback time')} value={jaren(r.terugverdientijd, l)} sub={T(l, `Een batterij gaat ± ${duur} jaar mee`, `A battery lasts about ${duur} years`)} />
        : <Head reponse={reponse} label={T(l, 'Levensduur van een batterij', 'Lifetime of a battery')} value={`± ${jaren(duur, l)}`} />}
      <Rows rows={rows} />
      <Note>{opgeslagen} {T(l, `Stroom kost in 2027 ${ct(r.pIn27, l)} per kWh (alles inbegrepen); teruglevering levert ${ct(netto, l)} op.`, `Worked out with ${ct(r.pIn27, l)} per kWh you pay for power in 2027 (all included) and ${ct(netto, l)} per kWh you keep for exports.`)} {methodHref && <a href={methodHref} className="underline">{T(l, 'Zo rekenen we', 'How we calculate')}</a>}</Note>
      {/* Testeurs tour 8 : « Haast is niet nodig… en dan » ambigu → deux phrases, et l'étape suit la réponse. */}
      <EtapeSuivante {...(voorbeeld ? { texte: haast }
        : r.terugverdiend ? { texte: T(l, `${haast} Vraag vóór u tekent wat uw leverancier vanaf 2027 per teruggeleverde kWh rekent.`, `${haast} Before you sign, check what your supplier charges per exported kWh from 2027.`), lien: liens.terug ? [T(l, 'Terugleverkosten per leverancier', 'Feed-in costs per supplier'), liens.terug] as [string, string] : undefined }
        : { texte: T(l, `Koop niet voor ${eur(kost, l)}: vraag een offerte onder ${eur(maxPrijs(r.perJaar, duur), l)}, of wacht. ${haast}`, `Do not buy at ${eur(kost, l)}: ask for a quote below ${eur(maxPrijs(r.perJaar, duur), l)}, or wait. ${haast}`), lien: liens.kosten ? [T(l, 'Wat mag een batterij kosten?', 'What may a battery cost?'), liens.kosten] as [string, string] : undefined })} />
    </>
  );
  let after = null;
  if (modus === 'capaciteit') {
    const perKwh = cap > 0 ? kost / cap : 0;
    const caps = [3, 5, 7, 10, 15];
    after = (
      <div className="mt-6 overflow-x-auto" data-capaciteit>
        <table className="w-full text-sm"><caption className="mb-2 text-left text-sm font-semibold text-navy-900">{T(l, `Zelfde huishouden, andere capaciteit (prijs ${eur(perKwh, l)} per kWh, als in uw berekening)`, `Same household, other capacities (price ${eur(perKwh, l)} per kWh, as in your calculation)`)}</caption>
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
    after = (
      <div className="mt-6 overflow-x-auto" data-max-prijs>
        <table className="w-full text-sm"><caption className="mb-2 text-left text-sm font-semibold text-navy-900">{T(l, 'Wat elke maat bij u thuis hooguit mag kosten', 'What each size may cost at most in your home')}</caption>
          <thead><tr><th scope="col" className="border-b border-navy-300 px-2 py-2 text-left">{T(l, 'Batterij', 'Battery')}</th><th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">{T(l, 'Per jaar', 'Per year')}</th><th scope="col" className="border-b border-navy-300 px-2 py-2 text-right">{T(l, 'Hoogste prijs', 'Highest price')}</th></tr></thead>
          <tbody>{[3, 5, 7, 10, 15].map((c) => { const x = batterij({ ...basis, capaciteit: c }); return <tr key={c} className={c === cap ? 'bg-accent-50 font-semibold' : ''}><td className="border-b border-navy-100 px-2 py-2">{kwh(c, l)}</td><td className="tabular-nums border-b border-navy-100 px-2 py-2 text-right">{eur(x.perJaar, l)}</td><td className="tabular-nums border-b border-navy-100 px-2 py-2 text-right">{eur(maxPrijs(x.perJaar, duur), l)}</td></tr>; })}</tbody>
        </table>
      </div>
    );
  }
  return <Shell id={id} lang={l} exemple={{ touched, suppose: T(l, `Voorbeeld: gemiddeld huishouden (${kwh(P.huishouden.verbruik, l)} per jaar), ${panelen} zonnepanelen, batterij van ${capaciteit} kWh`, `Example: average household (${kwh(P.huishouden.verbruik, l)} a year), ${panelen} solar panels, ${capaciteit} kWh battery`) }} form={form} result={result} after={after} />;
}

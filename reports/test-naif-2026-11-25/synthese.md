# Synthèse des testeurs naïfs — thuisbatterijsom.nl, 2026-11-25
Six tours, trois nouveaux testeurs à chaque tour (détail et corrections : `reports/archives/test-naif-tour1..5-2026-11-25/synthese.md`).

| Tour | Commit | Notes (C/F/U) | Résultat |
|---|---|---|---|
| 1 | 1ae24a6 | 7/7/8 · 7/7/8 · 6/6/8 | non validé |
| 2 | fd155a2 | 7/7/8 · 8/8/7 · 7/6/8 | non validé |
| 3 | 3f3691b | 7/6/8 · 7/7/8 · 7/7/9 | non validé |
| 4 | 8e40730 | 6/6/8 · 7/7/8 · 7/7/9 | non validé |
| 5 | 7c3fb43 | 7/6/8 · 7/8/8 · 6/6/9 | non validé |
| 6 | cbd3f57 | 7/6/8 · 7/8/8 · 7/6/9 | **non validé** (Facilité 6 chez 2 testeurs, moyenne Facilité 6,7) |

## Difficultés du tour 6 et suite donnée
- Ligne « Min: … € 31 » encore floue → **non corrigé** (3e formulation déjà essayée ; piste : la retirer du détail).
- Menu et liste de 10 pages aux noms proches → **non retenu** (une page par requête cherchée, étape 1 ; à arbitrer par l'éditeur).
- Texte juridique et fiscal sous le calculateur → **non retenu** (sources officielles exigées sur le pilier §17.4 ; déjà annoncé « om na te lezen »).
- Page kosten = même calculateur → **non retenu** (simulateur sur chaque page, trame ; le tableau prix → ja/nee y est propre).
- « Acheter avant 2027 ? » sans réponse visible → **à faire** (une ligne sous le verdict).
- 3,1 cent à deux sens, 4 fournisseurs seulement, vergoeding HT / kosten TTC → **à faire** (formulations).
- Césure des titres → **non retenu** (règle de la trame contre les débordements à 320 px).

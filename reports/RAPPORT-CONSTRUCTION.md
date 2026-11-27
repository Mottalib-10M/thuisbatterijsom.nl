# Rapport de construction — thuisbatterijsom.nl (idée n° 9, NL) — état au 2026-11-25

## Fait
- Étape 1 volumes : `reports/nl-thuisbatterij-volumes-2026-11-25.csv` (dépôt reports/), check-volumes ≈ 404 772, bornes basses 128 000.
- Étape 2 SERP : `reports/nl-thuisbatterij-serp-2026-11-25.md` → GO (à refaire dans Chrome géolocalisé NL avant mise en ligne).
- Étape 3 : `_trame/_cfg-thuisbatterijsom.nl.json`, site généré dans `a-publier/Mottalib-10M/thuisbatterijsom.nl`, npm install fait.
  new-site.py a inscrit « thuisbatterijsom.nl nl kWh » dans `_trame/icones-drapeau.txt` (écriture du générateur lui-même).
- Domaines LIBRE (passé vierge) au 2026-11-25 : thuisbatterijsom.nl (préférée), rekenthuisbatterij.nl, thuisbatterijuitrekenen.nl, batterijnasalderen.nl, thuisbatterijloontzich.nl.
- Recherche des paramètres officiels : `reports/recherche-nl-batterij.json` (EB 2026 voté, EB 2027 en projet 8,80 ct HT, Stb. 2025, 17, Stcrt. 2026, 28208, 4 fournisseurs avec tarif 2027 publié).

## État final au 2026-11-25 (fin de nuit)
- **Non validé** : 6 tours de testeurs naïfs, dernier tour (cbd3f57) 7/6/8 · 7/8/8 · 7/6/9 → check-test-naif : Facilité 6 chez 2 testeurs, moyenne Facilité 6,7. Détail : `reports/test-naif-2026-11-25/synthese.md` et `reports/archives/`.
- Ce qui bloque la Facilité : la structure (accueil pilier long avec sources et tableaux fiscaux, menu de 10 pages aux noms proches, même calculateur sur la page kosten). Ce sont des règles de la trame (pilier sourcé, une page par requête, simulateur partout) : arbitrage de l'éditeur nécessaire.
- Pistes restantes : retirer la ligne « Min: … » du détail ; ligne « Haast is niet nodig: vóór 2027 levert een batterij bijna niets op » sous le verdict ; « Voorbeeld » dans l'encadré du verdict ; phrase « Staat uw leverancier er niet bij? Die heeft zijn tarief 2027 nog niet gepubliceerd » ; page terugleververgoeding en nombre de panneaux.
- `npm run check` exit 0 sur cbd3f57 (seo, unique, trame, liens, layout, sources 39 / 0 morte / 1 bloquée aux robots : Coolblue, simulateurs, hreflang, contraste, nombres, saisie, premier-écran, motcle, regles à 0 ; vitest 63/63).
- 26 pages indexables (13 nl + 13 en), 45 HTML au total.
- Étape 6 : volumes page par page non mesurés (Keyword Planner non utilisé).
- Défauts trame trouvés : NumberField/MiniSim en LOCALE_TAG unique (EN affiche « 2.430 » et lit mal « 3,500 ») ; navy-500/600 du modèle ; pas de routes/nav/pages dans le modèle ; formatEcart nl-NL « € +120 » ; Clamp échappe le HTML sans prévenir (débordement) ; lien direct du menu (BaseLayout) text-navy-600 sur bandeau bleu = contraste 1,2:1 ; check-layout et npm run check lancent Playwright sans verrou ; verrou Playwright très encombré ; scratchpad partagé entre agents.

## Audit réglementaire (§17.4), 2026-11-25
1. Paramètres confrontés aux sources officielles, URL + date dans params-2026.json : fin du salderen au 2027-01-01 (Stb. 2025, 17, art. V) ; minimum de 50 % du prix kaal jusqu'au 2030-01-01 (art. 2.34 lid 9 Energiewet) ; terugleverkosten par kWh sur la facture (Stcrt. 2026, 28208) ; energiebelasting 2026 0,09161 €/kWh HT (Belastingdienst), 2027 0,088 (sleuteltabel corrigée Belastingplan 2027, statut « wetsvoorstel », affiché comme tel) ; btw 21 % ; kaal CBS 85592NED octobre 2026.
2. Texte le plus récent retenu : sleuteltabel 2027 **corrigée** (la première version avait d'autres tarifs EB).
3. Réformes datées : fin du salderen codée avec l'année (2026 contre 2027) ; tarifs nettarieven par heure (ACM, 2029) cités, non calculés.
4. Bornes sondées par les tests vitest : 0 panneau (pas de stockage solaire), 0 kWh de capacité, surplus > besoin du soir (plafond par tekort/η), capacité ×200 cycles, net négatif ou nul, 2026 = seule perte de rendement.
5. Pas d'interface officielle de calcul à comparer (aucune pour la batterie domestique).
6. Pages relues contre le moteur : chaque chiffre est calculé (h.M / h.P), aucune valeur de paramètre en dur ; mois CBS tiré de P.kaal.maand.
7. Hypothèses non officielles (rendement 90 %, 15 ans, 6 000 cycles, 200 cycles solaires/an, spread Energy-Charts) dites comme telles sur la page méthode et modifiables.
Réserve : l'EB 2027 changera si l'Eerste Kamer amende le Belastingplan → mettre à jour params et `status`.

## Portage trame 2026-11-25 (2026-11-26, tour 7)
- Copiés : mini-etat, MentionExemple, NumberField, Toggle, Sources, clamp, tests trame-2026-11-25 + testeurs-naifs, scripts check-contraste/layout/regles/seo/trame, generate-og-images.
- Fusionnés : libelles-trame, mini-types, format (localeDe : l'anglais formate « 2,430 », plus « 2.430 » via en-NL), MiniSim, MiniSimAutonome (copiés, rien de propre au site), BaseLayout (5 blocs ; bandeau bleu et lien direct blanc gardés).
- formatEcart : celui de la trame (« € +120 » en nl, « +€120 » en en) ; test 2026-11-14 assoupli au signe après le symbole (conflit entre les deux tests de la trame sur un site nl).
- Menu : 3 rubriques par situation (« Ik twijfel over een batterij » · « Ik heb een offerte » · « Ik heb alleen zonnepanelen »), chaque lien en question ; contrôle au build que chaque page y figure. Même regroupement sur l'accueil.
- Accueil : texte de fond, tableaux fiscaux et exemples repliés dans un <details> ; sources repliées (PageLayout) sur toutes les pages ; texte des pages de calcul replié sous le résultat.
- Page kosten (URL gardée) : angle propre, le résultat est la hoogste prijs qui se rembourse, l'offre comparée à cette limite, tableau par taille 3–15 kWh.
- Calculateur : ligne « Min: … » retirée (avec « Minder stroom inkopen ») ; ligne « Haast is niet nodig » sous le verdict.
- Tour 7 (3025afb) : 7/6/8 · 7/7/8 · 7/7/8 → non validé (Facilité 6,7). Corrections (8c69204) : mention d'exemple en tête du résultat (« hierboven » juste), aide consommation corrigée (le moteur prend la consommation totale, l'aide disait « levering »), salderen « Zoveel minder … € 309 » + ligne 2026 manquante, vergelijk « Geen van beide verdient zich terug », écart slim arrondi (€ 24 partout), méthode sans nom de fichier, « meer dan 50 jaar », bascule dynamisch « Deze pagina rekent met Ja ».
- **Tour 8 (8c69204) : 7/7/8 · 7/8/9 · 7/7/8 → VALIDÉ** (`check-test-naif.py . --moyenne-min=7` → 0 défaut). `npm run check` exit 0 sur 8c69204.
- Reste (relevé tour 8, non bloquant) : « Voorbeeld » dans la ligne du verdict ; « Tot die tijd levert… » ; kosten « De voorbeeldprijs » / « per kWh batterij » ; page 03 verdict propre ; salderen « € -309 » ; jargon beste-thuisbatterij. Au seuil moyen 8 de MASTERFACTORY, le site n'est pas validé (Clarté 7,0, Facilité 7,3).
- Défauts trame rencontrés : deux tests de trame contradictoires pour un site nl (formatEcart « € +120 » exigé par trame-2026-11-25, signe en tête exigé par trame-testeurs-naifs-2026-11-14) ; LANG_TAGS en « en-NL » formate à la néerlandaise (« 2.430 ») ; MentionExemple dit « hierboven » mais les outils la placent en haut du formulaire ; PageLayout garde les sources dépliées (Sources.astro les replie) ; avec-verrou-playwright.sh -t 600 échoue (75) quand la file est longue ; captures.mjs laisse ouverte la dernière rubrique du menu (details exclusifs), lu par les testeurs comme un choix du site.

## Portage trame 26/11 + C + D + D3 + D4 + D5 (2026-11-27, tour 9) — état en cours
- Trame 26/11 (agent A) : patch exact du banc A (`reports/trame-2026-11-26/banc-A/site`, c78775f..3f1d68c : la base du banc = ce site au commit a7a3d4e, 168 fichiers identiques).
- C, D, D3, D4, D5 : fusion trois voies de chaque fichier de `_template` (base = `_trame` 64c5b2b puis d85355f, trame = HEAD d176c91), script `reports/logs/merge/fusion.sh`. Conflits : kit.tsx (classe `carte-outil` gardée), mini-specs.ts (chargement `minis/*.ts` du site gardé, `KINDS` et cache `DEJA` ajoutés).
- package.json : `check:statique` / `check:navigateur` (modèle new-site), `typescript` ; tsc : lastmod en chaîne ISO, type `Params` (Omit de `leveranciers`).
- Specs : `ensuite` sur maxprijs et slim (Stcrt. 2026, 28208 ; page dynamisch) ; l'argent d'abord, barème en `details`.
- Outils maison : réponse en gros (Batterij « Ja/Nee, … jaar », Vergelijk « Geen van beide verdient zich terug »), « Voorbeeld: terugverdientijd » tant que rien n'est tapé, étape suivante par issue (`<EtapeSuivante>`, liens passés par Outil.astro), `annoncerSaisie`, « Haast » en deux phrases, kosten « De voorbeeldprijs » / « per kWh batterij », salderen sans « € -309 » (calcul replié), aide « cycli », note « de batterij is dan vol » (banc : 4 100 kWh sans effet = batterie déjà pleine), repli sans « facultatief ».
- Exemples chiffrés des paragraphes citables (7 pages + accueil, nl et en) entre `<!--ex-->` : « Voorbeeld: », cachés à la 1re saisie.
- Commit 4e00d48 : build, tsc, vitest 160/160, check:statique 0.
- 1er passage navigateur (4e00d48) : check-layout « aide coincée dans une demi-colonne » (aide cycli trop longue) → raccourcie (b582649). Comme il fallait relancer, D6 porté (87c9dcd, fusion base d176c91 : libellé du repli « N andere gegevens », test 27e), vitest 163/163. 2e passage lancé sur 87c9dcd.
- 2e passage (87c9dcd) rc 0 ; relu : rappel « Levensduur van een batterij : Nee… » (défaut kit.tsx), ligne rouge en double, « € -2.370 » → corrigés (commit suivant), 3e passage lancé.
- 3e passage (332adff) : check:statique 0, check:navigateur 0, captures rc 0, 0 erreur JS. Vu à l'écran : réponse en gros (« Nee, pas terugverdiend na 26 jaar »), « Voorbeeld: terugverdientijd » sur l'exemple, étape suivante sous chaque résultat, valeurs tapées visibles, « Tekort na 15 jaar » sans signe, note « hij is dan vol ».
- **Tour 9 (332adff) : 8/8/7 · 8/8/8 · 8/7/9 → Clarté 8,0 · Facilité 7,7 · Utilité 8,0 (tour 8 : 7,0 · 7,3 · 8,3). `check-test-naif.py` : 0 défaut → VALIDÉ.** Synthèse : `reports/test-naif-2026-11-27-tour09/synthese.md`. Arrêt (aucune correction après le tour).
- Défauts de factory : (1) kit.tsx `Head` : avec `reponse`, la ligne de rappel prenait `label` (le seuil) → « Levensduur van een batterij : Nee, … » ; contourné dans le site (label vide si `reponse` sans `rappel`) ; (2) `exempleEnLigne` échappe et retire les balises d'un résumé SANS marqueur → double échappement par Clamp : n'appeler que si `<!--ex-->` est présent ; (3) Exemple / `annoncerSaisie` ne servent qu'aux MiniSim : les outils maison (Shell) doivent appeler `annoncerSaisie` eux-mêmes ; (4) check-trame refuse « below » dans un texte d'exemple en ligne (« That is below shop prices » : sens prix, pas position).

# Rapport de construction — thuisbatterijsom.nl (idée n° 9, NL) — état au 2026-11-25

## Fait
- Étape 1 volumes : `reports/nl-thuisbatterij-volumes-2026-11-25.csv` (dépôt reports/), check-volumes ≈ 404 772, bornes basses 128 000.
- Étape 2 SERP : `reports/nl-thuisbatterij-serp-2026-11-25.md` → GO (à refaire dans Chrome géolocalisé NL avant mise en ligne).
- Étape 3 : `_trame/_cfg-thuisbatterijsom.nl.json`, site généré dans `a-publier/Mottalib-10M/thuisbatterijsom.nl`, npm install fait.
  new-site.py a inscrit « thuisbatterijsom.nl nl kWh » dans `_trame/icones-drapeau.txt` (écriture du générateur lui-même).
- Domaines LIBRE (passé vierge) au 2026-11-25 : thuisbatterijsom.nl (préférée), rekenthuisbatterij.nl, thuisbatterijuitrekenen.nl, batterijnasalderen.nl, thuisbatterijloontzich.nl.
- Recherche des paramètres officiels : `reports/recherche-nl-batterij.json` (EB 2026 voté, EB 2027 en projet 8,80 ct HT, Stb. 2025, 17, Stcrt. 2026, 28208, 4 fournisseurs avec tarif 2027 publié).

## État au 2026-11-25 ~23 h
- Étapes 1 à 5 et 8 faites. `npm run check` exit 0 (commit 3f3691b) : seo, unique, trame, liens, layout, sources (39, 0 morte, 1 bloquée aux robots : Coolblue, à vérifier à la main), simulateurs, hreflang, contraste, nombres, saisie, premier-écran, motcle tous à 0 ; vitest 63/63.
- 26 pages indexables (13 nl + 13 en), 45 HTML au total (noindex, embeds, 404).
- Testeurs : tour 1 (1ae24a6) 7/7/8 · 7/7/8 · 6/6/8 ; tour 2 (fd155a2) 7/7/8 · 8/8/7 · 7/6/8 ; corrections dans `reports/archives/test-naif-tour*/synthese.md`. Tour 3 (3f3691b) 7/6/8 · 7/7/8 · 7/7/9 ; tour 4 (8e40730) 6/6/8 · 7/7/8 · 7/7/9 ; tour 5 (7c3fb43) 7/6/8 · 7/8/8 · 6/6/9. Tour 6 lancé sur le commit des corrections du tour 5 (captures tb/capt6).
- Étape 6 : volumes page par page non mesurés (Keyword Planner non utilisé : Chrome partagé) ; requêtes cibles dans le CSV de l'étape 1.
- Défaut trame trouvé : lien direct du menu (BaseLayout) en text-navy-600 sur bandeau bleu → contraste 1.2:1 dès que navDirect n'est pas vide.

## Audit réglementaire (§17.4), 2026-11-25
1. Paramètres confrontés aux sources officielles, URL + date dans params-2026.json : fin du salderen au 2027-01-01 (Stb. 2025, 17, art. V) ; minimum de 50 % du prix kaal jusqu'au 2030-01-01 (art. 2.34 lid 9 Energiewet) ; terugleverkosten par kWh sur la facture (Stcrt. 2026, 28208) ; energiebelasting 2026 0,09161 €/kWh HT (Belastingdienst), 2027 0,088 (sleuteltabel corrigée Belastingplan 2027, statut « wetsvoorstel », affiché comme tel) ; btw 21 % ; kaal CBS 85592NED octobre 2026.
2. Texte le plus récent retenu : sleuteltabel 2027 **corrigée** (la première version avait d'autres tarifs EB).
3. Réformes datées : fin du salderen codée avec l'année (2026 contre 2027) ; tarifs nettarieven par heure (ACM, 2029) cités, non calculés.
4. Bornes sondées par les tests vitest : 0 panneau (pas de stockage solaire), 0 kWh de capacité, surplus > besoin du soir (plafond par tekort/η), capacité ×200 cycles, net négatif ou nul, 2026 = seule perte de rendement.
5. Pas d'interface officielle de calcul à comparer (aucune pour la batterie domestique).
6. Pages relues contre le moteur : chaque chiffre est calculé (h.M / h.P), aucune valeur de paramètre en dur ; mois CBS tiré de P.kaal.maand.
7. Hypothèses non officielles (rendement 90 %, 15 ans, 6 000 cycles, 200 cycles solaires/an, spread Energy-Charts) dites comme telles sur la page méthode et modifiables.
Réserve : l'EB 2027 changera si l'Eerste Kamer amende le Belastingplan → mettre à jour params et `status`.

# Rapport de construction — thuisbatterijsom.nl (idée n° 9, NL) — état au 2026-11-25

## Fait
- Étape 1 volumes : `reports/nl-thuisbatterij-volumes-2026-11-25.csv` (dépôt reports/), check-volumes ≈ 404 772, bornes basses 128 000.
- Étape 2 SERP : `reports/nl-thuisbatterij-serp-2026-11-25.md` → GO (à refaire dans Chrome géolocalisé NL avant mise en ligne).
- Étape 3 : `_trame/_cfg-thuisbatterijsom.nl.json`, site généré dans `a-publier/Mottalib-10M/thuisbatterijsom.nl`, npm install fait.
  new-site.py a inscrit « thuisbatterijsom.nl nl kWh » dans `_trame/icones-drapeau.txt` (écriture du générateur lui-même).
- Domaines LIBRE (passé vierge) au 2026-11-25 : thuisbatterijsom.nl (préférée), rekenthuisbatterij.nl, thuisbatterijuitrekenen.nl, batterijnasalderen.nl, thuisbatterijloontzich.nl.
- Recherche des paramètres officiels : `reports/recherche-nl-batterij.json` (EB 2026 voté, EB 2027 en projet 8,80 ct HT, Stb. 2025, 17, Stcrt. 2026, 28208, 4 fournisseurs avec tarif 2027 publié).

## Reste
- Construction (étape 4), contrôles (5), volumes page par page (6), testeurs (7), DOMAINES.md (8).

## État au 2026-11-25 ~21 h (reprise après compaction)
- 10 pages de contenu (src/content/paginas) + accueil pilier + méthode + services (about, contact, rédaction, widget, embed ×2, légales générées) : 26 pages indexables, build OK.
- Favicon/logo plein cadre dessinés (batterie blanche, charge orange, coin rouge sur bleu NL), gen-icons + og faits.
- check-seo/unique/trame/liens à 0 ; check-layout (Playwright) en cours de correction : bascule « Vast/variabel », aide CBS raccourcie, débordement mobile sur thuisbatterij-kosten à trouver, hauteurs 51/61 px à 320 px.
- Restent : npm run check complet sous verrou, git init + commit, testeurs naïfs, DOMAINES.md.
- 21 h 10 : npm run check passé jusqu'à check-url-propre (layout 0, sources 0 morte, simulateurs 0, hreflang 0). Corrigé : résumés contenaient du HTML brut (h.src dans Clamp → débordement 179 px), options de fournisseur raccourcies, premier champ des guides remonté. Restent à relancer sous verrou : premier-ecran, droits, copie, nombres, contraste, saisie, regles, motcle (verrou Playwright très encombré : 12 attentes).
- Preview : `npx astro preview --port 6093 --host 127.0.0.1` (lancé).

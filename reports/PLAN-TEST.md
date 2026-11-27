# Plan de test — thuisbatterijsom.nl (tour 09, 2026-11-27, portage trame 26/11 + C + D + D3 + D4 + D5)

Langue des testeurs : néerlandais (`--langue=nl-NL`), téléphone 390 × 844, mémoire vide.

## Personas et cas tapés (un `--neuf` par persona, dans cet ordre = lot-testeur-1, 2, 3)
1. **Sandra**, 46 ans, Zwolle, salariée, 9 panneaux, consommation 3 200 kWh, pas d'offre ; se demande ce que lui coûte la
   fin du salderen. Cas : `/nl/salderingsregeling-zonnepanelen/` avec 3 200 kWh et 9 panneaux tapés.
2. **Daan**, 23 ans, Eindhoven, aide sa mère : 7 panneaux, offre de 4 800 € pour une batterie de 5 kWh. Cas :
   `/nl/thuisbatterij-kosten/` avec 7 panneaux et 4 800 € tapés.
3. **Gerda**, 63 ans, Assen, retraitée, 11 panneaux, consommation 4 100 kWh, offre à 5 500 € (5 kWh). Cas : accueil
   `/nl/` avec 4 100 kWh, 11 panneaux et 5 500 € tapés (point connu : la batterie est déjà pleine, le résultat ne bouge
   pas avec la consommation ; la note doit le dire).

## Commande (un seul passage du verrou)
```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh --sans-statique . auto reports/test-naif-2026-11-27-tour09/captures \
  --langue=nl-NL --site=thuisbatterijsom.nl \
  / /nl/thuisbatterij-kosten/ /nl/salderingsregeling-zonnepanelen/ /nl/batterij-zonnepanelen/ /nl/beste-thuisbatterij/ /nl/thuisbatterij-kopen/ /nl/terugleverkosten/ \
  --neuf '/nl/salderingsregeling-zonnepanelen/|taper=#outil-salderingsregeling-zonnepanelen-v=3200|taper=#outil-salderingsregeling-zonnepanelen-p=9' \
  --neuf '/nl/thuisbatterij-kosten/|taper=#outil-thuisbatterij-kosten-p=7|taper=#outil-thuisbatterij-kosten-k=4800' \
  --neuf '/nl/|taper=#accueil-v=4100|taper=#accueil-p=11|taper=#accueil-k=5500'
python3 ~/Documents/GitHub/_trame/test-naif/decoupe.py reports/test-naif-2026-11-27-tour09/captures
```
Les outils de ce site sont des outils maison (Shell) : champs numériques `#<id>-v|p|cap|k`, liste `#<id>-lev`, Oui / Non
du contrat dynamique en boutons `[data-choix=vast|dyn]` (Toggle). Aucun mini à boutons dans les cas tapés.

## À vérifier soi-même sur l'écran du haut de chaque cas
- valeurs tapées visibles ; mention d'exemple partie ;
- Sandra : « Zoveel minder … » + 2 lignes 2026 / 2027 sans signe moins, calcul replié, étape suivante ;
- Daan : « Hoogste prijs … € 3.130 », « Uw prijs van € 4.800 ligt … boven die grens », « per kWh batterij », étape suivante « Onderhandel tot onder … » ;
- Gerda : en gros « Nee, pas terugverdiend na … jaar », ligne rouge courte, note « de batterij is dan vol … », étape suivante ;
- texte « Voorbeeld: … » du paragraphe citable caché après la saisie.

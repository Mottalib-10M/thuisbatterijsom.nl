#!/bin/bash
# fusion trois voies : base = _trame $BASE (trame 26/11 A, = état du site après portage A), trame = _trame HEAD
T=$HOME/Documents/GitHub/_trame
for r in $(git -C $T diff --name-only $BASE HEAD -- _template | sed 's#^_trame/_template/##'); do
  if ! git -C $T cat-file -e $BASE:./_template/$r 2>/dev/null || [ ! -f "$r" ]; then
    cp "$T/_template/$r" "$r"; echo "COPIE $r"
  else
    git -C $T show $BASE:./_template/$r > reports/logs/merge/base
    cmp -s reports/logs/merge/base "$r" && s=same || s=propre
    git merge-file -L site -L base -L trame "$r" reports/logs/merge/base "$T/_template/$r"; echo "MERGE($s) $r -> $?"
  fi
done

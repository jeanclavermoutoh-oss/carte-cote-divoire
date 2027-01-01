# Contrôle de reprise · population et superficie

**12/12/2026 · Comparaison du fichier livré avec la compilation Geo-Ref** [1](https://www.geo-ref.net/ph/civ.htm) [2](https://www.geo-ref.net/pdf/ivorycoast.pdf). Les écarts ci-dessous sont calculés et ne font pas partie des huit tests joints.

**Résultat :** 33 entités sur 33 et 14 districts sur 14 concordent avec cette compilation pour les deux grandeurs. Ce contrôle établit la fidélité à la source secondaire, pas l'exactitude de chaque valeur au regard de l'ANStat. Les deux tableaux recouvrent le même territoire : **ne pas les additionner**.

## Pourquoi 112 lignes pour 111 départements ?

Dans le tableau de détail Geo-Ref, la ligne `ZZ-2` (« Comoé National Park ») est rattachée au Bounkani, avec une population indiquée de 0 et 9 080 km². Les quatre départements Bouna, Doropo, Nassian et Téhini totalisent 12 990 km² dans ce tableau. Avec le parc, on retrouve 22 070 km² et 427 037 habitants dans `data.js` (lignes 48–60). [1](https://www.geo-ref.net/ph/civ.htm) [2](https://www.geo-ref.net/pdf/ivorycoast.pdf)

La liste locale rend compte des 111 autres lignes, sans omission. L'**exemple** de réponse « Liste des départements » de l'ANStat indique aussi `total_count: 111` [5](https://www.anstat.ci/public/api). Ce n'est pas une comparaison des 111 codes de l'ANStat.

## Méthode reproductible

1. Lire `window.REGIONS` dans `dossier/js/data.js`. Compter les noms de départements distincts et les liens vers leurs entités.
2. Sur la page Geo-Ref [1](https://www.geo-ref.net/ph/civ.htm), retenir 112 lignes de détail identifiées par deux lettres, un tiret et des chiffres, et 14 lignes de district identifiées par `CI-` suivi de deux lettres. Ignorer les lignes « Total ».
3. Rapprocher les libellés après passage en minuscules, décomposition Unicode NFD et suppression de tout caractère hors de `a` à `z`. Vérifier l'absence de collision avant comparaison. Cette normalisation sert uniquement au rapprochement ponctuel. Elle ne définit pas l'identité des entités dans le jeu.
4. Pour chaque entité, comparer ses départements à la liste source hors `ZZ-2`. Pour la **somme** des populations et superficies, inclure les 112 lignes, regroupées par la colonne `Region`. Les deux districts autonomes sont traités comme des entités de la carte.
5. Pour le second tableau, regrouper localement par `district` ou, si ce champ est nul, par `nom`, puis comparer avec les 14 totaux de district publiés. Les colonnes Δ indiquent **valeur locale moins valeur de référence**. Valeurs entières, aucun arrondi.

## 1 · Entités de la carte

| Entité | Départements | Lignes source | Habitants | km² | Δ hab. | Δ km² |
|---|---:|---:|---:|---:|---:|---:|
| Abidjan | 1 | 1 | 6 321 017 | 2 140 | 0 | 0 |
| Agnéby-Tiassa | 4 | 4 | 865 952 | 8 110 | 0 | 0 |
| Bafing | 3 | 3 | 262 850 | 8 660 | 0 | 0 |
| Bagoué | 3 | 3 | 515 889 | 10 200 | 0 | 0 |
| Bélier | 4 | 4 | 415 594 | 6 903 | 0 | 0 |
| Béré | 3 | 3 | 492 151 | 10 910 | 0 | 0 |
| Bounkani | 4 | 5 | 427 037 | 22 070 | 0 | 0 |
| Cavally | 4 | 4 | 708 241 | 11 289 | 0 | 0 |
| Folon | 2 | 2 | 146 209 | 6 610 | 0 | 0 |
| Gbêkê | 4 | 4 | 1 352 900 | 8 990 | 0 | 0 |
| Gbôklé | 2 | 2 | 460 980 | 6 200 | 0 | 0 |
| Gôh | 2 | 2 | 985 282 | 6 900 | 0 | 0 |
| Gontougo | 5 | 5 | 917 829 | 16 110 | 0 | 0 |
| Grands-Ponts | 3 | 3 | 450 007 | 4 436 | 0 | 0 |
| Guémon | 4 | 4 | 930 873 | 7 180 | 0 | 0 |
| Hambol | 3 | 3 | 612 029 | 19 280 | 0 | 0 |
| Haut-Sassandra | 4 | 4 | 1 739 697 | 15 190 | 0 | 0 |
| Iffou | 4 | 4 | 378 560 | 8 878 | 0 | 0 |
| Indénié-Djuablin | 3 | 3 | 716 443 | 6 910 | 0 | 0 |
| Kabadougou | 5 | 5 | 289 805 | 14 184 | 0 | 0 |
| Lôh-Djiboua | 3 | 3 | 1 103 159 | 8 780 | 0 | 0 |
| Marahoué | 5 | 5 | 981 180 | 8 682 | 0 | 0 |
| Mé | 4 | 4 | 726 664 | 7 880 | 0 | 0 |
| Moronou | 3 | 3 | 439 754 | 5 580 | 0 | 0 |
| Nawa | 4 | 4 | 1 165 473 | 9 748 | 0 | 0 |
| N'Zi | 3 | 3 | 254 623 | 4 717 | 0 | 0 |
| Poro | 4 | 4 | 1 040 460 | 12 556 | 0 | 0 |
| San-Pédro | 2 | 2 | 1 060 724 | 12 290 | 0 | 0 |
| Sud-Comoé | 4 | 4 | 784 892 | 7 238 | 0 | 0 |
| Tchologo | 3 | 3 | 603 084 | 17 350 | 0 | 0 |
| Tonkpi | 5 | 5 | 1 387 908 | 12 180 | 0 | 0 |
| Worodougou | 2 | 2 | 429 812 | 11 430 | 0 | 0 |
| Yamoussoukro | 2 | 2 | 422 072 | 2 072 | 0 | 0 |
| **Total** | **111** | **112** | **29 389 150** | **321 653** | **0** | **0** |

## 2 · Agrégats par district

| District | Entités | Habitants | km² | Δ hab. | Δ km² |
|---|---:|---:|---:|---:|---:|
| Abidjan | 1 | 6 321 017 | 2 140 | 0 | 0 |
| Bas-Sassandra | 3 | 2 687 177 | 28 238 | 0 | 0 |
| Comoé | 2 | 1 501 335 | 14 148 | 0 | 0 |
| Denguélé | 2 | 436 014 | 20 794 | 0 | 0 |
| Gôh-Djiboua | 2 | 2 088 441 | 15 680 | 0 | 0 |
| Lacs | 4 | 1 488 531 | 26 078 | 0 | 0 |
| Lagunes | 3 | 2 042 623 | 20 426 | 0 | 0 |
| Montagnes | 3 | 3 027 022 | 30 649 | 0 | 0 |
| Sassandra-Marahoué | 2 | 2 720 877 | 23 872 | 0 | 0 |
| Savanes | 3 | 2 159 433 | 40 106 | 0 | 0 |
| Vallée du Bandama | 2 | 1 964 929 | 28 270 | 0 | 0 |
| Woroba | 3 | 1 184 813 | 31 000 | 0 | 0 |
| Yamoussoukro | 1 | 422 072 | 2 072 | 0 | 0 |
| Zanzan | 2 | 1 344 866 | 38 180 | 0 | 0 |
| **Total** | **33** | **29 389 150** | **321 653** | **0** | **0** |

## Limites et traçabilité

- `data.js` · SHA-256 : `a15b694cdbd6d28666aa8d3af9acc6f0b88ca30f42c02c7dba2bd735cf981cc5`.
- HTML Geo-Ref consulté [1](https://www.geo-ref.net/ph/civ.htm) · SHA-256 des octets reçus : `36d3e3e02f281aa046f2b17b2d2053ae77d3939f28fed9b40ddfa9ca99feeb36`. Page externe non incluse ; son contenu peut évoluer.
- La fiche ANStat publiée sur le portail national donne **29 389 150 habitants et 322 467 km²** [3](https://data.gouv.ci/datasets/population-superficie-et-densite-par-district-et-region-administrative-rgph-2021). L'écart de superficie est de **814 km²**. Cette comparaison se limite aux totaux annoncés par la fiche, pas aux 47 enregistrements. Une éventuelle substitution doit rapprocher les valeurs par entité et recalculer les densités avec le référentiel retenu. **Aucune substitution effectuée.**
- La version en ligne comparée n'est pas nécessairement l'archive utilisée lors de la création de `data.js`. Un accord de sommes ne prouve ni l'origine de la géométrie, ni le droit de la reproduire.

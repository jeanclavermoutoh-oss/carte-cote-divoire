# ivoire-game · S0-E01 — Complément à la revue de cadrage

**12/12/2026 · A — Besoin et preuves disponibles · D4 reste ouverte**

Les trois originaux manquants ne sont pas nécessaires pour utiliser la carte ou commencer une partie dans les trois modes testés. Ils restent utiles pour identifier les sources et déterminer ce que le projet peut diffuser. Cette note complète le constat initial, sans le remplacer ni modifier le dépôt.

## 1. Ce que les pièces établissent

- `index.html` et `jeu.html` embarquent chacun un SVG dans la page, à partir de la ligne 24. **Les identifiants, les classes de couleur et les 34 attributs de tracé `d` sont identiques** entre les deux pages. Les SVG complets ne sont pas identiques : les libellés visibles et accessibles diffèrent. Les extraire ne restituerait pas les SVG de travail.
- Chaque page contient exactement les **33 identifiants** de `data.js`. Seul `belier` comporte deux tracés. Aucun des huit fichiers applicatifs examinés ne référence un fichier `.svg` externe ni `regions.geojson`.
- `jeu.css` est identique, octet pour octet, à la copie précédente. La feuille `style.css` est désormais disponible. Aucune attribution cartographique explicite n'a été retrouvée dans les deux blocs SVG intégrés.

**Contrôle dans Chromium 153.0.8010.12** sur une copie temporaire des deux HTML, des deux CSS et des quatre JS, depuis le disque, sans accès au réseau ni aux trois originaux. Le navigateur a tenté de charger la feuille de police distante, bloquée pendant ce contrôle.

| Action | Observation |
|---|---|
| Cliquer séparément sur chacun des deux morceaux du Bélier | Même fiche « Bélier », deux contours de sélection pour chaque clic. |
| Cliquer sur Yamoussoukro | Fiche distincte « Yamoussoukro ». |
| Sélectionner densité, population puis couleurs de base | La légende s'affiche pour les deux premiers modes et se masque au retour. |
| Ouvrir chacun des trois modes et répondre juste au premier essai | 2 points à la première question dans les trois cas. |

Aucune exception JavaScript non interceptée sur ces parcours. Il ne s'agit pas d'une recette complète, d'un essai de PWA ni des mesures de S0-E02.

## 2. Correspondance avec une carte publique

La carte publique **Map of Côte d'Ivoire Regions and Departments with Names (FR).svg**, attribuée à **Jfblanc**, est indiquée sous **CC BY-SA 4.0** dans sa notice ; la version examinée date du 22 août 2024 [1](https://fr.wikipedia.org/wiki/Fichier:Map_of_C%C3%B4te_d'Ivoire_Regions_and_Departments_with_Names_(FR).svg).

**Résultat calculé :** 34 tracés sur 34 appariés avec le calque régional de cette carte. Sur **8 704 paires de points**, la distance moyenne est de **0,0162 unité SVG** et le plus grand écart observé de **0,0826 unité SVG au plus**, sur une largeur de 796,96 unités pour la page. Cela constitue un indice fort de géométrie commune ; ce n'est ni une identité binaire ni la preuve du chemin suivi par les originaux locaux.

**Méthode de comparaison :**

1. Prendre les 34 chemins du groupe `g3554` (« Fonds Régions 2012 ») du fichier public, en appliquant sa translation de groupe. Ne pas inclure ses autres calques. Dans les pages, prendre uniquement les chemins de `#regions .region`.
2. Aligner le premier point du chemin `path3490` sur celui d'Agnéby-Tiassa. Appliquer cette **même translation** (+24,5387 ; +26,1611734) à toutes les formes publiques, sans redimensionnement ni rotation. Associer les tracés par point de départ le plus proche, en exigeant un appariement un à un. Les 34 paires sont distinctes.
3. Lire les commandes de tracé, approcher chaque segment cubique par 16 segments et échantillonner chaque contour fermé à 256 positions de longueur relative `k/256`, avec `k` de 0 à 255. Comparer par distance euclidienne les points de même indice. Une seconde mesure à 64 segments par courbe donne les mêmes résultats à quatre décimales.
4. Les distances sont des écarts sur un échantillon, pas une borne sur chaque point du contour ; elles ne mesurent pas la précision géographique en mètres. Les coordonnées et commandes ont été réécrites. L'utilitaire local compare des empreintes et des commandes normalisées, **pas** cette proximité géométrique. Il peut donc indiquer 0/34 commandes communes entre deux fichiers dont les formes se superposent presque parfaitement.

## 3. Preuves encore utiles

1. Les empreintes des deux SVG conservés sur le poste. Une égalité avec la référence identifie une version précise du fichier, pas le processus de création du SVG sans noms.
2. L'origine du SVG sans noms : modification du premier fichier, téléchargement indépendant, autre origine ou inconnue. Si possible, préciser les transformations effectuées.
3. Pour `regions.geojson`, le lien ou le fournisseur d'origine, sa licence et sa présence éventuelle dans le dépôt diffusé. **Le fait de ne pas le charger dans l'application ne règle pas sa redistribution.**

La piste Jfblanc n'attribue pas de licence au GeoJSON. Aucune décision de publication, de changement de technologie ou de passage en phase B n'est prise.

## Annexe · Empreintes SHA-256

- `index.html` : `048da4803ffa5cb1e84eabe3a2a73b594a756b0b7c2fc59a569947c455959e92`.
- `jeu.html` : `f3e3d82c3f60f741319b171e7337daa3a7173545a51de1469d1aaf18d788000c`.
- `style.css` : `9a3d30de8353c24e797b635d2226b131973633df80618b8535b42cc55bcd0bf3`.
- `jeu.css` : `02bdece4ee3fddb30138502cfe8173e041d3f71f295e61d094895e6df9838a05`.
- SVG public avec noms : `f15f14a1321cabbb7aa000c79bad18bf508d331daa1b07147c014702fc8539ab`.
- Géométrie commune aux pages : `3782e25b446aada81f6ef841645d3c049ecaeb6d8ca3247a0a04f22999049fb1`. Pour reproduire, hacher les octets UTF-8 de `JSON.stringify` appliqué à la liste des paires `[data-id, [attributs d]]` dans l'ordre du document, sans indentation. Cette empreinte ne représente aucun des deux SVG originaux.

## Annexe · Détail des correspondances

| Zone du projet | Identifiant dans le calque public | Écart maximal échantillonné (unités SVG) |
|---|---|---:|
| `agneby-tiassa` | `path3490` | 0,02950 |
| `bafing` | `path3492` | 0,05652 |
| `bagoue` | `path3494` | 0,05896 |
| `bounkani` | `path3502` | 0,03833 |
| `belier` | `path3498` | 0,04836 |
| `belier` | `path3496` | 0,02527 |
| `bere` | `path3500` | 0,03306 |
| `cavally` | `path3504` | 0,01992 |
| `folon` | `path3506` | 0,02903 |
| `gbeke` | `path3508` | 0,05498 |
| `gbokle` | `path3510` | 0,02147 |
| `gontougo` | `path3514` | 0,04861 |
| `grands-ponts` | `path3516` | 0,03314 |
| `guemon` | `path3518` | 0,04168 |
| `goh` | `path3512` | 0,01218 |
| `hambol` | `path3520` | 0,05949 |
| `haut-sassandra` | `path3522` | 0,03975 |
| `iffou` | `path3524` | 0,07081 |
| `indenie-djuablin` | `path3526` | 0,01671 |
| `kabadougou` | `path3528` | 0,08253 |
| `loh-djiboua` | `path3530` | 0,03226 |
| `marahoue` | `path3532` | 0,02808 |
| `moronou` | `path3536` | 0,03810 |
| `me` | `path3534` | 0,08002 |
| `n-zi` | `path3538` | 0,02100 |
| `nawa` | `path3540` | 0,01562 |
| `poro` | `path3542` | 0,05143 |
| `san-pedro` | `path3544` | 0,01724 |
| `sud-comoe` | `path3546` | 0,02470 |
| `tchologo` | `path3548` | 0,08223 |
| `tonkpi` | `path3550` | 0,05944 |
| `worodougou` | `path3552` | 0,05633 |
| `abidjan` | `Abidjan (district autonome)-1` | 0,03872 |
| `yamoussoukro` | `Yamoussoukro (district autonome)-0` | 0,03403 |

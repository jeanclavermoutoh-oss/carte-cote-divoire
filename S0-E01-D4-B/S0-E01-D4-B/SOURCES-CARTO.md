# Sources cartographiques · ivoire-game

**S0-E01 · D4 validée le 12 décembre 2026 par le porteur du projet**  
Projet : **ivoire-game** · Dépôt déclaré : `carte-cote-divoire` · Registre de référence, non intégré au dépôt à ce stade.

**Décision.** La carte adaptée sera diffusée sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) avec la signature **« Adaptation cartographique : ivoire-game »**. L’original est de [Jfblanc, sur Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg). Les crédits de la carte doivent être accessibles depuis `index.html` et `jeu.html`, y compris sans réseau. Le fichier `regions.geojson` conserve sa licence distincte **CC BY 4.0**. La copie de travail locale avec noms est conservée **sans redistribution** tant que ses modifications ne sont pas documentées.

L’accord porte sur ces conditions et non sur une publication immédiate. Les mentions à reprendre figurent aux §2 et §3, les contrôles d’application au §4. Le statut du dépôt réel, les fichiers déjà diffusés et l’affichage des crédits restent à vérifier.

## 1. Inventaire des fichiers de travail

Les noms complets suivent la fiche S0-E01. Le porteur du projet a confirmé le nom de la version sans noms, sans en préciser l’extension. Il a communiqué les trois relevés ci-dessous sans transférer ses fichiers de travail. Le vérificateur local n’exporte ni les noms ni les chemins. Aucun déplacement dans `sources/` n’est présumé.

| Repère | Nom indiqué dans la fiche | Octets |
|---|---|---:|
| SVG-1 · Avec noms | `Map_of_Côte_d'Ivoire_Regions_and_Departments_with_Names_(FR).svg` | 1 251 458 |
| SVG-2 · Sans noms | `Map_of_Côte_d'Ivoire_Regions_and_Departments_without_Names_(FR).svg` | 468 160 |
| GEO · Districts | `regions.geojson` | 1 851 031 |

Pour chaque fichier, **date d’acquisition ou de création locale : inconnue — recherche en cours**. La date de contrôle et les dates de publication ne permettent pas de dater les fichiers du poste.

| Repère | Origine, auteur et licence | Modifications et usage observé |
|---|---|---|
| SVG-1 | Origine déclarée : [carte avec noms](https://commons.wikimedia.org/wiki/File:Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg) de **Jfblanc**, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). | **Travail local uniquement, hors redistribution.** Cet exemplaire diffère de l’original public vérifié. Documenter ses transformations et réexaminer la décision avant toute diffusion. L’usage d’Illustrator n’a été confirmé que pour SVG-2. |
| SVG-2 | Adaptation déclarée du fond de [Jfblanc](https://commons.wikimedia.org/wiki/File:Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg) par le porteur du projet. Original : [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Adaptation : **ivoire-game · CC BY-SA 4.0**, décision D4 validée. | Version sans noms réalisée dans Adobe Illustrator. Le relevé local retrouve les 34 signatures utilisées dans `index.html` et `jeu.html`. |
| GEO | [geoBoundaries, gbOpen CIV ADM1](https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/9469f09592ced973a3448cf66b6100b741b64c0d/releaseData/gbOpen/CIV/ADM1/geoBoundaries-CIV-ADM1-metaData.json) · World Bank Group et OCHA Côte d’Ivoire · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fr). | Nom local différent ; même contenu que la version identifiée au §2. Aucun chargement par le front examiné. |

**SHA-256 rapportés par le contrôle local**

```text
SVG-1  1d5c7c6a674449ee48ba874c20442497eb422278af4556e5f4e7e01e09312b18
SVG-2  f588140660fe833d92feb06e3001109dfc66d8399fd219d4134026496d416082
GEO    70c70589b509e477355f1ba81f73d6338d97549620c8e5b8a898483781ec88be
```

Aucun des mots-clés recherchés par `Controle-sources-carte.html` n’a été signalé dans ces trois fichiers. Ce résultat n’exclut ni l’existence d’autres métadonnées ni celle de droits.

## 2. GeoJSON · Correspondance exacte avec une édition publique

Le fichier public `geoBoundaries-CIV-ADM1.geojson` a été téléchargé et contrôlé indépendamment. Ses **1 851 031 octets** et son **SHA-256** concordent avec le relevé GEO et avec les champs `size` et `oid sha256` du pointeur Git LFS. C’est le contenu public qui a été haché, pas le petit fichier pointeur. Cela identifie le contenu sans prouver où le fichier local a été téléchargé.

| Champ | Valeur vérifiée |
|---|---|
| Produit et couche | [geoBoundaries](https://www.geoboundaries.org/) · gbOpen · CIV · ADM1 · `CIV-ADM1-83157122` |
| Territoire et millésime | Districts de Côte d’Ivoire, **2016** |
| Structure | `FeatureCollection` de 14 entités `Polygon` ; 14 identifiants `shapeID` distincts dans le fichier public |
| Sources indiquées | World Bank Group, OCHA Côte d’Ivoire |
| Licence de cette couche | [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/deed.fr) |
| Construction de l’édition | 12/12/2023, à distinguer du millésime des limites |
| Révision vérifiée | `9469f09592ced973a3448cf66b6100b741b64c0d` |

**Pièces à la même révision :** [GeoJSON complet](https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/9469f09592ced973a3448cf66b6100b741b64c0d/releaseData/gbOpen/CIV/ADM1/geoBoundaries-CIV-ADM1.geojson) · [pointeur Git LFS](https://raw.githubusercontent.com/wmgeolab/geoBoundaries/9469f09592ced973a3448cf66b6100b741b64c0d/releaseData/gbOpen/CIV/ADM1/geoBoundaries-CIV-ADM1.geojson) · [métadonnées](https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/9469f09592ced973a3448cf66b6100b741b64c0d/releaseData/gbOpen/CIV/ADM1/geoBoundaries-CIV-ADM1-metaData.json) · [consignes d’attribution](https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/9469f09592ced973a3448cf66b6100b741b64c0d/releaseData/gbOpen/CIV/ADM1/CITATION-AND-USE-geoBoundaries.txt).

**Pourquoi conserver la révision ?** Le téléchargement complet indiqué par l’[API courante](https://www.geoboundaries.org/api/current/gbOpen/CIV/ADM1/) lors du contrôle portait le même identifiant, mais mesurait 1 851 151 octets et avait une autre empreinte. Le nombre de districts et l’identifiant ne suffisent donc pas à retrouver le même fichier.

### Crédit à joindre au GeoJSON s’il est distribué, y compris avec le dépôt

> Limites des 14 districts de Côte d’Ivoire (2016) — World Bank Group et OCHA Côte d’Ivoire, via [geoBoundaries](https://www.geoboundaries.org/), gbOpen [CIV-ADM1-83157122](https://media.githubusercontent.com/media/wmgeolab/geoBoundaries/9469f09592ced973a3448cf66b6100b741b64c0d/releaseData/gbOpen/CIV/ADM1/geoBoundaries-CIV-ADM1.geojson). [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Fichier conservé sous le nom `regions.geojson` ; contenu inchangé par rapport à cette version.

Ce crédit vise **uniquement le GeoJSON** des 14 districts. Il ne décrit pas le dessin des 33 zones jouables. Si le contenu du fichier distribué change, décrire les modifications et actualiser son empreinte au lieu d’indiquer « contenu inchangé ».

## 3. SVG · De l’original public aux pages du projet

### Adresse déclarée pour la première carte

Le porteur du projet a indiqué [cette adresse de téléchargement](https://upload.wikimedia.org/wikipedia/commons/8/83/Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original) comme source de la carte avec noms. Elle correspond au lien « Fichier d’origine » de la [fiche française](https://fr.wikipedia.org/wiki/Fichier:Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg), et non à une vignette PNG.

La [notice Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg) et sa [révision consultée](https://commons.wikimedia.org/w/index.php?title=File:Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg&oldid=1243904706) identifient *Map of Côte d'Ivoire Regions and Departments with Names (FR).svg* comme une œuvre personnelle de **Jfblanc** datée du **19/05/2021**, sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr). Le fichier obtenu lors de ce contrôle correspond à l’édition du **22/08/2024**. La version que le porteur avait récupérée à l’époque n’est pas datée.

| Preuve | Octets | SHA-256, début et fin | Conclusion |
|---|---:|---|---|
| Adresse exacte fournie · HTTP 200 · `image/svg+xml` | 2 151 821 | `f15f14a1321c…fc8539ab` | Identique au [SVG sans paramètres](https://upload.wikimedia.org/wikipedia/commons/8/83/Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg) contrôlé auparavant. |
| SVG-1 · Relevé local avec noms | 1 251 458 | `1d5c7c6a6744…09312b18` | Différent du fichier public servi lors de la vérification. |
| SVG-2 · Relevé local sans noms | 468 160 | `f588140660fe…6d416082` | Différent du fichier public ; contient les signatures des 34 tracés des pages. |

Les empreintes complètes figurent au §1 et en annexe. Le SHA-1 public `ccc5a0b521b62591f4bdfc594895d15bc67490ad` concorde aussi avec la notice Commons. Le nom de l’auteur et la licence sont fournis **sur la notice** ; le contrôle des mots-clés dans le fichier seul ne suffit pas à les retrouver.

**Interprétation pour SVG-1.** La différence de 900 363 octets avec le fichier public n’invalide pas l’origine déclarée. Elle interdit en revanche de décrire la copie locale comme identique à cet original. L’utilisation d’Illustrator pour la version sans noms ne prouve pas que la version avec noms a été réenregistrée dans ce logiciel.

**Pièce de contrôle distincte :** `Preuve-D4-Wikimedia-2024-08-22.zip`. Cette archive conserve le SVG public sans changement de contenu, sa notice d’attribution, le relevé de téléchargement et les empreintes. La garder hors du dépôt et ne pas écraser les fichiers locaux avec son contenu. Les liens et empreintes de ce registre restent utilisables sans l’archive.

### Production de la version sans noms · SVG-2

**Déclaration du porteur du projet.** Il a utilisé Adobe Illustrator pour obtenir `Map_of_Côte_d'Ivoire_Regions_and_Departments_without_Names_(FR)`, la variante sans noms de la carte indiquée précédemment. L’adaptation est donc documentée comme un travail du porteur du projet sur le fond de Jfblanc, et non comme un second téléchargement à retrouver. Illustrator est l’outil, pas l’auteur de la carte.

La déclaration établit le résultat recherché : une version sans noms. Elle ne précise pas si les textes ont été supprimés ou masqués, si d’autres calques ont été modifiés, ni quel exemplaire exact a été ouvert. On ne suppose pas que le fichier `.ai` cité dans la fiche d’étape est nécessairement l’intermédiaire de cet export. Ces détails techniques ne sont pas requis pour créditer l’original.

### Différences observées entre l’original et les pages

| Élément examiné | Constat vérifié sur la copie disponible |
|---|---|
| SVG public du 22/08/2024 | Calque régional `g3554` avec 34 tracés ; calque distinct `g28568` pour les départements et groupes de noms de départements et de régions. |
| `index.html` · `#map` | 34 tracés, 33 groupes de zones, 33 éléments `<text>`. |
| `jeu.html` · `#map` | Mêmes 34 tracés et mêmes 33 groupes, aucun élément `<text>`. |

Les 33 groupes correspondent aux 31 régions et aux 2 districts autonomes de `js/data.js`. Les deux parties du Bélier relèvent de `belier` ; `yamoussoukro` reste distinct. Les pages ne contiennent pas de calque séparé de limites départementales. Ce constat sur les pages ne permet pas de déterminer à quelle étape ce calque a été écarté.

Les deux HTML, deux CSS et quatre JS examinés ne chargent aucun des trois fichiers de travail. La carte et les trois modes ont pu démarrer sans eux. **Les tracés intégrés aux pages restent à créditer même si les fichiers de travail ne sont pas diffusés.** Aucune mention explicite de Jfblanc, de Wikimedia ou de CC BY-SA n’a été repérée dans les HTML reçus.

### Comparaison des instructions de dessin

| Objet contrôlé | Signatures des pages retrouvées | Signatures du calque public `g3554` retrouvées | Nature de la preuve |
|---|---:|---:|---|
| SVG-1 · Avec noms | 0/34 | 0/34 | Relevé local transmis |
| SVG-2 · Sans noms | **34/34** | 0/34 | Relevé local transmis |
| Tracés intégrés à chaque page | 34/34 | 0/34 | Recalcul sur les HTML reçus |

Une signature représente les commandes et les nombres d’un attribut `d` après normalisation des séparateurs et de l’écriture des nombres. **34/34** signale la présence des 34 signatures de référence ; ce n’est pas une identité des fichiers entiers, une chronologie de copie ni un décompte de tous les éléments du SVG local. Un export peut réécrire les coordonnées ou les commandes sans modifier visiblement les contours. **0/34** est donc compatible avec une adaptation graphique ; il n’identifie ni le logiciel ni sa configuration.

### Ce que les formes permettent de conclure

Les 34 signatures du calque `g3554` de l’adresse fournie correspondent exactement à celles de la référence publique du vérificateur. L’[édition du 19/05/2021 à 08:28 UTC](https://upload.wikimedia.org/wikipedia/commons/archive/8/83/20240822164235%21Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg) (2 151 727 octets) a aussi été contrôlée. Ses 34 attributs `d` régionaux sont identiques à ceux de l’édition du 22/08/2024 : ils ne permettent pas de distinguer ces deux éditions. Ni SVG-1 ni SVG-2 n’a l’empreinte complète de l’une d’elles. La version du 19/05/2021 à 08:05 UTC n’a pas été hachée.

**Comparaison géométrique indépendante : pages reçues contre calque public de 2024.** Après application de la transformation du calque puis d’une seule translation commune, les 34 contours s’apparient un à un. À 256 positions par contour, soit 8 704 paires de points, l’écart moyen est de 0,0162 et le maximum observé de 0,08253 unité SVG. Il s’agit d’écarts sur un échantillon, pas d’une précision géographique en mètres. Cette forte proximité ne démontre ni le sens de la copie, ni les intermédiaires, ni les droits sur leurs contributions.

### Crédits cartographiques

**Pour l’original public non modifié** (et non pour la copie locale SVG-1 dont le contenu diffère) :

> Jfblanc, *[Map of Côte d'Ivoire Regions and Departments with Names (FR).svg](https://commons.wikimedia.org/wiki/File:Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg)*, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Version du 22 août 2024.

**Crédit validé pour les tracés des deux pages · texte de référence :**

> Carte originale : Jfblanc, *[Map of Côte d'Ivoire Regions and Departments with Names (FR).svg](https://commons.wikimedia.org/wiki/File:Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg)*, Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).  
> Adaptation cartographique : **ivoire-game**. Version sans noms réalisée dans Adobe Illustrator. Les 34 contours régionaux forment 33 zones interactives, avec les noms sur la carte et sans les noms dans le jeu. Adaptation sous [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

Le porteur a retenu **ivoire-game** comme signature publique de l’adaptation. Ce choix ne renomme pas le dépôt et ne définit pas la licence de l’ensemble du code. Si le SVG sans noms est diffusé seul, conserver l’attribution, les liens et la mention de la transformation, sans la phrase décrivant les zones interactives des pages.

La [licence de l’original](https://creativecommons.org/licenses/by-sa/4.0/deed.fr) impose, lors du partage, de créditer l’auteur, de fournir les références et le lien de licence, de signaler les modifications et de conserver les mentions applicables. En cas de partage de l’adaptation, respecter le partage dans les mêmes conditions, sous la même licence ou une licence compatible, sans restriction supplémentaire ni suggestion d’approbation par l’auteur. Compléter le crédit si d’autres fonds ou contributions sont intervenus.

## 4. Décision D4 validée · application à contrôler

**Accord explicite du porteur du projet, le 12/12/2026.** La décision répond au risque R-06 du TRD. Elle distingue les données géographiques, le fond de carte, ses adaptations et les fichiers de travail. Elle remplace, pour le traitement de SVG-1, la proposition initiale de ranger systématiquement les trois fichiers dans un même dossier suivi.

| Objet | Règle validée | Preuve d’application à obtenir |
|---|---|---|
| SVG-2 et tracés présents dans les HTML | Adaptation cartographique : **ivoire-game** · **CC BY-SA 4.0** ; attribution de l’œuvre de Jfblanc, lien, licence et indication des modifications. | Contrôler le texte et les liens du §3 sur les deux pages et avec toute copie du SVG diffusée. |
| Accès aux crédits | Crédits lisibles depuis la carte **et** le jeu sans dépendre du réseau. | Sur les ressources déjà disponibles localement, couper le réseau puis ouvrir et lire les crédits depuis chaque page. Suivre un lien externe reste facultatif et peut nécessiter Internet. |
| GEO | Conserver `regions.geojson` sous **CC BY 4.0**, indépendamment de la carte. | Vérifier son identité et le crédit du §2 partout où il est distribué ; ne pas le présenter comme la source des tracés du jeu. |
| SVG-1 local avec noms | Préserver la copie de travail. **Ne pas la redistribuer** tant que ses transformations ne sont pas documentées. | Contrôler le suivi Git, le contenu effectivement livré, les copies et les archives. Ne pas écraser ni supprimer le fichier du poste. Examiner à part les versions qui auraient déjà été publiées. |

**Séparation des statuts.** D4 est tranchée. L’application n’a pas été vérifiée sur le poste. Un fichier ignoré peut rester suivi ou se trouver dans une archive ; un retrait futur du suivi n’efface pas l’historique. Si une copie non autorisée est repérée dans le périmètre de diffusion, suspendre la nouvelle diffusion et instruire le cas avec le porteur. Aucune réécriture d’historique n’est autorisée par D4.

**Réexamen.** En cas de nouvelle source, de nouvel apport graphique, d’écart d’empreinte inexpliqué ou de demande de diffusion de SVG-1, conserver les pièces précédentes, documenter l’écart et soumettre une décision complémentaire avant le nouvel usage. L’accord D4 ne vaut ni validation technique de S0-E01, ni franchissement de G0.

## Annexe · Empreintes de contrôle recalculées

Références initiales, avant application de D4. SHA-256 sur les octets des fichiers publics et des copies reçues. Une modification future des HTML changera leur empreinte complète ; contrôler séparément les tracés et consigner la nouvelle version. Les heures des SVG publics sont en UTC. La ligne « SVG 2024 » vaut pour le lien fourni et pour le lien sans paramètres au moment du contrôle. Les lignes `#map` couvrent le bloc de `<svg id="map"` à `</svg>` inclus. La dernière ligne porte seulement sur les paires `[data-id, [attributs d]]` de `#regions`, dans l’ordre du document, sérialisées par `JSON.stringify` en UTF-8 sans indentation.

```text
GeoJSON public   70c70589b509e477355f1ba81f73d6338d97549620c8e5b8a898483781ec88be
Métadonnées      32ebd4b46d2ce76c8bae6380625e18c5a4903c4b4932fcc24b05e670b524edf3
Consignes        f6ea7572bea6036c4cdcacf8c0ca7bf09098d4e600d19546d7432533e9a290d5
SVG 2024 16:42   f15f14a1321cabbb7aa000c79bad18bf508d331daa1b07147c014702fc8539ab
SVG 2021 08:28   65adc268b40481e31daef74a736e65b15384ec88799b34f7fe575959dfc3e0fc
index.html       048da4803ffa5cb1e84eabe3a2a73b594a756b0b7c2fc59a569947c455959e92
jeu.html         f3e3d82c3f60f741319b171e7337daa3a7173545a51de1469d1aaf18d788000c
index.html #map  f48552ef3d6d89309ad9c848d9a30171282a9f99f3b97e73f5fc6c989e2ab083
jeu.html #map    e6162a59498d585878afff60047ca6c0342a0567e01537e310cf2570183bd6be
Paires communes  3782e25b446aada81f6ef841645d3c049ecaeb6d8ca3247a0a04f22999049fb1
```

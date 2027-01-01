# S0-E01 · Revue de passage A → B

**ivoire-game · 12 décembre 2026 · Hygiène du dépôt et provenance des cartes**  
**Verdict de cadrage : cohérent pour ouvrir B.** La décision D4 est validée. Les conditions de fin d’étape sont définies ; leur réalisation sur le poste n’est pas attestée.

Cette note actualise le verdict « en attente » de `Revue-S0-2026-12-12/S0-E01-A.md`. La revue initiale, son archive et le complément cartographique restent des constats historiques, inchangés. Le [registre cartographique](SOURCES-CARTO.md) fait foi pour D4.

## 1. Arbitrage et périmètre

**D4 · Validée par le porteur du projet.** Accord : « je valide la proposition D4 on peut progresser ». L’accord porte sur la proposition formulée après l’identification de la carte de Jfblanc et la déclaration de réalisation de la variante sans noms dans Adobe Illustrator.

| Objet | Décision effective |
|---|---|
| Variante sans noms et dessin intégré dans les deux pages | Créditer Jfblanc et les modifications. Signature « Adaptation cartographique : ivoire-game ». Appliquer CC BY-SA 4.0 à la carte adaptée, sans attribuer automatiquement cette licence au code. |
| `regions.geojson` | Conserver séparément les limites des 14 districts sous CC BY 4.0, avec leur crédit propre en cas de diffusion. |
| Accès aux crédits | Pouvoir les lire depuis la carte et depuis le jeu sans réseau. L’ouverture des références en ligne est facultative. |
| Exemplaire **local** avec noms (SVG-1) | Conserver le fichier de travail, sans le redistribuer tant que ses transformations ne sont pas documentées. Ce fichier diffère de l’original Wikimedia vérifié. |

Le périmètre reste limité à S0-E01 : traçabilité, règles de diffusion, hygiène du dépôt et non-régression. Aucun changement de données, de mode de jeu, de pile technique ou de nom du dépôt `carte-cote-divoire`. D1 reste ouverte. Aucune opération Git, installation, intervention sur le lab ou publication n’est autorisée par cet accord.

## 2. Contrôle des exigences

On vérifie ici que chaque besoin a un résultat observable et ne contredit pas D4. Les preuves de réalisation sont attendues sur la future version du dépôt, pas sur une maquette ni sur les seules copies reçues.

| Exigence | Besoin et résultat mesurable | Preuve disponible et écart restant |
|---|---|---|
| **A-01 · Mainteneur** | Préserver les travaux en cours et les exclusions existantes. Aucun secret, ZIP de travail, `.ai` ou SVG-1 dans la livraison. Plus de ZIP de travail ni `.ai` dans l’index final ; état Git final propre. | L’inventaire Windows, les fichiers suivis, les archives, leur visibilité et l’état initial sont inconnus. Toute redistribution de SVG-1 est exclue même s’il a été renommé. |
| **A-02 · Responsable de publication** | Pour chaque ressource : origine, droits, usage et décision de diffusion. Les deux pages rendent lisibles l’auteur, la source, les modifications et la licence sans accès réseau. | Sources et empreintes documentées ; choix D4 établi. Les HTML reçus ne comportent pas les crédits de Jfblanc. Leur ajout, le contrôle des copies diffusées et l’examen d’une éventuelle publication antérieure restent à faire. |
| **A-03 · Joueur et visiteur** | Sans serveur ni compte : lire les crédits sans quitter une partie, explorer les 33 zones, sélectionner les deux parties du Bélier comme une seule entité et Yamoussoukro séparément. Préserver les trois modes du jeu. | Le comportement de départ est vérifiable sur copie. Il ne garantit pas le comportement après modification. La lecture hors ligne est exigée dès que la page est disponible ; le téléchargement du site entier hors ligne relève de S3. |
| **A-04 · Mainteneur** | Partir d’une référence connue, isoler les changements, conserver les fichiers locaux et définir une annulation qui ne republie pas SVG-1. | Empreintes des copies disponibles ; version locale et travaux en cours à relever. Aucun fichier du dépôt réel n’a été modifié. |

### Contradictions levées pour le cadrage

1. **« Inconnue » n’est pas une permission.** La fiche S0-E01 accepte une lacune signalée ; la feuille de route exige une décision. D4 tranche l’usage de chaque ressource sans inventer une date de téléchargement ni l’historique de SVG-1.
2. **Ne pas appliquer le déplacement global de la fiche initiale.** Mettre SVG-1 dans un répertoire versionné et redistribuable contredirait D4. Une règle d’exclusion ne corrige pas le suivi antérieur. Un retrait des versions futures n’efface pas les anciennes.
3. **Distinguer un lien et une dépendance.** La notice Commons à citer se termine par `.svg`. Après ajout du crédit, compter les occurrences de `.svg` donnerait un faux positif. L’exigence est l’absence de chargement nécessaire de fichiers cartographiques externes, pas l’absence d’un lien d’attribution activable par le lecteur.
4. **Préserver le point de comparaison.** S0-E02 exige des mesures avant transformation fonctionnelle. Conserver l’état initial identifiable avant toute retouche du front ; distinguer la référence initiale de la version avec crédits. Les mesures formelles restent dans S0-E02.

## 3. Relecture des preuves sur copie

- **Intégrité :** 20/20 fichiers initiaux conformes au manifeste. Les deux HTML et les deux CSS concordent avec le complément ; `jeu.css` était déjà compté dans les 20 fichiers, soit 23 pièces distinctes au total.
- **Tracés :** pour chaque page, 33 identifiants conformes à `js/data.js`, 34 tracés dans `#regions`, mêmes paires identifiant/tracés. Seul `belier` a deux tracés. L’empreinte commune figure dans l’annexe du registre. Les trois relevés du poste restent des relevés transmis, pas des fichiers lus à distance.
- **Parcours rejoués :** Chromium 153.0.8010.12, copies locales des huit fichiers du front, sans les trois ressources de travail, réseau coupé. À 1 200 × 900, clic sur chacun des deux morceaux du Bélier puis sur Yamoussoukro, bascule densité/population/base et première réponse correcte à 2 points dans chacun des trois modes. Aucune exception JavaScript sur ces parcours par souris/clavier ; police distante bloquée. Il ne s’agit ni d’une partie complète ni d’un test des futurs crédits.
- **Contrainte observée :** dans cet environnement, police de repli, le bord droit de la barre de la carte est à environ 366 px pour des fenêtres de 320 et 360 px. Ne pas supposer de la place à droite de cette barre.
- **Invariants de référence :** 8/8 sur copie sous Linux, Node v20.20.2. Ce contrôle ne vaut ni recette du dépôt Windows, ni essai négatif sous Node 22, ni mesure de S0-E02.

## 4. Journal de passage

| Date | Événement | Effet |
|---|---|---|
| 12/12/2026 | Revue initiale A, puis complément sur les deux pages | Attente de la provenance et du traitement des ressources non justifiées. |
| 12/12/2026 | Déclaration relative à Illustrator, identification du GeoJSON et accord D4 | Arbitrage de provenance et de diffusion consigné dans `SOURCES-CARTO.md`. |
| 12/12/2026 | Relecture des critères A-01 à A-04 et des copies | **A → B cohérent** pour préparer l’architecture de S0-E01. Contrôle du dépôt et réalisation non attestés. |

**Limite du passage.** La validation explicite concerne D4. Le verdict A → B est un contrôle de cohérence du cadrage, pas une validation anticipée de l’architecture ou de la livraison. Si un fichier supplémentaire, un autre auteur ou une contrainte nouvelle change le périmètre, revenir à A pour le point concerné.

**S0-E01 reste en cours. G0 non franchie.** Restent notamment la preuve de l’hygiène et des crédits, le journal et le retour arrière, la référence de poids et temps de S0-E02 et les invariants sur le poste cible de S0-E03. Aucune VM n’est nécessaire pour cette étape.

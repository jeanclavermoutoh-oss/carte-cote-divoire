# PRD — Carte & Jeu « Où est-ce ? » (Côte d'Ivoire)

Version 0.1 — 02/12/2026 — Statut : brouillon pour validation

## 1. Vision

Faire de la géographie de la Côte d'Ivoire un jeu court, beau, rapide sur un téléphone d'entrée de gamme et une connexion limitée, qui donne envie de revenir chaque jour et de défier ses amis.

## 2. Problème

- Les données sur les 31 régions et 2 districts autonomes existent (RGPH 2021, data.gouv.ci) mais sont peu accessibles au grand public.
- Il n'existe pas, à notre connaissance, de jeu léger et sourcé sur ce sujet. **[À VÉRIFIER : étude de l'existant]**

## 3. Utilisateurs (hypothèses à valider par 10 à 15 entretiens)

| Persona | Besoin | Contrainte |
|---|---|---|
| Élève (collège/lycée) | Réviser la géographie en s'amusant | Téléphone d'entrée de gamme, forfait limité |
| Adulte curieux | Tester et enrichir sa culture | Sessions de 2 à 3 minutes |
| Enseignant | Activité de classe | Un seul appareil, vidéoprojecteur possible |

## 4. Objectifs et non-objectifs

**Objectifs (v1.x)**
- O1 — Jouer sans compte, hors ligne après la première visite.
- O2 — Au moins 5 modes de jeu fondés sur des données **sourcées**.
- O3 — Un défi quotidien partageable par WhatsApp.
- O4 — Un classement par pseudonyme (v1.2) ; connexion sociale **optionnelle** (v1.3).

**Non-objectifs**
- Pas de publicité, pas de monétisation en v1.
- Pas de contenu généré par les utilisateurs (pas de modération à porter).
- Pas d'application native.

## 5. Périmètre par version

| Version | Contenu | Dépendances |
|---|---|---|
| v1.0 (livrée) | Carte interactive + jeu 3 modes | — |
| v1.1 | Données data.gouv.ci (cacao, café, hévéa, cajou) : couches + « Plus ou moins » + « Classement » | S1, S2 |
| v1.2 | Défi du jour, séries, badges, partage, PWA | S3 |
| v1.3 | Classement serveur par pseudonyme | S4 |
| v1.4 | Connexion Google/Facebook (optionnelle), conformité, déploiement | S5 |

## 6. User stories et critères d'acceptation

Format : *Étant donné / Quand / Alors*. Chaque critère est testable.

- **US-01 Plus ou moins.** Étant donné deux régions A et B affichées, quand je choisis celle qui produit le plus de cacao en 2023, alors le jeu révèle les deux valeurs en tonnes et leur **source + année**. Si l'une des deux n'a pas de donnée 2023, la paire n'est **jamais** proposée.
- **US-02 Donnée absente ≠ zéro.** Quand une région est absente d'un jeu de données (ex. Bafing/Worodougou en 2023 pour le café-cacao), alors l'interface affiche « non recensé », jamais « 0 ».
- **US-03 Défi du jour.** Quand j'ouvre le défi du jour, alors je reçois les mêmes questions que tous les joueurs ce jour-là (jour calé sur UTC = heure d'Abidjan) et je ne peux le jouer qu'une fois.
- **US-04 Partage.** Quand je termine le défi, alors je peux partager un texte (score + grille d'emojis + lien) vers WhatsApp en un geste, sans autorisation supplémentaire.
- **US-05 Hors ligne.** Après une première visite complète, quand je coupe la connexion, alors la carte et les 3 modes d'origine fonctionnent.
- **US-06 Série.** Quand je joue deux jours consécutifs, alors ma série passe à 2 ; si je saute un jour, elle repart à 1.
- **US-07 Classement.** Quand je termine une partie, alors mon score est validé **par le serveur** (jamais pris tel quel du navigateur) et classé par score décroissant puis durée croissante.
- **US-08 Suppression.** Quand je demande la suppression de mon profil, alors mes données personnelles sont effacées et mon pseudonyme disparaît des classements.
- **US-09 Accessibilité.** Tout texte atteint un contraste ≥ 4,5:1 (3:1 pour le grand texte) ; chaque action est faisable au clavier.

## 7. Indicateurs (cibles **hypothétiques**, à recalibrer sur la bêta)

| KPI | Mesure | Cible initiale |
|---|---|---|
| Rétention J+1 / J+7 | Joueurs revenus ÷ joueurs du jour 0 | À fixer après la bêta (pas de référence sourcée) |
| Taux de partage | Partages ÷ défis terminés | À fixer après la bêta |
| Poids de première visite | Octets transférés (gzip) | **≤ 250 Ko** (mesuré aujourd'hui : ~156 Ko par page) |
| Temps de chargement 3G simulée | DevTools, cache désactivé | À mesurer en S0.E02 puis figer un budget |

## 8. Contraintes

- **Réseau et mémoire** : budget de première visite ≤ 250 Ko gzip ; pas de dépendance à un CDN d'images.
- **Licences des données** : jeu café-cacao sous Licence Ouverte 2.0 **[VÉRIFIÉ 02/12/2026 — page du jeu sur data.gouv.ci]** ; mention de la source obligatoire. Licence des autres jeux : **[À VÉRIFIER un par un]**.
- **Cartographie** : provenance et licence du SVG et du GeoJSON : **[À VÉRIFIER]** (risque R-06).
- **Données personnelles** : loi n° 2013-450 du 19 juin 2013 ; ARTCI autorité de protection **[VÉRIFIÉ 02/12/2026 — Conseil de l'Europe / DLA Piper]**.

## 9. Hors périmètre actuel

Langues kwa (Atlas, 1983) : sprint optionnel S7, soumis à autorisation pour le lexique et à vérification de chaque aire.

## 10. Risques produit

| ID | Risque | Parade |
|---|---|---|
| P1 | Personne ne revient | Défi du jour + série + partage avant tout compte |
| P2 | Données erronées ou périmées | Source + année affichées ; pas de zéro inventé |
| P3 | Triche sur le classement | Validation serveur (voir 05) |
| P4 | Contenu perçu comme politique (noms de présidents de conseil) | Champ éditable, statut « non vérifié » affiché, source citée |

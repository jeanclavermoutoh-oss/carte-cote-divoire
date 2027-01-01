# Registre de reprise · arbitrages et précautions

**12/12/2026 · Relecture des pièces fournies.** Les numéros de ligne renvoient aux copies inchangées de `dossier/`. Ce registre ne modifie aucun document source. Les constats sur les sprints futurs n'autorisent pas leur lancement.

## 1 · Arbitrages

| Repère | Statut réel | Recommandation ou question | Échéance du dossier |
|---|---|---|---|
| D1 · Front | Ouverte. Le code actuel est en JS classique ; `02-TRD.md:64–65` emploie « Décision » puis demande une validation. | Garder le site statique. Réexaminer ce choix si un besoin concret ne peut plus être satisfait simplement dans le budget de première visite. | Avant S2 |
| D2 · API | Différée. Le diagramme citant NestJS n'est pas un arbitrage. | Comparer les options sur `app`, à périmètre égal et après accord sur toute installation. | S4-E02 |
| D3 · Cluster | Ouverte. PostgreSQL est confirmé, pas le port. | Clarifier les usages autorisés de 5432/5433 et la version cible avant tout essai. Aucun accès à Neon depuis le lab. | S4-E01 |
| D4 · Cartographie | Non établie. | Distinguer identification, droits d'usage et choix de conserver, remplacer ou écarter une ressource. Ne déduire aucun droit d'un nom de fichier. | S0-E01 |
| D5 · Public | Hypothèses du PRD, pas des utilisateurs observés. | Grand public d'abord : proposition. Élèves et enseignants restent des publics à étudier. | Avant S3 |
| D6 · Ton | Ouverte. | Le vouvoiement du jeu actuel n'est pas une décision éditoriale. | À fixer avant harmonisation des textes |
| D7 · Durée | Ouverte. | Partir des heures réellement disponibles puis réviser avec les temps consignés. | À convenir |

Pour tout choix futur : noter date, décideur, preuve d'accord, conséquences, motif de réouverture et possibilité de retour arrière. Une preuve de provenance est un fait à établir, pas une préférence à voter.

## 2 · Collecte facultative et locale

**[PowerShell — racine du projet Windows, lecture uniquement]** Si les fichiers ne peuvent pas être transmis, relever les noms, tailles et empreintes. Les commandes ne déplacent pas les sources. Ne partager que les résultats utiles, sans chemins personnels, jetons ni contenu de `.env`.

```powershell
Get-ChildItem -LiteralPath . -Recurse -File |
    Where-Object { $_.Name -like 'Map_of_*_Names_(FR).svg' -or $_.Name -eq 'regions.geojson' } |
    ForEach-Object {
        [pscustomobject]@{
            Nom = $_.Name
            Octets = $_.Length
            SHA256 = (Get-FileHash -LiteralPath $_.FullName -Algorithm SHA256).Hash
        }
    } | Format-List
```

Si les noms ont changé, utiliser le chemin réel avec `Get-FileHash -LiteralPath`. Une sortie vide ne prouve pas l'absence de cartes. Une empreinte seule ne renseigne pas la licence.

**Repère public pour D4** — le fichier avec noms et ses conditions d'utilisation figurent sur la notice [1](https://fr.wikipedia.org/wiki/Fichier:Map_of_C%C3%B4te_d'Ivoire_Regions_and_Departments_with_Names_(FR).svg). La licence de cette ressource publique exige notamment crédit, lien vers la licence, indication des changements et partage des adaptations aux conditions compatibles indiquées dans la notice [1](https://fr.wikipedia.org/wiki/Fichier:Map_of_C%C3%B4te_d'Ivoire_Regions_and_Departments_with_Names_(FR).svg). Ce n'est pas une conclusion sur le jeu, son code ou l'origine de son SVG sans noms.

```text
Référence publique effectivement lue pour le calcul :
https://upload.wikimedia.org/wikipedia/commons/8/83/Map_of_C%C3%B4te_d%27Ivoire_Regions_and_Departments_with_Names_%28FR%29.svg
SHA-1 de contrôle de la notice : ccc5a0b521b62591f4bdfc594895d15bc67490ad
SHA-256 calculé : f15f14a1321cabbb7aa000c79bad18bf508d331daa1b07147c014702fc8539ab
```

**[PowerShell — dossier du lab, distinct du projet]** Le dernier état fourni est daté du 02/12/2026. Commencer par `.\llab.ps1 status`. Si `ci` tourne encore, que son arrêt est sans impact sur les autres travaux et que le responsable le confirme, l'action prévue est `.\llab.ps1 halt ci`, puis `.\llab.ps1 status`. Cible du plan : mémoire physique libre supérieure à 1 500 Mo et garde-fou OK. Aucune VM n'est requise pour cette revue. Aucune de ces commandes n'a été exécutée ici.

**[PowerShell — copie extraite, contrôle des pièces uniquement]** Depuis le dossier `dossier/` de l'archive, `node --version` puis `node --test` permettent de vérifier la copie sans installation si Node est déjà disponible. L'essai dans le projet réel avec Node 22 et le contrôle négatif de S0-E03 restent distincts.

## 3 · Écarts à traiter avant le jalon concerné

| Moment | Constat et pièce | Conséquence à examiner |
|---|---|---|
| Avant manipulation Git | La fiche S0-E01 écrit `.gitignore` avec `Set-Content` puis indique `git add -A` et un envoi distant (l. 35, 66–68). | Ne pas écraser des règles existantes ni inclure des travaux non liés. Vérifier le suivi et la visibilité du dépôt avant de publier. Un retrait de l'index ne retire rien des anciens commits. |
| S0-E03 | La fiche (l. 13) parle de « 112 départements » et de « totaux officiels ». Le test (l. 35–38, 50–56) porte sur des sommes de la compilation et l'unicité, pas les 14 sommes de référence. | Proposer « 112 lignes Geo-Ref, dont une ligne parc, pour 111 départements ». Ne pas modifier le référentiel sans décision. L'essai négatif devra préserver tout changement local. |
| Avant planification des versions | `01-PRD.md:28` annonce classement et connexion en v1.2/v1.3 ; les l. 42–43 indiquent v1.3/v1.4. | Un seul calendrier à faire approuver. Ne pas confondre le mode de jeu « Classement » et le classement des joueurs en ligne. |
| Avant recette du jeu | `jeu.js:83,92,111–119,170` : une transition différée peut subsister quand on quitte une partie. | Hypothèse à reproduire : quitter pendant le retour visuel, avec et sans relance immédiate. Aucun test navigateur effectué ici. |
| Avant S3 | `01-PRD.md:51` promet un seul défi par jour. Le profil local n'identifie pas une personne sur tous ses appareils. | Préciser si la limite vise le navigateur, l'appareil ou le compte ; distinguer défi libre et soumission classée. |
| Avant tout essai SQL | `05-BACKEND-SCHEMA.md:16` contredit la note initiale au sujet de `BEGIN`. L'exemple de suppression l. 148 contient une mise à jour sans filtre de joueur. | **Ne pas exécuter ces extraits.** L'essai à blanc doit être intégralement encadré par une transaction annulée. La suppression doit être limitée au profil visé et vérifiée séparément. |
| S4 · données | `data.js:457,469` : le district parent des deux entités autonomes est nul. `05-BACKEND-SCHEMA.md:26` exige un district non nul. | Clarifier la signification du champ avant le premier import. |
| S4 · score | `02-TRD.md:91–92` prévoit une comparaison des réponses. `05-BACKEND-SCHEMA.md:161,176` ne transmet que l'index, les erreurs et un temps. | Ces trois champs permettent de recalculer des points déclarés, pas de vérifier les choix du joueur. La promesse de validation serveur n'est pas démontrée. |

Aucune correction de code, de données, de contrat, de SQL ou de calendrier n'a été effectuée dans ce dossier de revue.

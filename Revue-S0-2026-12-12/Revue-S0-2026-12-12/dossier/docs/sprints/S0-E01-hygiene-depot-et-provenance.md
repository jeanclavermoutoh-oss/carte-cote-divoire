# S0-E01 — Hygiène du dépôt et provenance des sources

> Durée estimée : 2–3 h · Porte : G0 · Mise à jour : 02/12/2026

## Objectif
Un dépôt qui ne contient que ce qui doit y être, et **une traçabilité écrite de l'origine et de la licence** du SVG et du GeoJSON (risque R-06).

## Prérequis
- [ ] Dépôt Git initialisé (fait : commit `bdbc54b`, poussé sur `main`).
- [ ] Console **PowerShell** ouverte dans `D:\dev\personal\carte-cote-divoire`.

## Pourquoi
Votre premier commit a inclus un `files.zip`, un `.ai` et une dizaine de SVG de travail (≈ 2,7 Mo poussés). Ce n'est pas grave, mais chaque octet commis **reste dans l'historique** : mieux vaut cesser d'ajouter du bruit maintenant. Surtout, le projet **republie** des cartes dont nous ne connaissons pas la licence : sans trace écrite, impossible de les attribuer correctement. Je ne sais pas d'où vient votre SVG ; je ne le suppose pas.

## Pas-à-pas
1. **[PowerShell]** Voir où l'on en est :
   ```powershell
   git status --short
   git ls-files | Measure-Object
   git count-objects -vH
   ```
2. **[PowerShell]** Compter le contenu des dossiers non suivis (sans rien supprimer) :
   ```powershell
   Get-ChildItem -Directory | ForEach-Object { '{0} : {1} fichiers' -f $_.Name, (Get-ChildItem $_.FullName -Recurse -File | Measure-Object).Count }
   ```
3. **[PowerShell]** Créer `.gitignore`. **Encodage `ascii` obligatoire** : Windows PowerShell 5.1 (déduit du format de vos messages d'erreur ; confirmez avec `$PSVersionTable.PSVersion`) écrit un BOM avec `utf8`, et Git peut mal lire la première ligne.
   ```powershell
   @'
   *.zip
   *.ai
   zipfiles/
   backup/
   node_modules/
   .env
   '@ | Set-Content -Path .gitignore -Encoding ascii
   ```
   Le terminateur `'@` doit être **seul en début de ligne** (retirez toute indentation lors du collage).
4. **[PowerShell]** Retirer du suivi (pas du disque) ce qui est désormais ignoré :
   ```powershell
   git ls-files | Select-String '\.zip$|\.ai$'
   git rm --cached <fichier trouvé>      # un par un, selon la sortie ci-dessus
   ```
5. **[PowerShell]** Ranger les sources cartographiques :
   ```powershell
   New-Item -ItemType Directory -Force sources | Out-Null
   git mv regions.geojson sources/
   git mv "Map_of_Côte_d'Ivoire_Regions_and_Departments_with_Names_(FR).svg" sources/
   git mv "Map_of_Côte_d'Ivoire_Regions_and_Departments_without_Names_(FR).svg" sources/
   Select-String -Path index.html, jeu.html -Pattern 'regions\.geojson|\.svg' | Measure-Object
   ```
   Le dernier compte doit être **0** (les pages embarquent le SVG, elles ne le chargent pas).
6. **[PowerShell]** Documenter la provenance : créer `SOURCES-CARTO.md` avec ce gabarit et **le remplir avec des faits** :
   ```powershell
   @'
   # Sources cartographiques

   | Fichier | Origine (URL) | Auteur | Licence | Date de téléchargement | Modifications |
   |---|---|---|---|---|---|
   | sources/…with_Names….svg | À REMPLIR | À REMPLIR | À REMPLIR | À REMPLIR | Aucune |
   | sources/…without_Names….svg | À REMPLIR | À REMPLIR | À REMPLIR | À REMPLIR | Régions fusionnées/renommées dans index.html et jeu.html |
   | sources/regions.geojson | À REMPLIR | À REMPLIR | À REMPLIR | À REMPLIR | Aucune (non utilisé par l'application) |
   '@ | Set-Content -Path SOURCES-CARTO.md -Encoding utf8
   ```
7. **[PowerShell]** Commit :
   ```powershell
   git add -A
   git commit -m "S0-E01 : .gitignore, sources/ et provenance"
   git push
   ```

## Vérification
- [ ] `git status --short` : aucune sortie.
- [ ] `git ls-files | Select-String '\.zip$|\.ai$'` : aucune ligne.
- [ ] `SOURCES-CARTO.md` ne contient plus « À REMPLIR » **ou** chaque inconnue est écrite « inconnue — recherche en cours » (une inconnue assumée vaut mieux qu'une licence inventée).
- [ ] Ouvrir `index.html` et `jeu.html` : la carte s'affiche toujours.

## Pièges
- `git mv` avec accents et apostrophes : toujours entre **guillemets doubles**.
- Ne **pas** réécrire l'historique (`filter-repo`, `push --force`) pour 2,7 Mo : risque supérieur au gain.
- Si le SVG vient d'un site avec licence « partage à l'identique », l'obligation s'étend peut-être à vos modifications : à noter dans le tableau.

## Retour arrière
`git revert HEAD` (le commit est déjà poussé : on n'utilise pas `reset --hard`).

## Journal
| Date | Fait | Mesuré | Appris |
|---|---|---|---|
| | | | |

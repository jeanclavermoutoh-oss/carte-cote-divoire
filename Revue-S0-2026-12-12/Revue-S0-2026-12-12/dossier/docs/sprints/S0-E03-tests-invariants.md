# S0-E03 — Filet de sécurité : tests d'invariants

> Durée estimée : 1 h · Porte : G0 · Mise à jour : 02/12/2026

## Objectif
Un test automatique, **sans aucune installation**, qui échoue si une donnée du jeu devient incohérente.

## Prérequis
- [ ] Node ≥ 22 (votre poste : v22.11.0 ✔).
- [ ] Fichier `tests/data.invariants.test.mjs` copié dans le projet (livré, **8 tests / 8 réussis lors de ma vérification**).

## Pourquoi
Les 33 entités ont été agrégées à partir de 112 départements, puis contrôlées contre les totaux officiels. Ce contrôle a été fait **une fois, à la main**. Un test le rend **rejouable** : si un chiffre est modifié par erreur, on le voit en une seconde. Node 22 embarque son propre lanceur de tests (`node:test`) : pas de `npm install`, donc pas de porte à franchir (règle n°4).

## Pas-à-pas
1. **[PowerShell]** Depuis la racine du projet :
   ```powershell
   node --test
   ```
   (Sans argument : Node découvre les fichiers `*.test.mjs`. Passer un **dossier** en argument échoue avec `MODULE_NOT_FOUND` — constaté ; un motif entre guillemets, `node --test "tests/*.test.mjs"`, fonctionne aussi.)
2. Lire la sortie : 8 lignes `ok`, `# pass 8`, `# fail 0`.
3. **Casser volontairement** pour voir le test échouer : dans `js/data.js`, changer une population de 1, relancer, constater l'échec (`29389151 !== 29389150`), **puis annuler la modification** (`git checkout js/data.js`).
4. Commit :
   ```powershell
   git add tests
   git commit -m "S0-E03 : tests d'invariants des données"
   ```

## Vérification
- [ ] `# pass 8` et `# fail 0` sur **votre** poste (je l'ai exécuté sous Node 22.23 ; le vôtre est 22.11).
- [ ] L'échec volontaire de l'étape 3 est bien détecté.
- [ ] Le test n'a créé aucun fichier.

## Pièges
- Un test qui ne peut jamais échouer ne vaut rien : l'étape 3 est obligatoire.
- Le test « 19 présidents recoupés / 14 non vérifiés » **doit être mis à jour** quand vous éditerez `js/presidents.js` : c'est voulu, il force à constater le changement.

## Retour arrière
Supprimer `tests/`. Aucune donnée n'est touchée.

## Journal
| Date | Fait | Mesuré | Appris |
|---|---|---|---|
| | | | |

# Feuille de route développeur — Sprints

Version 0.1 — 02/12/2026
Les estimations sont des **hypothèses initiales** (heures de travail), à recalibrer après S1 avec le temps réellement passé. Durée d'un sprint : à fixer selon votre disponibilité (D7).

## Conventions

- Chaque étape a sa fiche dans `sprints/` : `S{n}-E{nn}-titre.md`.
- Blocs de commandes étiquetés **[PowerShell]** ou **[bash — VM app]** (règle du lab n°1).
- `🛑 PORTE` = demander votre accord avant d'installer ou de créer un service.
- Fin d'étape : mettre à jour le **Journal** de la fiche, puis `node --test`, puis commit.
- Fin de sprint : `git tag sN-fin`.

## Vue d'ensemble

| Sprint | Objectif | Étapes | Estim. | Porte |
|---|---|---|---|---|
| **S0** Fondations | Dépôt sain, mesures, filet de tests | E01 hygiène + provenance · E02 baseline · E03 invariants | 4–6 h | G0 |
| **S1** Données ouvertes | Jeux data.gouv.ci figés, sourcés, rattachés aux 33 entités | E01 reconnaissance · E02 téléchargement · E03 noms · E04 qualité · E05 intégration | 12–16 h | G1 |
| **S2** Modes & couches | Couches carte, « Plus ou moins », « Classement », correctifs d'accessibilité | E01 décision scripts · E02 jetons+couches · E03 Plus/Moins · E04 Classement · E05 faits · E06 recette | 18–24 h | G2 |
| **S3** Engagement sans serveur | Défi du jour, séries, badges, partage, PWA | E01 défi · E02 séries/badges · E03 partage · E04 PWA · E05 recette | 14–18 h | G3 |
| **S4** Backend en lab | API + PostgreSQL + classement validé serveur | E01 base · E02 squelettes + mesure · E03 migrations · E04 joueurs · E05 parties · E06 classements · E07 front · E08 recette | 26–34 h | G4 |
| **S5** Déploiement & identité | Neon, Render, statique, OAuth, conformité | E01 Neon · E02 Render · E03 statique · E04 Google · E05 Facebook · E06 conformité · E07 observabilité | 24–32 h | G5 |
| **S6** Bêta | Mesurer, corriger | E01 recrutement · E02 instrumentation · E03 analyse · E04 itération | variable | G6 |
| **S7** (option) | Langues kwa | E01 autorisation + aires vérifiées · E02 jeu langue↔aire | 14–20 h | — |

## Détail des sprints

### S0 — Fondations (fiches rédigées)
- **E01** Ajouter `.gitignore` (zip, `.ai`, sauvegardes), ranger les sources dans `sources/`, créer `SOURCES-CARTO.md` (provenance et licence du SVG/GeoJSON). **Fin** : `git status` propre ; D4 tranchée.
- **E02** Mesurer poids brut/gzip et temps de chargement, consigner dans `docs/journal/baseline.md`. **Fin** : tableau rempli et daté.
- **E03** `tests/data.invariants.test.mjs` **(livré, 8/8 verts)**. **Fin** : `node --test` vert sur votre poste.

### S1 — Données ouvertes (E01 détaillée ; E02–E05 provisoires, dépendent du rapport de E01)
- **E01** Script **lecture seule** `scripts/recon-datagouv.mjs` : liste les jeux candidats, leurs licences, colonnes, nombre de lignes, et teste les points d'accès. **Fin** : rapport `docs/journal/recon-datagouv.md`.
- **E02** `scripts/fetch-datagouv.mjs` : télécharge, calcule SHA-256, écrit `data/*.json` + `data/SOURCES.json`.
- **E03** `data/aliases.json` + rapport d'écarts : 100 % des noms résolus ou signalés.
- **E04** Tests : absent ≠ 0 ; sommes plausibles ; unités ; années.
- **E05** `js/datasets.js` (`window.DATASETS`) chargé par la carte et le jeu ; mention de source dans l'interface.

### S2 — Modes & couches
Corrige d'abord la **dette de contraste** (04 §2.2), puis ajoute les couches (sélecteur existant), « Plus ou moins » (paires **sans valeur manquante**), « Classement » (ordonner 4 régions), et un fait « à retenir » sourcé après chaque réponse. **Recette** manuelle signée.

### S3 — Engagement sans serveur
Défi du jour déterministe (graine = date UTC), séries et badges en `localStorage`, texte de partage WhatsApp (lien `https://wa.me/?text=` — **[À VÉRIFIER]** la forme exacte de l'URL à l'étape), service worker. **Contrainte** : un service worker exige HTTPS ou `localhost` **[À VÉRIFIER]** → test via un petit serveur local.

### S4 — Backend en lab
Voir 05. **Étapes sensibles** : E01 (création du schéma = 🛑 PORTE), E02 (`npm install` = 🛑 PORTE ; mesure RAM pour ADR-004), E05 (validation serveur du score).

### S5 — Déploiement & identité
Neon (schéma `carte_ci`), Render, hébergement statique, Google puis Facebook, conformité (ARTCI, confidentialité, suppression), observabilité minimale.

### S6 — Bêta, S7 — Langues kwa
Voir 06 §7 et PRD §9. S7 exige l'autorisation de l'ayant droit pour tout lexique.

## Définition de « terminé » (toute étape)

- [ ] Critère mesurable de la fiche atteint (chiffres consignés)
- [ ] `node --test` vert
- [ ] Aucun secret dans le dépôt
- [ ] Journal de la fiche rempli
- [ ] Retour arrière décrit et testable
- [ ] Commit avec message clair

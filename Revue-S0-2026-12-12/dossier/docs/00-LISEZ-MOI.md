# Carte & Jeu de Côte d'Ivoire — Dossier technique

> Dossier rédigé le 02/12/2026. Chaque affirmation externe porte un statut :
> **[VÉRIFIÉ jj/mm/aaaa — source]** ou **[À VÉRIFIER]**. Ce qui n'est pas sourcé n'est pas affirmé.

## 1. Verdict de faisabilité (la réponse courte)

**Oui, avec un périmètre découpé.**

| Périmètre | Faisable dans le lab ? | Pourquoi |
|---|---|---|
| S0–S3 : données ouvertes, nouveaux modes, défi du jour, badges, partage, PWA | **Oui, sans aucune VM** | Fichiers statiques ; Node 22 déjà sur le poste (v22.11.0). |
| S4 : API + PostgreSQL + classement | **Oui** (`db` + `app`, `ansible` pour `llab`) | 3 840 Mo alloués ; `app` a Node v22.23.4 et Python 3.12.3 (constaté le 02/12). |
| S5 : déploiement, connexion Facebook/Google | **Non reproductible en local** | Meta exige HTTPS (sauf `localhost` en mode développement). |
| S6 : bêta avec vrais joueurs | **Hors lab** | Le lab ne simule ni le trafic ni la latence réels. |

**Trois réserves honnêtes**

1. **La RAM de l'hôte est le vrai goulot, pas le budget de 8 Go de VMs.** Au dernier `statut` : 1 209 Mo libres sur 16 052 Mo, garde-fou KO (< 1,5 Go). `ci` (2 048 Mo) tourne alors que Jenkins n'est pas opérationnel : l'éteindre est la première action (`.\llab.ps1 halt ci`).
2. **Un écart avec votre stack déclarée** : je recommande de ne pas utiliser Next.js pour ce produit (voir ADR-001 du TRD). À vous de trancher.
3. **Ce que je n'ai pas pu tester ici** : le schéma SQL (pas de PostgreSQL dans mon environnement) et l'API de data.gouv.ci (pas de réseau sortant dans mon bac à sable). Ces deux points sont des étapes de vérification explicites (S1.E01, S4.E01).

## 2. Les documents

| Fichier | Public | Contenu |
|---|---|---|
| `01-PRD.md` | Produit / CTIO | Vision, personas (hypothèses), user stories, critères d'acceptation, KPIs |
| `02-TRD.md` | CTIO | Architecture, 10 ADR, faits vérifiés, sécurité, conformité, risques |
| `03-APPFLOW.md` | Tous | Parcours et séquences (Mermaid, validés au rendu) |
| `04-UX-UI-DESIGN.md` | Dév. / design | Principes, jetons de design, écrans, accessibilité (contrastes mesurés) |
| `05-BACKEND-SCHEMA.md` | Dév. back | Schéma PostgreSQL, contrat d'API, validation anti-triche |
| `06-PLAN-IMPLEMENTATION-CTIO.md` | CTIO | Phases, budget RAM, registre des risques, portes de décision |
| `07-ROADMAP-SPRINTS-DEV.md` | Développeur | Sprints, étapes, estimations, critères de fin |
| `sprints/` | Développeur | Une fiche `.md` par étape : **S0 (3) et S1-E01 complètes** ; S1-E02 à E05 en spécification provisoire ; la suite s'écrit au fil de l'eau |
| `../tests/data.invariants.test.mjs` | Développeur | 8 tests d'invariants (**exécutés, 8/8 verts**) — `node --test` |
| `../scripts/serve.mjs` | Développeur | Serveur local gzip, sans dépendance (testé : gzip actif) |
| `../scripts/recon-datagouv.mjs` | Développeur | Reconnaissance lecture seule (testée **contre un faux serveur seulement**) |

## 3. Méthode : ce que j'emprunte à Nebra et à Carmack

Je ne prétends pas imiter deux personnes ; je m'en tiens à des principes précis.

- **Pédagogie (esprit Nebra)** : le *pourquoi* avant le *comment* ; un concept à la fois ; chaque étape se lit seule.
- **Rigueur d'ingénieur (esprit Carmack)** : mesurer avant d'optimiser ; la solution la plus simple qui marche ; un journal d'étape (`.plan`) ; chaque changement a un test et un retour arrière.

Chaque fiche d'étape suit le même plan : **Objectif → Prérequis → Pourquoi → Pas-à-pas → Vérification mesurable → Pièges → Retour arrière → Journal**.

## 4. Règles du lab (rappel opposable)

1. Jamais de bash dans PowerShell, ni l'inverse. Chaque bloc de commandes est étiqueté **[PowerShell]** ou **[bash — VM app]**.
2. Un seul `vagrant up` à la fois, avec un nom de VM. `vagrant provision db` est interdit.
3. `systemctl` toujours avec `sudo`.
4. **Demander avant d'installer** un site, un CMS ou un service : chaque étape concernée porte une ligne `🛑 PORTE`.
5. Le code ne parle jamais à un hôte Neon depuis le lab (voir ADR-009 pour le cluster cible).
6. `app` et `web` n'ont aucune application déployée ; Jenkins/SonarQube/CI ne sont pas opérationnels : **aucun code ni script ne les suppose**. Les tests se lancent à la main.

## 5. À propos de « cat EOF »

`cat <<'EOF'` est une syntaxe **bash** : interdite dans PowerShell (règle 1). Deux voies :

- **Recommandée** : les fichiers `.md` sont livrés prêts ; vous les copiez dans `D:\dev\personal\carte-cote-divoire\docs\`. Zéro saisie, zéro risque d'échappement.
- **Pour créer vos propres fiches** : here-string PowerShell (modèle dans `sprints/_MODELE-ETAPE.md`).
  Le terminateur `'@` doit être **seul en début de ligne**.

## 6. Décisions ouvertes (à trancher par vous)

| ID | Question | Ma recommandation | Porte |
|---|---|---|---|
| D1 | Next.js ou front statique ? | Statique (ADR-001) | Avant S2 |
| D2 | NestJS+Drizzle ou FastAPI ? | Mesurer les deux squelettes sur `app` (ADR-004) | S4.E02 |
| D3 | Cluster de dev : 5432 ou 5433 ? | 5432 (règle du lab), migration rejouée sur 5433 pour la parité (ADR-009) | S4.E01 |
| D4 | Provenance et licence du SVG / GeoJSON ? | À documenter (risque R-06) | S0.E01 |
| D5 | Public : grand public ou élèves ? | Grand public d'abord | Avant S3 |

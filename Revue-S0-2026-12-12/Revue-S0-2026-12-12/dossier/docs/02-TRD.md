# TRD — Spécification technique (CTIO)

Version 0.1 — 02/12/2026 — Statut : brouillon pour décision

## 1. État de départ (mesuré)

| Élément | Valeur | Origine |
|---|---|---|
| Pages | `index.html` (carte), `jeu.html` (jeu) ; SVG intégré, aucun appel réseau applicatif | Fichiers livrés |
| Poids, 1ʳᵉ visite | index ≈ 490 Ko brut / **155 Ko gzip** ; jeu ≈ 489 Ko / **156 Ko gzip** | Mesuré le 02/12/2026 |
| Données | 33 entités ; RGPH 2021 agrégé ; total 29 389 150 hab. contrôlé | Contrôle de somme (S0.E03) |
| Hôte | Windows 11 Home, 16 Go ; **1 209 Mo libres** au dernier `statut` | Sortie `llab.ps1 status` |
| Hôte, outils | Node v22.11.0 ; Python absent | Sortie du poste |
| VM `app` | Ubuntu 24.04, Node v22.23.4, Python 3.12.3 ; atteint data.gouv.ci (HEAD → 200) | Sortie du 02/12/2026 |

## 2. Faits externes vérifiés

| Fait | Statut | Source |
|---|---|---|
| Un service **gratuit** Render s'endort après 15 min d'inactivité ; réveil ≈ 1 min | **[VÉRIFIÉ 02/12/2026]** | render.com/free ; render.com/docs/free |
| Système de fichiers Render gratuit **éphémère** (SQLite local perdu au redéploiement, au redémarrage **et** à l'endormissement) | **[VÉRIFIÉ 02/12/2026]** | render.com/free |
| Postgres gratuit de Render **expire après 30 jours** | **[VÉRIFIÉ 02/12/2026]** | render.com/free |
| Neon gratuit : 100 projets ; **1 Go/projet** (20 Go au total) ; 100 CU-h/projet/mois ; mise en veille après 5 min (non désactivable) ; 5 Go de transfert/projet ; au-delà du stockage, les écritures **échouent** (pas de facturation) | **[VÉRIFIÉ 02/12/2026]** | neon.com/faqs/free-plan-limits-and-quotas (màj 03/11/2026) |
| Upstash Redis gratuit : 256 Mo ; **500 000 commandes/mois** ; 10 Go de bande passante ; 1 base par compte gratuit | **[VÉRIFIÉ 02/12/2026]** | upstash.com/pricing/redis ; docs/redis/overall/billing |
| Facebook Login : redirections **HTTPS** exigées ; HTTP autorisé pour `localhost` **uniquement en mode développement** ; URI de redirection à **correspondance exacte** | **[VÉRIFIÉ 02/12/2026]** sur textes Meta de 2017–2018 ; **[À re-vérifier]** sur la doc actuelle avant S5 | developers.facebook.com (blog 2018-06-08 ; docs/facebook-login/security) |
| Loi n° 2013-450 du 19/06/2013 ; ARTCI autorité de protection ; **art. 5 : traitement soumis à déclaration préalable** ; transfert vers pays sans protection adéquate interdit | **[VÉRIFIÉ 02/12/2026]** (sources secondaires) ; texte officiel à relire | coe.int/octopus ; dlapiperdataprotection.com ; osiris.sn |
| data.gouv.ci : 34 jeux ; café-cacao sous Licence Ouverte 2.0 ; Bafing et Worodougou absents en 2023 | **[VÉRIFIÉ 02/12/2026]** | data.gouv.ci |
| Le portail s'appuie sur *Data Fair* ; l'instance de La Poste sert son OpenAPI sous `/data-fair/api/v1/api-docs.json` | Générique **[VÉRIFIÉ]** ; **pour data.gouv.ci : [À VÉRIFIER]** (S1.E01) | dépôt api-evangelist (La Poste) |
| Version PostgreSQL par défaut chez Neon | **[JE NE SAIS PAS]** — à lire dans la console Neon | — |
| RAM d'un service Render gratuit | **[À VÉRIFIER]** (seule une source tierce non officielle donne 512 Mo) | — |
| Conditions d'usage de l'hébergement statique (Vercel Hobby, GitHub Pages) | **[À VÉRIFIER]** avant S5 | — |

## 3. Architecture cible

```mermaid
flowchart LR
  subgraph Client["Navigateur (statique, hors ligne)"]
    UI["index.html / jeu.html"]
    SW["Service Worker (S3)"]
    LS["localStorage : séries, badges, record"]
  end
  subgraph Static["Hébergement statique"]
    F["HTML + JS + data/*.json"]
  end
  subgraph API["API (S4)"]
    N["NestJS + Drizzle"]
  end
  PG[("PostgreSQL : Neon (prod) / db:5432 (lab)")]
  R[("Redis optionnel")]
  DG["data.gouv.ci (build seulement)"]
  UI --> F
  UI -.->|"si en ligne"| N
  N --> PG
  N -.->|"si mesuré nécessaire"| R
  DG -->|"script de build, jamais au runtime"| F
```

**Principe directeur :** *le jeu fonctionne sans serveur ; le serveur ajoute le classement, il ne devient jamais un prérequis.*

## 4. Décisions d'architecture (ADR)

### ADR-001 — Front statique en JS « vanilla » (pas Next.js)
- **Contexte.** Pages de 156 Ko gzip, aucune donnée dynamique rendue côté serveur, contrainte de bande passante.
- **Décision.** Rester statique. Revoir si un besoin de SEO par page apparaît (ex. fiches régions indexables).
- **Conséquence.** Écart avec la stack déclarée (Next.js) : **à valider par le CTIO (D1)**.
- **Alternative.** Next.js en export statique : possible, mais ajoute un build, ~des dépendances et de la RAM sans bénéfice mesuré.

### ADR-002 — Données ouvertes figées au build
- **Décision.** Un script télécharge les jeux, les valide, écrit `data/*.json` + `data/SOURCES.json` (URL, licence, date, hachage SHA-256, nombre de lignes). Aucun appel à data.gouv.ci au runtime.
- **Pourquoi.** Hors ligne, fiabilité, CORS inconnu, licence et date affichables, résultats reproductibles.
- **Outillage.** Node ≥ 22 sans dépendance npm : `fetch`, `node:test`, `node:crypto` intégrés. Rien à installer (règle 4).

### ADR-003 — PostgreSQL, pas SQLite
- **Contexte.** Render gratuit : disque éphémère, y compris à l'endormissement **[VÉRIFIÉ]** ; Postgres gratuit de Render expire à 30 jours **[VÉRIFIÉ]**.
- **Décision.** PostgreSQL : Neon en production (schéma `carte_ci`), `db` dans le lab.
- **Conséquence.** SQLite n'est retenu nulle part, même en dev : pas de divergence de dialecte.

### ADR-004 — Backend : NestJS + Drizzle **ou** FastAPI — *décision différée et mesurée*
- **Recommandation par défaut.** NestJS + Drizzle : un seul langage (TypeScript) avec le front, cohérent avec la stack déclarée.
- **Porte.** En S4.E02, on construit deux squelettes « health + 1 route » et on mesure la RAM résidente sur `app` (768 Mo). Critère : RSS ≤ 250 Mo au repos. Sinon FastAPI.
- **Note.** Drizzle est un ORM TypeScript ; FastAPI s'associe à SQLAlchemy, pas à Drizzle.

### ADR-005 — Redis optionnel, non requis en v1
- **Contexte.** Upstash gratuit : 500 000 commandes/mois **[VÉRIFIÉ]** soit ~16 600/jour ; un classement mal conçu les consomme vite.
- **Décision.** Le classement passe par PostgreSQL (index partiel, voir 05). Redis n'est ajouté que si une **mesure** de latence l'exige.

### ADR-006 — Identité : pseudonyme d'abord, OAuth ensuite et optionnel
- **Décision.** v1.3 : jeton de session opaque lié à un pseudonyme, aucune donnée personnelle. v1.4 : Google/Facebook en option.
- **Contrainte.** Facebook : HTTPS obligatoire **[VÉRIFIÉ]** → impossible en `192.168.56.x` ; test via redirection de port vers `localhost` en mode développement, ou sur un environnement HTTPS.

### ADR-007 — Anti-triche : le serveur recalcule
- **Décision.** Le client envoie ses réponses ; le serveur recompare à ses cibles, recalcule le score, contrôle les durées. Aucun score fourni par le client n'est cru.
- **Limite assumée.** Un joueur peut toujours utiliser un second écran : risque résiduel accepté (jeu non monétisé).

### ADR-008 — Scripts classiques tant qu'il n'y a pas de serveur de dev
- **Contexte.** Le projet s'ouvre en double-cliquant `index.html`. À ma connaissance, Chrome bloque les modules ES chargés depuis `file://` (**[À VÉRIFIER en S2.E01]**).
- **Décision.** Garder des scripts classiques (IIFE) jusqu'à S4 ; réévaluer avec un serveur de dev.

### ADR-009 — Cluster de développement PostgreSQL — **OUVERTE (D3)**
- **Règle du lab.** Le code se connecte à `192.168.56.11:5432` ou `:5434`, jamais à Neon. Le `5433` est le cluster « parité Neon ».
- **Proposition.** Développer sur **5432** (base `carte_ci_dev`, schéma `carte_ci`) ; **rejouer les migrations sur 5433** (PG 16) pour vérifier la parité avec Neon. 5434 reste réservé aux copies de Neon.
- **À confirmer.** La version PostgreSQL de Neon **[JE NE SAIS PAS]** ; PG 18 en 5432 peut diverger de la production.

### ADR-010 — Jour de défi calé sur UTC
- **Décision.** Le « jour » commence à 00:00 UTC. La Côte d'Ivoire est à UTC+0 sans changement d'heure (connaissance générale, non sourcée ici) : la date de jeu = la date locale.

## 5. Sécurité (OWASP, proportionnée)

| Menace | Mesure |
|---|---|
| Injection | Requêtes paramétrées (Drizzle) ; validation d'entrée (schémas) |
| Falsification de score | ADR-007 |
| Force brute / abus | Limitation de débit par IP et par jeton (valeurs à calibrer) |
| XSS | Aucun HTML utilisateur ; échappement systématique ; CSP stricte |
| Vol de jeton | Jeton opaque, stocké haché (SHA-256) côté serveur ; durée de vie limitée ; révocation |
| CORS | Liste blanche d'origines |
| Secrets | Variables d'environnement ; `.env` hors dépôt |
| Énumération de pseudonymes | Message d'erreur uniforme ; limitation de débit |

## 6. Conformité

- **Loi 2013-450** : traitement de données personnelles soumis à déclaration préalable auprès de l'ARTCI (art. 5) **[VÉRIFIÉ, sources secondaires]**. Un pseudonyme + adresse IP constitue-t-il un traitement déclarable ? **[JE NE SAIS PAS]** → question à poser à l'ARTCI ou à un juriste avant S5.
- **Transferts hors pays** : la loi interdit le transfert vers un pays sans protection adéquate (source secondaire). Neon, Render et Vercel hébergent hors de Côte d'Ivoire : **avis juridique requis avant S5**.
- **Minimisation** : en v1.3, aucune adresse e-mail, aucun nom réel, aucune date de naissance.
- **Droits** : suppression de profil (US-08) ; politique de confidentialité en français clair.
- **Licences** : mention « Source : … / Licence Ouverte 2.0 / date de mise à jour » dans l'interface ; licence du SVG et du GeoJSON à établir (R-06).

## 7. Qualité sans CI

Jenkins et SonarQube ne sont pas opérationnels : **aucune étape ne les suppose**.
- Tests : `node --test` (intégré à Node 22), lancés à la main avant chaque commit.
- Contrôle : liste de vérification manuelle par étape (dans la fiche) ; mesure de poids ; revue de contraste.

## 8. Environnements

| | Lab | Production |
|---|---|---|
| Front | fichiers locaux / `web` si besoin | Hébergement statique |
| API | `app` (VM, 768 Mo) | Render |
| Base | `db:5432`, base `carte_ci_dev`, schéma `carte_ci` | Neon, schéma `carte_ci` (un schéma par projet) |
| Cache | Redis de `db` (optionnel) | Upstash (optionnel) |
| HTTPS / OAuth | Non reproductible | Oui |

## 9. Registre des risques techniques

| ID | Risque | P | I | Parade | Porte |
|---|---|---|---|---|---|
| R-01 | RAM hôte insuffisante (1 209 Mo libres) | Élevée | Élevé | Éteindre `ci` ; ≤ 5 VMs ; mesurer avec `memoire` | Avant tout `up` |
| R-02 | Forme de l'API data.gouv.ci inconnue | Moyenne | Moyen | Étape de reconnaissance lecture seule | S1.E01 |
| R-03 | Noms de régions divergents entre jeux | Élevée | Moyen | Table d'alias + rapport d'écarts + test | S1.E03 |
| R-04 | Données manquantes lues comme zéro | Moyenne | Élevé | Test : `null` ≠ 0 ; US-02 | S1.E04 |
| R-05 | Cold start Render ≈ 1 min | Certaine | Moyen | Jeu jouable sans API ; message « classement en réveil » | S4 |
| R-06 | Licence/provenance du SVG et du GeoJSON inconnues | Moyenne | Élevé | Documenter la source ; page d'attributions | S0.E01 |
| R-07 | Schéma SQL non testé sur PG réel | Certaine (ici) | Moyen | `BEGIN … ROLLBACK` sur `db:5432` | S4.E01 |
| R-08 | Quota Neon (1 Go) atteint | Faible | Moyen | Purge des parties anciennes ; mesure du volume | S5 |
| R-09 | Facebook non testable en local | Certaine | Moyen | Google d'abord ; Facebook sur HTTPS | S5 |
| R-10 | Contraste insuffisant (blanc/orange = 2,19:1) | Certaine | Moyen | Corriger les jetons (voir 04) | S2 |

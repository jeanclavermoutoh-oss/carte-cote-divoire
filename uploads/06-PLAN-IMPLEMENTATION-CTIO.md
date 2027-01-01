# Plan d'implémentation (CTIO)

Version 0.1 — 02/12/2026

## 1. Point de départ et première action

Au dernier `.\llab.ps1 status` : **1 209 Mo libres / 16 052 Mo**, garde-fou `[KO] moins de 1,5 Go libre`. VMs allumées : `ansible`, `db`, `ci` ; `app` vient d'être rechargée (`vagrant reload app`, qui ne reprovisionne pas — conforme).

| VM allumée | Alloué (Mo) | Utile pour ce projet ? |
|---|---|---|
| `ansible` | 1 024 | Oui, dès S4 (commandes `llab an-*`) |
| `db` | 2 048 | Oui, dès S4 |
| `ci` | 2 048 | **Non** (Jenkins non opérationnel) |
| `app` | 768 | Oui, dès S4 |
| **Total alloué** | **5 888** | sous le plafond de 8 192 |

> **Action 0 — [PowerShell]** : `.\llab.ps1 halt ci`, puis `.\llab.ps1 status`.
> **Critère** : « mémoire physique libre » repasse **au-dessus de 1 500 Mo**. Sinon, éteindre aussi `app` tant qu'on est en S0–S3.
> *Remarque de scepticisme :* le total alloué (5 888 Mo) ne dit pas ce que les VMs consomment réellement ; seule la mesure (`.\llab.ps1 memoire`, `an-mesure-ram`) fait foi.

## 2. Budget RAM par phase (alloué, hors OS)

| Phase | VMs allumées | Total alloué | Marge sur 8 192 |
|---|---|---|---|
| S0–S3 (statique) | aucune requise | 0 | 8 192 |
| S4 minimal | `db` + `app` | 2 816 | 5 376 |
| S4 avec `llab an-*` | + `ansible` | 3 840 | 4 352 |
| S4 + test de bout en bout | + `web` | 4 608 | 3 584 |
| S4 + supervision | + `monitoring` | 5 376 | 2 816 |
| **À ne pas allumer pour ce projet** | `ci`, `sonarqube`, `lamp` | — | — |

Règle : **jamais plus de 5 à 6 VMs**, **un seul `vagrant up` à la fois, avec un nom de VM**.

## 3. Portes de décision (go / no-go)

| Porte | Après | Critères **mesurables** pour passer |
|---|---|---|
| **G0** | S0 | Dépôt propre ; `node --test` : 8/8 ; baseline de poids et de temps consignée ; licence/provenance du SVG et du GeoJSON documentées |
| **G1** | S1 | Rapport d'écarts de noms = 0 non résolu ; `SOURCES.json` complet (URL, licence, date, SHA-256) ; test « absent ≠ 0 » vert |
| **G2** | S2 | 5 modes jouables ; contrastes ≥ 4,5:1 mesurés ; poids ≤ 250 Ko gzip ; recette manuelle signée |
| **G3** | S3 | Défi du jour identique pour deux navigateurs le même jour ; hors ligne OK ; partage WhatsApp OK |
| **G4** | S4 | RSS de l'API ≤ 250 Mo au repos ; score falsifié rejeté (test) ; migration rejouée sur 5433 ; sauvegarde restaurée avec succès |
| **G5** | S5 | Avis juridique sur transferts + déclaration ARTCI engagée ; HTTPS ; connexion testée sur un environnement HTTPS |
| **G6** | S6 | 15 à 20 testeurs ; J+1 et J+7 mesurés ; liste de correctifs priorisée |

Une porte non franchie **bloque** l'étape suivante. Pas de « presque ».

## 4. Retour arrière

| Niveau | Mécanisme | Quand |
|---|---|---|
| Code | `git tag sN-fin` à chaque fin de sprint ; `git revert` | Toujours |
| Données générées | `data/*.json` versionnés ; régénération déterministe | S1+ |
| VM `app` | `vagrant snapshot save app clean` avant d'installer quoi que ce soit | S4 |
| Base | `pg_dump -n carte_ci` **avant** chaque migration **[bash — VM db]** | S4+ |
| `db` | **Jamais** `vagrant provision db` | Toujours |

## 5. Coût

**0 €** — repose sur les paliers gratuits **[VÉRIFIÉS 02/12/2026]** : Neon (1 Go/projet), Render (service endormi après 15 min), Upstash (500 000 commandes/mois, optionnel). Hébergement statique : **[À VÉRIFIER avant S5]**. Dépassement ⇒ le jeu reste jouable hors ligne ; seul le classement se dégrade (ADR « le serveur n'est jamais un prérequis »).

## 6. Qualité sans CI

- `node --test` avant chaque commit (aucune dépendance).
- Fiche de recette manuelle par sprint (cases à cocher dans la fiche d'étape).
- Mesures rejouées : poids gzip, contrastes, RAM.
- Revue de sécurité sur liste (voir TRD §5) avant G4 et G5.

## 7. Bêta (S6)

- **Qui** : 15 à 20 personnes réelles (élèves, adultes, un enseignant), recrutées par vous.
- **Quoi mesurer** : parties/jour, retour J+1 et J+7, taux de partage, temps de chargement ressenti, questions les plus ratées.
- **Comment** : statistiques respectueuses de la vie privée, sans pistage inter-sites ; formulaire de retour de 5 questions.
- **Décision** : seuils de succès fixés **avant** la bêta et consignés dans le journal (sinon on rationalise après coup).

## 8. Registre des décisions ouvertes

Voir `00-LISEZ-MOI.md` §6 (D1 à D5) et ajouter : **D6** tutoiement ou vouvoiement ; **D7** durée d'un sprint selon votre disponibilité réelle.

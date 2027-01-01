# APPFLOW — Parcours et séquences

Version 0.1 — 02/12/2026. Les diagrammes sont en Mermaid (rendu natif sur GitHub et dans VS Code avec l'extension Markdown Preview Mermaid).

## 1. Parcours joueur (v1.2 → v1.4)

```mermaid
flowchart TD
  A([Ouverture du site]) --> B{Première visite ?}
  B -- oui --> C[Chargement + mise en cache hors ligne]
  B -- non --> D[Menu du jeu]
  C --> D
  D --> E{Choix}
  E -- Mode libre --> F[Choisir mode + nombre de questions]
  E -- Défi du jour --> G{Déjà joué aujourd'hui ?}
  G -- oui --> H[Afficher mon résultat + classement]
  G -- non --> I[Questions imposées du jour]
  F --> J[Partie]
  I --> J
  J --> K[Fin de partie : score, temps, erreurs à retenir]
  K --> L{En ligne ET pseudo défini ?}
  L -- oui --> M[Envoi des réponses au serveur]
  L -- non --> N[Enregistrement local seulement]
  M --> O[Score validé par le serveur + rang]
  N --> P[Partager / Rejouer / Menu]
  O --> P
  P --> D
```

## 2. Une question (machine à états)

```mermaid
stateDiagram-v2
  [*] --> Posee
  Posee --> Juste: bonne réponse au 1er essai (2 pts)
  Posee --> Indice: mauvaise réponse
  Indice --> Juste2: bonne réponse au 2e essai (1 pt)
  Indice --> Revelee: 2e erreur (0 pt)
  Juste --> Suivante
  Juste2 --> Suivante
  Revelee --> Suivante
  Suivante --> Posee: question restante
  Suivante --> [*]: dernière question
```

## 3. Fin de partie validée par le serveur (S4)

```mermaid
sequenceDiagram
  autonumber
  participant J as Navigateur
  participant A as API
  participant D as PostgreSQL
  J->>A: POST /v1/games {mode, size, daily?}
  A->>D: INSERT game (questions générées par le serveur)
  A-->>J: {gameId, questions[] sans réponses}
  Note over J: le joueur répond, le client mesure answer_ms
  J->>A: POST /v1/games/{id}/finish {answers[]}
  A->>D: SELECT game WHERE id AND player AND status=started
  A->>A: recalculer points, contrôler durées
  alt cohérent
    A->>D: UPDATE game (score, status=finished) puis UPSERT player_stats
    A-->>J: 200 {score, rang}
  else incohérent
    A->>D: UPDATE game SET status=invalid
    A-->>J: 422 {code: "SCORE_INVALIDE"}
  end
```

## 4. Chaîne de données ouvertes (build, hors ligne du joueur)

```mermaid
flowchart LR
  S1[Reconnaissance API] --> S2[Téléchargement]
  S2 --> S3[Validation du schéma]
  S3 --> S4[Correspondance des noms vers 33 entités]
  S4 --> S5{Tous les noms résolus ?}
  S5 -- non --> R[Rapport d'écarts + arrêt]
  S5 -- oui --> S6[Écriture data/*.json + SOURCES.json]
  S6 --> S7[Tests node --test]
  S7 --> S8[Commit]
```

## 5. Connexion optionnelle (v1.4)

```mermaid
flowchart TD
  A[Bouton Se connecter] --> B{Fournisseur}
  B -- Google --> C[Redirection OAuth HTTPS]
  B -- Facebook --> C
  C --> D[Retour /v1/auth/callback avec code]
  D --> E{Identité déjà liée ?}
  E -- oui --> F[Ouvrir la session du joueur]
  E -- non --> G[Lier à mon pseudonyme actuel]
  G --> F
  F --> H[Retour au jeu]
```

## 6. Écrans et transitions

| De | Vers | Déclencheur |
|---|---|---|
| Menu | Partie | Choix d'un mode |
| Menu | Défi du jour | Bouton dédié |
| Partie | Fin | Dernière question |
| Fin | Partager | Bouton (WhatsApp) |
| Fin | Rejouer mes erreurs | Bouton (si erreurs) |
| Tout écran | Carte | Lien « Retour à la carte » |
| Menu | Profil | Après définition d'un pseudonyme (v1.3) |

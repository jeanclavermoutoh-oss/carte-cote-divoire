# Schéma backend — PostgreSQL, API, validation

Version 0.1 — 02/12/2026
**Statut du SQL : NON EXÉCUTÉ.** Aucun PostgreSQL n'était disponible dans l'environnement de rédaction. Première exécution : S4.E01, dans une transaction annulée (`BEGIN; … ROLLBACK;`) sur `db:5432`. Ne jamais lancer `vagrant provision db`.

## 1. Principes

- Un **schéma par projet** : `carte_ci`.
- Aucune donnée personnelle superflue : pseudonyme, jeton haché, scores. Pas d'e-mail, pas de nom réel.
- Les contraintes vivent dans la base (CHECK, FK, UNIQUE), pas seulement dans le code.
- Les données de référence statiques (population, superficie) **restent dans les JSON** ; la base ne garde que les identifiants d'entités.

## 2. DDL

```sql
BEGIN;  -- remplacer par ROLLBACK lors du premier essai (S4.E01)

CREATE SCHEMA IF NOT EXISTS carte_ci;
SET LOCAL search_path = carte_ci;

-- Référence : 33 entités (identifiants identiques à js/data.js)
CREATE TABLE ref_entity (
  id        text PRIMARY KEY,                    -- ex. 'agneby-tiassa'
  nom       text NOT NULL,
  type      text NOT NULL CHECK (type IN ('region','district_autonome')),
  district  text NOT NULL                        -- district de rattachement
);

CREATE TABLE player (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pseudo        text NOT NULL CHECK (char_length(pseudo) BETWEEN 3 AND 20),
  home_entity   text REFERENCES ref_entity(id),  -- « ma région », optionnel
  locale        text NOT NULL DEFAULT 'fr',
  created_at    timestamptz NOT NULL DEFAULT now(),
  last_seen_at  timestamptz NOT NULL DEFAULT now(),
  deleted_at    timestamptz
);
CREATE UNIQUE INDEX player_pseudo_uq ON player (lower(pseudo)) WHERE deleted_at IS NULL;

CREATE TABLE session (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id   uuid NOT NULL REFERENCES player(id) ON DELETE CASCADE,
  token_hash  bytea NOT NULL UNIQUE,             -- SHA-256 du jeton ; le jeton n'est jamais stocké
  created_at  timestamptz NOT NULL DEFAULT now(),
  expires_at  timestamptz NOT NULL,
  revoked_at  timestamptz
);
CREATE INDEX session_player_ix ON session (player_id);

-- v1.4 : identités sociales (optionnelles)
CREATE TABLE auth_identity (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id         uuid NOT NULL REFERENCES player(id) ON DELETE CASCADE,
  provider          text NOT NULL CHECK (provider IN ('google','facebook')),
  provider_subject  text NOT NULL,
  created_at        timestamptz NOT NULL DEFAULT now(),
  UNIQUE (provider, provider_subject)
);

CREATE TABLE game (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id    uuid NOT NULL REFERENCES player(id) ON DELETE CASCADE,
  mode         text NOT NULL CHECK (mode IN ('regions','districts','qcm','plusmoins','classement')),
  size         smallint NOT NULL CHECK (size BETWEEN 5 AND 50),
  max_score    int NOT NULL CHECK (max_score > 0),
  questions    jsonb NOT NULL,                   -- généré par le serveur
  daily_date   date,                             -- non nul = défi du jour
  started_at   timestamptz NOT NULL DEFAULT now(),
  finished_at  timestamptz,
  score        int,
  duration_ms  int,
  status       text NOT NULL DEFAULT 'started' CHECK (status IN ('started','finished','invalid')),
  CONSTRAINT game_score_ck  CHECK (score IS NULL OR score BETWEEN 0 AND max_score),
  CONSTRAINT game_finish_ck CHECK (
    (status = 'finished') = (finished_at IS NOT NULL AND score IS NOT NULL AND duration_ms IS NOT NULL))
);
-- Un seul essai par joueur et par jour pour le défi
CREATE UNIQUE INDEX game_daily_once ON game (player_id, daily_date) WHERE daily_date IS NOT NULL;
-- Classement du jour
CREATE INDEX game_daily_rank_ix ON game (daily_date, score DESC, duration_ms ASC)
  WHERE status = 'finished' AND daily_date IS NOT NULL;
CREATE INDEX game_player_ix ON game (player_id, started_at DESC);

CREATE TABLE game_answer (
  game_id    uuid NOT NULL REFERENCES game(id) ON DELETE CASCADE,
  idx        smallint NOT NULL CHECK (idx >= 0),
  errors     smallint NOT NULL CHECK (errors BETWEEN 0 AND 2),  -- 0 = 1er coup ; 2 = révélée
  points     smallint NOT NULL CHECK (points BETWEEN 0 AND 2),
  answer_ms  int NOT NULL CHECK (answer_ms >= 0),
  PRIMARY KEY (game_id, idx)
);

CREATE TABLE player_stats (
  player_id       uuid PRIMARY KEY REFERENCES player(id) ON DELETE CASCADE,
  games_played    int NOT NULL DEFAULT 0,
  total_points    int NOT NULL DEFAULT 0,
  current_streak  int NOT NULL DEFAULT 0,
  best_streak     int NOT NULL DEFAULT 0,
  last_daily_date date
);

CREATE TABLE badge (
  code   text PRIMARY KEY,
  label  text NOT NULL
);
CREATE TABLE player_badge (
  player_id  uuid NOT NULL REFERENCES player(id) ON DELETE CASCADE,
  badge_code text NOT NULL REFERENCES badge(code),
  earned_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (player_id, badge_code)
);

CREATE TABLE consent_log (
  player_id      uuid NOT NULL REFERENCES player(id) ON DELETE CASCADE,
  policy_version text NOT NULL,
  accepted_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (player_id, policy_version)
);

ROLLBACK;  -- S4.E01 : première exécution à blanc. Remplacer par COMMIT après validation et accord explicite.
```

## 3. Requêtes de référence

**Classement du jour** (score décroissant, durée croissante) :

```sql
SELECT p.pseudo, g.score, g.duration_ms,
       rank() OVER (ORDER BY g.score DESC, g.duration_ms ASC) AS rang
FROM   carte_ci.game g
JOIN   carte_ci.player p ON p.id = g.player_id
WHERE  g.daily_date = $1 AND g.status = 'finished' AND p.deleted_at IS NULL
ORDER  BY rang
LIMIT  50;
```

**Meilleur score par joueur et par mode** (tous temps) :

```sql
SELECT DISTINCT ON (g.player_id) p.pseudo, g.score, g.duration_ms
FROM   carte_ci.game g
JOIN   carte_ci.player p ON p.id = g.player_id
WHERE  g.mode = $1 AND g.size = $2 AND g.status = 'finished' AND p.deleted_at IS NULL
ORDER  BY g.player_id, g.score DESC, g.duration_ms ASC;
-- à encadrer par une requête externe qui trie et limite (50)
```

**Suppression de profil (US-08)** : `UPDATE player SET pseudo = 'supprimé-' || left(id::text,8), deleted_at = now()` puis `DELETE FROM session / auth_identity`. Les parties restent sous un pseudonyme neutre pour l'intégrité des classements, ou sont supprimées par cascade selon l'avis juridique (**[À DÉCIDER]**).

## 4. Contrat d'API (v1)

Toutes les routes sont sous `/v1`. JSON UTF-8. Authentification : `Authorization: Bearer <jeton>` (sauf création de joueur et santé).

| Méthode | Route | Corps → Réponse | Codes |
|---|---|---|---|
| POST | `/players` | `{pseudo, consent: true}` → `{player, token}` | 201, 409 (pseudo pris), 422 |
| GET | `/me` | → `{player, stats, badges}` | 200, 401 |
| PATCH | `/me` | `{pseudo?, home_entity?}` → `{player}` | 200, 409, 422 |
| DELETE | `/me` | → `204` | 204, 401 |
| POST | `/games` | `{mode, size, daily?}` → `{gameId, questions[]}` (sans réponses) | 201, 409 (défi déjà joué), 422 |
| POST | `/games/{id}/finish` | `{answers:[{idx, errors, answer_ms}]}` → `{score, rang}` | 200, 404, 409, 422 |
| GET | `/leaderboards/daily?date=` | → `[{rang, pseudo, score, duration_ms}]` | 200 |
| GET | `/leaderboards/best?mode=&size=` | → idem | 200 |
| GET | `/health` | → `{status:"ok", db:"ok"}` | 200, 503 |

**Format d'erreur** : `{"error":{"code":"SCORE_INVALIDE","message":"…","request_id":"…"}}` (jamais de trace d'exécution).

**Limitation de débit** (valeurs initiales, à calibrer par mesure) : création de joueur 5/h/IP ; `/games` 60/h/jeton ; lecture 120/min/IP.

## 5. Validation serveur d'un score (ADR-007)

À la réception de `finish`, dans une **transaction** :

1. Le jeu existe, appartient au jeton, `status = 'started'` (sinon 409).
2. Nombre de réponses = `size` ; `idx` uniques et dans `[0, size)`.
3. Pour chaque question : `errors ∈ {0,1,2}` ; `points = {0:2, 1:1, 2:0}[errors]` (barème actuel du jeu).
4. `answer_ms ≥ 300` (seuil heuristique, à calibrer) ; Σ`answer_ms` ≤ `(now − started_at) × 1,05`.
5. `score = Σ points ≤ max_score`.
6. Échec d'un contrôle → `status = 'invalid'`, réponse 422 `SCORE_INVALIDE`, et le défi du jour reste consommé.

**Limite connue** : le serveur ne peut pas savoir si le joueur a *réellement* répondu à *ces* clics. Il vérifie la cohérence, pas l'honnêteté (risque accepté, ADR-007).

## 6. Esquisse Drizzle (illustrative, non compilée)

```ts
import { pgSchema, uuid, text, timestamp, smallint, integer, jsonb, date } from 'drizzle-orm/pg-core';

export const carteCi = pgSchema('carte_ci');

export const player = carteCi.table('player', {
  id: uuid('id').primaryKey().defaultRandom(),
  pseudo: text('pseudo').notNull(),
  homeEntity: text('home_entity'),
  locale: text('locale').notNull().default('fr'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  lastSeenAt: timestamp('last_seen_at', { withTimezone: true }).notNull().defaultNow(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});

export const game = carteCi.table('game', {
  id: uuid('id').primaryKey().defaultRandom(),
  playerId: uuid('player_id').notNull(),
  mode: text('mode').notNull(),
  size: smallint('size').notNull(),
  maxScore: integer('max_score').notNull(),
  questions: jsonb('questions').notNull(),
  dailyDate: date('daily_date'),
  score: integer('score'),
  durationMs: integer('duration_ms'),
  status: text('status').notNull().default('started'),
});
```
La source de vérité du schéma est le **SQL migré**, pas cette esquisse.

## 7. Migrations

- Un fichier par migration, numéroté, **réversible** (`up` + `down`).
- Rejouées sur `5432` puis sur `5433` (parité, ADR-009).
- Jamais appliquées à Neon depuis le lab (règle 5) : application distante par une étape de déploiement séparée et validée.

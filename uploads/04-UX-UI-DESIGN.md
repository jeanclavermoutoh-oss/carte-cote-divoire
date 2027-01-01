# UX / UI — Principes, jetons, écrans, accessibilité

Version 0.1 — 02/12/2026

## 1. Principes

1. **Une main, un pouce.** Tout se fait sur un écran de 360 px de large, sans zoom du navigateur.
2. **Jouable en 10 secondes.** Du lancement à la première question : un seul toucher.
3. **Jamais de silence.** Chaque action produit un retour (couleur + texte), pas seulement une couleur.
4. **Honnêteté des données.** Chaque chiffre affiché peut montrer sa source et son année ; une donnée absente s'affiche « non recensé ».
5. **Léger.** Pas d'image raster ; SVG et texte ; budget de 250 Ko gzip à la première visite.

## 2. Jetons de design

### 2.1 Existants (dans `css/style.css` et `css/jeu.css`)

| Jeton | Valeur | Usage |
|---|---|---|
| `--accent-color` | `#F39C12` | Accents, bouton principal, sélection |
| `--ink` | `#2C3E50` | Titres |
| Texte courant | `#333` | Paragraphes |
| Fond carte | `#eaf2f7` | Mer / hors-pays |
| Famille | Montserrat 400/600/700, repli `system-ui` | Tout le texte |

### 2.2 Dette d'accessibilité **mesurée le 02/12/2026** (WCAG AA : 4,5:1 texte normal, 3:1 grand texte)

| Usage actuel | Contraste mesuré | Verdict | Correction proposée | Contraste après |
|---|---|---|---|---|
| Texte blanc sur orange `#F39C12` (bouton « Jouer », bouton principal) | **2,19** | KO | Texte `#1d2b38` sur orange | 6,58 |
| Gris `#8a949b` sur blanc (`.muted`, `.src`, légende) | **3,09** | KO | `#5f6b73` | 5,47 |
| Gris `#7a8791` sur `#f1f4f6` (`.badge`) | **3,33** | KO | `#5f6b73` | 4,95 |
| Ambre `#b0651a` sur blanc (`.unverified`, `.hint`) | **4,45** | KO (de peu) | `#8f4f0a` | 6,38 |
| Vert `#1e8449` sur `#d5f5e3` (bonne réponse QCM) | **4,04** | KO | Texte `#1d2b38` | 12,37 |
| Texte `#1d2b38` sur classe 5 `#f03b20` (étiquettes de la carte) | **3,68** | KO pour du texte de 6–11 px | À corriger en S2.E02 : teinte de classe 5 à ≥ 4,5:1 avec du blanc, ou étiquette blanche + halo sombre ; **à mesurer** | — |
| Blanc sur `#bd0026` (classe 6) | 6,58 | OK | Étiquette blanche sur les classes 5–6 | — |
| `#2C3E50` sur blanc ; `#333` sur blanc | 10,98 ; 12,63 | OK | — | — |
| `#1d2b38` sur orange (étiquettes du jeu, mode d'origine) | 6,58 | OK | — | — |

> Méthode : luminance relative WCAG 2.x, calculée par script (S2.E02 la rejoue après correction).

### 2.3 À ajouter (S2)

- Jetons CSS nommés : `--text`, `--text-muted` (`#5f6b73`), `--accent-ink` (`#1d2b38`), `--ok`, `--ko`, `--warn`.
- Échelle d'espacement 4/8/12/16/24.
- Rayon `10px` (cartes) / `8px` (boutons).
- Mode sombre : **hors périmètre v1** (décision explicite, pas un oubli).

## 3. Écrans (maquettes filaires, mobile 360 px)

### 3.1 Menu du jeu

```
┌────────────────────────────┐
│ Où est-ce ? 🇨🇮            │
│ ┌────────────────────────┐ │
│ │ ★ Défi du jour   1/1   │ │  ← mis en avant, état : à jouer / fait
│ └────────────────────────┘ │
│ Questions : (10) 20 Toutes │
│ ┌────────────────────────┐ │
│ │ Localiser une région   │ │
│ │ Meilleur : 18/20 02:41 │ │
│ └────────────────────────┘ │
│ ┌────────────────────────┐ │
│ │ Localiser un district  │ │
│ └────────────────────────┘ │
│ ┌────────────────────────┐ │
│ │ Identifier la zone     │ │
│ └────────────────────────┘ │
│ ┌────────────────────────┐ │
│ │ Plus ou moins (cacao…) │ │  ← v1.1
│ └────────────────────────┘ │
│ 🔥 Série : 3 jours         │
└────────────────────────────┘
```

### 3.2 Partie (mode carte)

```
┌────────────────────────────┐
│ Où se trouve : Poro  Région│ ← invite (aria-live)
│ Question 4/10 Score 6 ⏱01:12│
│ Indice : région du district│
├────────────────────────────┤
│                            │
│          CARTE             │
│        (zoom + − ⟲)        │
│                            │
└────────────────────────────┘
```

### 3.3 Plus ou moins (v1.1)

```
┌────────────────────────────┐
│ Qui produit le plus de     │
│ cacao en 2023 ?            │
│ ┌──────────┐ ┌──────────┐  │
│ │  Nawa    │ │ Indénié- │  │
│ │          │ │ Djuablin │  │
│ └──────────┘ └──────────┘  │
│ Après réponse : valeurs en │
│ tonnes + source + année    │
└────────────────────────────┘
```

### 3.4 Fin de partie

```
┌────────────────────────────┐
│ Partie terminée 🏆 Record ! │
│        17 / 20             │
│ 9/10 trouvées · 00:13      │
│ À retenir :                │
│  • Lôh-Djiboua : district  │
│    Gôh-Djiboua             │
│ [Partager WhatsApp]        │
│ [Rejouer] [Mes erreurs]    │
└────────────────────────────┘
```

### 3.5 Résultat partagé (texte brut, compatible WhatsApp)

```
Où est-ce ? 🇨🇮 — Défi du 02/12
17/20 ⏱ 00:13
🟩🟩🟨🟩🟩🟩⬛🟩🟩🟩
<URL du jeu>
```
Légende : 🟩 juste du 1ᵉʳ coup · 🟨 au 2ᵉ essai · ⬛ révélée.
Le texte n'embarque **aucune donnée personnelle**.

## 4. Composants

| Composant | États | Remarque |
|---|---|---|
| Bouton | repos, survol, focus visible, désactivé | Cible tactile ≥ 44×44 px |
| Carte région | repos, survol, sélection, juste, faux, révélée | Couleur **et** contour (ne pas dépendre de la seule couleur) |
| Panneau d'info | flottant (souris) / ancré (toucher) | Fermeture : Échap ou clic hors zone |
| Légende | masquée / 6 classes | Borne haute exclue, mention de la méthode |
| Badge de statut | recoupé / non vérifié | Texte + icône, jamais la couleur seule |

## 5. Accessibilité (liste de contrôle par étape)

- Navigation clavier complète (les régions ont `tabindex=0` ; Entrée/Espace sélectionnent).
- Contrastes selon §2.2.
- `aria-live="polite"` sur l'invite et l'indice.
- Pas d'information portée par la seule couleur.
- Respect de `prefers-reduced-motion` : désactiver les transitions de survol.
- Limite connue : la carte de jeu masque volontairement les noms (c'est l'objet du jeu) ; le mode QCM sert d'alternative textuelle aux lecteurs d'écran.

## 6. Contenu et ton

Français clair, tutoiement **à décider (D6)**, pas d'argot daté ; fait « à retenir » après chaque réponse, avec source.

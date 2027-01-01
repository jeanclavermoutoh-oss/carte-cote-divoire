# S0-E01 · Architecture de la carte et des crédits

**ivoire-game · 12 décembre 2026 · Phase B ouverte**  
**Décision acquise :** D4. **Proposition B :** séparer le travail privé, les sources documentées et les pages distribuées. **Prochaine action :** relever l’état du dépôt en lecture seule (§5).

[Contrôle de passage A → B](S0-E01-A-Passage.md) · [Décision D4 et crédits de référence](SOURCES-CARTO.md)

## 1. Ce qui doit rester séparé

Le site n’a besoin ni des SVG de travail ni du GeoJSON pour afficher les zones. Les deux pages contiennent déjà les tracés. Un fichier peut cependant être **distribué par Git sans être chargé par le navigateur**. Les deux périmètres doivent être contrôlés séparément.

| Périmètre proposé | Contenu et responsabilité | Règle de circulation |
|---|---|---|
| **Travail local** | SVG-1 avec noms, fichiers de création `.ai`, sauvegardes et ZIP de travail. Le mainteneur les préserve. | Hors de la diffusion. Préférer un espace privé distinct. Pas de suppression ni de déplacement automatique. Vérifier aussi les copies renommées et les anciens lots publiés. |
| **Sources documentées** | `SOURCES-CARTO.md` porte la décision et les mentions. Le dossier `sources/` est un emplacement candidat pour SVG-2 sans noms et `regions.geojson`, après contrôle du dépôt. | SVG-2 : Jfblanc et adaptation ivoire-game, CC BY-SA 4.0. GeoJSON : World Bank Group et OCHA Côte d’Ivoire via geoBoundaries, CC BY 4.0. Chaque ressource garde son crédit si elle est distribuée. |
| **Site du joueur** | `index.html`, `jeu.html`, leurs deux CSS et quatre JS. Tracés et crédits intégrés aux pages. | Le lot web part de la liste des ressources nécessaires, pas d’une copie intégrale du dépôt. Aucun chargement de `sources/`, de document Markdown, de ZIP ou de fichier `.ai`. |

**Conséquence immédiate :** ne pas exécuter telle quelle la fiche S0-E01 d’origine. Son étape 5 déplacerait SVG-1 dans un dossier suivi. Son exemple de création de `.gitignore` risque d’écraser des règles existantes. Le suivi Git, les contenus déjà partagés et le lot web doivent être examinés avant tout changement. Un nom de dossier n’est pas un contrôle d’accès.

## 2. Comment lire les crédits sans quitter la partie

**Recommandation B-01, à valider :** un volet « Crédits de la carte » présent dans chaque document HTML, avec le même texte que le §3 du registre. Le rendre lisible sur place, au clavier et au toucher, sans navigation obligatoire ni requête réseau. Le registre est la référence éditoriale, pas une dépendance du navigateur.

- **Sur la carte :** réserver une place visible hors du SVG, de la légende et du panneau de région. Ne pas rallonger la barre existante : son bord droit a été mesuré à 366,1 px sur un écran de 320 px, police de repli. Un pied de page ajouté sous l’écran ne suffirait pas non plus : le document masque le débordement.
- **Dans le jeu :** rendre l’accès disponible au menu, en partie et au résultat. Le menu et le résultat remplacent le contenu de `#screen`, qui couvre l’écran. Le volet doit rester accessible indépendamment de cette zone. Ne pas utiliser « Menu » pour consulter les crédits : cette action réinitialise la partie.
- **À l’ouverture et à la fermeture :** préserver le choix de zone, le zoom, la question et le score. Le volet ne crée pas de pause et ne réinitialise pas le chronomètre. Un rafraîchissement normal du jeu reste possible. Restituer le focus au déclencheur. Ne pas laisser une touche de fermeture effacer aussi la sélection de carte.
- **Sans réseau :** l’auteur, le titre, la signature de l’adaptation, les changements et la licence restent lisibles dans chaque page déjà disponible. Seul le suivi volontaire des liens externes peut nécessiter Internet. Le cache permettant de rouvrir tout le site après une première visite relève de S3.

### Alternatives examinées

| Option | Appréciation |
|---|---|
| **Volet local dans chaque page** | Recommandé : fonctionne aussi en ouvrant les fichiers depuis le disque, sans nouveau service. En contrepartie, comparer les deux textes et leurs liens à la même référence à chaque changement. |
| Une page `credits.html` seule | Source d’affichage unique, mais impossible à lire si elle n’est pas disponible lors de la coupure réseau. Elle peut compléter les mentions intégrées ultérieurement. |
| Charger le registre à la demande | Écarté pour S0 : dépendance au chargement d’un fichier, fragile lors d’une ouverture directe depuis le disque. Le registre technique n’est pas destiné à être affiché en entier au joueur. |
| Ne rien changer | Insuffisant : ni l’auteur ni la licence graphique ne sont cités dans les copies reçues. La mention RGPH concerne les chiffres, pas le dessin. |

Le TRD, risque R-06, envisage une page d’attributions. Le volet intégré est une proposition de présentation différente pour satisfaire l’accès hors connexion. **La forme du volet n’a pas été validée par D4.**

## 3. Responsabilités, interfaces et limites

| Exigence | Responsable technique | Interface à préserver | Si le contrôle échoue |
|---|---|---|---|
| A-01 · Contenu suivi | Mainteneur du dépôt et responsable de diffusion | Distinguer le disque, l’index, la révision `HEAD`, l’historique et le lot web. Examiner le contenu de chaque lot avant partage. | Si SVG-1, une archive non examinée ou un secret est présent dans le lot, suspendre le partage et instruire l’écart. |
| A-02 · Crédits et droits | Référent du registre et deux vues de crédits | Registre §3 → mentions identiques dans les pages ; §2 → crédit du fichier GeoJSON si distribué. Pas de lecture du registre à l’exécution. | Si une mention manque ou diverge, bloquer la diffusion du lot concerné. Les liens de citation ne sont pas des dépendances d’affichage. |
| A-03 · Carte | `index.html`, `css/style.css`, `js/script.js` | `#regions` ↔ `window.REGIONS` ; `draw()` et `#overlay` pour les surbrillances. Les crédits ne doivent pas être capturés comme un clic sur une région. | Si la barre ou le volet masque les commandes, revoir l’emplacement, sans altérer les contours. |
| A-03 · Jeu | `jeu.html`, `css/jeu.css`, `js/jeu.js` | Même géométrie que la carte ; `mark()` et `#overlay` ; `#screen` pour menu et résultats. Pas d’appel aux fonctions qui lancent ou quittent une partie pour lire le crédit. | Si le volet est masqué, le score réinitialisé ou une réponse révélée, la présentation doit être revue. |
| A-04 · Réversibilité | Mainteneur du dépôt | Relever la révision et les travaux en cours. Séparer organisation, documentation et interface. Identifier chaque changement avant toute annulation. | Si la référence diffère ou si un retour réintroduit SVG-1 dans un lot diffusé, arrêter et revoir le périmètre ; ne pas écraser le travail local. |

### Invariants techniques

- `js/data.js` définit les 33 identifiants. Dans chaque page, `#regions` porte 34 tracés pour 31 régions et 2 districts autonomes. `belier` réunit deux tracés ; `yamoussoukro` reste indépendant. Les marques temporaires de `#overlay` ne sont pas comptées.
- Le jeu déduit les 14 districts des données déjà présentes. `regions.geojson` n’est pas un substitut aux 33 zones. `js/presidents.js` complète seulement la carte. Aucun changement de géométrie, de données, de mode ou de score n’est requis par D4.
- Aucune dépendance supplémentaire à un serveur, un compte, une VM ou une installation. Conserver le budget de première visite de 250 Ko gzip. Les polices distantes préexistantes ne sont pas requises pour lire le crédit. Leur coût sera distingué lors des mesures de S0-E02.
- Le serveur local `scripts/serve.mjs` prend le dossier du projet pour racine. Il sert aux mesures locales, pas à définir ce qui peut être publié. Ne pas l’assimiler à une sélection de fichiers autorisés.

## 4. Contrôle de cohérence B

Les quatre critères A ont un responsable et une limite de vérification. Les contrôles sur copie ne prouvent pas l’état du dépôt Windows. Le choix de fondation du front pour les futurs sprints, D1, reste distinct. Le nom du dépôt et le schéma `carte_ci` ne changent pas.

**Verdict B → C : en attente.** Confronter d’abord le découpage à l’état local, vérifier la visibilité du dépôt et faire arbitrer la présentation B-01. Si le relevé signale des travaux en cours ou un SVG-1 suivi, les examiner avant de préparer la suite ; ne pas les modifier pour obtenir un résultat « propre ».

Le périmètre de B est une proposition d’architecture. Aucun volet n’est installé, aucune nouvelle page n’est livrée dans le site et le dépôt réel n’a pas été modifié. **S0-E01 en cours ; G0 non franchie.**

## 5. Prochaine action · relevé local en lecture seule

**PowerShell sur Windows, pas dans une VM.** Vérifier le chemin à la deuxième ligne, puis copier le bloc entier dans PowerShell. Les commandes lisent Git ; elles ne déplacent, n’ajoutent et ne publient aucun fichier. Elles ne transmettent rien automatiquement. Aucun besoin d’installer un outil ou de modifier la stratégie d’exécution. Les quatre consultations Git et les neuf motifs de noms ont été vérifiés sur un exemple isolé sous Linux. Le bloc PowerShell n’a pas été exécuté sur Windows.

```powershell
& {
    $r = 'D:\dev\personal\carte-cote-divoire'
    if (-not (Test-Path -LiteralPath "$r\.git")) { 'STOP : verifier la racine du projet.'; return }
    if (-not (Get-Command git -ErrorAction SilentlyContinue)) { 'STOP : Git introuvable.'; return }
    $g = @('--no-optional-locks','-C',$r,'-c','core.quotepath=false','-c','core.fsmonitor=false')
    $rev = git @g rev-parse --verify HEAD
    if ($LASTEXITCODE -ne 0) { 'STOP : HEAD non lisible.'; return }
    $etat = @(git @g status --porcelain=v1 --untracked-files=normal)
    if ($LASTEXITCODE -ne 0) { 'STOP : statut non lisible.'; return }
    $tete = @(git @g ls-tree -r --name-only $rev)
    if ($LASTEXITCODE -ne 0) { 'STOP : revision non lisible.'; return }
    $index = @(git @g ls-files --cached)
    if ($LASTEXITCODE -ne 0) { 'STOP : index non lisible.'; return }
    $filtres = [ordered]@{
        'SVG-1 avec noms' = '(^|/)Map_of_.*_with_Names_\(FR\)\.svg$'
        'SVG-2 sans noms' = '(^|/)Map_of_.*_without_Names_\(FR\)\.svg$'
        'GeoJSON' = '(^|/)regions\.geojson$'
        'Tous les SVG' = '\.svg$'
        'ZIP' = '\.zip$'
        'AI' = '\.ai$'
        'Registre racine' = '^SOURCES-CARTO\.md$'
        'Gitignore racine' = '^\.gitignore$'
        'Entrees sources' = '^sources/'
    }
    '--- S0-E01 / B ---'
    "PowerShell : $($PSVersionTable.PSVersion)"
    "Revision : $($rev.Substring(0,10))"
    "Lignes de statut : $($etat.Count)"
    'Gitignore sur disque : ' + (Test-Path -LiteralPath "$r\.gitignore" -PathType Leaf)
    'Comptages : HEAD / index'
    foreach ($cle in $filtres.Keys) {
        $motif = $filtres[$cle]
        $a = @($tete -match $motif).Count
        $b = @($index -match $motif).Count
        "$cle : $a / $b"
    }
    '--- FIN ---'
}
```

**À renvoyer :** uniquement le résumé entre les deux marqueurs, plus la visibilité du dépôt : **public**, **privé**, **local uniquement** ou **inconnue**. Pas d’URL distante, de journal complet, de chemin personnel, de contenu de `.env` ni de jeton. En cas de message `STOP`, ne pas poursuivre : transmettre le libellé, sans chemin personnel.

**Lecture :** `HEAD` désigne la révision courante, l’index ce qui est préparé pour le prochain commit. `1 / 1` pour SVG-1 signale un nom correspondant dans les deux. `0 / 0` ne prouve pas son absence sous un autre nom, dans une archive ou dans l’historique. Le nombre de lignes de statut n’est pas un nombre exact de fichiers. Ce relevé n’est pas un audit des secrets ni une preuve de visibilité publique.

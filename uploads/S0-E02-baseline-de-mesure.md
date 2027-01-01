# S0-E02 — Baseline de mesure

> Durée estimée : 1–2 h · Porte : G0 · Mise à jour : 02/12/2026

## Objectif
Consigner **avant tout changement** les chiffres de poids et de temps de chargement, pour que chaque sprint puisse prouver qu'il n'a pas dégradé le jeu.

## Prérequis
- [ ] S0-E01 terminée.
- [ ] Navigateur Chrome ou Edge.

## Pourquoi
« Mesurer avant d'optimiser » : sans point de départ, on ne sait pas si un ajout coûte 5 Ko ou 500. Le budget visé est **≤ 250 Ko gzip à la première visite** (PRD §7).

## Pas-à-pas
1. **[PowerShell]** Mesurer les poids brut et gzip (Windows ne fournit pas `gzip` ; on utilise .NET) :
   ```powershell
   function Taille-Gzip($f) {
     $b = [IO.File]::ReadAllBytes((Resolve-Path $f))
     $ms = New-Object IO.MemoryStream
     $gz = New-Object IO.Compression.GZipStream($ms, [IO.Compression.CompressionLevel]::Optimal)
     $gz.Write($b, 0, $b.Length); $gz.Close(); $ms.ToArray().Length
   }
   'index.html','jeu.html','css/style.css','css/jeu.css','js/script.js','js/jeu.js','js/data.js','js/presidents.js' |
     ForEach-Object { '{0,-18} brut {1,8}  gzip {2,7}' -f $_, (Get-Item $_).Length, (Taille-Gzip $_) }
   ```
2. **[PowerShell]** Lancer le serveur local (gzip activé, comme un vrai hébergeur) :
   ```powershell
   node scripts/serve.mjs 8080
   ```
3. Dans Chrome : `http://localhost:8080/jeu.html` → F12 → onglet **Network** → cocher **Disable cache** → profil de débit **« Fast 3G »** (ou le plus proche) → recharger (Ctrl+Maj+R).
4. Relever en bas de l'onglet : **transféré**, **DOMContentLoaded**, **Load**. Répéter 3 fois, noter la médiane. Idem pour `index.html`.
5. Créer `docs/journal/baseline.md` avec le tableau ci-dessous, daté, et le commiter.

| Page | Brut (o) | Transféré gzip (o) | DOMContentLoaded (ms) | Load (ms) | Profil |
|---|---|---|---|---|---|
| index.html | | | | | Fast 3G |
| jeu.html | | | | | Fast 3G |

## Vérification
- [ ] Valeurs de référence (mesurées le 02/12/2026 par compression maximale) : **≈ 155 Ko** (index) et **≈ 156 Ko** (jeu) en gzip. Votre mesure peut différer de quelques Ko (niveau de compression).
- [ ] Les trois répétitions s'écartent de moins de 20 %, sinon recommencer (autres onglets ouverts ?).
- [ ] `docs/journal/baseline.md` committé.

## Pièges
- Le chiffre « transféré » d'un fichier ouvert en `file://` n'a **aucun sens** : toujours via le serveur local.
- Les polices Google (`fonts.googleapis.com`) s'ajoutent au transfert si Internet est disponible : noter si elles sont comptées.

## Retour arrière
Sans objet (étape de lecture ; seul `baseline.md` est créé).

## Journal
| Date | Fait | Mesuré | Appris |
|---|---|---|---|
| | | | |

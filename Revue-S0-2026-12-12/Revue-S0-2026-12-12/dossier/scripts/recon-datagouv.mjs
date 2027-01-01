// S1.E01 — Reconnaissance de data.gouv.ci. LECTURE SEULE : uniquement des requêtes GET.
// Écrit un seul fichier : docs/journal/recon-datagouv.md. Usage : node scripts/recon-datagouv.mjs
// Aucune dépendance (fetch intégré, Node >= 18). Variable facultative : CARTE_BASE_URL (tests locaux).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = (process.env.CARTE_BASE_URL ?? 'https://data.gouv.ci').replace(/\/$/, '');
const API = `${BASE}/data-fair/api/v1`;
const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sortie = path.join(racine, 'docs', 'journal', 'recon-datagouv.md');
const MOTS = ['cacao', 'hévéa', 'cajou', 'anacarde', 'gouverneur', 'préfet', 'conseil régional'];
const attente = ms => new Promise(r => setTimeout(r, ms));
const rapport = [];
const ecrire = l => { rapport.push(l); console.log(l); };

async function get(url) {                          // une requête GET, avec délai max et mesure
  const t0 = Date.now(), ctl = new AbortController(), minuteur = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(url, { signal: ctl.signal, headers: { Accept: 'application/json', 'User-Agent': 'carte-ci-recon/0.1 (lecture seule)' } });
    const texte = await r.text(); let json = null;
    try { json = JSON.parse(texte); } catch { /* pas du JSON */ }
    return { url, statut: r.status, type: r.headers.get('content-type'), ms: Date.now() - t0, octets: texte.length, json, extrait: texte.slice(0, 200).replace(/\s+/g, ' ') };
  } catch (e) { return { url, statut: 'ERREUR', type: null, ms: Date.now() - t0, octets: 0, json: null, extrait: String(e.cause?.code ?? e.message) }; }
  finally { clearTimeout(minuteur); }
}
const ligne = r => `- \`${r.url}\` → **${r.statut}** · ${r.type ?? '—'} · ${r.octets} o · ${r.ms} ms`;

ecrire(`# Reconnaissance data.gouv.ci — ${new Date().toISOString()}`);
ecrire(`Base : \`${BASE}\` — lecture seule (GET).\n`);

ecrire('## 1. Description de l\'API (OpenAPI)');
const doc = await get(`${API}/api-docs.json`); ecrire(ligne(doc));
if (doc.json?.paths) ecrire(`  - ${Object.keys(doc.json.paths).length} chemins ; exemples : ${Object.keys(doc.json.paths).slice(0, 6).map(p => '`' + p + '`').join(', ')}`);
else ecrire(`  - extrait : \`${doc.extrait}\``);

ecrire('\n## 2. Recherche de jeux de données');
const trouves = new Map();
for (const mot of MOTS) {
  await attente(400);
  const r = await get(`${API}/datasets?q=${encodeURIComponent(mot)}&size=5&select=id,title,slug,license,count,dataUpdatedAt`);
  ecrire(`\n### « ${mot} »`); ecrire(ligne(r));
  const liste = r.json?.results ?? [];
  if (!r.json) ecrire(`  - réponse non JSON : \`${r.extrait}\``);
  else if (liste.length === 0) ecrire('  - **aucun résultat**');
  for (const d of liste) {
    ecrire(`  - ${d.title} · id \`${d.id}\` · licence : ${d.license?.title ?? d.license ?? '**non renseignée**'} · lignes : ${d.count ?? '?'} · maj : ${d.dataUpdatedAt ?? '?'}`);
    trouves.set(d.id, d);
  }
}

ecrire('\n## 3. Détail des jeux retenus (au plus 6)');
for (const [id, d] of [...trouves].slice(0, 6)) {
  await attente(400);
  const fiche = await get(`${API}/datasets/${id}`);
  ecrire(`\n### ${d.title}`); ecrire(ligne(fiche));
  const cols = fiche.json?.schema?.filter(c => !c['x-calculated']) ?? [];
  if (cols.length) ecrire('  - colonnes : ' + cols.map(c => `\`${c.key}\` (${c.type}${c.format ? '/' + c.format : ''})`).join(', '));
  await attente(400);
  const lignes = await get(`${API}/datasets/${id}/lines?size=3&format=json`);
  ecrire(ligne(lignes));
  if (lignes.json?.results) ecrire('  - 3 premières lignes : `' + JSON.stringify(lignes.json.results).slice(0, 500) + '`');
  else ecrire(`  - extrait : \`${lignes.extrait}\``);
}

ecrire('\n## 4. Conclusion à compléter à la main');
ecrire('- [ ] Les points d\'accès ci-dessus répondent-ils (statut 200) ?\n- [ ] Un jeu « gouverneurs / préfets / conseil régional » existe-t-il ? (section 2)\n- [ ] Licence de **chaque** jeu retenu : ________\n- [ ] Les colonnes « région » portent-elles les mêmes noms que nos 33 entités ? (S1.E03)');
fs.mkdirSync(path.dirname(sortie), { recursive: true });
fs.writeFileSync(sortie, rapport.join('\n') + '\n', 'utf8');
console.log(`\nRapport écrit : ${sortie}`);

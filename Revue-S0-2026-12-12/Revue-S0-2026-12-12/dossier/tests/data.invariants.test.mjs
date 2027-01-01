// Invariants des données — S0.E03. Lancer : node --test tests/
// Aucune dépendance : node:test, node:assert, node:vm, node:fs (Node >= 22).
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function charger(fichier) {                       // évalue un fichier « window.X = … » dans un bac isolé
  const ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(racine, fichier), 'utf8'), ctx);
  return ctx.window;
}

const { REGIONS } = charger('js/data.js');
const { PRESIDENTS } = charger('js/presidents.js');
const entites = Object.values(REGIONS);
const regions = entites.filter(e => e.type === 'Région');
const districtsAutonomes = entites.filter(e => e.type === 'District autonome');

test('33 entités : 31 régions + 2 districts autonomes', () => {
  assert.equal(entites.length, 33);
  assert.equal(regions.length, 31);
  assert.deepEqual(districtsAutonomes.map(e => e.nom).sort(), ['Abidjan', 'Yamoussoukro']);
});

test('les clés sont les identifiants et sont uniques', () => {
  for (const [cle, e] of Object.entries(REGIONS)) assert.equal(cle, e.id);
  assert.equal(new Set(entites.map(e => e.id)).size, 33);
});

test('RGPH 2021 : total national contrôlé (29 389 150 hab., 321 653 km²)', () => {
  assert.equal(entites.reduce((s, e) => s + e.population, 0), 29_389_150);
  assert.equal(entites.reduce((s, e) => s + e.superficie, 0), 321_653);
});

test('densité = population ÷ superficie (arrondie à 0,1)', () => {
  for (const e of entites) assert.equal(e.densite, Math.round((e.population / e.superficie) * 10) / 10, e.nom);
});

test('12 districts de régions + les 2 districts autonomes = 14 districts', () => {
  const districts = new Set(regions.map(r => r.district));
  assert.equal(districts.size, 12);
  for (const d of districtsAutonomes) assert.equal(d.district, null);
});

test('chaque région compte au moins un département ; aucun département en double', () => {
  const vus = new Set();
  for (const e of entites) {
    assert.ok(e.departements.length >= 1, e.nom);
    for (const d of e.departements) { assert.ok(!vus.has(d), `doublon : ${d}`); vus.add(d); }
  }
});

test('présidents : mêmes clés que les entités, statuts valides', () => {
  assert.deepEqual(Object.keys(PRESIDENTS).sort(), Object.keys(REGIONS).sort());
  for (const [id, p] of Object.entries(PRESIDENTS)) {
    assert.ok(['recoupe', 'non-verifie', 'confirme'].includes(p.statut), `${id}: statut`);
    if (p.statut === 'non-verifie') assert.equal(p.nom, null, `${id}: un nom non vérifié doit être null`);
    else assert.ok(typeof p.nom === 'string' && p.nom.length > 2, `${id}: nom manquant`);
    if (p.statut === 'confirme') assert.ok(p.source && p.maj, `${id}: confirmé sans source/date`);
  }
});

test('19 présidents recoupés, 14 non vérifiés (état au 02/12/2026)', () => {
  const v = Object.values(PRESIDENTS);
  assert.equal(v.filter(p => p.statut === 'recoupe').length, 19);
  assert.equal(v.filter(p => p.statut === 'non-verifie').length, 14);
});

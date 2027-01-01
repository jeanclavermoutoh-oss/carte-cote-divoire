// Serveur statique local, sans dépendance. Usage : node scripts/serve.mjs [port]
// Écoute 127.0.0.1 uniquement (jamais le réseau). Compresse en gzip comme un vrai hébergeur.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.argv[2] ?? 8080);
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.md': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.ico': 'image/x-icon' };
const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg', '.md', '.webmanifest']);

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  let rel = decodeURIComponent(url.pathname);
  if (rel.endsWith('/')) rel += 'index.html';
  const fichier = path.resolve(racine, '.' + rel);
  if (fichier !== racine && !fichier.startsWith(racine + path.sep)) { res.writeHead(403).end('Interdit'); return; }   // anti-traversée
  fs.readFile(fichier, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Introuvable'); console.log(`404  ${rel}`); return; }
    const ext = path.extname(fichier).toLowerCase();
    const entetes = { 'Content-Type': MIME[ext] ?? 'application/octet-stream', 'Cache-Control': 'no-cache' };
    let corps = data;
    if (COMPRESSIBLE.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')) {
      corps = zlib.gzipSync(data, { level: 9 }); entetes['Content-Encoding'] = 'gzip'; entetes['Vary'] = 'Accept-Encoding';
    }
    entetes['Content-Length'] = corps.length;
    res.writeHead(200, entetes).end(corps);
    console.log(`200  ${String(corps.length).padStart(8)} o  ${rel}${entetes['Content-Encoding'] ? '  (gzip, brut ' + data.length + ' o)' : ''}`);
  });
}).listen(port, '127.0.0.1', () => console.log(`Serveur : http://localhost:${port}/  (Ctrl+C pour arrêter)`));

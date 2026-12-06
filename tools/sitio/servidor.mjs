#!/usr/bin/env node
// El Remanso — Servidor local para revisar el sitio antes de publicarlo.
// Imita a GitHub Pages: /salas -> salas.html, /materiales/ -> index.html,
// y lo que no existe -> 404.html.
// Uso: node tools/sitio/servidor.mjs [puerto]   (por defecto 8080)

import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const PUERTO = Number(process.argv[2]) || 8080;
const TIPOS = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain' };

async function existe(f) {
  try { return (await stat(f)).isFile(); } catch { return false; }
}

http.createServer(async (req, res) => {
  const ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const base = path.join(RAIZ, ruta);
  if (!base.startsWith(RAIZ)) { res.writeHead(403); res.end(); return; }
  const candidatos = ruta.endsWith('/') ? [path.join(base, 'index.html')] : [base, `${base}.html`, path.join(base, 'index.html')];
  for (const f of candidatos) {
    if (await existe(f)) {
      res.writeHead(200, { 'Content-Type': TIPOS[path.extname(f)] || 'application/octet-stream' });
      res.end(await readFile(f));
      return;
    }
  }
  res.writeHead(404, { 'Content-Type': TIPOS['.html'] });
  res.end(await readFile(path.join(RAIZ, '404.html')).catch(() => 'No encontrado'));
}).listen(PUERTO, () => console.log(`Sitio en http://localhost:${PUERTO}`));

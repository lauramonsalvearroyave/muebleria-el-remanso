#!/usr/bin/env node
// El Remanso — Generador del sitio completo (rediseno, brief de diciembre 2026).
//
// Lee el panel (Firestore, solo lo publico) y escribe TODO el sitio como HTML
// fijo, para que Google lea cada coleccion, pieza y material sin depender de
// JavaScript (brief, seccion 8). Las paginas no leen Firestore al abrirse.
//
//   index.html, colecciones.html, <coleccion>.html, exterior.html
//   piezas/<tipo-nombre>.html          una por pieza publicada
//   linea-remanso.html, materiales.html, materiales/<material>.html
//   como-trabajamos.html, contacto.html, enlaces.html, ayuda-legal.html, 404.html
//   catalogo.html y direcciones viejas -> redireccion a la nueva
//   sitemap.xml
//
// Uso: node tools/sitio/generar.mjs [--salida <carpeta>]

import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIAS, MATERIALES, REDIRECCIONES, SITIO, WA } from './contenido.mjs';
import { MARCA, usarEtiquetaGoogle, waHref, esc, ICONO } from './base.mjs';
import { cargarDatos } from './datos.mjs';
import * as P from './paginas.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const args = process.argv.slice(2);
const iSalida = args.indexOf('--salida');
const SALIDA = iSalida >= 0 ? path.resolve(args[iSalida + 1]) : RAIZ;

// Paginas hechas a mano antes del rediseno que este generador reemplaza. Fuera
// de esta lista, nunca pisa un archivo que no tenga una de sus marcas.
const REEMPLAZABLES = new Set(['index.html', 'contacto.html', 'ayuda-legal.html', 'enlaces.html', 'catalogo.html', '404.html']);
const MARCA_VIEJA = 'GENERADO por tools/generar-paginas.mjs';

function redireccion(destino, scriptAnclas = '') {
  return `<!DOCTYPE html>
${MARCA}
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, follow">
<title>El Remanso</title>
<link rel="canonical" href="${SITIO}${destino}">
<script>${scriptAnclas}location.replace(${JSON.stringify(destino)} + location.search);</script>
<meta http-equiv="refresh" content="0; url=${destino}">
</head>
<body>
<p><a href="${destino}">Continuar a El Remanso</a></p>
</body>
</html>
`;
}

// /catalogo tenia anclas que ya circulan (enlaces compartidos, WhatsApp
// Business, la bio): #remanso, #<coleccion> y #pieza-<id>. Cada una va a su
// pagina nueva; sin ancla, a /colecciones.
function redireccionCatalogo(d) {
  const mapa = { remanso: '/linea-remanso' };
  CATEGORIAS.forEach(c => { mapa[c.id] = `/${c.slug}`; });
  mapa['mesas-sillas-y-mecedoras'] = '/mesas-sillas-y-mecedoras';
  d.piezas.forEach(p => { mapa[`pieza-${p.id}`] = `/piezas/${p.slug}`; });
  const js = `var m=${JSON.stringify(mapa)},a=decodeURIComponent(location.hash.slice(1));if(m[a]){location.replace(m[a]+location.search);}else `;
  return redireccion('/colecciones', js);
}

function sitemap(rutas) {
  const hoy = new Date().toISOString().slice(0, 10);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas.map(r => `  <url><loc>${SITIO}${r}</loc><lastmod>${hoy}</lastmod></url>`).join('\n')}
</urlset>
`;
}

async function main() {
  const d = await cargarDatos({
    archivoMedidas: path.join(RAIZ, 'assets/data/fotos.json')
  });
  usarEtiquetaGoogle(d.etiquetaGoogle);
  const contenidoLegal = (await readFile(path.join(RAIZ, 'tools/sitio/legal.html'), 'utf8'))
    .replace(/class="btn btn-whatsapp"/g, 'class="btn btn-wa"')
    // El boton del contenido legal viejo no traia mensaje: lleva el general.
    .replace(/href="https:\/\/wa\.me\/573104599629"/g, `href="${esc(waHref(WA.general))}" data-wa="${esc(WA.general)}"`)
    .replace(/(class="btn btn-wa">)(Escríbenos por WhatsApp)<\/a>/g, `$1${ICONO.wa}<span>$2</span></a>`);

  const archivos = new Map();
  const indexables = [];
  const poner = (rel, html, ruta) => {
    archivos.set(rel, html);
    if (ruta) indexables.push(ruta);
  };

  poner('index.html', P.inicio(d), '/');
  poner('colecciones.html', P.colecciones(d), '/colecciones');
  for (const c of CATEGORIAS) poner(`${c.slug}.html`, P.categoria(d, c), `/${c.slug}`);
  poner('exterior.html', P.exterior(d), '/exterior');
  for (const p of d.piezas) poner(`piezas/${p.slug}.html`, P.pieza(d, p), `/piezas/${p.slug}`);
  poner('linea-remanso.html', P.linea(d), '/linea-remanso');
  const paginaMateriales = P.materiales(d);
  poner('materiales.html', paginaMateriales, '/materiales');
  // Copia en materiales/index.html: GitHub Pages podria mandar /materiales a
  // la carpeta materiales/ al existir las paginas de cada material.
  archivos.set('materiales/index.html', paginaMateriales);
  for (const m of MATERIALES) poner(`materiales/${m.slug}.html`, P.material(d, m), `/materiales/${m.slug}`);
  poner('como-trabajamos.html', P.oficio(), '/como-trabajamos');
  poner('contacto.html', P.contacto(), '/contacto');
  poner('ayuda-legal.html', P.legal(contenidoLegal), '/ayuda-legal');
  poner('enlaces.html', P.enlaces());
  poner('404.html', P.noEncontrada());

  archivos.set('catalogo.html', redireccionCatalogo(d));
  for (const [viejo, nuevo] of Object.entries(REDIRECCIONES)) {
    if (!archivos.has(`${viejo}.html`)) archivos.set(`${viejo}.html`, redireccion(nuevo));
  }

  // Piezas que ya no se publican (borradas, ocultas o renombradas): su pagina
  // vieja redirige al catalogo para no dejar enlaces rotos.
  const carpetaPiezas = path.join(SALIDA, 'piezas');
  if (existsSync(carpetaPiezas)) {
    for (const f of await readdir(carpetaPiezas)) {
      if (f.endsWith('.html') && !archivos.has(`piezas/${f}`)) archivos.set(`piezas/${f}`, redireccion('/colecciones'));
    }
  }

  archivos.set('sitemap.xml', sitemap(indexables));

  // Escribir solo lo que cambio.
  const cambiados = [];
  for (const [rel, contenido] of archivos) {
    const destino = path.join(SALIDA, rel);
    const actual = existsSync(destino) ? (await readFile(destino, 'utf8')).replace(/\r\n/g, '\n') : null;
    if (actual !== null && rel.endsWith('.html') && !actual.includes(MARCA) && !actual.includes(MARCA_VIEJA) && !REEMPLAZABLES.has(rel)) {
      throw new Error(`${rel} existe y no lo creó un generador: no se sobrescribe.`);
    }
    if (actual === contenido) continue;
    await mkdir(path.dirname(destino), { recursive: true });
    await writeFile(destino, contenido);
    cambiados.push(rel);
  }

  console.log(`Piezas publicadas: ${d.piezas.length} · páginas indexables: ${indexables.length}`);
  if (d.pendientes.length) console.log(`Pendientes del panel:\n  ${d.pendientes.join('\n  ')}`);
  console.log(cambiados.length ? `Archivos actualizados (${cambiados.length}).` : 'Sin cambios.');
}

main().catch(err => {
  console.error(err.message || err);
  process.exit(1);
});

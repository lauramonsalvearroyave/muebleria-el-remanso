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
import { CATEGORIAS, MATERIALES, REDIRECCIONES, SITIO, WA, IDIOMAS } from './contenido.mjs';
import { MARCA, usarEtiquetaGoogle, waHref, esc, ICONO } from './base.mjs';
import { cargarDatos, slugDe } from './datos.mjs';
import { setIdioma, registrarPiezasEn, rutaEn } from './idioma.mjs';
import * as EN from './i18n/en.mjs';
import * as CEN from './i18n/contenido-en.mjs';
import { PORTADA_SUGERIDA, COLECCION_SUGERIDA } from './contenido.mjs';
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

// Datos de las piezas en ingles: nombre con el tipo en ingles, definicion del
// panel (story_en) o el borrador (i18n/en.mjs), materiales en ingles. La
// direccion en ingles sale del nombre en ingles.
function datosEnIngles(d) {
  const porClave = clave => [...CEN.MATERIALES, CEN.MADERA].find(m => m.clave === clave) || null;
  const mapa = {};
  const piezas = d.piezas.map(p => {
    const nombre = EN.nombreEn(p.nombre);
    mapa[p.slug] = slugDe(nombre);
    return {
      ...p,
      nombre,
      // Sin texto en ingles no se muestra definicion (nunca el espanol en /en/).
      definicion: p.en.definicion || EN.DEFINICIONES[p.nombre] || '',
      nota: EN.NOTAS[p.nombre] || (p.nota ? '' : ''),
      seoTitle: p.en.seoTitle && p.en.seoTitle.length <= 60 ? p.en.seoTitle : '',
      seoDesc: p.en.seoDesc && p.en.seoDesc.length >= 140 && p.en.seoDesc.length <= 160 ? p.en.seoDesc : '',
      fotoAlt: {},
      material: p.material ? porClave(p.material.clave) : null,
      materiales: p.materiales.map(m => porClave(m.clave)).filter(Boolean),
      posibles: p.posibles.map(m => porClave(m.clave)).filter(Boolean)
    };
  });
  registrarPiezasEn(mapa);
  // Portada y fotos de coleccion: se resuelven con los nombres en espanol.
  const buscar = (nombre, i) => { const p = d.piezas.find(x => x.nombre === nombre && x.fotos[i]); return p ? { url: p.fotos[i], enfoque: (p.enfoques || {})[p.fotos[i]] || '' } : null; };
  const sug = buscar(PORTADA_SUGERIDA.pieza, PORTADA_SUGERIDA.foto);
  const portada = d.portada || (sug ? { ...sug, formato: PORTADA_SUGERIDA.formato } : null);
  const fotosColeccion = { ...d.fotosColeccion };
  for (const [id, [n, i]] of Object.entries(COLECCION_SUGERIDA)) if (!fotosColeccion[id]) { const f = buscar(n, i); if (f) fotosColeccion[id] = f; }
  return { ...d, piezas, piezasDe: id => piezas.filter(p => p.categoria === id), portada, fotosColeccion };
}

// En las paginas en ingles, cada enlace interno va a su version en ingles
// (si existe; /ayuda-legal y /enlaces quedan en espanol).
function traducirEnlaces(html) {
  // Los enlaces marcados hreflang="es" (selector de idioma, ayuda legal) se dejan.
  return html.replace(/(href|data-compartir)="(\/[^"]*)"( hreflang="es")?/g, (m, attr, ruta, es) => {
    if (es || ruta.startsWith('/assets/') || ruta.startsWith('/en/')) return m;
    const en = rutaEn(ruta);
    return en ? `${attr}="${en}"` : m;
  });
}

async function main() {
  const d = await cargarDatos({
    archivoMedidas: path.join(RAIZ, 'assets/data/fotos.json')
  });
  usarEtiquetaGoogle(d.etiquetaGoogle);
  // Idiomas: el ingles se genera si esta activo (contenido.mjs, IDIOMAS) o
  // con --con-ingles (vista previa para revisar antes de activarlo).
  const conIngles = IDIOMAS.en.activo || process.argv.includes('--con-ingles');
  if (conIngles) IDIOMAS.en.activo = true;
  setIdioma('es');
  const dEn = conIngles ? datosEnIngles(d) : null;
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

  // Historial de piezas (id -> direcciones que ha tenido y su coleccion).
  // Sirve para que una pieza renombrada lleve de su direccion vieja a la nueva
  // y una borrada u oculta lleve a su coleccion (nunca a una pagina rota).
  const archivoHistorial = path.join(SALIDA, 'assets/data/piezas-historial.json');
  const historial = existsSync(archivoHistorial) ? JSON.parse(await readFile(archivoHistorial, 'utf8')) : {};
  // Freno de seguridad: si el panel devuelve muchas menos piezas que la ultima
  // vez (Firestore caido, una consulta vacia), no se publica nada y el proceso
  // falla (GitHub avisa por correo). El sitio en linea sigue como estaba.
  const antes = Object.values(historial).filter(x => x.publicada).length;
  if (antes >= 10 && d.piezas.length < antes / 2 && !process.env.PERMITIR_MENOS_PIEZAS) {
    throw new Error(`El panel devolvió ${d.piezas.length} piezas y la última publicación tenía ${antes}. No se publica por seguridad. Si es correcto (se borraron muchas piezas), correr con PERMITIR_MENOS_PIEZAS=1.`);
  }
  for (const x of Object.values(historial)) x.publicada = false;
  for (const p of d.piezas) {
    const x = historial[p.id] || (historial[p.id] = { slugs: [] });
    if (!x.slugs.includes(p.slug)) x.slugs.push(p.slug);
    Object.assign(x, { actual: p.slug, nombre: p.nombre, coleccion: p.categoria, publicada: true });
  }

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

  // ---------- Version en ingles ----------
  // Mismas plantillas con setIdioma('en'); los enlaces internos se pasan a sus
  // direcciones en ingles. /enlaces, /ayuda-legal y la 404 quedan en espanol.
  if (dEn) {
    setIdioma('en');
    const archivoEn = ruta => (ruta === '/en/' ? 'en/index.html' : `${ruta.slice(1)}.html`);
    const ponerEn = (rutaEs, html) => {
      const ruta = rutaEn(rutaEs);
      poner(archivoEn(ruta), traducirEnlaces(html), ruta);
    };
    ponerEn('/', P.inicio(dEn));
    ponerEn('/colecciones', P.colecciones(dEn));
    for (const c of CEN.CATEGORIAS) ponerEn(`/${c.slug}`, P.categoria(dEn, c));
    ponerEn('/exterior', P.exterior(dEn));
    for (const pz of dEn.piezas) ponerEn(`/piezas/${pz.slug}`, P.pieza(dEn, pz));
    ponerEn('/linea-remanso', P.linea(dEn));
    const matEn = traducirEnlaces(P.materiales(dEn));
    poner('en/materials.html', matEn, '/en/materials');
    archivos.set('en/materials/index.html', matEn);
    for (const m of CEN.MATERIALES) ponerEn(`/materiales/${m.slug}`, P.material(dEn, m));
    ponerEn('/como-trabajamos', P.oficio());
    ponerEn('/contacto', P.contacto());
    setIdioma('es');
  }

  archivos.set('catalogo.html', redireccionCatalogo(d));
  for (const [viejo, nuevo] of Object.entries(REDIRECCIONES)) {
    if (!archivos.has(`${viejo}.html`)) archivos.set(`${viejo}.html`, redireccion(nuevo));
  }

  // Direcciones viejas de piezas: renombrada -> su direccion nueva; borrada u
  // oculta -> su coleccion.
  const slugColeccion = Object.fromEntries(CATEGORIAS.map(c => [c.id, c.slug]));
  for (const x of Object.values(historial)) {
    const destino = x.publicada ? `/piezas/${x.actual}` : `/${slugColeccion[x.coleccion] || 'colecciones'}`;
    for (const s of x.slugs) {
      if (!archivos.has(`piezas/${s}.html`)) archivos.set(`piezas/${s}.html`, redireccion(destino));
    }
  }

  // Cualquier otra pagina de pieza que quede (de antes del historial): al catalogo.
  const carpetaPiezas = path.join(SALIDA, 'piezas');
  if (existsSync(carpetaPiezas)) {
    for (const f of await readdir(carpetaPiezas)) {
      if (f.endsWith('.html') && !archivos.has(`piezas/${f}`)) archivos.set(`piezas/${f}`, redireccion('/colecciones'));
    }
  }

  archivos.set('sitemap.xml', sitemap(indexables));
  archivos.set('assets/data/piezas-historial.json', JSON.stringify(Object.fromEntries(Object.entries(historial).sort(([a], [b]) => a.localeCompare(b))), null, 1) + '\n');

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

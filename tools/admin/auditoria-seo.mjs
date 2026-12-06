// node tools/admin/auditoria-seo.mjs <raiz>  -> revision de SEO tecnico (brief 8) sobre el HTML generado
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = process.argv[2];
const SITIO = 'https://muebleriaelremanso.com';
const MARCA = 'GENERADO por tools/sitio/generar.mjs';
const problemas = [];
const avisos = [];
const mal = (p, t) => problemas.push(`${p}: ${t}`);
const ojo = (p, t) => avisos.push(`${p}: ${t}`);

function archivos(dir, base = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const rel = path.posix.join(base, e.name);
    if (e.isDirectory()) return ['assets', 'tools', 'docs', 'node_modules', '.git', '.github'].includes(e.name) ? [] : archivos(path.join(dir, e.name), rel);
    return e.name.endsWith('.html') ? [rel] : [];
  });
}
const rutaDe = f => '/' + f.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
const leer = f => fs.readFileSync(path.join(RAIZ, f), 'utf8');
const attr = (tag, a) => { const m = tag.match(new RegExp(`\\s${a}="([^"]*)"`)); return m ? m[1] : null; };
const meta = (h, nombre) => { const m = h.match(new RegExp(`<meta (?:name|property)="${nombre}" content="([^"]*)"`)); return m ? m[1] : null; };
const decod = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const todos = archivos(RAIZ);
const paginas = {}; // ruta -> info
for (const f of todos) {
  const h = leer(f);
  const generado = h.includes(MARCA);
  const robots = meta(h, 'robots') || '';
  const refresh = /http-equiv="refresh"/i.test(h) || /location\.replace\(/.test(h);
  paginas[rutaDe(f)] = { f, h, generado, robots, redireccion: refresh && !/<h1/i.test(h) };
}

const sitemap = fs.readFileSync(path.join(RAIZ, 'sitemap.xml'), 'utf8');
const enSitemap = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(SITIO, '') || '/'));
const robotsTxt = fs.readFileSync(path.join(RAIZ, 'robots.txt'), 'utf8');

const titulos = new Map(), descs = new Map(), h1s = new Map(), ogs = new Map();
for (const [ruta, p] of Object.entries(paginas)) {
  const { h, f } = p;
  if (!p.generado) { ojo(ruta, `no lo genera tools/sitio (archivo ${f})${p.redireccion ? ' — redirección' : ''}${p.robots ? ' robots=' + p.robots : ''}`); continue; }
  if (p.redireccion) {
    if (enSitemap.has(ruta)) mal(ruta, 'redirección incluida en el sitemap');
    if (!/noindex/.test(p.robots)) ojo(ruta, 'redirección sin noindex');
    continue;
  }
  const noindex = /noindex/.test(p.robots);
  if (!/<html lang="es"/.test(h)) mal(ruta, 'sin lang="es"');
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = meta(h, 'description');
  const canon = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  const nH1 = (h.match(/<h1[\s>]/g) || []).length;
  if (!title) mal(ruta, 'sin title'); else {
    const t = decod(title);
    if (t.length > 60) mal(ruta, `title de ${t.length} caracteres`);
    if (!noindex) { if (titulos.has(t)) mal(ruta, `title repetido con ${titulos.get(t)}`); else titulos.set(t, ruta); }
  }
  if (!desc) mal(ruta, 'sin meta description'); else {
    const d = decod(desc);
    if (!noindex && (d.length < 140 || d.length > 160)) mal(ruta, `description de ${d.length} caracteres`);
    if (!noindex) { if (descs.has(d)) mal(ruta, `description repetida con ${descs.get(d)}`); else descs.set(d, ruta); }
  }
  if (canon && canon !== SITIO + ruta) continue; // copia con canonical a otra pagina (/materiales/)
  if (nH1 !== 1) mal(ruta, `${nH1} H1`);
  else { const t = h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, '').trim(); if (!noindex) { if (h1s.has(t)) mal(ruta, `H1 repetido con ${h1s.get(t)}`); else h1s.set(t, ruta); } }
  if (!canon) mal(ruta, 'sin canonical');
  else if (canon !== SITIO + ruta && !(ruta === '/materiales/' && canon === SITIO + '/materiales')) mal(ruta, `canonical ${canon} (esperado ${SITIO + ruta})`);
  if (!meta(h, 'og:title')) mal(ruta, 'sin og:title');
  if (!meta(h, 'og:description')) mal(ruta, 'sin og:description');
  const og = meta(h, 'og:image');
  if (!og) mal(ruta, 'sin og:image');
  else {
    if (!/w_1200,h_630/.test(og) && !og.includes('/assets/img/og/')) ojo(ruta, `og:image no es 1200×630 propia: ${og.slice(0, 90)}`);
    if (!noindex && canon === SITIO + ruta) { if (ogs.has(og)) ojo(ruta, `og:image igual a ${ogs.get(og)}`); else ogs.set(og, ruta); }
  }
  // Indexacion y sitemap
  if (noindex && enSitemap.has(ruta)) mal(ruta, 'noindex pero esta en el sitemap');
  if (!noindex && canon === SITIO + ruta && !enSitemap.has(ruta) && ruta !== '/404') mal(ruta, 'indexable pero falta en el sitemap');
  if (noindex && !['/enlaces', '/404'].includes(ruta)) ojo(ruta, `noindex (${p.robots})`);
  // JSON-LD
  const lds = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => { try { return JSON.parse(m[1]); } catch { mal(ruta, 'JSON-LD inválido'); return {}; } });
  const tipos = lds.map(o => o['@type']);
  const negocio = lds.find(o => o['@type'] === 'FurnitureStore');
  if (!negocio) mal(ruta, 'sin FurnitureStore');
  else for (const k of ['name', 'address', 'geo', 'hasMap', 'telephone', 'openingHoursSpecification', 'url', 'logo', 'sameAs']) if (!negocio[k]) mal(ruta, `FurnitureStore sin ${k}`);
  if (/class="contenedor migas"/.test(h) && !tipos.includes('BreadcrumbList')) mal(ruta, 'migas sin BreadcrumbList');
  if (JSON.stringify(lds).includes('"offers"') || tipos.includes('Product')) mal(ruta, 'Product u offers en JSON-LD');
  if (/class="rejilla-piezas"/.test(h) && /^\/(salas|comedores|mesas-sillas-y-mecedoras|camas-nido-y-columpios|asoleadoras|exterior|colecciones)$/.test(ruta) && !tipos.includes('ItemList')) mal(ruta, 'rejilla sin ItemList');
  // Imagenes
  const imgs = [...h.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  imgs.forEach((t, i) => {
    if ((!attr(t, 'width') || !attr(t, 'height')) && !/visor__img/.test(t)) mal(ruta, `img sin width/height: ${t.slice(0, 80)}`);
    const alt = attr(t, 'alt');
    if (alt === null) mal(ruta, `img sin alt: ${t.slice(0, 80)}`);
  });
  // Enlaces internos
  for (const m of h.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = decod(m[1]);
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const [sinHash] = href.split('#');
    const limpio = sinHash.split('?')[0] || '/';
    const destino = paginas[limpio] || paginas[limpio.replace(/\/$/, '')] || paginas[limpio + '/'] ;
    const esArchivo = /\.[a-z0-9]+$/i.test(limpio) && fs.existsSync(path.join(RAIZ, limpio));
    if (!destino && !esArchivo) mal(ruta, `enlace roto ${href}`);
    else if (destino && destino.redireccion) ojo(ruta, `enlace a una redirección ${href}`);
  }
}

// Sitemap: todo lo listado existe
for (const r of enSitemap) if (!paginas[r] || paginas[r].redireccion) mal('sitemap', `URL que no es página: ${r}`);
if (!/Sitemap: https:\/\/muebleriaelremanso\.com\/sitemap\.xml/.test(robotsTxt)) mal('robots.txt', 'no declara el sitemap');
for (const l of robotsTxt.split('\n').filter(l => /^Disallow:/i.test(l))) ojo('robots.txt', l.trim());

console.log(`Páginas HTML: ${Object.keys(paginas).length} · en sitemap: ${enSitemap.size}`);
console.log(`\nPROBLEMAS (${problemas.length}):`); problemas.forEach(p => console.log('  ✗ ' + p));
console.log(`\nAVISOS (${avisos.length}):`); avisos.forEach(p => console.log('  · ' + p));

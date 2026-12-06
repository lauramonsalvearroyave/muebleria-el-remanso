#!/usr/bin/env node
// El Remanso — Imagenes para compartir (Open Graph) de 1200 x 630, una propia
// por pagina (brief, seccion 8). Las paginas de pieza usan su propia foto; las
// demas llevan una tarjeta de la marca: foto real a la izquierda y, a la
// derecha, el medallon, el antetitulo y el titulo de la pagina.
//
// Lo corre solo el proceso automatico de GitHub antes de generar el sitio:
// cada tarjeta se rehace solo si cambio su foto o su titulo (huella guardada
// en assets/img/og/indice.json); si nada cambio, ni siquiera abre Chrome.
// Escribe assets/img/og/<pagina>.jpg, y el generador las usa solas si
// existen (base.mjs, head()).
//
// Uso: node tools/sitio/tarjetas-og.mjs [--todas]  [CHROME=/ruta/a/chrome]

import { spawn } from 'node:child_process';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { CATEGORIAS, EXTERIOR, MATERIALES, SEO, PORTADA_SUGERIDA, COLECCION_SUGERIDA } from './contenido.mjs';
import { cargarDatos } from './datos.mjs';
import { clFoto } from './base.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const SALIDA = path.join(RAIZ, 'assets/img/og');
const CHROME = process.env.CHROME || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium-browser', '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].find(existsSync);

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function plantilla({ foto, antetitulo, titulo, medallon }) {
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@800;900&family=Nunito+Sans:wght@700&display=swap" rel="stylesheet">
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; display: flex; background: #FBF6EC; font-family: 'Nunito Sans', sans-serif; color: #2B2620; overflow: hidden; }
  .foto { width: 640px; height: 630px; flex: 0 0 640px; object-fit: cover; background: #F1E7D4; display: block; }
  .texto { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 22px; padding: 56px 56px 56px 52px; }
  .medallon { width: 96px; height: 96px; }
  .ante { display: flex; align-items: center; gap: 14px; font-size: 17px; font-weight: 700; letter-spacing: .2em; text-transform: uppercase; color: #5E5246; }
  .ante::before { content: ''; width: 40px; height: 2px; background: #C08A2E; }
  h1 { font-family: 'Nunito', sans-serif; font-weight: 900; font-size: 50px; line-height: 1.08; letter-spacing: -.01em; }
  .pie { font-size: 19px; font-weight: 700; color: #5E5246; }
  .pie b { color: #2B2620; }
</style></head><body>
  ${foto ? `<img class="foto" src="${esc(foto)}" alt="">` : '<div class="foto"></div>'}
  <div class="texto">
    <img class="medallon" src="${medallon}" alt="">
    <div class="ante">${esc(antetitulo)}</div>
    <h1>${esc(titulo)}</h1>
    <div class="pie"><b>El Remanso</b> · Tejido a mano en Envigado</div>
  </div>
</body></html>`;
}

async function abrirChrome() {
  if (!CHROME) throw new Error('No encontré Google Chrome. Indica la ruta con CHROME=...');
  const puerto = 9400 + Math.floor(Math.random() * 400);
  const proc = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', ...(process.env.CI ? ['--no-sandbox'] : []), `--remote-debugging-port=${puerto}`, `--user-data-dir=${path.join(os.tmpdir(), 'og-remanso-' + puerto)}`, 'about:blank']);
  const dormir = ms => new Promise(r => setTimeout(r, ms));
  let ws;
  for (let i = 0; i < 50 && !ws; i++) {
    try {
      const l = await (await fetch(`http://127.0.0.1:${puerto}/json`)).json();
      const p = l.find(x => x.type === 'page');
      if (p) ws = new WebSocket(p.webSocketDebuggerUrl);
    } catch { /* aun no abre */ }
    if (!ws) await dormir(200);
  }
  if (!ws) throw new Error('Chrome no respondió');
  await new Promise(r => { ws.onopen = r; });
  let id = 0; const pend = {};
  ws.onmessage = m => { const d = JSON.parse(m.data); if (pend[d.id]) { pend[d.id](d.result || d.error); delete pend[d.id]; } };
  const cmd = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
  await cmd('Page.enable');
  await cmd('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  return {
    async foto(html) {
      const { frameId } = await cmd('Page.getFrameTree').then(r => r.frameTree.frame).then(f => ({ frameId: f.id }));
      await cmd('Page.setDocumentContent', { frameId, html });
      // Espera fuentes e imagenes (Cloudinary puede tardar la primera vez que
      // arma un recorte). Si una foto no llega, se avisa en vez de guardar
      // una tarjeta vacia.
      let listo = false;
      for (let i = 0; i < 200 && !listo; i++) {
        const r = await cmd('Runtime.evaluate', { expression: `document.fonts.status === 'loaded' && [...document.images].every(i => i.complete && i.naturalWidth > 0)`, returnByValue: true });
        listo = !!(r.result && r.result.value);
        if (!listo) await dormir(150);
      }
      if (!listo) throw new Error('una foto no cargó a tiempo');
      await dormir(150);
      const r = await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 86, clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
      return Buffer.from(r.data, 'base64');
    },
    cerrar() { try { ws.close(); } catch {} proc.kill(); }
  };
}

const d = await cargarDatos({
  archivoMedidas: path.join(RAIZ, 'assets/data/fotos.json')
});
const conFoto = ps => ps.filter(p => p.fotos.length);
const fotoDe = p => (p ? clFoto(p.fotos[0], `c_fill,g_${(p.enfoques[p.fotos[0]] && { centro: 'center', arriba: 'north', abajo: 'south', izquierda: 'west', derecha: 'east' }[p.enfoques[p.fotos[0]]]) || 'auto'},w_640,h_630,f_jpg,q_auto`) : '');
const textura = m => (d.fotosMateriales[m.clave] ? clFoto(d.fotosMateriales[m.clave], 'c_fill,g_auto,w_640,h_630,f_jpg,q_auto') : '');
const insignia = conFoto(d.piezas.filter(p => p.insignia));
const heroe = insignia.find(p => p.categoria === 'salas') || conFoto(d.piezas)[0];
// Cada pagina con una foto distinta: la de la pieza Remanso queda para el
// inicio y la pagina de esa pieza; las colecciones usan otra de sus piezas.
const otraDe = id => conFoto(d.piezasDe(id)).find(p => !p.insignia) || conFoto(d.piezasDe(id))[0];
const destacada = conFoto(d.piezas).find(p => p.destacada && !p.insignia && !CATEGORIAS.some(c => otraDe(c.id) === p)) || conFoto(d.piezas)[1];
const exterior = conFoto(d.piezas.filter(p => p.exterior)).find(p => !p.insignia && !CATEGORIAS.some(c => otraDe(c.id) === p)) || conFoto(d.piezas.filter(p => p.exterior))[0];
const lineaFoto = insignia.find(p => p !== heroe) || heroe;
// Inicio y colecciones: la portada y las fotos de coleccion del panel, o las
// sugeridas (las mismas que muestra el sitio).
const GRAV = { centro: 'center', arriba: 'north', abajo: 'south', izquierda: 'west', derecha: 'east' };
const fotoUrl = (url, enfoque) => (url ? clFoto(url, `c_fill,g_${GRAV[enfoque] || 'auto'},w_640,h_630,f_jpg,q_auto`) : '');
const sugerida = (nombre, i) => { const p = d.piezas.find(x => x.nombre === nombre && x.fotos[i]); return p ? { url: p.fotos[i], enfoque: p.enfoques[p.fotos[i]] || '' } : null; };
const portada = d.portada || sugerida(PORTADA_SUGERIDA.pieza, PORTADA_SUGERIDA.foto);
const fotoColeccion = c => d.fotosColeccion[c.id] || (COLECCION_SUGERIDA[c.id] && sugerida(...COLECCION_SUGERIDA[c.id]));

const tarjetas = [
  ['inicio', portada ? fotoUrl(portada.url, portada.enfoque) : fotoDe(heroe), 'Mueblería artesanal', 'Muebles con el alma de la fibra natural'],
  ['colecciones', fotoDe(destacada), 'Catálogo', 'Muebles tejidos a mano, a tu medida'],
  ...CATEGORIAS.map(c => { const f = fotoColeccion(c); return [c.slug, f ? fotoUrl(f.url, f.enfoque) : fotoDe(otraDe(c.id)), 'Colección', c.seo.h1]; }),
  ['exterior', fotoDe(exterior), 'Exterior', EXTERIOR.seo.h1],
  ['linea-remanso', fotoDe(lineaFoto), 'Línea Insignia', 'Lo mejor de nuestro oficio'],
  ['materiales', textura(MATERIALES[0]), 'Materiales', 'Seis materiales, un mismo oficio'],
  ...MATERIALES.map(m => [`materiales/${m.slug}`, textura(m), 'Material', m.seo.h1 || `Muebles en ${m.nombre.toLowerCase()}`]),
  ['como-trabajamos', textura(MATERIALES.find(m => m.clave === 'rattan') || MATERIALES[1]), 'Cómo trabajamos', 'Muebles a la medida, tejidos sin prisa'],
  ['contacto', fotoDe(conFoto(d.piezasDe('salas')).find(p => !p.insignia && p !== otraDe('salas'))), 'Visítanos', 'Taller en el km 17 vía Las Palmas, Envigado'],
  ['enlaces', fotoDe(conFoto(d.piezasDe('camas-nido-y-columpios')).find(p => p !== otraDe('camas-nido-y-columpios') && !p.insignia)), 'El Remanso', 'Muebles tejidos a mano, hechos a tu medida'],
  ['ayuda-legal', textura(MATERIALES.find(m => m.clave === 'yare') || MATERIALES[2]), 'Ayuda y legal', 'Estamos para ayudarte'],
  ['404', textura(MATERIALES.find(m => m.clave === 'mimbre') || MATERIALES[0]), 'Página no encontrada', 'Mira nuestras colecciones']
];

// Solo se rehacen las tarjetas cuya foto o texto cambio (o cuyo archivo falta).
const VERSION = 'v1';
const archivoIndice = path.join(SALIDA, 'indice.json');
const indice = existsSync(archivoIndice) ? JSON.parse(await readFile(archivoIndice, 'utf8')) : {};
const huella = t => createHash('sha1').update([VERSION, ...t.slice(1)].join('|')).digest('hex').slice(0, 12);
const todas = process.argv.includes('--todas');
const pendientes = tarjetas.filter(t => todas || indice[t[0]] !== huella(t) || !existsSync(path.join(SALIDA, `${t[0]}.jpg`)));
if (!pendientes.length) {
  console.log('Imágenes para compartir: sin cambios.');
  process.exit(0);
}

const medallon = 'data:image/png;base64,' + (await readFile(path.join(RAIZ, 'assets/img/marca/medallon-256.png'))).toString('base64');
const chrome = await abrirChrome();
try {
  for (const t of pendientes) {
    const [nombre, foto, antetitulo, titulo] = t;
    const archivo = path.join(SALIDA, `${nombre}.jpg`);
    await mkdir(path.dirname(archivo), { recursive: true });
    await writeFile(archivo, await chrome.foto(plantilla({ foto, antetitulo, titulo, medallon })));
    indice[nombre] = huella(t);
    console.log(`  ${path.relative(RAIZ, archivo)}`);
  }
} finally {
  chrome.cerrar();
  await writeFile(archivoIndice, JSON.stringify(Object.fromEntries(Object.entries(indice).sort(([x], [y]) => x.localeCompare(y))), null, 1) + '\n');
}
console.log(`Imágenes para compartir: ${pendientes.length} rehechas de ${tarjetas.length}.`);
void SEO;

// node tools/admin/verificar-sitio.mjs <base> <raiz>  -> Fase 5 / verificacion posterior: WhatsApp, eventos GA4 (sin enviar nada a Google), gclid, redirecciones, sin Firestore al cargar. Ej: node tools/admin/verificar-sitio.mjs https://muebleriaelremanso.com .
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const BASE = process.argv[2] || 'http://localhost:8090';
const RAIZ = process.argv[3];
const dormir = ms => new Promise(r => setTimeout(r, ms));
const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', '--disable-gpu', '--remote-debugging-port=9336', `--user-data-dir=${process.env.TEMP}/cdp-verificar`, 'about:blank']);
let ws;
for (let i = 0; i < 40 && !ws; i++) { try { const l = await (await fetch('http://127.0.0.1:9336/json')).json(); const p = l.find(x => x.type === 'page'); if (p) ws = new WebSocket(p.webSocketDebuggerUrl); } catch {} if (!ws) await dormir(250); }
await new Promise(r => { ws.onopen = r; });
let id = 0; const pend = {}; const pedidos = [];
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d.result || d.error); delete pend[d.id]; } if (d.method === 'Network.requestWillBeSent') pedidos.push(d.params.request.url); };
const cmd = (method, params = {}) => new Promise(r => { pend[++id] = r; ws.send(JSON.stringify({ id, method, params })); });
await cmd('Page.enable'); await cmd('Runtime.enable'); await cmd('Network.enable');
// No mandar nada real a Google Analytics desde las pruebas.
await cmd('Network.setBlockedURLs', { urls: ['*googletagmanager.com*', '*google-analytics.com*', '*analytics.google.com*'] });
await cmd('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
const ev = async (expr) => { const r = await cmd('Runtime.evaluate', { expression: `(async()=>{${expr}})()`, awaitPromise: true, returnByValue: true }); return r.result ? r.result.value : r; };
async function ir(url, espera = 1800) { pedidos.length = 0; await cmd('Page.navigate', { url }); await dormir(espera); }

const fallas = [], ok = [];
const MSG = {
  general: 'Hola Mueblería El Remanso, les escribo desde la página web. Me gustaría contarles una idea para un mueble.',
  linea: 'Hola Mueblería El Remanso, les escribo desde la página web. Me interesa una pieza de la Línea Remanso.',
  enlaces: 'Hola Mueblería El Remanso, les escribo desde Instagram. Quiero cotizar un mueble.'
};
const CAT = { '/salas': 'Salas', '/comedores': 'Comedores', '/mesas-sillas-y-mecedoras': 'Mesas, Sillas y Mecedoras', '/camas-nido-y-columpios': 'Camas Nido y Columpios', '/asoleadoras': 'Asoleadoras', '/exterior': 'Muebles para exterior' };

// Todas las paginas del sitemap + las no indexables.
const sitemap = fs.readFileSync(path.join(RAIZ, 'sitemap.xml'), 'utf8');
const rutas = [...sitemap.matchAll(/<loc>https:\/\/muebleriaelremanso\.com([^<]*)<\/loc>/g)].map(m => m[1] || '/').concat(['/enlaces', '/404']);

let totalBotones = 0, totalEventos = 0;
for (const ruta of rutas) {
  await ir(BASE + ruta, 1200);
  const r = await ev(`
    const as = [...document.querySelectorAll('a[href^="https://wa.me/"]')];
    const out = as.map(a => ({ texto: new URL(a.href).searchParams.get('text'), num: a.href.split('?')[0], pieza: a.dataset.pieza || '', visible: !!(a.offsetWidth || a.offsetHeight), etiqueta: (a.textContent || '').trim().slice(0, 40) }));
    // Clic en cada uno sin navegar: el evento clic_whatsapp debe llegar a dataLayer.
    const antes = dataLayer.length;
    window.open = () => null;
    as.forEach(a => { a.addEventListener('click', e => e.preventDefault(), { once: true }); a.click(); });
    const evs = dataLayer.slice(antes).filter(x => x[0] === 'event').map(x => ({ n: x[1], p: x[2] }));
    const dest = [...document.querySelectorAll('a[data-destino]')].map(a => { a.addEventListener('click', e => e.preventDefault(), { once: true }); a.click(); return a.dataset.destino; });
    const evs2 = dataLayer.slice(antes).filter(x => x[0] === 'event' && x[1] === 'clic_como_llegar').map(x => x[2]);
    return { out, evs, dest, evs2, h1: (document.querySelector('h1') || {}).textContent };`);
  const firebase = pedidos.filter(u => /firestore\.googleapis|firebasejs|firebase-init/.test(u));
  if (firebase.length) fallas.push(`${ruta}: lee Firebase al abrir (${firebase[0].slice(0, 80)})`);
  if (!r || !r.out) { fallas.push(`${ruta}: no se pudo revisar`); continue; }
  totalBotones += r.out.length;
  if (!r.out.length && ruta !== '/404') fallas.push(`${ruta}: sin botones de WhatsApp`);
  for (const b of r.out) {
    if (b.num !== 'https://wa.me/573104599629') fallas.push(`${ruta}: número equivocado ${b.num}`);
    if (!b.texto) { fallas.push(`${ruta}: botón "${b.etiqueta}" sin mensaje`); continue; }
    let esperado;
    // Paginas en ingles: saludo en ingles (i18n/en.mjs, WA).
    if (ruta.startsWith('/en/') || ruta === '/en') {
      const hi = "Hi Mueblería El Remanso, I'm writing from your website";
      if (b.pieza) esperado = new RegExp(`^${hi}\\. I'm interested in the ${b.pieza.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( in [a-z ]+)?\\.$`);
      else if (/^\/en\/(living-rooms|dining-sets|tables-chairs-rocking-chairs|daybeds-hanging-chairs|sun-loungers|outdoor-furniture)$/.test(ruta)) esperado = new RegExp(`^${hi}, from the .+ page\\.$`);
      else if (ruta === '/en/remanso-line') esperado = `${hi}. I'm interested in a piece from the Remanso Line.`;
      else if (ruta.startsWith('/en/pieces/')) esperado = new RegExp(`^${hi}\\. I'm interested in the .+\\.$`);
      else esperado = `${hi}. I'd like to tell you about an idea for a piece of furniture.`;
    } else if (b.pieza) esperado = new RegExp(`^Hola Mueblería El Remanso, les escribo desde la página web\\. Me interesa la pieza ${b.pieza.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( en [a-záéíóúñ ]+)?\\.$`);
    else if (CAT[ruta]) esperado = `Hola Mueblería El Remanso, les escribo desde la página de ${CAT[ruta]}.`;
    else if (ruta === '/linea-remanso') esperado = MSG.linea;
    else if (ruta === '/enlaces') esperado = MSG.enlaces;
    else if (ruta.startsWith('/piezas/')) esperado = /^Hola Mueblería El Remanso, les escribo desde la página web\. Me interesa la pieza .+\.$/;
    else esperado = MSG.general;
    const bien = typeof esperado === 'string' ? b.texto === esperado : esperado.test(b.texto);
    if (!bien) fallas.push(`${ruta}: "${b.etiqueta}" → "${b.texto}"`);
  }
  const clics = r.evs.filter(e => e.n === 'clic_whatsapp');
  totalEventos += clics.length;
  if (clics.length !== r.out.length) fallas.push(`${ruta}: ${r.out.length} botones pero ${clics.length} eventos clic_whatsapp`);
  for (const e of clics) {
    const idioma = ruta.startsWith('/en/') ? 'en' : 'es';
    if (e.p.idioma !== idioma) fallas.push(`${ruta}: clic_whatsapp con idioma=${e.p.idioma} (esperado ${idioma})`);
    if (e.p.pagina !== ruta && !(ruta.endsWith('/') && e.p.pagina + '/' === ruta)) fallas.push(`${ruta}: clic_whatsapp con pagina=${e.p.pagina}`);
  }
  if (r.dest.length && r.evs2.length !== r.dest.length) fallas.push(`${ruta}: ${r.dest.length} enlaces Maps/Waze y ${r.evs2.length} eventos clic_como_llegar`);
  for (const e of r.evs2) if (!['google_maps', 'waze'].includes(e.destino) || !e.pagina) fallas.push(`${ruta}: clic_como_llegar mal ${JSON.stringify(e)}`);
}
ok.push(`${rutas.length} páginas · ${totalBotones} botones de WhatsApp · ${totalEventos} eventos clic_whatsapp`);

// Pieza: el material elegido va en el mensaje y en el evento.
await ir(BASE + '/piezas/sala-remanso');
const mat = await ev(`
  const b = [...document.querySelectorAll('.material-boton')].find(x => x.dataset.material === 'Sintético') || document.querySelector('.material-boton');
  b.click(); await new Promise(r => setTimeout(r, 200));
  const a = document.querySelector('.ficha a[href^="https://wa.me/"]');
  const antes = dataLayer.length; a.addEventListener('click', e => e.preventDefault(), { once: true }); a.click();
  const e = dataLayer.slice(antes).find(x => x[1] === 'clic_whatsapp');
  return { texto: new URL(a.href).searchParams.get('text'), evento: e && e[2], uso: (document.querySelector('[data-uso]') || {}).textContent };`);
if (/en sintético\.$/.test(mat.texto) && mat.evento && mat.evento.material && mat.evento.pieza === 'Sala Remanso' && /exterior/i.test(mat.uso)) ok.push(`Selector de material: "${mat.texto}" · evento ${JSON.stringify(mat.evento)} · "${mat.uso}"`);
else fallas.push(`Selector de material: ${JSON.stringify(mat)}`);

// Me interesa: formulario_enviado + clic_whatsapp (sin guardar nada: se corta Firebase).
await cmd('Network.setBlockedURLs', { urls: ['*googletagmanager.com*', '*google-analytics.com*', '*analytics.google.com*', '*firestore.googleapis.com*', '*firebase-init.js*'] });
const mi = await ev(`
  window.open = () => null;
  const btn = document.querySelector('[data-me-interesa]'); if (!btn) return 'sin botón';
  btn.click(); await new Promise(r => setTimeout(r, 200));
  const f = document.querySelector('#me-interesa form, [data-form="me-interesa"], .modal form');
  if (!f) return 'sin formulario';
  f.nombre.value = 'Prueba'; f.telefono.value = '3000000000';
  const c = f.querySelector('input[type=checkbox]'); if (c) c.checked = true;
  const antes = dataLayer.length; f.requestSubmit();
  return dataLayer.slice(antes).filter(x => x[0] === 'event').map(x => [x[1], x[2]]);`);
if (Array.isArray(mi) && mi.some(e => e[0] === 'formulario_enviado' && e[1].formulario === 'me_interesa' && e[1].pagina) && mi.some(e => e[0] === 'clic_whatsapp')) ok.push(`«Me interesa»: ${JSON.stringify(mi)}`);
else fallas.push(`«Me interesa»: ${JSON.stringify(mi)}`);

await ir(BASE + '/contacto');
const fc = await ev(`
  window.open = () => null;
  const f = document.querySelector('[data-form="contacto"]'); if (!f) return 'sin formulario';
  f.nombre.value = 'Prueba'; f.telefono.value = '3000000000'; if (f.mensaje) f.mensaje.value = 'Prueba';
  f.querySelectorAll('input[type=checkbox][required]').forEach(c => c.checked = true);
  const antes = dataLayer.length; f.requestSubmit();
  return dataLayer.slice(antes).filter(x => x[0] === 'event').map(x => [x[1], x[2]]);`);
if (Array.isArray(fc) && fc.some(e => e[0] === 'formulario_enviado' && e[1].formulario === 'contacto')) ok.push(`Formulario de contacto: ${JSON.stringify(fc)}`);
else fallas.push(`Formulario de contacto: ${JSON.stringify(fc)}`);
await cmd('Network.setBlockedURLs', { urls: ['*googletagmanager.com*', '*google-analytics.com*', '*analytics.google.com*'] });

// gclid: se conserva toda la visita.
await ir(BASE + '/exterior?gclid=PRUEBA123&utm_source=google');
await ir(BASE + '/piezas/sala-remanso');
const g = await ev(`return [...document.querySelectorAll('a[href^="https://wa.me/"]')].map(a => new URL(a.href).searchParams.get('text')).every(t => t.endsWith('(vi su anuncio)'));`);
await ir(BASE + '/contacto');
const g2 = await ev(`return [...document.querySelectorAll('a[href^="https://wa.me/"]')].every(a => new URL(a.href).searchParams.get('text').endsWith('(vi su anuncio)'));`);
if (g && g2) ok.push('gclid: "(vi su anuncio)" se conserva al navegar (exterior → pieza → contacto)'); else fallas.push(`gclid no se conserva (${g}, ${g2})`);

// Redirecciones.
const redirs = { '/columpios': '/camas-nido-y-columpios', '/sillas-y-mecedoras': '/mesas-sillas-y-mecedoras', '/clientes': '/colecciones', '/hoteles': '/colecciones', '/catalogo': '/colecciones', '/catalogo#remanso': '/linea-remanso', '/catalogo#salas': '/salas', '/catalogo#camas-nido-y-columpios': '/camas-nido-y-columpios', '/catalogo?utm_source=ig#pieza-Rvy3hEhkmgImWiO6zjp3': '/piezas/sala-remanso?utm_source=ig' };
for (const [desde, hacia] of Object.entries(redirs)) {
  await ir(BASE + desde, 1500);
  const u = await ev(`return location.pathname + location.search`);
  if (u === hacia) ok.push(`${desde} → ${u}`); else fallas.push(`Redirección ${desde} → ${u} (esperado ${hacia})`);
}

console.log('BIEN:'); ok.forEach(t => console.log('  ✓ ' + t));
console.log(`\nFALLAS (${fallas.length}):`); fallas.forEach(t => console.log('  ✗ ' + t));
chrome.kill(); process.exit(0);

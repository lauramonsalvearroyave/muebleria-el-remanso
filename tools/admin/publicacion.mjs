#!/usr/bin/env node
// El Remanso — Pasos del dia de publicacion, sin entrar al panel.
//
//   node tools/admin/publicacion.mjs respaldo  [--salida <carpeta>]
//       Copia completa del catalogo (categorias, productos y ajustes) tal como
//       esta en Firestore, con sus tipos, para poder restaurarla exacta.
//   node tools/admin/publicacion.mjs revisar
//       Muestra exactamente que se va a cambiar (no escribe nada).
//   node tools/admin/publicacion.mjs aplicar --credenciales <clave.json> --respaldo <archivo>
//       Aplica los cambios revisados y vuelve a leer para confirmar que el
//       catalogo quedo como se esperaba.
//   node tools/admin/publicacion.mjs restaurar <archivo> --credenciales <clave.json>
//       Devuelve categorias y productos exactamente como estaban en la copia.
//   node tools/admin/publicacion.mjs ga4 --credenciales <clave.json> --propiedad <id>
//       Crea en GA4 las dimensiones pagina, pieza, material, destino y formulario.
//   node tools/admin/publicacion.mjs materiales <archivo> --credenciales <clave.json>
//       Carga los materiales posibles confirmados por el dueño.
//   node tools/admin/publicacion.mjs search-console --credenciales <clave.json>
//       Envia el sitemap y revisa la indexacion y los resultados enriquecidos.
//
// Seguridad: la clave de la cuenta de servicio NUNCA se guarda en el
// repositorio ni se imprime; se lee de un archivo fuera de la carpeta del
// proyecto y se recomienda revocarla al terminar. Las lecturas de "respaldo"
// y "revisar" usan solo lo que Firestore ya deja ver al publico, y con
// credenciales leen todo.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { createSign } from 'node:crypto';
import path from 'node:path';
import os from 'node:os';

const PROYECTO = 'el-remanso-web';
const BASE = `https://firestore.googleapis.com/v1/projects/${PROYECTO}/databases/(default)/documents`;
const SITIO = 'https://muebleriaelremanso.com';
const args = process.argv.slice(2);
const orden = args[0];
const opcion = n => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : ''; };

// ---------- Lo aprobado para la publicacion ----------
const REMANSO = 'remanso';
const TIPO_A_CATEGORIA = [
  ['Cama Nido', 'camas-nido-y-columpios'], ['Columpio', 'camas-nido-y-columpios'],
  ['Asoleadora', 'asoleadoras'], ['Comedor', 'comedores'], ['Sala', 'salas'],
  ['Mesa', 'mesas-sillas-y-mecedoras'], ['Silla', 'mesas-sillas-y-mecedoras'],
  ['Sillones', 'mesas-sillas-y-mecedoras'], ['Mecedora', 'mesas-sillas-y-mecedoras'],
  ['Banquetas', 'mesas-sillas-y-mecedoras']
];
const ENFOQUES = [['Columpio Balance', 'centro'], ['Cama Nido Bruma', 'abajo']];           // foto de portada de cada pieza
const PORTADA = { pieza: 'Sala Raíz', foto: 0, formato: '4:5', enfoque: '' };
const COLECCIONES = {
  salas: ['Sala Duna', 1], comedores: ['Comedor Encuentro', 1], 'mesas-sillas-y-mecedoras': ['Mecedora Nana', 0],
  'camas-nido-y-columpios': ['Columpio Balance', 0], asoleadoras: ['Asoleadora Solana', 0]
};

// ---------- Firestore: valores con tipo ----------
function leerValor(v) {
  if (v == null) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('mapValue' in v) return leerCampos(v.mapValue.fields || {});
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(leerValor);
  return null;
}
const leerCampos = f => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, leerValor(v)]));
function aValor(x) {
  if (x === null || x === undefined) return { nullValue: null };
  if (typeof x === 'boolean') return { booleanValue: x };
  if (typeof x === 'number') return Number.isInteger(x) ? { integerValue: String(x) } : { doubleValue: x };
  if (typeof x === 'string') return { stringValue: x };
  if (Array.isArray(x)) return { arrayValue: { values: x.map(aValor) } };
  return { mapValue: { fields: Object.fromEntries(Object.entries(x).map(([k, v]) => [k, aValor(v)])) } };
}

// ---------- Credenciales (cuenta de servicio, firma JWT sin librerias) ----------
let token = '';
async function autenticar(alcances) {
  const ruta = opcion('credenciales') || process.env.GOOGLE_APPLICATION_CREDENTIALS || '';
  if (!ruta) throw new Error('Falta --credenciales <clave.json> (cuenta de servicio). Ver el plan de publicación.');
  if (path.resolve(ruta).startsWith(path.resolve(process.cwd()))) throw new Error('La clave no puede estar dentro de la carpeta del proyecto (se podría subir a GitHub). Muévela fuera.');
  const clave = JSON.parse(await readFile(ruta, 'utf8'));
  const ahora = Math.floor(Date.now() / 1000);
  const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
  const sin = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64({ iss: clave.client_email, scope: alcances.join(' '), aud: 'https://oauth2.googleapis.com/token', iat: ahora, exp: ahora + 3600 })}`;
  const firma = createSign('RSA-SHA256').update(sin).sign(clave.private_key, 'base64url');
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${sin}.${firma}` }) });
  const d = await r.json();
  if (!d.access_token) throw new Error(`No se pudo autenticar la cuenta de servicio: ${d.error_description || d.error || r.status}`);
  token = d.access_token;
  console.log(`Autenticado como ${clave.client_email}.`);
}
const encabezados = () => (token ? { authorization: `Bearer ${token}` } : {});

async function pedir(url, opciones = {}) {
  const r = await fetch(url, { ...opciones, headers: { 'content-type': 'application/json', ...encabezados(), ...(opciones.headers || {}) } });
  const texto = await r.text();
  if (!r.ok) throw new Error(`${opciones.method || 'GET'} ${url.replace(BASE, '')} → ${r.status} ${texto.slice(0, 300)}`);
  return texto ? JSON.parse(texto) : {};
}
async function listarCrudo(col) {
  const docs = []; let t = '';
  do {
    const d = await pedir(`${BASE}/${col}?pageSize=300${t ? `&pageToken=${encodeURIComponent(t)}` : ''}`);
    (d.documents || []).forEach(x => docs.push(x));
    t = d.nextPageToken || '';
  } while (t);
  return docs;
}
async function leerCrudo(ruta) {
  const r = await fetch(`${BASE}/${ruta}`, { headers: encabezados() });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`GET ${ruta} → ${r.status}`);
  return r.json();
}
const idDe = doc => doc.name.split('/').pop();
async function actualizar(ruta, datos) {
  const mascara = Object.keys(datos).map(k => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join('&');
  return pedir(`${BASE}/${ruta}?${mascara}`, { method: 'PATCH', body: JSON.stringify({ fields: Object.fromEntries(Object.entries(datos).map(([k, v]) => [k, aValor(v)])) }) });
}

// ---------- Estado actual y plan ----------
async function estado() {
  const [cats, prods] = await Promise.all([listarCrudo('categories'), listarCrudo('products')]);
  const categorias = cats.map(c => ({ id: idDe(c), ...leerCampos(c.fields || {}) }));
  const productos = prods.map(p => ({ id: idDe(p), ...leerCampos(p.fields || {}) }));
  const inicio = await leerCrudo('settings/home');
  return { categorias, productos, inicio: inicio ? leerCampos(inicio.fields || {}) : {} };
}
const fotosDe = p => [p.imageUrl, ...(Array.isArray(p.images) ? p.images : [])].map(u => String(u || '').trim()).filter((u, i, a) => u && a.indexOf(u) === i);
const sinSufijo = n => String(n || '').replace(/\s*·\s*L[ií]nea Insignia\s*$/i, '').trim();
const tipo = n => (TIPO_A_CATEGORIA.find(([t]) => n === t || n.startsWith(t + ' ')) || [])[1];

function plan({ categorias, productos, inicio }) {
  const ids = new Set(categorias.map(c => c.id));
  const cambios = []; const problemas = [];
  const porNombre = n => productos.find(p => sinSufijo(p.name) === n);
  for (const p of productos) {
    const datos = {}; const notas = [];
    const nombre = sinSufijo(p.name);
    if (nombre !== p.name) { datos.name = nombre; notas.push(`nombre “${p.name}” → “${nombre}”`); }
    if (/\bRemanso$/.test(nombre) && p.insignia !== true) { datos.insignia = true; notas.push('Línea Insignia'); }
    if (p.categoryId === REMANSO) {
      const destino = tipo(nombre);
      if (destino && ids.has(destino)) { datos.categoryId = destino; notas.push(`categoría Remanso → ${destino}`); }
      else problemas.push(`${nombre}: no se sabe a qué colección va.`);
    }
    if (Array.isArray(p.categoryIds) && p.categoryIds.includes(REMANSO)) {
      datos.categoryIds = p.categoryIds.filter(x => x !== REMANSO && x !== (datos.categoryId || p.categoryId));
      notas.push('sin “también en Remanso”');
    }
    if (!Array.isArray(p.materiales) && p.material) { datos.materiales = [p.material]; notas.push(`materiales posibles: ${p.material}`); }
    if (notas.length) cambios.push({ ruta: `products/${p.id}`, quien: nombre, datos, notas });
  }
  for (const [n, enfoque] of ENFOQUES) {
    const p = porNombre(n);
    if (!p || !fotosDe(p)[0]) { problemas.push(`${n}: no está o no tiene foto.`); continue; }
    const portada = fotosDe(p)[0];
    const actual = (p.fotoEnfoque || {})[portada];
    if (actual !== enfoque) {
      const ya = cambios.find(c => c.ruta === `products/${p.id}`);
      const mapa = { ...(p.fotoEnfoque || {}), [portada]: enfoque };
      if (ya) { ya.datos.fotoEnfoque = mapa; ya.notas.push(`enfoque de la portada: ${enfoque}`); }
      else cambios.push({ ruta: `products/${p.id}`, quien: n, datos: { fotoEnfoque: mapa }, notas: [`enfoque de la portada: ${enfoque}`] });
    }
  }
  const pp = porNombre(PORTADA.pieza);
  const urlPortada = pp && fotosDe(pp)[PORTADA.foto];
  if (!urlPortada) problemas.push(`Portada: ${PORTADA.pieza} no tiene foto.`);
  else if (inicio.portadaUrl !== urlPortada || (inicio.portadaFormato || '') !== PORTADA.formato) {
    cambios.push({ ruta: 'settings/home', quien: 'Inicio', datos: { portadaUrl: urlPortada, portadaFormato: PORTADA.formato, portadaEnfoque: PORTADA.enfoque }, notas: [`foto de portada: ${PORTADA.pieza}`] });
  }
  for (const [id, [n, i]] of Object.entries(COLECCIONES)) {
    const c = categorias.find(x => x.id === id);
    const p = porNombre(n);
    const url = p && fotosDe(p)[i];
    if (!c) { problemas.push(`Colección ${id}: no existe.`); continue; }
    if (!url) { problemas.push(`Colección ${id}: ${n} no tiene la foto ${i + 1}.`); continue; }
    if (c.fotoColeccion !== url) cambios.push({ ruta: `categories/${id}`, quien: c.label, datos: { fotoColeccion: url, fotoColeccionEnfoque: '' }, notas: [`foto de colección: ${n}${i ? ` (${i + 1})` : ''}`] });
  }
  const quedan = productos.some(p => p.categoryId === REMANSO && !(cambios.find(c => c.ruta === `products/${p.id}`) || { datos: {} }).datos.categoryId);
  const borrar = ids.has(REMANSO) && !quedan;
  return { cambios, borrar, problemas };
}

function mostrar({ cambios, borrar, problemas }) {
  if (!cambios.length && !borrar) console.log('Nada que cambiar: el catálogo ya está como se aprobó.');
  for (const c of cambios) console.log(`  · ${c.quien}: ${c.notas.join(' · ')}`);
  if (borrar) console.log('  · Se borra la categoría “Remanso” (queda vacía).');
  if (problemas.length) { console.log('\nREVISAR A MANO:'); problemas.forEach(t => console.log(`  ✗ ${t}`)); }
}

// ---------- Ordenes ----------
async function respaldo() {
  if (opcion('credenciales')) await autenticar(['https://www.googleapis.com/auth/datastore']);
  const [cats, prods] = await Promise.all([listarCrudo('categories'), listarCrudo('products')]);
  const ajustes = {};
  for (const d of ['home', 'instagram', 'materials', 'site', 'pages']) { const x = await leerCrudo(`settings/${d}`); if (x) ajustes[d] = x; }
  const fecha = new Date().toISOString();
  const carpeta = path.resolve(opcion('salida') || path.join(os.homedir(), 'OneDrive', 'Escritorio', 'Respaldo-El-Remanso'));
  await mkdir(carpeta, { recursive: true });
  const archivo = path.join(carpeta, `respaldo-catalogo-${fecha.slice(0, 16).replace(/[:T]/g, '-')}.json`);
  await writeFile(archivo, JSON.stringify({ proyecto: PROYECTO, fecha, lectura: token ? 'administrador' : 'publica', categories: cats, products: prods, settings: ajustes }, null, 1));
  console.log(`Copia guardada: ${archivo}\n${cats.length} categorías · ${prods.length} productos · ajustes: ${Object.keys(ajustes).join(', ')}`);
}

async function revisar() {
  if (opcion('credenciales')) await autenticar(['https://www.googleapis.com/auth/datastore']);
  const p = plan(await estado());
  mostrar(p);
  return p;
}

async function aplicar() {
  if (!opcion('respaldo')) throw new Error('Antes de aplicar: --respaldo <archivo> con la copia hecha hoy.');
  const copia = JSON.parse(await readFile(opcion('respaldo'), 'utf8'));
  if (copia.proyecto !== PROYECTO || Date.now() - Date.parse(copia.fecha) > 12 * 3600e3) throw new Error('La copia no es de este proyecto o tiene más de 12 horas. Haz una nueva.');
  await autenticar(['https://www.googleapis.com/auth/datastore']);
  const p = plan(await estado());
  mostrar(p);
  if (p.problemas.length) throw new Error('Hay puntos para revisar a mano: no se aplica nada.');
  for (const c of p.cambios) { await actualizar(c.ruta, c.datos); console.log(`  ✓ ${c.quien}`); }
  if (p.borrar) { await pedir(`${BASE}/categories/${REMANSO}`, { method: 'DELETE' }); console.log('  ✓ categoría Remanso borrada'); }
  const despues = plan(await estado());
  if (despues.cambios.length || despues.borrar) { mostrar(despues); throw new Error('Después de aplicar todavía quedan cambios: revisar.'); }
  console.log('\nListo: el catálogo quedó exactamente como se aprobó.');
}

async function restaurar() {
  const archivo = args[1];
  const copia = JSON.parse(await readFile(archivo, 'utf8'));
  if (copia.proyecto !== PROYECTO) throw new Error('No es una copia de este proyecto.');
  await autenticar(['https://www.googleapis.com/auth/datastore']);
  let n = 0;
  for (const doc of [...copia.categories, ...copia.products]) {
    const ruta = doc.name.split('/documents/')[1];
    await pedir(`${BASE}/${ruta}`, { method: 'PATCH', body: JSON.stringify({ fields: doc.fields || {} }) });  // sin mascara: reemplaza el documento entero
    n++;
  }
  for (const [d, doc] of Object.entries(copia.settings || {})) if (d === 'home') await pedir(`${BASE}/settings/home`, { method: 'PATCH', body: JSON.stringify({ fields: doc.fields || {} }) });
  console.log(`Restaurados ${n} documentos y los ajustes del inicio desde ${archivo}.`);
}

async function ga4() {
  const prop = opcion('propiedad');
  if (!/^\d+$/.test(prop)) throw new Error('Falta --propiedad <número de la propiedad de GA4> (Administrar → Detalles de la propiedad).');
  await autenticar(['https://www.googleapis.com/auth/analytics.edit']);
  const url = `https://analyticsadmin.googleapis.com/v1beta/properties/${prop}/customDimensions`;
  const hay = new Set(((await pedir(url)).customDimensions || []).map(x => x.parameterName));
  for (const [param, nombre] of [['pagina', 'Página'], ['pieza', 'Pieza'], ['material', 'Material'], ['destino', 'Destino'], ['formulario', 'Formulario'], ['idioma', 'Idioma'], ['origen', 'Origen'], ['lista', 'Lista'], ['posicion', 'Posición'], ['coleccion', 'Colección']]) {
    if (hay.has(param)) { console.log(`  · ${param}: ya existe`); continue; }
    await pedir(url, { method: 'POST', body: JSON.stringify({ parameterName: param, displayName: nombre, scope: 'EVENT', description: 'Rediseño El Remanso' }) });
    console.log(`  ✓ ${param}`);
  }
}

async function searchConsole() {
  await autenticar(['https://www.googleapis.com/auth/webmasters']);
  const propiedad = opcion('propiedad') || 'sc-domain:muebleriaelremanso.com';
  const p = encodeURIComponent(propiedad);
  await pedir(`https://www.googleapis.com/webmasters/v3/sites/${p}/sitemaps/${encodeURIComponent(SITIO + '/sitemap.xml')}`, { method: 'PUT' });
  console.log(`  ✓ sitemap enviado a ${propiedad}`);
  for (const ruta of ['/', '/colecciones', '/exterior', '/salas', '/piezas/sala-remanso']) {
    const r = await pedir('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { method: 'POST', body: JSON.stringify({ inspectionUrl: SITIO + ruta, siteUrl: propiedad, languageCode: 'es' }) });
    const i = r.inspectionResult || {};
    console.log(`  ${ruta}: ${i.indexStatusResult?.coverageState || '?'} · robots: ${i.indexStatusResult?.robotsTxtState || '?'} · resultados enriquecidos: ${i.richResultsResult?.verdict || 'sin datos'}`);
  }
}

// Carga los materiales posibles confirmados (archivo con grupos y piezas).
async function materiales() {
  const prop = JSON.parse(await readFile(args[1], 'utf8'));
  await autenticar(['https://www.googleapis.com/auth/datastore']);
  const { productos } = await estado();
  for (const [nombre, grupo] of Object.entries(prop.piezas)) {
    const p = productos.find(x => sinSufijo(x.name) === nombre);
    if (!p) { console.log(`  ✗ ${nombre}: no está en el panel`); continue; }
    if (grupo === null) { console.log(`  · ${nombre}: sin cambio`); continue; }
    const lista = prop.grupos[grupo];
    if (!lista) throw new Error(`Grupo desconocido: ${grupo}`);
    if (JSON.stringify(p.materiales || []) === JSON.stringify(lista)) continue;
    await actualizar(`products/${p.id}`, { materiales: lista });
    console.log(`  ✓ ${nombre}: ${lista.join(', ')}`);
  }
}

// Cambia el nombre de una pieza (la direccion vieja, si se publico, redirige
// sola a la nueva: historial del generador).
async function renombrar() {
  const [, actual, nuevo] = args;
  if (!actual || !nuevo || nuevo.startsWith('--')) throw new Error('Uso: renombrar "<nombre actual>" "<nombre nuevo>" --credenciales <clave.json>');
  await autenticar(['https://www.googleapis.com/auth/datastore']);
  const { productos } = await estado();
  if (productos.some(x => sinSufijo(x.name) === nuevo)) throw new Error(`Ya existe una pieza llamada ${nuevo}.`);
  const p = productos.filter(x => sinSufijo(x.name) === actual);
  if (p.length !== 1) throw new Error(`Se esperaba una pieza llamada ${actual} y hay ${p.length}.`);
  await actualizar(`products/${p[0].id}`, { name: nuevo });
  console.log(`  ✓ ${actual} → ${nuevo}`);
}

const ORDENES = { respaldo, revisar, aplicar, restaurar, ga4, 'search-console': searchConsole, materiales, renombrar };
if (!ORDENES[orden]) {
  console.log('Uso: node tools/admin/publicacion.mjs <respaldo|revisar|aplicar|restaurar|materiales|renombrar|ga4|search-console> [opciones]');
  process.exit(1);
}
ORDENES[orden]().catch(err => { console.error(`ERROR: ${err.message}`); process.exit(1); });

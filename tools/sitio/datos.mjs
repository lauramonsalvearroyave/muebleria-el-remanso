// El Remanso — Datos del sitio, leidos del panel (Firestore, solo lo publico)
// y ordenados segun las reglas del brief (seccion 4.1).
//
// Mientras el panel no se reorganice (Fase 3), aqui se aplican las reglas sin
// tocar los datos: las piezas Remanso pasan a su coleccion, el nombre pierde
// el " · Linea Insignia", Sala Sombra va a Salas y Comedor Mirador espera su
// nombre nuevo. Cuando el panel ya venga asi, estas reglas no cambian nada.

import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { CATEGORIAS, MATERIALES, MADERA, PIEZAS_EN_ESPERA, TIPO_A_CATEGORIA } from './contenido.mjs';

const BASE = 'https://firestore.googleapis.com/v1/projects/el-remanso-web/databases/(default)/documents';

function valor(v) {
  if (v == null) return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('nullValue' in v) return null;
  if ('timestampValue' in v) return v.timestampValue;
  if ('mapValue' in v) return campos(v.mapValue.fields || {});
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(valor);
  return null;
}
function campos(fields) {
  const o = {};
  for (const [k, v] of Object.entries(fields)) o[k] = valor(v);
  return o;
}

async function listar(coleccion) {
  const docs = [];
  let token = '';
  do {
    const r = await fetch(`${BASE}/${coleccion}?pageSize=300${token ? `&pageToken=${encodeURIComponent(token)}` : ''}`);
    if (!r.ok) throw new Error(`Firestore respondio ${r.status} al leer ${coleccion}`);
    const d = await r.json();
    (d.documents || []).forEach(x => docs.push({ id: x.name.split('/').pop(), ...campos(x.fields || {}) }));
    token = d.nextPageToken || '';
  } while (token);
  return docs;
}

async function leer(ruta) {
  const r = await fetch(`${BASE}/${ruta}`);
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`Firestore respondio ${r.status} al leer ${ruta}`);
  const d = await r.json();
  return campos(d.fields || {});
}

// Direcciones: minusculas, sin tildes ni enes, guiones (brief 5.2).
export function slugDe(texto) {
  return String(texto || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// "Nuevo" se quita solo a los 15 dias de marcado (misma regla que el panel).
export const DIAS_NUEVO = 15;
const NUEVO_DESDE_ANTES = '2026-11-12T00:00:00-05:00';
export function nuevaHasta(p) {
  if (!p.isNew) return 0;
  const desde = Date.parse(p.isNew === true ? NUEVO_DESDE_ANTES : p.isNew);
  return isNaN(desde) ? 0 : desde + DIAS_NUEVO * 86400000;
}

function categoriaPorNombre(nombre) {
  const fila = TIPO_A_CATEGORIA.find(([tipo]) => nombre === tipo || nombre.startsWith(tipo + ' '));
  return fila ? fila[1] : null;
}

// ---------- Medidas de las fotos ----------
// El brief pide las fotos completas, sin recortar: la pagina necesita el
// ancho y el alto reales para reservar su espacio. Cloudinary los da con
// fl_getinfo; se guardan para no volver a preguntar por las mismas.
async function medidas(urls, archivoCache, sinFranjas) {
  const cache = existsSync(archivoCache) ? JSON.parse(await readFile(archivoCache, 'utf8')) : {};
  let nuevas = 0;
  for (const url of urls) {
    if (cache[url] || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) continue;
    try {
      const r = await fetch(url.replace('/upload/', sinFranjas.has(url) ? '/upload/e_trim:12/fl_getinfo/' : '/upload/fl_getinfo/'));
      const d = await r.json();
      const o = d.output && d.output.width ? d.output : d.input;
      if (o && o.width) { cache[url] = [o.width, o.height]; nuevas++; }
    } catch (err) {
      console.warn(`No se pudo medir ${url}: ${err.message}`);
    }
  }
  if (nuevas) {
    const ordenado = Object.fromEntries(Object.entries(cache).sort(([a], [b]) => a.localeCompare(b)));
    await writeFile(archivoCache, JSON.stringify(ordenado, null, 1) + '\n');
  }
  return cache;
}

export async function cargarDatos({ archivoMedidas }) {
  const [productos, categoriasPanel, materialesFotos, ajustesSitio, ajustesInicio] = await Promise.all([
    listar('products'),
    listar('categories'),
    leer('settings/materials'),
    leer('settings/site'),
    leer('settings/home')
  ]);

  const pendientes = [];
  const idsColeccion = new Set(CATEGORIAS.map(c => c.id));
  const piezas = [];

  for (const p of productos) {
    if (p.active === false) continue;
    let nombre = String(p.name || '').replace(/\s*·\s*L[ií]nea Insignia\s*$/i, '').trim();
    if (!nombre) continue;
    if (PIEZAS_EN_ESPERA[nombre]) {
      pendientes.push(`${nombre}: ${PIEZAS_EN_ESPERA[nombre]}`);
      continue;
    }
    const insignia = p.insignia === true || /\bRemanso$/.test(nombre);
    let categoria = idsColeccion.has(p.categoryId) ? p.categoryId : categoriaPorNombre(nombre);
    if (!categoria) {
      pendientes.push(`${nombre}: no se sabe a qué colección va (categoría "${p.categoryId}").`);
      continue;
    }
    const fotos = [p.imageUrl, ...(Array.isArray(p.images) ? p.images : [])]
      .map(u => String(u || '').trim()).filter((u, i, a) => u && a.indexOf(u) === i);
    if (!p.story) pendientes.push(`${nombre}: no tiene definición en el panel.`);
    if (!fotos.length) pendientes.push(`${nombre}: no tiene foto.`);
    const material = MATERIALES.find(m => m.clave === p.material) || null;
    // Materiales posibles (panel, Fase 3). Sin ese dato, el de la foto.
    // Materiales posibles marcados en el panel (selector de la ficha).
    // Las mesas pueden ser de madera (MADERA, fuera de las seis fibras).
    const posibles = Array.isArray(p.materiales) ? [...MATERIALES, MADERA].filter(m => p.materiales.includes(m.clave)) : [];
    // Para enlaces y paginas de material: las fibras posibles o, sin ese dato, la de la foto.
    const fibras = posibles.filter(m => m.clave !== 'madera');
    const materiales = fibras.length ? fibras : (material ? [material] : []);
    // Title y meta description propios: solo si cumplen el largo (brief 7);
    // si no, se usan los automaticos y queda anotado.
    const seoTitle = String(p.seoTitle || '').trim();
    const seoDesc = String(p.seoDescription || '').trim();
    if (seoTitle && seoTitle.length > 60) pendientes.push(`${nombre}: el título para Google tiene ${seoTitle.length} caracteres (máximo 60); se usa el automático.`);
    if (seoDesc && (seoDesc.length < 140 || seoDesc.length > 160)) pendientes.push(`${nombre}: la descripción para Google tiene ${seoDesc.length} caracteres (140 a 160); se usa la automática.`);
    piezas.push({
      id: p.id,
      nombre,
      slug: slugDe(nombre),
      categoria,
      insignia,
      // La definicion es el texto del panel; las lineas que empiezan con "*"
      // son una nota aparte (ej. Mesa Manantial: "Cada una es única...").
      definicion: String(p.story || '').split('\n').map(l => l.trim()).filter(l => l && !l.startsWith('*')).join(' '),
      nota: String(p.story || '').split('\n').map(l => l.trim()).filter(l => l.startsWith('*')).map(l => l.replace(/^\*\s*/, '')).join(' '),
      fotos,
      // Punto de enfoque por foto (panel): url -> arriba/abajo/izquierda/derecha/centro.
      enfoques: p.fotoEnfoque && typeof p.fotoEnfoque === 'object' ? p.fotoEnfoque : {},
      material,
      materiales,
      posibles,
      // Texto alternativo por foto (panel): url -> texto.
      fotoAlt: p.fotoAlt && typeof p.fotoAlt === 'object' ? p.fotoAlt : {},
      seoTitle: seoTitle.length <= 60 ? seoTitle : '',
      seoDesc: seoDesc.length >= 140 && seoDesc.length <= 160 ? seoDesc : '',
      // Segundo idioma (preparado, sin usar todavia): textos en ingles del panel.
      en: {
        definicion: String(p.story_en || '').trim(),
        seoTitle: String(p.seoTitle_en || '').trim(),
        seoDesc: String(p.seoDescription_en || '').trim(),
        revisado: p.en_revisado === true
      },
      exterior: Array.isArray(p.categoryIds) && p.categoryIds.includes('exterior'),
      destacada: p.featured === true,
      agotada: p.soldOut === true,
      nuevaHasta: nuevaHasta(p),
      orden: Number(p.order) || 0
    });
  }

  // Por coleccion en el orden del menu (Salas, Comedores, Mesas, Sillas y
  // Mecedoras, Camas Nido y Columpios, Asoleadoras); dentro de cada una, la
  // Remanso primero y luego el orden del panel. /colecciones ("Todas") muestra
  // las piezas en este mismo orden.
  const ordenColeccion = id => CATEGORIAS.findIndex(c => c.id === id);
  piezas.sort((a, b) => (ordenColeccion(a.categoria) - ordenColeccion(b.categoria)) || (b.insignia - a.insignia) || (a.orden - b.orden) || a.nombre.localeCompare(b.nombre, 'es'));

  // Ningun nombre se repite (brief 4.1): si pasara, la direccion chocaria.
  const vistos = new Map();
  for (const p of piezas) {
    if (vistos.has(p.slug)) throw new Error(`Dos piezas con la misma dirección /piezas/${p.slug}: "${vistos.get(p.slug)}" y "${p.nombre}".`);
    vistos.set(p.slug, p.nombre);
  }

  const fotosMateriales = materialesFotos || {};
  const todas = [...piezas.flatMap(p => p.fotos), ...Object.values(fotosMateriales)];
  // Las fotos de piezas se miden ya sin franjas (base.mjs, SIN_FRANJAS).
  const tamanos = await medidas(todas, archivoMedidas, new Set(piezas.flatMap(p => p.fotos)));


  return {
    piezas,
    piezasDe: id => piezas.filter(p => p.categoria === id),
    fotosMateriales,
    tamanos,
    // Etiqueta adicional de Google (Ads AW-..., Tag Manager GTM-...) que se
    // pega en el panel (Ajustes). Solo se acepta un ID valido.
    // Foto de coleccion de cada categoria (panel, pestana Categorias).
    fotosColeccion: Object.fromEntries(categoriasPanel.filter(c => String(c.fotoColeccion || '').trim())
      .map(c => [c.id, { url: String(c.fotoColeccion).trim(), enfoque: String(c.fotoColeccionEnfoque || '') }])),
    // Foto de portada del inicio (panel, pestana Inicio). Vacia: la sugerida.
    portada: ajustesInicio && String(ajustesInicio.portadaUrl || '').trim()
      ? { url: String(ajustesInicio.portadaUrl).trim(), formato: ajustesInicio.portadaFormato === '1:1' ? '1:1' : '4:5', enfoque: String(ajustesInicio.portadaEnfoque || '') }
      : null,
    etiquetaGoogle: /^(AW|GTM|G)-[A-Z0-9-]{4,20}$/.test(String((ajustesSitio && ajustesSitio.googleTagId) || '').trim())
      ? String(ajustesSitio.googleTagId).trim() : '',
    pendientes
  };
}

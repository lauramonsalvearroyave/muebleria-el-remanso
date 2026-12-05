// El Remanso — Solo fotos reales en la franja de Instagram (ajuste de Fase 2).
//
// Las publicaciones son plantillas: unas traen una foto real (un mueble, el
// taller, una entrega) dentro del marco crema, y otras son solo texto con el
// arco. Para cada una se pide a Cloudinary una miniatura BMP (facil de leer sin
// librerias) y se busca el bloque grande con detalle: si existe, es una foto y
// se recorta a ese bloque (sin el marco ni el texto); si no, la publicacion no
// se muestra. El resultado se guarda para no repetir el analisis.

import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const AN = 60, AL = 75;          // miniatura de analisis (proporcion 4:5 de Instagram)
const MIN_ALTO = 0.35;           // la foto ocupa al menos el 35 % del alto
const MIN_ANCHO = 0.35;          // y al menos el 35 % del ancho

function leerBmp(buf) {
  if (buf.slice(0, 2).toString() !== 'BM') throw new Error('no es BMP');
  const ini = buf.readUInt32LE(10), w = buf.readInt32LE(18), hRaw = buf.readInt32LE(22), bpp = buf.readUInt16LE(28);
  if (bpp !== 24 && bpp !== 32) throw new Error(`BMP de ${bpp} bits`);
  const h = Math.abs(hRaw), paso = Math.ceil((w * bpp / 8) / 4) * 4, bytes = bpp / 8;
  const px = (x, y) => {
    const fila = hRaw > 0 ? h - 1 - y : y;
    const i = ini + fila * paso + x * bytes;
    return [buf[i + 2], buf[i + 1], buf[i]];
  };
  return { w, h, px };
}

// Devuelve la caja de la foto en fracciones {x, y, w, h} o null si no hay foto.
export function cajaFoto({ w, h, px }) {
  // Fondo: el color mas comun en el borde de la imagen.
  const borde = [];
  for (let x = 0; x < w; x++) borde.push(px(x, 0), px(x, h - 1));
  for (let y = 0; y < h; y++) borde.push(px(0, y), px(w - 1, y));
  const fondo = [0, 1, 2].map(c => borde.map(p => p[c]).sort((a, b) => a - b)[borde.length >> 1]);
  const dif = p => Math.abs(p[0] - fondo[0]) + Math.abs(p[1] - fondo[1]) + Math.abs(p[2] - fondo[2]);
  const contenido = (x, y) => dif(px(x, y)) > 45;

  // Filas donde mas de la mitad de los puntos no son fondo: el texto y las
  // lineas finas del arco nunca llegan a eso; una foto si.
  const filas = [];
  for (let y = 0; y < h; y++) {
    let n = 0;
    for (let x = 0; x < w; x++) if (contenido(x, y)) n++;
    filas.push(n / w > 0.5);
  }
  let mejor = [0, -1], ini = -1;
  for (let y = 0; y <= h; y++) {
    if (y < h && filas[y]) { if (ini < 0) ini = y; continue; }
    if (ini >= 0 && y - ini > mejor[1] - mejor[0] + 1) mejor = [ini, y - 1];
    ini = -1;
  }
  const [y0, y1] = mejor;
  if (y1 - y0 + 1 < h * MIN_ALTO) return null;

  let x0 = w, x1 = -1;
  for (let x = 0; x < w; x++) {
    let n = 0;
    for (let y = y0; y <= y1; y++) if (contenido(x, y)) n++;
    if (n / (y1 - y0 + 1) > 0.5) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); }
  }
  if (x1 < 0 || x1 - x0 + 1 < w * MIN_ANCHO) return null;
  // Un punto hacia adentro en cada lado, para no arrastrar el borde redondeado.
  const m = 1;
  return {
    x: (x0 + m) / w, y: (y0 + m) / h,
    w: Math.max(1, x1 - x0 + 1 - 2 * m) / w, h: Math.max(1, y1 - y0 + 1 - 2 * m) / h
  };
}

async function analizar(url) {
  const mini = url.replace('/upload/', `/upload/w_${AN},h_${AL},c_scale/`).replace(/\.(jpe?g|png|webp|heic)$/i, '') + '.bmp';
  const r = await fetch(mini);
  if (!r.ok) throw new Error(`Cloudinary respondió ${r.status}`);
  return cajaFoto(leerBmp(Buffer.from(await r.arrayBuffer())));
}

// posts: [{id, image, link, alt}] -> solo los que tienen foto, cada uno con
// `recorte` (transformacion c_crop relativa) para mostrar solo la foto.
export async function soloFotos(posts, archivoCache) {
  const cache = existsSync(archivoCache) ? JSON.parse(await readFile(archivoCache, 'utf8')) : {};
  let cambios = false;
  for (const p of posts) {
    if (!p.image || p.image in cache) continue;
    if (!p.image.includes('res.cloudinary.com') || !p.image.includes('/upload/')) { cache[p.image] = null; cambios = true; continue; }
    try {
      cache[p.image] = await analizar(p.image);
      cambios = true;
    } catch (err) {
      console.warn(`No se pudo revisar la publicación ${p.link}: ${err.message}`);
    }
  }
  // Solo se guardan las publicaciones vigentes.
  const vigentes = Object.fromEntries(posts.filter(p => p.image in cache).map(p => [p.image, cache[p.image]]));
  if (cambios || Object.keys(vigentes).length !== Object.keys(cache).length) {
    await writeFile(archivoCache, JSON.stringify(vigentes, null, 1) + '\n');
  }
  const r4 = n => Math.round(n * 1000) / 1000;
  return posts.filter(p => vigentes[p.image]).map(p => {
    const c = vigentes[p.image];
    return { ...p, recorte: `c_crop,fl_relative,x_${r4(c.x)},y_${r4(c.y)},w_${r4(c.w)},h_${r4(c.h)}` };
  });
}

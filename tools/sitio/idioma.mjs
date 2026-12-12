// El Remanso — Idioma de la pagina que se esta generando.
//
// Las plantillas (paginas.mjs, base.mjs) son una sola para los dos idiomas:
//   - t('texto en espanol', 'English text') elige segun el idioma actual;
//   - el contenido fijo (NEGOCIO, SEO, CATEGORIAS...) se importa de aqui y
//     apunta solo al espanol o al ingles segun el idioma actual;
//   - u('/ruta-en-espanol') da la direccion en el idioma actual.
// El generador cambia el idioma con setIdioma() antes de armar cada version.

import * as ES from './contenido.mjs';
import * as EN from './i18n/contenido-en.mjs';
import { RUTAS } from './i18n/en.mjs';

const estado = { idioma: 'es', rutaActual: '/' };
let piezasEn = {};                   // slug en espanol -> slug en ingles

export function setIdioma(i) { estado.idioma = i === 'en' ? 'en' : 'es'; }
export function idioma() { return estado.idioma; }
export const esIngles = () => estado.idioma === 'en';
export function t(es, en) { return estado.idioma === 'en' ? en : es; }
const C = () => (estado.idioma === 'en' ? EN : ES);

// Direcciones: la de las piezas se registra al generar (dependen del panel).
export function registrarPiezasEn(mapa) { piezasEn = { ...mapa }; }
export function rutaEn(rutaEs) {
  const [ruta, resto = ''] = String(rutaEs).split(/(?=[#?])/);
  const limpia = ruta.length > 1 ? ruta.replace(/\/$/, '') : ruta;
  if (RUTAS[limpia]) return RUTAS[limpia] + resto;
  const pieza = limpia.match(/^\/piezas\/(.+)$/);
  if (pieza && piezasEn[pieza[1]]) return `/en/pieces/${piezasEn[pieza[1]]}${resto}`;
  return null;                       // sin version en ingles (ej. /ayuda-legal)
}
export function u(rutaEs) {
  if (estado.idioma !== 'en') return rutaEs;
  return rutaEn(rutaEs) || rutaEs;
}
// La pagina actual (la fija head(); el selector de idioma del encabezado la usa).
export function fijarRutaActual(rutaEs) { estado.rutaActual = rutaEs; }
export function rutaActual() { return estado.rutaActual; }

// ---------- Contenido fijo segun el idioma ----------
const objeto = nombre => new Proxy({}, {
  get: (_, k) => C()[nombre][k],
  has: (_, k) => k in C()[nombre],
  ownKeys: () => Reflect.ownKeys(C()[nombre]),
  getOwnPropertyDescriptor: (_, k) => ({ ...Object.getOwnPropertyDescriptor(C()[nombre], k), configurable: true })
});
const lista = nombre => new Proxy([], {
  get: (_, k) => { const a = C()[nombre]; const v = a[k]; return typeof v === 'function' ? v.bind(a) : v; }
});

export const NEGOCIO = objeto('NEGOCIO');
export const WA = objeto('WA');
export const SEO = objeto('SEO');
export const EXTERIOR = objeto('EXTERIOR');
export const MADERA = objeto('MADERA');
export const COLECCION_FRASE = objeto('COLECCION_FRASE');
export const MATERIALES = lista('MATERIALES');
export const FAQ_BASE = lista('FAQ_BASE');
export const CATEGORIAS = lista('CATEGORIAS');
export const MADERAS_LISTA = lista('MADERAS_LISTA');
// Textos sueltos (no se pueden "apuntar"): se piden con la funcion.
export const textoPieza = () => C().TEXTO_PIEZA;
export const reglaFibras = () => C().REGLA_FIBRAS;
export const maderas = () => C().MADERAS;
export const mismaFibra = () => C().MISMA_FIBRA;

// Lo que no depende del idioma, tal cual.
export const { SITIO, GA4, IDIOMAS, PORTADA_SUGERIDA, COLECCION_SUGERIDA } = ES;

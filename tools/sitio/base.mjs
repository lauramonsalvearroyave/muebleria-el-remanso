// El Remanso — Piezas comunes de todas las paginas: <head> con SEO y datos
// estructurados, encabezado, pie, botones, fotos e iconos.

import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITIO, GA4, NEGOCIO, MATERIALES, WA, IDIOMAS, t, u, esIngles, rutaEn, fijarRutaActual, rutaActual } from './idioma.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export const MARCA = '<!-- GENERADO por tools/sitio/generar.mjs desde el panel. No editar a mano: se sobrescribe. -->';

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------- Fotos (Cloudinary) ----------
export function cl(url, t) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  return url.replace('/upload/', `/upload/${t}/`);
}

// Algunas fotos del catalogo traen franjas blancas o cremas a los lados: el
// e_trim de Cloudinary las quita sin tocar el mueble. Las medidas que guarda
// datos.mjs ya son las de la foto sin franjas.
export const SIN_FRANJAS = 'e_trim:12';
export function clFoto(url, t) {
  return cl(url, `${SIN_FRANJAS}/${t}`);
}

// Foto completa, sin recortar (brief 2.4): ancho y alto reales para que la
// pagina no salte mientras carga, y varias medidas para cada pantalla.
export function foto(d, url, alt, { sizes = '100vw', prioridad = false, clase = '', anchos = [480, 800, 1200, 1600] } = {}) {
  if (!url) return '';
  const [w, h] = d.tamanos[url] || [1800, 1200];
  const usables = anchos.filter(a => a <= w);
  if (!usables.length) usables.push(w);
  const srcset = usables.map(a => `${clFoto(url, `w_${a},c_limit,f_auto,q_auto`)} ${a}w`).join(', ');
  const src = clFoto(url, `w_${usables[Math.min(1, usables.length - 1)]},c_limit,f_auto,q_auto`);
  return `<img src="${esc(src)}" srcset="${esc(srcset)}" sizes="${esc(sizes)}" width="${w}" height="${h}" alt="${esc(alt)}"${prioridad ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${clase ? ` class="${clase}"` : ''}>`;
}

// Foto en marco fijo (brief 2.4, orden visual): todas las fotos de una grilla
// del mismo tamano. Cloudinary entrega la foto ya recortada a la proporcion
// del marco; por defecto con su recorte inteligente (g_auto), que busca el
// mueble. El punto de enfoque del panel manda sobre el automatico, y tambien
// va como object-position por si el marco y la foto no coinciden.
export const GRAVEDAD = { centro: 'center', arriba: 'north', abajo: 'south', izquierda: 'west', derecha: 'east' };
const POSICION = { centro: 'center', arriba: 'center top', abajo: 'center bottom', izquierda: 'left center', derecha: 'right center' };
export function recorte(url, [pw, ph], enfoque, ancho) {
  return clFoto(url, `c_fill,ar_${pw}:${ph},g_${GRAVEDAD[enfoque] || 'auto'},w_${ancho},f_auto,q_auto`);
}
export function fotoMarco(url, alt, { proporcion = [3, 2], enfoque = '', sizes = '100vw', prioridad = false, anchos = [400, 600, 800, 1200], clase = 'marco__img' } = {}) {
  if (!url) return '';
  const srcset = anchos.map(a => `${recorte(url, proporcion, enfoque, a)} ${a}w`).join(', ');
  const base = anchos[Math.min(2, anchos.length - 1)];
  const pos = POSICION[enfoque] ? ` style="object-position:${POSICION[enfoque]}"` : '';
  return `<img class="${clase}" src="${esc(recorte(url, proporcion, enfoque, base))}" srcset="${esc(srcset)}" sizes="${esc(sizes)}" width="${base}" height="${Math.round(base * proporcion[1] / proporcion[0])}" alt="${esc(alt)}"${pos}${prioridad ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

// ---------- WhatsApp ----------
export function waHref(msg) {
  return `https://wa.me/${NEGOCIO.whatsapp}?text=${encodeURIComponent(msg)}`;
}
// data-wa guarda el mensaje: sitio.js le agrega "(vi su anuncio)" si la visita
// vino de Google Ads, y mide el clic con su pieza y material.
export function btnWa(msg, texto = t('Escríbenos por WhatsApp', 'Write to us on WhatsApp'), { clase = 'btn btn-wa', pieza = '', extra = '' } = {}) {
  return `<a href="${esc(waHref(msg))}" class="${clase}" data-wa="${esc(msg)}"${pieza ? ` data-pieza="${esc(pieza)}"` : ''} target="_blank" rel="noopener"${extra}>${ICONO.wa}<span>${esc(texto)}</span></a>`;
}

export const ICONO = {
  // Icono oficial de WhatsApp (glifo de la marca, sin redibujar; via Simple
  // Icons, CC0). Siempre en negro profundo sobre el dorado (brief 5.4).
  wa: '<svg class="ico ico--wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
  // Franja de confianza: iconos de una misma familia (Lucide, licencia ISC).
  escudo: '<svg class="ico ico--linea" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>',
  reloj: '<svg class="ico ico--linea" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  camion: '<svg class="ico ico--linea" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
  conversacion: '<svg class="ico ico--linea" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>',
  pin: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  ruta: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M12 3v18"/></svg>',
  check: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
  compartir: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
  menu: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  cerrar: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  ig: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
  mas: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  ampliar: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
  ant: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
  sig: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>'
};

export function comoLlegar(clase = 'btn btn-borde') {
  return `<a href="${esc(NEGOCIO.maps)}" class="${clase}" data-destino="google_maps" target="_blank" rel="noopener">${ICONO.pin}<span>Google Maps</span></a>
        <a href="${esc(NEGOCIO.waze)}" class="${clase}" data-destino="waze" target="_blank" rel="noopener">${ICONO.ruta}<span>Waze</span></a>`;
}

export function antetitulo(texto, clase = '') {
  return `<p class="antetitulo${clase ? ' ' + clase : ''}">${esc(texto)}</p>`;
}

export function migas(items) {
  // items: [[texto, ruta|null], ...]; la ultima es la pagina actual.
  return `<nav class="contenedor migas" aria-label="${t('Migas de pan', 'Breadcrumb')}"><ol>${items.map(([t, r], i) => i === items.length - 1
    ? `<li aria-current="page">${esc(t)}</li>`
    : `<li><a href="${esc(r)}">${esc(t)}</a></li>`).join('')}</ol></nav>`;
}

// ---------- Datos estructurados ----------
export const NEGOCIO_LD = {
  '@context': 'https://schema.org',
  '@type': 'FurnitureStore',
  '@id': `${SITIO}/#negocio`,
  name: NEGOCIO.nombre,
  url: `${SITIO}/`,
  logo: `${SITIO}/assets/img/marca/medallon-256.png`,
  image: `${SITIO}/assets/img/marca/medallon-256.png`,
  telephone: '+57 310 459 9629',
  address: { '@type': 'PostalAddress', streetAddress: 'Km 17 vía Las Palmas', addressLocality: 'Envigado', addressRegion: 'Antioquia', addressCountry: 'CO' },
  geo: { '@type': 'GeoCoordinates', latitude: NEGOCIO.geo.lat, longitude: NEGOCIO.geo.lng },
  hasMap: NEGOCIO.maps,
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00', closes: '18:00'
  }],
  areaServed: { '@type': 'Country', name: 'Colombia' },
  sameAs: [NEGOCIO.instagram]
};

export function migasLD(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([t, r], i) => ({ '@type': 'ListItem', position: i + 1, name: t, item: `${SITIO}${u(r)}` }))
  };
}

export function listaLD(nombre, piezas) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: nombre,
    numberOfItems: piezas.length,
    itemListElement: piezas.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nombre, url: `${SITIO}${u(`/piezas/${p.slug}`)}` }))
  };
}

// ---------- <head> ----------
const OG_DEFECTO = `${SITIO}/assets/img/marca/medallon-256.png`;

// Tarjeta para compartir de la pagina (tools/sitio/tarjetas-og.mjs), si existe.
// Lleva ?v= con su huella para que WhatsApp y Facebook no muestren una vieja.
function tarjetaOg(ruta) {
  const nombre = ruta === '/' ? 'inicio' : ruta.replace(/^\/|\/$/g, '');
  const archivo = path.join(RAIZ, 'assets/img/og', `${nombre}.jpg`);
  if (!existsSync(archivo)) return '';
  const huella = createHash('sha1').update(readFileSync(archivo)).digest('hex').slice(0, 8);
  return `${SITIO}/assets/img/og/${nombre}.jpg?v=${huella}`;
}

let etiquetaExtra = '';
export function usarEtiquetaGoogle(id) { etiquetaExtra = id || ''; }
function etiquetaGoogleHtml() {
  if (!etiquetaExtra) return '';
  if (etiquetaExtra.startsWith('GTM-')) {
    return `\n<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${etiquetaExtra}');</script>`;
  }
  return `\n<script>gtag('config','${etiquetaExtra}');</script>`;
}

// hreflang (segundo idioma): alternos = { es: '/salas', en: '/en/living-rooms' }.
// Solo se escriben los idiomas activos; con uno solo no se escribe nada.
function hreflang(alternos) {
  const activos = Object.entries(alternos || {}).filter(([i]) => IDIOMAS[i] && IDIOMAS[i].activo);
  if (activos.length < 2) return '';
  return activos.map(([i, r]) => `<link rel="alternate" hreflang="${IDIOMAS[i].hreflang}" href="${esc(SITIO + r)}">`).join('\n') +
    `\n<link rel="alternate" hreflang="x-default" href="${esc(SITIO + (alternos.es || '/'))}">\n`;
}

export function head({ title, desc, ruta, ogImagen, robots, ld = [], alternos = null }) {
  // ruta llega siempre en espanol; la pagina en ingles usa su equivalente.
  fijarRutaActual(ruta);
  const url = `${SITIO}${u(ruta)}`;
  const alt = alternos || (rutaEn(ruta) ? { es: ruta, en: rutaEn(ruta) } : null);
  // Las tarjetas para compartir estan escritas en espanol: en ingles va la foto.
  const propia = (esIngles() ? '' : tarjetaOg(ruta)) || ogImagen;
  const og = propia || OG_DEFECTO;
  const ancho = propia ? '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n' : '';
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
${desc ? `<meta name="description" content="${esc(desc)}">\n` : ''}${robots ? `<meta name="robots" content="${robots}">\n` : ''}<link rel="canonical" href="${esc(url)}">
${hreflang(alt)}<link rel="icon" type="image/png" sizes="32x32" href="/assets/img/marca/favicon-32.png">
<link rel="icon" type="image/png" sizes="48x48" href="/assets/img/marca/favicon-48.png">
<link rel="apple-touch-icon" href="/assets/img/marca/apple-touch-icon.png">
<meta name="theme-color" content="#FBF6EC">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(NEGOCIO.nombre)}">
<meta property="og:locale" content="${t('es_CO', 'en_US')}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:title" content="${esc(title)}">
${desc ? `<meta property="og:description" content="${esc(desc)}">\n` : ''}<meta property="og:image" content="${esc(og)}">
${ancho}<meta name="twitter:card" content="${propia ? 'summary_large_image' : 'summary'}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://res.cloudinary.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@800;900&family=Nunito+Sans:wght@400;600;700&family=Cormorant+Garamond:ital,wght@1,500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/sitio.css">
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA4}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4}');</script>${etiquetaGoogleHtml()}
${[NEGOCIO_LD, ...ld].map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n')}
<script src="/assets/js/sitio.js" defer></script>`;
}

// ---------- Encabezado y pie ----------
const MENU = () => [
  [t('Colecciones', 'Collections'), '/colecciones', 'colecciones'],
  [t('Línea Insignia', 'Remanso Line'), '/linea-remanso', 'linea'],
  [t('Materiales', 'Materials'), '/materiales', 'materiales'],
  [t('Cómo trabajamos', 'How we work'), '/como-trabajamos', 'oficio'],
  [t('Contacto', 'Contact'), '/contacto', 'contacto']
];

// Selector ES · EN: lleva a la misma pagina en el otro idioma. Solo aparece
// cuando el ingles esta activo y la pagina tiene su equivalente.
function selectorIdioma() {
  if (!IDIOMAS.en.activo) return '';
  const es = rutaActual();
  const en = rutaEn(es);
  if (!en) return '';
  const actual = esIngles() ? 'en' : 'es';
  // Interruptor de dos partes: el idioma actual va relleno.
  const enlace = (cod, ruta, nombre) => cod === actual
    ? `<span class="idioma__opcion idioma__opcion--activa" aria-current="true" lang="${cod}">${cod.toUpperCase()}</span>`
    : `<a class="idioma__opcion" href="${ruta}" hreflang="${cod}" lang="${cod}" data-idioma="${cod}" aria-label="${nombre}" title="${nombre}">${cod.toUpperCase()}</a>`;
  return `<div class="idioma" role="group" aria-label="${t('Idioma', 'Language')}">${enlace('es', es, 'Ver en español')}${enlace('en', en, 'View in English')}</div>`;
}

export function encabezado(activo, waMsg = WA.general) {
  return `<header class="encabezado">
  <div class="contenedor encabezado__fila">
    <a href="/" class="marca">
      <img src="/assets/img/marca/medallon-128.webp" width="52" height="52" alt="${t('Medallón de Mueblería Artesanal El Remanso', 'El Remanso Handcrafted Furniture medallion')}">
      <span class="marca__texto"><span class="marca__sup">${t('Mueblería Artesanal', 'Handcrafted Furniture')}</span><span class="marca__nombre">El Remanso</span></span>
    </a>
    <nav class="menu" id="menu-principal" aria-label="${t('Principal', 'Main')}">
      <ul>
        ${MENU().map(([txt, r, id]) => `<li><a href="${r}"${id === activo ? ' aria-current="page"' : ''}>${txt}</a></li>`).join('\n        ')}
      </ul>
      ${btnWa(waMsg, t('Escríbenos', 'Write to us'), { clase: 'btn btn-wa menu__wa', extra: ` aria-label="${t('Escríbenos por WhatsApp', 'Write to us on WhatsApp')}"` })}
    </nav>
    <div class="encabezado__acciones">
      ${selectorIdioma()}<button class="menu-boton" type="button" aria-expanded="false" aria-controls="menu-principal" aria-label="${t('Abrir el menú', 'Open menu')}">${ICONO.menu}</button>
    </div>
  </div>
</header>`;
}

// El WhatsApp del pie lleva el mismo mensaje de la pagina (brief 9.2).
export function pie(waMsg = WA.general) {
  const legal = [
    [t('Garantía', 'Warranty'), '/ayuda-legal#garantias'],
    [t('Preguntas frecuentes', 'FAQ'), '/ayuda-legal#faq'],
    [t('PQR', 'Requests and complaints'), '/ayuda-legal#pqr'],
    [t('Términos y condiciones', 'Terms and conditions'), '/ayuda-legal#terminos'],
    [t('Privacidad y datos', 'Privacy and data'), '/ayuda-legal#datos'],
    [t('Entregas', 'Deliveries'), '/ayuda-legal#envios'],
    [t('Reembolsos', 'Refunds'), '/ayuda-legal#reembolso']
  ];
  return `<footer class="pie">
  <div class="contenedor pie__rejilla">
    <div class="pie__marca">
      <p class="pie__nombre">${esc(NEGOCIO.nombre)}</p>
      <p class="pie__lema">${esc(NEGOCIO.lema)}</p>
    </div>
    <div>
      <p class="pie__titulo">${t('Materiales', 'Materials')}</p>
      <ul>${MATERIALES.map(m => `<li><a href="/materiales/${m.slug}">${esc(m.nombre)}</a></li>`).join('')}</ul>
      <p class="pie__extra"><a href="/exterior">${t('Muebles para exterior', 'Outdoor furniture')}</a></p>
    </div>
    <div>
      <p class="pie__titulo">${t('Ayuda y legal', 'Help and legal (in Spanish)')}</p>
      <ul>${legal.map(([txt, r]) => `<li><a href="${r}"${esIngles() ? ' hreflang="es"' : ''}>${txt}</a></li>`).join('')}
        <li><a href="https://www.sic.gov.co/" target="_blank" rel="noopener">Superintendencia de Industria y Comercio</a></li></ul>
    </div>
    <div>
      <p class="pie__titulo">${t('Visítanos', 'Visit us')}</p>
      <address>
        <span>${esc(NEGOCIO.direccionCorta)}</span>
        <span>${esc(NEGOCIO.horario)}</span>
        <span>${t('Cómo llegar', 'Directions')}: <a href="${esc(NEGOCIO.maps)}" data-destino="google_maps" target="_blank" rel="noopener">Google Maps</a> · <a href="${esc(NEGOCIO.waze)}" data-destino="waze" target="_blank" rel="noopener">Waze</a></span>
        <span><a href="${esc(waHref(waMsg))}" data-wa="${esc(waMsg)}" target="_blank" rel="noopener">WhatsApp ${esc(NEGOCIO.whatsappVisible)}</a></span>
        <span><a href="${esc(NEGOCIO.instagram)}" target="_blank" rel="noopener">Instagram ${esc(NEGOCIO.instagramUsuario)}</a></span>
      </address>
    </div>
  </div>
  <div class="contenedor pie__final"><p>© ${new Date().getFullYear()} ${esc(NEGOCIO.nombre)}</p></div>
</footer>`;
}

// Boton flotante de WhatsApp: solo en celular (el CSS lo esconde en
// pantallas grandes, donde el menu ya lo muestra).
export function waFlotante(msg) {
  // En celular y computador (brief 5.4); en computador muestra "Escríbenos"
  // al pasar el cursor. /enlaces no usa pagina(), asi que no lo lleva.
  return `<a href="${esc(waHref(msg))}" class="wa-flotante" data-wa="${esc(msg)}" target="_blank" rel="noopener" aria-label="${t('Escríbenos por WhatsApp', 'Write to us on WhatsApp')}">${ICONO.wa}<span class="wa-flotante__texto" aria-hidden="true">${t('Escríbenos', 'Write to us')}</span></a>`;
}

export function pagina({ headHtml, activo, waMsg = WA.general, main, cuerpoClase = '', extraFinal = '' }) {
  return `<!DOCTYPE html>
${MARCA}
<html lang="${t('es', 'en')}">
<head>
${headHtml}
</head>
<body${cuerpoClase ? ` class="${cuerpoClase}"` : ''}>
<a class="saltar" href="#contenido">${t('Saltar al contenido', 'Skip to content')}</a>
${encabezado(activo, waMsg)}
<main id="contenido">
${main}
</main>
${pie(waMsg)}
${waFlotante(waMsg)}
<button type="button" class="volver-arriba" aria-label="${t('Volver arriba', 'Back to top')}" tabindex="-1"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>
${extraFinal}
</body>
</html>
`;
}

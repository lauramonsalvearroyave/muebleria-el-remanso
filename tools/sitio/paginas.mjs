// El Remanso — Plantillas de cada tipo de pagina (brief, seccion 6).
// Cada funcion recibe los datos del panel (d) y devuelve el HTML completo.

// Textos y contenido segun el idioma de la pagina (idioma.mjs): t('es', 'en').
import {
  NEGOCIO, WA, MATERIALES, FAQ_BASE, CATEGORIAS, EXTERIOR, SEO, SITIO, PORTADA_SUGERIDA,
  COLECCION_FRASE, COLECCION_SUGERIDA, MADERAS_LISTA, t, textoPieza, reglaFibras, maderas, mismaFibra
} from './idioma.mjs';
import { MARCA as MARCA_EN, HISTORIA as HISTORIA_EN } from './i18n/en.mjs';
import {
  esc, cl, clFoto, foto, fotoMarco, recorte, btnWa, waHref, ICONO, comoLlegar, antetitulo, migas,
  head, pagina, migasLD, listaLD, MARCA
} from './base.mjs';

const categoriaDe = id => CATEGORIAS.find(c => c.id === id);
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const fotoPrincipal = p => p.fotos[0] || '';
const enfoqueDe = (p, url) => (p.enfoques && p.enfoques[url]) || '';
function marcoPieza(p, opciones = {}) {
  return fotoPrincipal(p)
    ? `<div class="marco">${fotoMarco(fotoPrincipal(p), altDe(p), { enfoque: enfoqueDe(p, fotoPrincipal(p)), ...opciones })}</div>`
    : `<div class="marco marco--vacio"><span>${t('Foto próximamente', 'Photo coming soon')}</span></div>`;
}
// Texto alternativo: el del panel para esa foto o "[nombre] tejida en [material]".
const altDe = (p, url = p.fotos[0]) => (p.fotoAlt && url && String(p.fotoAlt[url] || '').trim()) ||
  t(`${p.nombre} tejida ${p.material ? 'en ' + p.material.nombre.toLowerCase() : 'a mano'}`,
    `${p.nombre}, handwoven${p.material ? ' in ' + p.material.nombre.toLowerCase() : ''}`);
const ogDe = url => (url ? clFoto(url, 'c_fill,g_auto,w_1200,h_630,f_jpg,q_auto') : '');

// ---------- Componentes ----------

function etiquetas(p, { reservar = true } = {}) {
  const e = [];
  if (p.insignia) e.push(`<span class="etiqueta etiqueta--insignia">${t('Línea Insignia', 'Remanso Line')}</span>`);
  if (p.nuevaHasta > Date.now()) e.push(`<span class="etiqueta etiqueta--nuevo" data-nuevo-hasta="${p.nuevaHasta}">${t('Nuevo', 'New')}</span>`);
  if (p.agotada) e.push(`<span class="etiqueta etiqueta--agotado">${t('Agotado', 'Sold out')}</span>`);
  // En las grillas la fila de etiquetas ocupa su espacio aunque este vacia,
  // para que todos los nombres queden a la misma altura (brief 2.4).
  if (!e.length) return reservar ? '<div class="etiquetas" aria-hidden="true"></div>' : '';
  return `<div class="etiquetas">${e.join('')}</div>`;
}

// Tarjeta de pieza: foto completa (sin texto encima, brief 2.4), etiquetas,
// nombre, definicion y "Preguntar por esta pieza".
function tarjetaPieza(d, p, { compartir = false, prioridad = false, posicion = 0 } = {}) {
  const sizes = '(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 380px';
  // id="pieza-<id>": los enlaces compartidos viejos (/salas#pieza-...) siguen
  // llevando a la ficha dentro de la pagina.
  return `<article class="tarjeta-pieza" id="pieza-${esc(p.id)}" data-cat="${p.categoria}"${p.destacada ? ' data-destacada' : ''}${p.nuevaHasta > Date.now() ? ` data-nueva="${p.nuevaHasta}"` : ''}>
      <a class="tarjeta-pieza__enlace" href="/piezas/${p.slug}" data-ver-pieza="${esc(p.nombre)}"${posicion ? ` data-posicion="${posicion}"` : ''}>
        ${marcoPieza(p, { sizes, prioridad })}
        ${etiquetas(p)}
        <h3 class="tarjeta-pieza__nombre">${esc(p.nombre)}</h3>
        ${p.definicion ? `<p class="definicion">${esc(p.definicion)}</p>` : ''}
      </a>
      <div class="tarjeta-pieza__acciones">
        ${p.agotada ? '' : `<a class="tarjeta-wa" href="${esc(waHref(WA.pieza(p.nombre)))}" data-wa="${esc(WA.pieza(p.nombre))}" data-pieza="${esc(p.nombre)}" target="_blank" rel="noopener" aria-label="${t(`Preguntar por ${esc(p.nombre)} por WhatsApp`, `Ask about ${esc(p.nombre)} on WhatsApp`)}">${ICONO.wa}<span class="tarjeta-wa__largo">${t('Preguntar por esta pieza', 'Ask about this piece')}</span><span class="tarjeta-wa__corto">${t('Preguntar', 'Ask')}</span></a>`}
        ${compartir ? botonCompartir(p) : ''}
      </div>
    </article>`;
}

function botonCompartir(p) {
  return `<button type="button" class="boton-compartir" data-compartir="/piezas/${p.slug}" data-nombre="${esc(p.nombre)}" aria-label="${t('Compartir', 'Share')} ${esc(p.nombre)}">${ICONO.compartir}</button>`;
}

function rejilla(d, piezas, opciones) {
  return `<div class="rejilla-piezas">
    ${piezas.map((p, i) => tarjetaPieza(d, p, { ...opciones, prioridad: !!(opciones && opciones.arriba) && i < 2, posicion: i + 1 })).join('\n    ')}
  </div>`;
}

// Foto de coleccion: la del panel o la sugerida; si no hay, la primera pieza
// que no sea la Remanso (para no repetir la Linea Insignia).
function fotoColeccion(d, c) {
  const panel = d.fotosColeccion[c.id];
  if (panel && panel.url) return panel;
  const piezas = d.piezasDe(c.id);
  const [nombre, i] = COLECCION_SUGERIDA[c.id] || [];
  const sug = piezas.find(p => p.nombre === nombre && p.fotos[i]);
  if (sug) return { url: sug.fotos[i], enfoque: enfoqueDe(sug, sug.fotos[i]) };
  const otra = piezas.find(p => !p.insignia && fotoPrincipal(p)) || piezas.find(p => fotoPrincipal(p));
  return otra ? { url: fotoPrincipal(otra), enfoque: enfoqueDe(otra, fotoPrincipal(otra)) } : null;
}

// Tarjeta vertical 4:5 del inicio: foto sin texto encima, nombre con dos
// lineas reservadas y frase de uso (el numero de piezas va en /colecciones).
function tarjetaColeccionInicio(d, c, i) {
  const f = fotoColeccion(d, c);
  return `<a class="tarjeta-coleccion tarjeta-coleccion--alta" href="/${c.slug}" data-ver-coleccion="${esc(c.nombre)}" data-posicion="${i + 1}">
      ${f ? `<div class="marco marco--4x5">${fotoMarco(f.url, t(`${c.nombre} tejidas a mano`, `Handwoven ${c.nombre.toLowerCase()}`), { proporcion: [4, 5], enfoque: f.enfoque, sizes: '(max-width: 760px) 70vw, 230px', anchos: [300, 450, 600] })}</div>` : '<div class="marco marco--4x5 marco--vacio"></div>'}
      <span class="tarjeta-coleccion__nombre">${esc(c.nombre)}</span>
      <span class="tarjeta-coleccion__frase">${esc(COLECCION_FRASE[c.id] || '')}</span>
    </a>`;
}

function tarjetaColeccion(d, c, prioridad = false) {
  const piezas = d.piezasDe(c.id);
  const f = fotoColeccion(d, c);
  // Mismo formato del inicio (4:5, nombre en dos lineas, frase de uso) y,
  // solo aqui, el numero de piezas.
  return `<a class="tarjeta-coleccion tarjeta-coleccion--alta" href="/${c.slug}" data-ver-coleccion="${esc(c.nombre)}">
      ${f ? `<div class="marco marco--4x5">${fotoMarco(f.url, t(`${c.nombre} tejidas a mano`, `Handwoven ${c.nombre.toLowerCase()}`), { proporcion: [4, 5], enfoque: f.enfoque, sizes: '(max-width: 1000px) 50vw, 230px', anchos: [300, 450, 600], prioridad })}</div>` : '<div class="marco marco--4x5 marco--vacio"></div>'}
      <span class="tarjeta-coleccion__nombre">${esc(c.nombre)}</span>
      <span class="tarjeta-coleccion__frase">${esc(COLECCION_FRASE[c.id] || '')}</span>
      <span class="tarjeta-coleccion__cuantas">${plural(piezas.length, t('pieza', 'piece'), t('piezas', 'pieces'))}</span>
    </a>`;
}

function tarjetaInsignia(d, p) {
  return `<a class="tarjeta-insignia" href="/piezas/${p.slug}" data-ver-pieza="${esc(p.nombre)}" data-origen="insignia">
      ${marcoPieza(p, { sizes: '(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 300px' })}
      <span class="etiqueta etiqueta--insignia">${t('Línea Insignia', 'Remanso Line')}</span>
      <span class="tarjeta-insignia__nombre">${esc(p.nombre)}</span>
      ${p.definicion ? `<span class="definicion">${esc(p.definicion)}</span>` : ''}
    </a>`;
}

function preguntas(lista) {
  return `<div class="preguntas">
      ${lista.map(([q, r]) => `<details>
        <summary>${esc(q)}<span aria-hidden="true">${ICONO.mas}</span></summary>
        <p>${esc(r)}</p>
      </details>`).join('\n      ')}
    </div>`;
}

function cierre({ titulo, texto, msg, catalogo = true, oscuro = false }) {
  return `<section class="cierre${oscuro ? ' cierre--oscuro' : ''}">
  <div class="contenedor cierre__caja">
    <div>
      <h2>${esc(titulo)}</h2>
      ${texto ? `<p>${esc(texto)}</p>` : ''}
    </div>
    <div class="botones">
      ${catalogo ? `<a href="/colecciones" class="btn btn-primario">${t('Ver catálogo', 'View catalog')}</a>` : ''}
      ${btnWa(msg)}
    </div>
  </div>
</section>`;
}

function otrasColecciones(actual) {
  return `<nav class="contenedor otras" aria-label="${t('Otras colecciones', 'Other collections')}">
  <p class="antetitulo">${t('Otras colecciones', 'Other collections')}</p>
  <ul>${CATEGORIAS.filter(c => c.slug !== actual).map(c => `<li><a href="/${c.slug}">${esc(c.nombre)}</a></li>`).join('')}</ul>
</nav>`;
}

function materialesDe(d, piezas) {
  const claves = new Set(piezas.flatMap(p => p.materiales.map(m => m.clave)));
  return MATERIALES.filter(m => claves.has(m.clave));
}

// ---------- Inicio ----------

export function inicio(d) {
  const insignia = d.piezas.filter(p => p.insignia);
  // Primera pantalla (brief 6.1): la foto de portada elegida en el panel, en
  // 4:5 o cuadrada; sin elegir, la sugerida (contenido.mjs). Para Google y
  // para compartir sigue la pieza Remanso de Salas.
  const heroe = (insignia.find(p => p.categoria === 'salas' && fotoPrincipal(p)) || d.piezas.find(p => fotoPrincipal(p)));
  const sugerida = d.piezas.find(p => p.nombre === PORTADA_SUGERIDA.pieza && p.fotos[PORTADA_SUGERIDA.foto]);
  const portada = d.portada || (sugerida ? { url: sugerida.fotos[PORTADA_SUGERIDA.foto], formato: PORTADA_SUGERIDA.formato, enfoque: PORTADA_SUGERIDA.enfoque || enfoqueDe(sugerida, sugerida.fotos[PORTADA_SUGERIDA.foto]) } : (heroe ? { url: fotoPrincipal(heroe), formato: '4:5', enfoque: '' } : null));
  const deLaPortada = portada && d.piezas.find(p => p.fotos.includes(portada.url));
  const altPortada = deLaPortada ? altDe(deLaPortada, portada.url) : t('Mueble tejido a mano por El Remanso', 'Furniture handwoven by El Remanso');
  const proporcion = portada && portada.formato === '1:1' ? [1, 1] : [4, 5];
  const main = `
<section class="heroe">
 <div class="contenedor heroe__caja${portada ? '' : ' heroe__caja--sin-foto'}">
  <div class="heroe__texto">
    ${antetitulo(t('Tejido a mano en Envigado · Envíos a toda Colombia', MARCA_EN.antetitulo))}
    <h1>${t('Muebles con el alma de la fibra natural', MARCA_EN.titular)}</h1>
    <p class="entrada">${t('Tejemos a mano salas, comedores, camas nido y asoleadoras en fibras naturales y sintéticas. Cada pieza se hace por encargo, a tu medida.', MARCA_EN.explicacion)}</p>
    <ul class="atributos">${NEGOCIO.atributos.map(a => `<li>${ICONO.check}${esc(a)}</li>`).join('')}</ul>
    <div class="botones">
      <a href="/colecciones" class="btn btn-primario">${t('Ver catálogo', 'View catalog')}</a>
      ${btnWa(WA.general)}
    </div>
  </div>
  ${portada ? `<div class="heroe__foto marco marco--${proporcion.join('x')}">${fotoMarco(portada.url, altPortada, { proporcion, enfoque: portada.enfoque, sizes: '(max-width: 900px) 100vw, 460px', prioridad: true, anchos: [400, 600, 900, 1200] })}</div>` : ''}
 </div>
</section>

<section class="franja-lema">
  <div class="contenedor franja-lema__caja">
    <p class="lema">${esc(NEGOCIO.lema)}</p>
    <p>${esc(NEGOCIO.frase)}</p>
  </div>
</section>

<section class="seccion contenedor catalogo-inicio">
  <div class="catalogo-inicio__cab">
    ${antetitulo(t('Colecciones', 'Collections'))}
    <h2>${t('Nuestro catálogo', 'Our catalog')}</h2>
    <p>${t('Cada pieza tiene nombre propio y una historia corta. Tú eliges material, color, tamaño, tejido y cojines.', 'Every piece has its own name and a short story. You choose the material, color, size, weave and cushions.')}</p>
  </div>
  <div class="carrusel-colecciones">
    ${CATEGORIAS.map((c, i) => tarjetaColeccionInicio(d, c, i)).join('\n    ')}
  </div>
  <p class="catalogo-inicio__mas"><a href="/colecciones">${t('Ver todas las piezas', 'See all pieces')}</a></p>
</section>

${insignia.length ? `<section class="seccion seccion--arena">
  <div class="contenedor">
    <div class="seccion__cab">
      <div>${antetitulo(t('Línea Insignia', 'Remanso Line'))}<h2>${t('Lo mejor de nuestro oficio', 'The finest of our craft')}</h2></div>
      <p>${t('La pieza Remanso de cada colección: las que mejor representan nuestras manos.', 'The Remanso piece of each collection: the ones that best show what our hands can do.')}</p>
    </div>
    <div class="rejilla-insignia">
      ${insignia.map(p => tarjetaInsignia(d, p)).join('\n      ')}
    </div>
    <p class="mas"><a href="/linea-remanso">${t('Conoce la Línea Insignia', 'Discover the Remanso Line')}</a></p>
  </div>
</section>` : ''}

<section class="franja-instagram">
  <div class="contenedor franja-instagram__fila">
    <p>${t('Mira cómo tejemos cada pieza y cómo quedan en las casas de nuestros clientes', 'See how we weave each piece and how it looks in our clients’ homes')}</p>
    <a href="${esc(NEGOCIO.instagram)}" target="_blank" rel="noopener" class="btn btn-borde">${ICONO.ig}<span>${t('Síguenos en Instagram', 'Follow us on Instagram')}<span class="franja-instagram__sep"> · </span><span class="franja-instagram__usuario">${esc(NEGOCIO.instagramUsuario)}</span></span></a>
  </div>
</section>

<section class="franja-confianza">
  <div class="contenedor">
    <ul class="confianza">
      <li><span class="confianza__ico">${ICONO.escudo}</span><strong>${esc(NEGOCIO.garantia)}</strong><span>${t('de garantía en todas las piezas', 'warranty on every piece')}</span></li>
      <li><span class="confianza__ico">${ICONO.reloj}</span><strong>${esc(NEGOCIO.fabricacion)}</strong><span>${t('de fabricación, según tu pedido', 'to make, depending on your order')}</span></li>
      <li><span class="confianza__ico">${ICONO.camion}</span><strong>${t('Toda Colombia', 'All of Colombia')}</strong><span>${t('enviamos tu mueble a cualquier ciudad', 'we ship your furniture to any city')}</span></li>
      <li><span class="confianza__ico">${ICONO.conversacion}</span><strong>${t('Asesoría', 'Advice')}</strong><span>${t('sin costo, para elegir tu pieza', 'free, to help you choose your piece')}</span></li>
    </ul>
    <p class="confianza__enlace"><a href="/como-trabajamos">${t('Conoce cómo trabajamos', 'See how we work')}</a></p>
  </div>
</section>
<section class="seccion contenedor visitanos" id="visitanos">
  <div>
    ${antetitulo(t('Visítanos', 'Visit us'))}
    <h2>${t('Ven a conocer el taller', 'Come see the workshop')}</h2>
    <p class="destacado">${esc(NEGOCIO.direccionCorta)}<br>${esc(NEGOCIO.horario)}</p>
    <p>${t('Mira las fibras y los tejidos de cerca y cuéntanos qué tienes en mente.', 'See the fibers and weaves up close and tell us what you have in mind.')}</p>
    <div class="botones">${comoLlegar()}</div>
  </div>
</section>

${cierre({ titulo: t('¿Conversamos sobre tu próximo mueble?', 'Shall we talk about your next piece?'), texto: t('Te asesoramos sin costo.', MARCA_EN.asesoria), msg: WA.general })}`;

  return pagina({
    headHtml: head({ title: SEO.inicio.title, desc: SEO.inicio.desc, ruta: '/', ogImagen: heroe ? ogDe(fotoPrincipal(heroe)) : '' }),
    activo: '', main
  });
}

// ---------- Colecciones ----------

export function colecciones(d) {
  const insignia = d.piezas.filter(p => p.insignia);
  const hayDestacadas = d.piezas.some(p => p.destacada);
  const hayNuevas = d.piezas.some(p => p.nuevaHasta > Date.now());
  const chips = [
    ['todas', t('Todas', 'All'), true],
    ...(hayDestacadas ? [['destacadas', t('Destacados', 'Featured')]] : []),
    ...(hayNuevas ? [['nuevas', t('Nuevos', 'New')]] : []),
    ...CATEGORIAS.map(c => [c.id, c.nombre])
  ];
  const ruta = [[t('Inicio', 'Home'), '/'], [t('Colecciones', 'Collections'), '/colecciones']];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(`${t('Catálogo', 'Catalog')} · ${plural(d.piezas.length, t('pieza', 'piece'), t('piezas', 'pieces'))}`)}<h1>${esc(SEO.colecciones.h1)}</h1></div>
  <p>${t('Cada pieza tiene nombre propio y una historia corta. Tú eliges material, color, tamaño, tejido y cojines.', 'Every piece has its own name and a short story. You choose the material, color, size, weave and cushions.')}</p>
</section>

<section class="seccion seccion--sin-arriba contenedor">
  <div class="rejilla-colecciones">
    ${CATEGORIAS.map((c, i) => tarjetaColeccion(d, c, i < 2)).join('\n    ')}
  </div>
</section>

${insignia.length ? `<section class="seccion seccion--arena">
  <div class="contenedor">
    <div class="seccion__cab"><div>${antetitulo(t('Línea Insignia', 'Remanso Line'))}<h2>${t('Lo mejor de nuestro oficio', 'The finest of our craft')}</h2></div><p><a href="/linea-remanso">${t('Conoce la Línea Insignia', 'Discover the Remanso Line')}</a></p></div>
    <div class="rejilla-insignia">${insignia.map(p => tarjetaInsignia(d, p)).join('')}</div>
  </div>
</section>` : ''}

<section class="seccion contenedor" id="piezas">
  <h2>${t('Todas las piezas', 'All pieces')}</h2>
  <div class="filtros" role="group" aria-label="${t('Filtrar piezas', 'Filter pieces')}">
    ${chips.map(([id, etq, activo]) => `<button type="button" class="filtro${id === 'destacadas' || id === 'nuevas' ? ' filtro--especial' : ''}" data-filtro="${id}" aria-pressed="${activo ? 'true' : 'false'}">${esc(etq)}</button>`).join('\n    ')}
  </div>
  ${rejilla(d, d.piezas, { compartir: true })}
  <p class="texto-fijo">${esc(textoPieza())}</p>
</section>

${cierre({ titulo: t('Cuéntanos cuál te gustó', 'Tell us which one you liked'), texto: t('Te asesoramos sin costo con el material, las medidas y los tiempos.', 'We advise you free of charge on material, measurements and timing.'), msg: WA.general, catalogo: false, oscuro: true })}`;

  return pagina({
    headHtml: head({ title: SEO.colecciones.title, desc: SEO.colecciones.desc, ruta: '/colecciones', ld: [migasLD(ruta), listaLD(t('Catálogo El Remanso', 'El Remanso catalog'), d.piezas)] }),
    activo: 'colecciones', main
  });
}

// ---------- Categoria y /exterior (misma plantilla) ----------

function plantillaColeccion(d, { nombre, slug, intro, seo, piezas, faq, msg, extraTras = '', otras }) {
  const ruta = [[t('Inicio', 'Home'), '/'], [t('Colecciones', 'Collections'), '/colecciones'], [nombre, `/${slug}`]];
  const mats = materialesDe(d, piezas);
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(`${t('Colección', 'Collection')} · ${plural(piezas.length, t('pieza', 'piece'), t('piezas', 'pieces'))}`)}<h1>${esc(seo.h1)}</h1></div>
  <p>${esc(intro)}</p>
</section>

<section class="seccion seccion--sin-arriba contenedor">
  <h2 class="solo-lectores">${t('Piezas de la colección', 'Pieces in this collection')}</h2>
  ${rejilla(d, piezas, { compartir: true, arriba: true })}
  <p class="texto-fijo">${esc(textoPieza())}</p>
  ${mats.length ? `<p class="materiales-enlaces">${t('Materiales', 'Materials')}: ${mats.map(m => `<a href="/materiales/${m.slug}">${esc(m.nombre)}</a>`).join(' · ')}</p>` : ''}
</section>
${extraTras}
<section class="seccion seccion--arena">
  <div class="contenedor contenedor--angosto">
    <h2>${t('Antes de pedir la tuya', 'Before you order yours')}</h2>
    ${preguntas(faq)}
  </div>
</section>

${cierre({ titulo: t('Cuéntanos cuál te gustó', 'Tell us which one you liked'), texto: t('Te asesoramos sin costo con el material, las medidas y los tiempos.', 'We advise you free of charge on material, measurements and timing.'), msg, catalogo: false, oscuro: true })}

${otras}`;

  const portada = piezas.find(p => fotoPrincipal(p));
  return pagina({
    headHtml: head({ title: seo.title, desc: seo.desc, ruta: `/${slug}`, ogImagen: portada ? ogDe(fotoPrincipal(portada)) : '', ld: [migasLD(ruta), listaLD(nombre, piezas)] }),
    activo: 'colecciones', waMsg: msg, main
  });
}

export function categoria(d, c) {
  const piezas = d.piezasDe(c.id);
  return plantillaColeccion(d, {
    nombre: c.nombre, slug: c.slug, intro: c.intro, seo: c.seo, piezas,
    faq: [...FAQ_BASE, ...c.faq], msg: WA.categoria(c.nombre), otras: otrasColecciones(c.slug)
  });
}

export function exterior(d) {
  const piezas = d.piezas.filter(p => p.exterior);
  const sint = MATERIALES.find(m => m.clave === 'sintetico');
  const extra = `<section class="seccion seccion--sin-arriba contenedor">
  <div class="aviso">
    <h2>${t('Por qué en sintético', 'Why synthetic rattan')}</h2>
    <p>${esc(EXTERIOR.porQue)}</p>
    <p>${esc(reglaFibras())}</p>
    <p><a href="/materiales/${sint.slug}">${t('Conoce el sintético', 'About synthetic rattan')}</a> · <a href="/asoleadoras">${t('Ver asoleadoras', 'See sun loungers')}</a></p>
  </div>
</section>`;
  return plantillaColeccion(d, {
    nombre: EXTERIOR.nombre, slug: EXTERIOR.slug, intro: EXTERIOR.intro, seo: EXTERIOR.seo, piezas,
    faq: EXTERIOR.faq, msg: WA.categoria(EXTERIOR.nombre), extraTras: extra, otras: otrasColecciones('')
  });
}

// ---------- Pieza ----------

// Meta description de 140 a 160 caracteres (brief 7): la definicion + el
// patron fijo, y si queda corta, los envios.
function descripcionPieza(p) {
  if (p.seoDesc) return p.seoDesc;
  const def = p.definicion ? p.definicion.replace(/\.?$/, '.') + ' ' : '';
  const base = `${def}${t('Hecha a tu medida en el material, color y tamaño que elijas.', 'Made to measure in the material, color and size you choose.')}`;
  const g = t('4 años de garantía.', '4-year warranty.'), e = t('Envíos a toda Colombia.', 'Shipping across Colombia.'), te = t('Taller en Envigado, envíos a toda Colombia.', 'Workshop in Envigado, shipping across Colombia.');
  const opciones = [`${base} ${g}`, `${base} ${g} ${e}`, `${base} ${e}`, `${base} ${te}`, `${base} ${g} ${te}`, base];
  const justa = opciones.find(t => t.length >= 140 && t.length <= 160);
  if (justa) return justa;
  // Definicion muy larga: la opcion mas completa que quepa en 160.
  return opciones.filter(t => t.length <= 160).sort((a, b) => b.length - a.length)[0] || opciones[0].slice(0, 157).replace(/\s+\S*$/, '') + '…';
}

// "[Nombre] · [Sala tejida a mano] · El Remanso", maximo 60 caracteres (brief 7).
function tituloPieza(p, c) {
  if (p.seoTitle) return p.seoTitle;
  // En ingles el nombre ya trae el tipo ("Remanso Living Room Set").
  const largo = t(`${p.nombre} · ${c.etiquetaPieza} · El Remanso`, `${p.nombre} · Handwoven in Colombia · El Remanso`);
  return largo.length <= 60 ? largo : t(`${p.nombre} · Tejida a mano · El Remanso`, `${p.nombre} · El Remanso`);
}

export function pieza(d, p) {
  const c = categoriaDe(p.categoria);
  const ruta = [[t('Inicio', 'Home'), '/'], [t('Colecciones', 'Collections'), '/colecciones'], [c.nombre, `/${c.slug}`], [p.nombre, `/piezas/${p.slug}`]];
  const otras = d.piezasDe(p.categoria).filter(o => o.slug !== p.slug).slice(0, 3);
  // Material: con varios posibles, selector solo con esos; con uno solo, dato
  // fijo; sin ninguno marcado, los seis.
  const opciones = p.posibles.length ? p.posibles : MATERIALES;
  const unico = p.posibles.length === 1 ? p.posibles[0] : null;
  const inicialMat = unico || (p.material && opciones.some(m => m.clave === p.material.clave) ? p.material : null);
  const msg = WA.pieza(p.nombre, inicialMat ? inicialMat.nombre.toLowerCase() : '');
  const usoDe = m => (m && m.clave === 'madera' ? '' : m && m.clave === 'sintetico' ? t('Apta para exterior', 'Suitable for outdoors') : m ? t('Para interior o espacios cubiertos', 'For indoors or covered spaces') : '');
  // Galeria: foto principal en el marco fijo 3:2 y miniaturas cuadradas
  // iguales. Al tocar la principal se abre el visor a pantalla completa con la
  // foto en su proporcion real (la unica vez que se ve completa, brief 2.4).
  const fotosJs = p.fotos.map(u => {
    const [w, hh] = d.tamanos[u] || [1800, 1200];
    return {
      marco: [480, 800, 1200, 1600].map(a => `${recorte(u, [3, 2], enfoqueDe(p, u), a)} ${a}w`).join(', '),
      completa: { src: clFoto(u, 'w_1600,c_limit,f_auto,q_auto'), w, h: hh },
      alt: altDe(p, u)
    };
  });
  const galeria = p.fotos.length ? `<div class="galeria" data-galeria>
      <button type="button" class="galeria__principal marco" data-ampliar aria-label="${t('Ver la foto completa', 'View the full photo')}">${fotoMarco(p.fotos[0], altDe(p), { enfoque: enfoqueDe(p, p.fotos[0]), sizes: '(max-width: 900px) 100vw, 640px', prioridad: true, anchos: [480, 800, 1200, 1600], clase: 'marco__img galeria__img' })}<span class="galeria__lupa" aria-hidden="true">${ICONO.ampliar}</span></button>
      ${p.fotos.length > 1 ? `<div class="galeria__miniaturas">${p.fotos.map((u, i) => `<button type="button" class="galeria__mini marco marco--cuadrado" data-foto="${i}" aria-label="${t(`Ver foto ${i + 1} de ${p.fotos.length}`, `View photo ${i + 1} of ${p.fotos.length}`)}"${i === 0 ? ' aria-current="true"' : ''}>${fotoMarco(u, '', { proporcion: [1, 1], enfoque: enfoqueDe(p, u), sizes: '120px', anchos: [160, 240] })}</button>`).join('')}</div>` : ''}
      <script type="application/json" data-fotos>${JSON.stringify(fotosJs)}</script>
    </div>` : `<div class="galeria"><div class="marco marco--vacio"><span>${t('Foto próximamente', 'Photo coming soon')}</span></div></div>`;

  const main = `
${migas(ruta)}
<section class="ficha contenedor">
  ${galeria}
  <div class="ficha__texto">
    ${etiquetas(p, { reservar: false })}
    <h1>${esc(p.nombre)}</h1>
    ${p.definicion ? `<p class="definicion definicion--grande">${esc(p.definicion)}</p>` : ''}
    ${p.nota ? `<p class="nota-pieza">${esc(p.nota)}</p>` : ''}
    <p class="texto-fijo">${esc(textoPieza())}</p>

    ${unico ? `<div class="ficha__bloque">
      <div class="ficha__fila"><span class="ficha__etiqueta">Material</span><span class="ficha__uso">${esc(usoDe(unico))}</span></div>
      <p class="material-fijo">${unico.slug ? `<a href="/materiales/${unico.slug}">${esc(unico.nombre)}</a>` : `<a href="/materiales#maderas">${esc(unico.nombre)}</a><span class="material-fijo__detalle">${esc(unico.uso)}</span>`}</p>
    </div>` : `<div class="ficha__bloque" data-selector-material data-pieza="${esc(p.nombre)}">
      <div class="ficha__fila"><span class="ficha__etiqueta" id="material-titulo">Material</span><span class="ficha__uso" data-uso aria-live="polite">${esc(usoDe(inicialMat))}</span></div>
      <div class="materiales-selector" role="group" aria-labelledby="material-titulo">
        ${opciones.map(m => `<button type="button" class="material-boton" data-material="${esc(m.nombre)}" data-exterior="${m.clave === 'sintetico' ? '1' : '0'}" aria-pressed="${inicialMat && inicialMat.clave === m.clave ? 'true' : 'false'}">${esc(m.nombre)}</button>`).join('')}
      </div>
    </div>`}

    <div class="ficha__bloque">
      <span class="ficha__etiqueta">${t('Tú eliges', 'You choose')}</span>
      <span>${t('Material · color · tamaño · tejido · cojines', 'Material · color · size · weave · cushions')}</span>
    </div>

    <ul class="ficha__datos">
      <li><strong>${esc(NEGOCIO.garantia)}</strong><span>${t('de garantía', 'warranty')}</span></li>
      <li><strong>${esc(NEGOCIO.fabricacion)}</strong><span>${t('de fabricación', 'to make')}</span></li>
    </ul>
    <p class="ficha__nota">${t('En pedidos de varias piezas, según la cantidad.', MARCA_EN.fabricacionNota)}</p>

    ${p.agotada ? `<p class="aviso-agotado">${t('Esta pieza está agotada por ahora. Escríbenos y te contamos si podemos hacerla de nuevo.', 'This piece is sold out for now. Write to us and we will tell you if we can make it again.')}</p>` : ''}
    ${btnWa(msg, t('Preguntar por esta pieza', 'Ask about this piece'), { clase: 'btn btn-wa btn-ancho', pieza: p.nombre, extra: ` data-wa-pieza${inicialMat ? ` data-material="${esc(inicialMat.nombre)}"` : ''}` })}
    <p class="nota-visita">${t('Te asesoramos sin costo.', MARCA_EN.asesoria)}</p>
    <div class="ficha__secundarias">
      <button type="button" class="btn btn-borde" data-me-interesa="${esc(p.nombre)}">${t('Me interesa: déjanos tus datos', 'I’m interested: leave your details')}</button>
      ${botonCompartir(p).replace('class="boton-compartir"', 'class="boton-compartir boton-compartir--texto"').replace('</button>', `<span>${t('Compartir', 'Share')}</span></button>`)}
    </div>
    <p class="ficha__enlaces">${c ? `<a href="/${c.slug}">${t('Ver', 'See')} ${esc(c.nombre.toLowerCase())}</a>` : ''}${p.materiales.length ? p.materiales.map(m => ` · <a href="/materiales/${m.slug}">${t('Más sobre', 'More about')} ${esc(m.nombre.toLowerCase())}</a>`).join('') : ` · <a href="/materiales">${t('Conoce los materiales', 'Discover the materials')}</a>`}${p.exterior ? ` · <a href="/exterior">${t('Muebles para exterior', 'Outdoor furniture')}</a>` : ''}</p>
  </div>
</section>

${otras.length ? `<section class="seccion seccion--arena">
  <div class="contenedor">
    <div class="seccion__cab"><h2>${t('Más de', 'More')} ${esc(c.nombre)}</h2><a href="/${c.slug}">${t('Ver la colección', 'See the collection')}</a></div>
    ${rejilla(d, otras, { compartir: true })}
    <p class="cierre-lista">${t('Cuéntanos cuál te gustó.', 'Tell us which one you liked.')}</p>
  </div>
</section>` : ''}`;

  return pagina({
    headHtml: head({
      title: tituloPieza(p, c),
      desc: descripcionPieza(p),
      ruta: `/piezas/${p.slug}`,
      ogImagen: ogDe(fotoPrincipal(p)),
      ld: [migasLD(ruta)]
    }),
    activo: 'colecciones', waMsg: msg, main, extraFinal: modalMeInteresa() + visor()
  });
}

function visor() {
  return `<div class="visor" id="visor" hidden role="dialog" aria-modal="true" aria-label="${t('Foto completa', 'Full photo')}">
  <button type="button" class="visor__cerrar" data-cerrar-visor aria-label="${t('Cerrar', 'Close')}">${ICONO.cerrar}</button>
  <button type="button" class="visor__flecha visor__flecha--ant" data-visor-paso="-1" aria-label="${t('Foto anterior', 'Previous photo')}">${ICONO.ant}</button>
  <img class="visor__img" alt="">
  <button type="button" class="visor__flecha visor__flecha--sig" data-visor-paso="1" aria-label="${t('Foto siguiente', 'Next photo')}">${ICONO.sig}</button>
  <p class="visor__cuenta" aria-live="polite"></p>
</div>`;
}

function modalMeInteresa() {
  return `<div class="modal" id="me-interesa" hidden>
  <div class="modal__caja" role="dialog" aria-modal="true" aria-labelledby="mi-titulo">
    <button type="button" class="modal__cerrar" data-cerrar aria-label="${t('Cerrar', 'Close')}">${ICONO.cerrar}</button>
    <p class="antetitulo">${t('Me interesa', 'I’m interested')}</p>
    <h2 id="mi-titulo" data-mi-pieza></h2>
    <p>${t('Déjanos tus datos y te escribimos por WhatsApp para contarte todo sobre esta pieza.', 'Leave your details and we will write to you on WhatsApp to tell you all about this piece.')}</p>
    <form data-form="me_interesa" novalidate>
      <label>${t('Nombre', 'Name')}<input name="nombre" autocomplete="name" required minlength="2"></label>
      <label>${t('Teléfono', 'Phone')}<input name="telefono" type="tel" autocomplete="tel" required minlength="7" placeholder="${t('Ej: 300 000 0000', 'E.g. +57 300 000 0000')}"></label>
      <label class="casilla"><input type="checkbox" name="acepto" required> <span>${t('Acepto el tratamiento de mis datos personales según la <a href="/ayuda-legal#datos" target="_blank" rel="noopener">Política de Tratamiento de Datos</a>.', 'I accept the processing of my personal data under the <a href="/ayuda-legal#datos" target="_blank" rel="noopener">Data Processing Policy</a> (in Spanish).')}</span></label>
      <button type="submit" class="btn btn-wa btn-ancho">${ICONO.wa}<span>${t('Enviar por WhatsApp', 'Send via WhatsApp')}</span></button>
    </form>
  </div>
</div>`;
}

// ---------- Linea Remanso ----------

export function linea(d) {
  const piezas = d.piezas.filter(p => p.insignia);
  const ruta = [[t('Inicio', 'Home'), '/'], [t('Línea Insignia', 'Remanso Line'), '/linea-remanso']];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(`${t('Línea Insignia', 'Remanso Line')} · ${plural(piezas.length, t('pieza', 'piece'), t('piezas', 'pieces'))}`)}<h1>${esc(SEO.linea.h1)}</h1></div>
  <p>${t('Remanso es el nombre que le damos a la pieza principal de cada colección: lo mejor de nuestro oficio. Como todas nuestras piezas, se teje a tu medida.', 'Remanso is the name we give to the main piece of each collection: the finest of our craft. Like all our pieces, it is woven to your measurements.')}</p>
</section>
<section class="seccion seccion--sin-arriba contenedor">
  <div class="rejilla-insignia rejilla-insignia--grande">
    ${piezas.map(p => tarjetaInsignia(d, p)).join('\n    ')}
  </div>
  <p class="texto-fijo">${esc(textoPieza())}</p>
</section>
${cierre({ titulo: t('¿Te gustó alguna pieza Remanso?', 'Did you like a Remanso piece?'), texto: t('Te asesoramos sin costo con el material, las medidas y los tiempos.', 'We advise you free of charge on material, measurements and timing.'), msg: WA.linea, oscuro: true })}`;
  return pagina({
    headHtml: head({ title: SEO.linea.title, desc: SEO.linea.desc, ruta: '/linea-remanso', ogImagen: piezas[0] ? ogDe(fotoPrincipal(piezas[0])) : '', ld: [migasLD(ruta), listaLD(t('Línea Insignia', 'Remanso Line'), piezas)] }),
    activo: 'linea', waMsg: WA.linea, main
  });
}

// ---------- Materiales ----------

function texturaMaterial(d, m, sizes) {
  const url = d.fotosMateriales[m.clave];
  return url ? `<img src="${esc(cl(url, 'w_800,h_400,c_fill,f_auto,q_auto'))}" srcset="${esc(cl(url, 'w_600,h_300,c_fill,f_auto,q_auto'))} 600w, ${esc(cl(url, 'w_1200,h_600,c_fill,f_auto,q_auto'))} 1200w" sizes="${sizes}" width="1200" height="600" alt="${t(`Textura de ${esc(m.nombre.toLowerCase())} tejido`, `Woven ${esc(m.nombre.toLowerCase())} texture`)}" loading="lazy" decoding="async">` : '';
}

export function materiales(d) {
  const ruta = [[t('Inicio', 'Home'), '/'], [t('Materiales', 'Materials'), '/materiales']];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(t('Materiales', 'Materials'))}<h1>${esc(SEO.materiales.h1)}</h1></div>
  <p>${esc(reglaFibras())}</p>
</section>
<section class="seccion seccion--sin-arriba contenedor">
  <div class="rejilla-materiales">
    ${MATERIALES.map(m => `<a class="tarjeta-material" href="/materiales/${m.slug}">
      <div class="tarjeta-material__foto">${texturaMaterial(d, m, '(max-width: 620px) 100vw, 380px')}</div>
      <span class="tarjeta-material__grupo">${esc(m.grupo)} · ${esc(m.uso)}</span>
      <span class="tarjeta-material__nombre">${esc(m.nombre)}</span>
      <span class="tarjeta-material__desc">${esc(m.desc)}</span>
    </a>`).join('\n    ')}
  </div>
</section>
<section class="seccion seccion--arena" id="maderas">
  <div class="contenedor">
    <div class="seccion__cab"><div>${antetitulo(t('Para las mesas', 'For tables'))}<h2>${t('Maderas para mesas', 'Woods for tables')}</h2></div><p>${t('Cada tablón es único: la veta y los nudos cambian en cada corte, así que ninguna mesa es igual a otra.', 'Every slab is unique: the grain and knots change with each cut, so no two tables are alike.')}</p></div>
    <div class="rejilla-materiales rejilla-maderas">
      ${MADERAS_LISTA.map(w => {
        const url = d.fotosMateriales[w.clave];
        const hayFotos = MADERAS_LISTA.some(x => d.fotosMateriales[x.clave]);
        return `<div class="tarjeta-material tarjeta-madera">
        ${url ? `<div class="tarjeta-material__foto"><img src="${esc(cl(url, 'w_800,h_400,c_fill,f_auto,q_auto'))}" srcset="${esc(cl(url, 'w_600,h_300,c_fill,f_auto,q_auto'))} 600w, ${esc(cl(url, 'w_1200,h_600,c_fill,f_auto,q_auto'))} 1200w" sizes="(max-width: 620px) 100vw, 300px" width="1200" height="600" alt="${t(`Veta de madera de ${esc(w.nombre.toLowerCase())}`, `${esc(w.nombre)} wood grain`)}" loading="lazy" decoding="async"></div>` : hayFotos ? `<div class="tarjeta-material__foto marco--vacio tarjeta-madera__sin-foto"><span>${t('Foto próximamente', 'Photo coming soon')}</span></div>` : ''}
        <span class="tarjeta-material__grupo">${t('Madera', 'Wood')}</span>
        <span class="tarjeta-material__nombre">${esc(w.nombre)}</span>
        <span class="tarjeta-material__desc">${esc(w.desc)}</span>
      </div>`;
      }).join('\n      ')}
    </div>
    <p class="maderas__nota">${esc(mismaFibra())} <a href="/comedores">${t('Ver comedores', 'See dining sets')}</a></p>
  </div>
</section>
${cierre({ titulo: t('¿No sabes qué material elegir?', 'Not sure which material to choose?'), texto: t('Cuéntanos dónde va a estar tu mueble y te asesoramos.', 'Tell us where your furniture will be and we will advise you.'), msg: WA.general })}`;
  return pagina({
    headHtml: head({ title: SEO.materiales.title, desc: SEO.materiales.desc, ruta: '/materiales', ld: [migasLD(ruta)] }),
    activo: 'materiales', main
  });
}

export function material(d, m) {
  const ruta = [[t('Inicio', 'Home'), '/'], [t('Materiales', 'Materials'), '/materiales'], [m.nombre, `/materiales/${m.slug}`]];
  const piezas = d.piezas.filter(p => p.materiales.some(x => x.clave === m.clave) || (m.clave === 'sintetico' && p.exterior));
  const cats = CATEGORIAS.filter(c => piezas.some(p => p.categoria === c.id));
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(`${m.grupo} · ${m.uso}`)}<h1>${esc(m.seo.h1)}</h1></div>
  <p>${esc(m.desc)}</p>
</section>
<section class="seccion seccion--sin-arriba${piezas.length ? '' : ' seccion--sin-abajo'} contenedor material-detalle">
  ${d.fotosMateriales[m.clave] ? `<div class="material-detalle__foto">${texturaMaterial(d, m, '(max-width: 900px) 100vw, 1100px')}</div>` : ''}
  <p class="destacado">${t('Dónde funciona', 'Where it works')}: ${esc(m.uso.toLowerCase())}.${m.clave === 'sintetico' ? ` <a href="/exterior">${t('Ver muebles para exterior', 'See outdoor furniture')}</a>.` : ''}</p>
</section>
${piezas.length ? `<section class="seccion seccion--arena">
  <div class="contenedor">
    <h2>${t('Piezas en', 'Pieces in')} ${esc(m.nombre.toLowerCase())}</h2>
    ${cats.length ? `<p class="materiales-enlaces">${t('Colecciones', 'Collections')}: ${cats.map(c => `<a href="/${c.slug}">${esc(c.nombre)}</a>`).join(' · ')}</p>` : ''}
    ${rejilla(d, piezas)}
  </div>
</section>` : ''}
${cierre({ titulo: t(`¿Quieres tu mueble en ${m.nombre.toLowerCase()}?`, `Want your piece in ${m.nombre.toLowerCase()}?`), texto: t('Te asesoramos para que sepas si es ideal para el lugar donde va a estar.', 'We’ll help you decide whether it suits the place where it will go.'), msg: WA.general })}`;
  return pagina({
    headHtml: head({ title: m.seo.title, desc: m.seo.desc, ruta: `/materiales/${m.slug}`, ld: [migasLD(ruta)] }),
    activo: 'materiales', main
  });
}

// ---------- Como trabajamos ----------

export function oficio() {
  const ruta = [[t('Inicio', 'Home'), '/'], [t('Cómo trabajamos', 'How we work'), '/como-trabajamos']];
  const pasos = [
    [t('Selección de fibra', 'Choosing the fiber'), `${t('Elegimos contigo el material según dónde vivirá la pieza.', 'We choose the material with you, based on where the piece will live.')} ${reglaFibras()}`, 'materiales'],
    [t('Tejido artesanal', 'Handweaving'), t('Tu pieza se teje a mano desde cero en nuestro taller de Las Palmas. Una pieza toma de 20 a 25 días; en pedidos de varias piezas, según la cantidad.', 'Your piece is woven by hand from scratch in our Las Palmas workshop. One piece takes 20 to 25 days; for orders of several pieces, depending on quantity.'), ''],
    [t('Acabado y color', 'Finish and color'), t('Defines el color del tejido y los cojines. Por lo general van en tela impermeable, y puedes elegir otra tela y el color.', 'You choose the color of the weave and the cushions. They are usually made with waterproof fabric, and you can choose another fabric and the color.'), ''],
    [t('Entrega', 'Delivery'), t('Enviamos a toda Colombia; el costo del envío se valida según tu ubicación.', 'We ship across Colombia; the shipping cost depends on your location.'), '']
  ];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(t('Cómo trabajamos', 'How we work'))}<h1>${esc(SEO.oficio.h1)}</h1></div>
  <p>${t('Ninguna pieza existe antes de que la pidas.', 'No piece exists before you order it.')}</p>
</section>
<section class="seccion seccion--arena">
  <div class="contenedor">
    <h2>${t('Antes de tejer, conversamos', 'Before we weave, we talk')}</h2>
    <ol class="pasos-pedido">
      <li><strong>${t('Nos escribes', 'You write to us')}</strong><span>${t('Por WhatsApp nos cuentas qué mueble buscas y para qué espacio.', 'Tell us on WhatsApp what piece you’re looking for and where it will go.')}</span></li>
      <li><strong>${t('Asesoría y cotización', 'Advice and quote')}</strong><span>${t('Te asesoramos sin costo y te enviamos la cotización con medidas, material y tiempos.', 'We advise you free of charge and send you a quote with measurements, material and timing.')}</span></li>
      <li><strong>${t('Confirmamos', 'We confirm')}</strong><span>${t('Acordamos el anticipo y la fecha estimada de entrega. Pagas en efectivo o por transferencia.', 'We agree on the deposit and the estimated delivery date. You pay in cash or by bank transfer.')}</span></li>
    </ol>
  </div>
</section>
<section class="seccion contenedor">
  <h2>${t('El oficio en 4 pasos', 'Our craft in 4 steps')}</h2>
  <ol class="oficio">
    ${pasos.map(([tit, txt, extra], i) => `<li>
      <span class="oficio__num">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(tit)}</h3>
      <p>${esc(txt)}</p>
      ${extra === 'materiales' ? `<p class="oficio__extra"><a href="/materiales">${t('Conoce los seis materiales', 'Discover the six materials')}</a></p>` : ''}
    </li>`).join('\n    ')}
  </ol>
  <div class="oficio__pie">
    <a class="btn btn-borde" href="${esc(NEGOCIO.instagram)}" target="_blank" rel="noopener">${ICONO.ig}<span>${t('Mira el proceso en video en Instagram', 'Watch the process on Instagram')}</span></a>
    <p>${t(`El taller está en el ${esc(NEGOCIO.direccionCorta.replace('Km', 'km'))}.`, `Our workshop is at ${esc(NEGOCIO.direccionCorta)}.`)} <a href="/contacto">${t('Cómo llegar', 'Directions')}</a></p>
  </div>
</section>
<section class="franja-historia">
  <div class="contenedor contenedor--angosto">
    ${antetitulo(t('Nuestra historia', 'Our story'), 'antetitulo--claro')}
    <h2 class="franja-historia__titulo">${t('Una empresa familiar, tejiendo hace más de 15 años', HISTORIA_EN.titulo)}</h2>
    <p>${t('Somos una familia que teje muebles a mano. Desde hace más de 15 años trabajamos en nuestro taller de Las Palmas, en Envigado, y llevamos nuestras piezas a hogares de toda Colombia.', HISTORIA_EN.familia)}</p>
    <p class="lema">${t('Un remanso es el lugar donde el agua se aquieta.', MARCA_EN.remanso)}</p>
    <p>${t('De ahí viene nuestro nombre. Así queremos que se sienta cada casa con nuestros muebles: calma, refugio y trabajo hecho a mano, sin prisa y sin producción en serie. Por eso cada pieza tiene nombre propio y una historia corta detrás.', HISTORIA_EN.nombre)}</p>
  </div>
</section>
${cierre({ titulo: t('¿Conversamos sobre tu próximo mueble?', 'Shall we talk about your next piece?'), texto: t('4 años de garantía en todas las piezas.', '4-year warranty on every piece.'), msg: WA.general })}`;
  return pagina({
    headHtml: head({ title: SEO.oficio.title, desc: SEO.oficio.desc, ruta: '/como-trabajamos', ld: [migasLD(ruta)] }),
    activo: 'oficio', main
  });
}

// ---------- Contacto ----------

export function contacto() {
  const ruta = [[t('Inicio', 'Home'), '/'], [t('Contacto', 'Contact'), '/contacto']];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(t('Contacto', 'Contact'))}<h1>${esc(SEO.contacto.h1)}</h1></div>
  <p>${t('Te asesoramos sin costo. Escríbenos por WhatsApp o ven al taller.', 'Free, no-obligation advice. Write to us on WhatsApp or visit the workshop.')}</p>
</section>
<section class="seccion seccion--sin-arriba contenedor contacto">
  <div class="contacto__datos">
    <div class="dato"><h2>${t('Taller', 'Workshop')}</h2><p>${esc(NEGOCIO.direccion)}</p><p>${esc(NEGOCIO.horario)}</p><div class="botones">${comoLlegar()}</div></div>
    <div class="dato"><h2>WhatsApp</h2><p>${esc(NEGOCIO.whatsappVisible)}</p>${btnWa(WA.general)}</div>
    <div class="dato"><h2>Instagram</h2><p><a href="${esc(NEGOCIO.instagram)}" target="_blank" rel="noopener">${esc(NEGOCIO.instagramUsuario)}</a></p></div>
    ${NEGOCIO.resenas ? `<div class="dato"><h2>${t('¿Ya tienes tu mueble?', 'Already have your piece?')}</h2><a class="btn btn-borde" href="${esc(NEGOCIO.resenas)}" target="_blank" rel="noopener">${t('Déjanos tu reseña', 'Leave us a review')}</a></div>` : ''}
  </div>
  <div class="contacto__mapa">
    <div class="mapa" data-mapa-visible>
      <iframe src="${esc(NEGOCIO.mapsEmbed)}" title="Mapa del taller de El Remanso, ${esc(NEGOCIO.direccionCorta)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
    </div>
  </div>
</section>
<section class="seccion seccion--arena">
  <div class="contenedor formularios">
    <form class="formulario" data-form="contacto" novalidate>
      <h2>${t('Escríbenos', 'Write to us')}</h2>
      <label>${t('Nombre', 'Name')}<input name="nombre" autocomplete="name" required minlength="2" placeholder="${t('Tu nombre', 'Your name')}"></label>
      <label>${t('Teléfono', 'Phone')}<input name="telefono" type="tel" autocomplete="tel" required minlength="7" placeholder="${t('Ej: 300 000 0000', 'E.g. +57 300 000 0000')}"></label>
      <label>${t('Mensaje', 'Message')}<textarea name="mensaje" required placeholder="${t('Cuéntanos qué necesitas', 'Tell us what you need')}"></textarea></label>
      <label class="casilla"><input type="checkbox" name="acepto" required> <span>${t('Acepto el tratamiento de mis datos personales según la <a href="/ayuda-legal#datos">Política de Tratamiento de Datos</a>.', 'I accept the processing of my personal data under the <a href="/ayuda-legal#datos">Data Processing Policy</a> (in Spanish).')}</span></label>
      <button type="submit" class="btn btn-wa btn-ancho">${ICONO.wa}<span>${t('Enviar por WhatsApp', 'Send via WhatsApp')}</span></button>
    </form>
    <form class="formulario" data-form="comentario" id="comentario" novalidate>
      <h2>${t('¿Cómo te fue con nosotros?', 'How was your experience with us?')}</h2>
      <p>${t('Nos ayuda muchísimo saberlo, hayas comprado o no.', 'Your feedback helps us a lot, whether or not you bought from us.')}</p>
      <label>${t('Tu nombre', 'Your name')}<input name="nombre" required placeholder="${t('Como quieres que aparezca', 'As you want it to appear')}"></label>
      <label>${t('Ciudad (opcional)', 'City (optional)')}<input name="ciudad" placeholder="${t('Ej: Medellín', 'E.g. Medellín')}"></label>
      <label>${t('¿En qué quedó tu contacto con nosotros?', 'Where do things stand with us?')}
        <select name="etapa" required>
          <option value="">${t('Elige una opción', 'Choose an option')}</option>
          <option value="compro">${t('Compré y ya tengo mi mueble', 'I bought and already have my piece')}</option>
          <option value="encargado">${t('Ya encargué, lo estoy esperando', 'I ordered and I’m waiting for it')}</option>
          <option value="cotizo">${t('Pedí cotización y lo estoy pensando', 'I asked for a quote and I am thinking about it')}</option>
          <option value="no_compro">${t('Pregunté pero al final no compré', 'I asked but did not buy in the end')}</option>
          <option value="otro">${t('Otra cosa', 'Something else')}</option>
        </select>
      </label>
      <label>${t('¿Qué pieza? (opcional)', 'Which piece? (optional)')}<input name="pieza" placeholder="${t('Ej: Mecedora Nana', 'E.g. Nana Rocking Chair')}"></label>
      <label>${t('Tu comentario', 'Your comment')}<textarea name="mensaje" required placeholder="${t('Cuéntanos cómo te fue', 'Tell us how it went')}"></textarea></label>
      <label class="casilla"><input type="checkbox" name="acepto" required> <span>${t('Autorizo a El Remanso a publicar mi comentario y mi nombre en su página.', 'I authorize El Remanso to publish my comment and my name on its website.')}</span></label>
      <p class="formulario__msg" data-msg role="status"></p>
      <button type="submit" class="btn btn-primario btn-ancho">${t('Enviar mi comentario', 'Send my comment')}</button>
    </form>
  </div>
</section>`;
  return pagina({
    headHtml: head({ title: SEO.contacto.title, desc: SEO.contacto.desc, ruta: '/contacto', ld: [migasLD(ruta)] }),
    activo: 'contacto', main
  });
}

// ---------- Enlaces (bio de Instagram) ----------

export function enlaces() {
  const utm = '?utm_source=instagram&utm_medium=bio&utm_campaign=enlaces';
  return `<!DOCTYPE html>
${MARCA}
<html lang="es">
<head>
${head({ title: SEO.enlaces.title, desc: SEO.enlaces.desc, ruta: '/enlaces', robots: 'noindex, follow' })}
</head>
<body class="enlaces">
<main class="enlaces__col">
  <div class="enlaces__cab">
    <img src="/assets/img/marca/medallon-256.webp" width="96" height="96" alt="Medallón de Mueblería Artesanal El Remanso">
    <p class="marca__sup">Mueblería Artesanal</p>
    <h1>${esc(SEO.enlaces.h1)}</h1>
    <p>Muebles tejidos a mano, hechos a tu medida</p>
    <p class="lema">${esc(NEGOCIO.lema)}</p>
  </div>
  <a class="enlace enlace--wa" href="${esc(waHref(WA.enlaces))}" data-wa="${esc(WA.enlaces)}" target="_blank" rel="noopener">${ICONO.wa}<span><strong>Cotiza por WhatsApp</strong><small>Cuéntanos tu idea y te asesoramos</small></span></a>
  <a class="enlace enlace--oscuro" href="/colecciones${utm}"><span><strong>Ver el catálogo</strong><small>Piezas con nombre propio</small></span></a>
  <div class="enlaces__colecciones">
    ${CATEGORIAS.map(c => `<a href="/${c.slug}${utm}">${esc(c.nombre)}</a>`).join('\n    ')}
  </div>
  <div class="enlaces__caja">
    <strong>Cómo llegar al taller</strong>
    <span>${esc(NEGOCIO.direccionCorta)}<br>${esc(NEGOCIO.horario)}</span>
    <div class="botones">${comoLlegar()}</div>
  </div>
  <a class="enlace enlace--borde" href="/como-trabajamos${utm}"><span><strong>Conoce cómo trabajamos</strong><small>De la primera conversación a tu casa</small></span></a>
  ${NEGOCIO.resenas ? `<a class="enlace enlace--borde" href="${esc(NEGOCIO.resenas)}" target="_blank" rel="noopener"><span><strong>¿Ya tienes tu mueble? Déjanos tu reseña</strong></span></a>` : ''}
  <p class="enlaces__pie"><strong>4 años de garantía · Envíos a toda Colombia</strong><br>${MATERIALES.map(m => esc(m.nombre)).join(' · ')}<br><a href="${esc(NEGOCIO.instagram)}" target="_blank" rel="noopener">${esc(NEGOCIO.instagramUsuario)}</a></p>
</main>
</body>
</html>
`;
}

// ---------- Ayuda y legal ----------
// El contenido legal se conserva tal cual (brief 6.11): vive en
// tools/sitio/legal.html y aqui solo cambian encabezado, pie y estilos.
export function legal(contenidoLegal) {
  const ruta = [[t('Inicio', 'Home'), '/'], ['Ayuda y legal', '/ayuda-legal']];
  const main = `
${migas(ruta)}
<div class="legal contenedor contenedor--angosto">
${contenidoLegal}
</div>`;
  return pagina({
    headHtml: head({ title: SEO.legal.title, desc: SEO.legal.desc, ruta: '/ayuda-legal', ld: [migasLD(ruta)] }),
    activo: '', main
  });
}

// ---------- 404 ----------
export function noEncontrada() {
  const main = `
<section class="cabecera contenedor">
  <div>${antetitulo('Error 404')}<h1>No encontramos esta página</h1></div>
  <p>Puede que la dirección haya cambiado. Mira nuestras colecciones o escríbenos y te ayudamos.</p>
</section>
<section class="seccion seccion--sin-arriba contenedor">
  <ul class="lista-colecciones">${CATEGORIAS.map(c => `<li><a href="/${c.slug}">${esc(c.nombre)}</a></li>`).join('')}<li><a href="/exterior">Muebles para exterior</a></li></ul>
  <div class="botones"><a href="/colecciones" class="btn btn-primario">Ver catálogo</a>${btnWa(WA.general)}</div>
</section>`;
  return pagina({
    headHtml: head({ title: SEO.noEncontrada.title, desc: SEO.noEncontrada.desc, ruta: '/404', robots: 'noindex, follow' }),
    activo: '', main
  });
}

export { SITIO };

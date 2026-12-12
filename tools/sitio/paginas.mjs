// El Remanso — Plantillas de cada tipo de pagina (brief, seccion 6).
// Cada funcion recibe los datos del panel (d) y devuelve el HTML completo.

import {
  NEGOCIO, TEXTO_PIEZA, REGLA_FIBRAS, MADERAS, WA, MATERIALES, FAQ_BASE,
  CATEGORIAS, EXTERIOR, SEO, SITIO, PORTADA_SUGERIDA, COLECCION_FRASE, COLECCION_SUGERIDA, MADERAS_LISTA, MISMA_FIBRA
} from './contenido.mjs';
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
    : '<div class="marco marco--vacio"><span>Foto próximamente</span></div>';
}
// Texto alternativo: el del panel para esa foto o "[nombre] tejida en [material]".
const altDe = (p, url = p.fotos[0]) => (p.fotoAlt && url && String(p.fotoAlt[url] || '').trim()) ||
  `${p.nombre} tejida ${p.material ? 'en ' + p.material.nombre.toLowerCase() : 'a mano'}`;
const ogDe = url => (url ? clFoto(url, 'c_fill,g_auto,w_1200,h_630,f_jpg,q_auto') : '');

// ---------- Componentes ----------

function etiquetas(p, { reservar = true } = {}) {
  const e = [];
  if (p.insignia) e.push('<span class="etiqueta etiqueta--insignia">Línea Insignia</span>');
  if (p.nuevaHasta > Date.now()) e.push(`<span class="etiqueta etiqueta--nuevo" data-nuevo-hasta="${p.nuevaHasta}">Nuevo</span>`);
  if (p.agotada) e.push('<span class="etiqueta etiqueta--agotado">Agotado</span>');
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
        ${p.agotada ? '' : `<a class="tarjeta-wa" href="${esc(waHref(WA.pieza(p.nombre)))}" data-wa="${esc(WA.pieza(p.nombre))}" data-pieza="${esc(p.nombre)}" target="_blank" rel="noopener" aria-label="Preguntar por ${esc(p.nombre)} por WhatsApp">${ICONO.wa}<span class="tarjeta-wa__largo">Preguntar por esta pieza</span><span class="tarjeta-wa__corto">Preguntar</span></a>`}
        ${compartir ? botonCompartir(p) : ''}
      </div>
    </article>`;
}

function botonCompartir(p) {
  return `<button type="button" class="boton-compartir" data-compartir="/piezas/${p.slug}" data-nombre="${esc(p.nombre)}" aria-label="Compartir ${esc(p.nombre)}">${ICONO.compartir}</button>`;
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
      ${f ? `<div class="marco marco--4x5">${fotoMarco(f.url, `${c.nombre} tejidas a mano`, { proporcion: [4, 5], enfoque: f.enfoque, sizes: '(max-width: 760px) 70vw, 230px', anchos: [300, 450, 600] })}</div>` : '<div class="marco marco--4x5 marco--vacio"></div>'}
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
      ${f ? `<div class="marco marco--4x5">${fotoMarco(f.url, `${c.nombre} tejidas a mano`, { proporcion: [4, 5], enfoque: f.enfoque, sizes: '(max-width: 1000px) 50vw, 230px', anchos: [300, 450, 600], prioridad })}</div>` : '<div class="marco marco--4x5 marco--vacio"></div>'}
      <span class="tarjeta-coleccion__nombre">${esc(c.nombre)}</span>
      <span class="tarjeta-coleccion__frase">${esc(COLECCION_FRASE[c.id] || '')}</span>
      <span class="tarjeta-coleccion__cuantas">${plural(piezas.length, 'pieza', 'piezas')}</span>
    </a>`;
}

function tarjetaInsignia(d, p) {
  return `<a class="tarjeta-insignia" href="/piezas/${p.slug}" data-ver-pieza="${esc(p.nombre)}" data-origen="insignia">
      ${marcoPieza(p, { sizes: '(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 300px' })}
      <span class="etiqueta etiqueta--insignia">Línea Insignia</span>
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
      ${catalogo ? '<a href="/colecciones" class="btn btn-primario">Ver catálogo</a>' : ''}
      ${btnWa(msg)}
    </div>
  </div>
</section>`;
}

function otrasColecciones(actual) {
  return `<nav class="contenedor otras" aria-label="Otras colecciones">
  <p class="antetitulo">Otras colecciones</p>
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
  const altPortada = deLaPortada ? altDe(deLaPortada, portada.url) : 'Mueble tejido a mano por El Remanso';
  const proporcion = portada && portada.formato === '1:1' ? [1, 1] : [4, 5];
  const main = `
<section class="heroe">
 <div class="contenedor heroe__caja${portada ? '' : ' heroe__caja--sin-foto'}">
  <div class="heroe__texto">
    ${antetitulo('Tejido a mano en Envigado · Envíos a toda Colombia')}
    <h1>Muebles con el alma de la fibra natural</h1>
    <p class="entrada">Tejemos a mano salas, comedores, camas nido y asoleadoras en fibras naturales y sintéticas. Cada pieza se hace por encargo, a tu medida.</p>
    <ul class="atributos">${NEGOCIO.atributos.map(a => `<li>${ICONO.check}${esc(a)}</li>`).join('')}</ul>
    <div class="botones">
      <a href="/colecciones" class="btn btn-primario">Ver catálogo</a>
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
    ${antetitulo('Colecciones')}
    <h2>Nuestro catálogo</h2>
    <p>Cada pieza tiene nombre propio y una historia corta. Tú eliges material, color, tamaño, tejido y cojines.</p>
  </div>
  <div class="carrusel-colecciones">
    ${CATEGORIAS.map((c, i) => tarjetaColeccionInicio(d, c, i)).join('\n    ')}
  </div>
  <p class="catalogo-inicio__mas"><a href="/colecciones">Ver todas las piezas</a></p>
</section>

${insignia.length ? `<section class="seccion seccion--arena">
  <div class="contenedor">
    <div class="seccion__cab">
      <div>${antetitulo('Línea Insignia')}<h2>Lo mejor de nuestro oficio</h2></div>
      <p>La pieza Remanso de cada colección: las que mejor representan nuestras manos.</p>
    </div>
    <div class="rejilla-insignia">
      ${insignia.map(p => tarjetaInsignia(d, p)).join('\n      ')}
    </div>
    <p class="mas"><a href="/linea-remanso">Conoce la Línea Insignia</a></p>
  </div>
</section>` : ''}

<section class="franja-instagram">
  <div class="contenedor franja-instagram__fila">
    <p>Mira cómo tejemos cada pieza y cómo quedan en las casas de nuestros clientes</p>
    <a href="${esc(NEGOCIO.instagram)}" target="_blank" rel="noopener" class="btn btn-borde">${ICONO.ig}<span>Síguenos en Instagram<span class="franja-instagram__sep"> · </span><span class="franja-instagram__usuario">${esc(NEGOCIO.instagramUsuario)}</span></span></a>
  </div>
</section>

<section class="franja-confianza">
  <div class="contenedor">
    <ul class="confianza">
      <li><span class="confianza__ico">${ICONO.escudo}</span><strong>${esc(NEGOCIO.garantia)}</strong><span>de garantía en todas las piezas</span></li>
      <li><span class="confianza__ico">${ICONO.reloj}</span><strong>${esc(NEGOCIO.fabricacion)}</strong><span>de fabricación, según tu pedido</span></li>
      <li><span class="confianza__ico">${ICONO.camion}</span><strong>Toda Colombia</strong><span>enviamos tu mueble a cualquier ciudad</span></li>
      <li><span class="confianza__ico">${ICONO.conversacion}</span><strong>Asesoría</strong><span>sin costo, para elegir tu pieza</span></li>
    </ul>
    <p class="confianza__enlace"><a href="/como-trabajamos">Conoce cómo trabajamos</a></p>
  </div>
</section>
<section class="seccion contenedor visitanos" id="visitanos">
  <div>
    ${antetitulo('Visítanos')}
    <h2>Ven a conocer el taller</h2>
    <p class="destacado">${esc(NEGOCIO.direccionCorta)}<br>${esc(NEGOCIO.horario)}</p>
    <p>Mira las fibras y los tejidos de cerca y cuéntanos qué tienes en mente.</p>
    <div class="botones">${comoLlegar()}</div>
  </div>
</section>

${cierre({ titulo: '¿Conversamos sobre tu próximo mueble?', texto: 'Te asesoramos sin costo.', msg: WA.general })}`;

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
    ['todas', 'Todas', true],
    ...(hayDestacadas ? [['destacadas', 'Destacados']] : []),
    ...(hayNuevas ? [['nuevas', 'Nuevos']] : []),
    ...CATEGORIAS.map(c => [c.id, c.nombre])
  ];
  const ruta = [['Inicio', '/'], ['Colecciones', '/colecciones']];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(`Catálogo · ${plural(d.piezas.length, 'pieza', 'piezas')}`)}<h1>${esc(SEO.colecciones.h1)}</h1></div>
  <p>Cada pieza tiene nombre propio y una historia corta. Tú eliges material, color, tamaño, tejido y cojines.</p>
</section>

<section class="seccion seccion--sin-arriba contenedor">
  <div class="rejilla-colecciones">
    ${CATEGORIAS.map((c, i) => tarjetaColeccion(d, c, i < 2)).join('\n    ')}
  </div>
</section>

${insignia.length ? `<section class="seccion seccion--arena">
  <div class="contenedor">
    <div class="seccion__cab"><div>${antetitulo('Línea Insignia')}<h2>Lo mejor de nuestro oficio</h2></div><p><a href="/linea-remanso">Conoce la Línea Insignia</a></p></div>
    <div class="rejilla-insignia">${insignia.map(p => tarjetaInsignia(d, p)).join('')}</div>
  </div>
</section>` : ''}

<section class="seccion contenedor" id="piezas">
  <h2>Todas las piezas</h2>
  <div class="filtros" role="group" aria-label="Filtrar piezas">
    ${chips.map(([id, t, activo]) => `<button type="button" class="filtro${id === 'destacadas' || id === 'nuevas' ? ' filtro--especial' : ''}" data-filtro="${id}" aria-pressed="${activo ? 'true' : 'false'}">${esc(t)}</button>`).join('\n    ')}
  </div>
  ${rejilla(d, d.piezas, { compartir: true })}
  <p class="texto-fijo">${esc(TEXTO_PIEZA)}</p>
</section>

${cierre({ titulo: 'Cuéntanos cuál te gustó', texto: 'Te asesoramos sin costo con el material, las medidas y los tiempos.', msg: WA.general, catalogo: false, oscuro: true })}`;

  return pagina({
    headHtml: head({ title: SEO.colecciones.title, desc: SEO.colecciones.desc, ruta: '/colecciones', ld: [migasLD(ruta), listaLD('Catálogo El Remanso', d.piezas)] }),
    activo: 'colecciones', main
  });
}

// ---------- Categoria y /exterior (misma plantilla) ----------

function plantillaColeccion(d, { nombre, slug, intro, seo, piezas, faq, msg, extraTras = '', otras }) {
  const ruta = [['Inicio', '/'], ['Colecciones', '/colecciones'], [nombre, `/${slug}`]];
  const mats = materialesDe(d, piezas);
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(`Colección · ${plural(piezas.length, 'pieza', 'piezas')}`)}<h1>${esc(seo.h1)}</h1></div>
  <p>${esc(intro)}</p>
</section>

<section class="seccion seccion--sin-arriba contenedor">
  <h2 class="solo-lectores">Piezas de la colección</h2>
  ${rejilla(d, piezas, { compartir: true, arriba: true })}
  <p class="texto-fijo">${esc(TEXTO_PIEZA)}</p>
  ${mats.length ? `<p class="materiales-enlaces">Materiales: ${mats.map(m => `<a href="/materiales/${m.slug}">${esc(m.nombre)}</a>`).join(' · ')}</p>` : ''}
</section>
${extraTras}
<section class="seccion seccion--arena">
  <div class="contenedor contenedor--angosto">
    <h2>Antes de pedir la tuya</h2>
    ${preguntas(faq)}
  </div>
</section>

${cierre({ titulo: 'Cuéntanos cuál te gustó', texto: 'Te asesoramos sin costo con el material, las medidas y los tiempos.', msg, catalogo: false, oscuro: true })}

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
    <h2>Por qué en sintético</h2>
    <p>${esc(EXTERIOR.porQue)}</p>
    <p>${esc(REGLA_FIBRAS)}</p>
    <p><a href="/materiales/${sint.slug}">Conoce el sintético</a> · <a href="/asoleadoras">Ver asoleadoras</a></p>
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
  const base = `${def}Hecha a tu medida en el material, color y tamaño que elijas.`;
  const opciones = [`${base} 4 años de garantía.`, `${base} 4 años de garantía. Envíos a toda Colombia.`, `${base} Envíos a toda Colombia.`, `${base} Taller en Envigado, envíos a toda Colombia.`, `${base} 4 años de garantía. Taller en Envigado, envíos a toda Colombia.`, base];
  const justa = opciones.find(t => t.length >= 140 && t.length <= 160);
  if (justa) return justa;
  // Definicion muy larga: la opcion mas completa que quepa en 160.
  return opciones.filter(t => t.length <= 160).sort((a, b) => b.length - a.length)[0] || opciones[0].slice(0, 157).replace(/\s+\S*$/, '') + '…';
}

// "[Nombre] · [Sala tejida a mano] · El Remanso", maximo 60 caracteres (brief 7).
function tituloPieza(p, c) {
  if (p.seoTitle) return p.seoTitle;
  const largo = `${p.nombre} · ${c.etiquetaPieza} · El Remanso`;
  return largo.length <= 60 ? largo : `${p.nombre} · Tejida a mano · El Remanso`;
}

export function pieza(d, p) {
  const c = categoriaDe(p.categoria);
  const ruta = [['Inicio', '/'], ['Colecciones', '/colecciones'], [c.nombre, `/${c.slug}`], [p.nombre, `/piezas/${p.slug}`]];
  const otras = d.piezasDe(p.categoria).filter(o => o.slug !== p.slug).slice(0, 3);
  // Material: con varios posibles, selector solo con esos; con uno solo, dato
  // fijo; sin ninguno marcado, los seis.
  const opciones = p.posibles.length ? p.posibles : MATERIALES;
  const unico = p.posibles.length === 1 ? p.posibles[0] : null;
  const inicialMat = unico || (p.material && opciones.some(m => m.clave === p.material.clave) ? p.material : null);
  const msg = WA.pieza(p.nombre, inicialMat ? inicialMat.nombre.toLowerCase() : '');
  const usoDe = m => (m && m.clave === 'madera' ? '' : m && m.clave === 'sintetico' ? 'Apta para exterior' : m ? 'Para interior o espacios cubiertos' : '');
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
      <button type="button" class="galeria__principal marco" data-ampliar aria-label="Ver la foto completa">${fotoMarco(p.fotos[0], altDe(p), { enfoque: enfoqueDe(p, p.fotos[0]), sizes: '(max-width: 900px) 100vw, 640px', prioridad: true, anchos: [480, 800, 1200, 1600], clase: 'marco__img galeria__img' })}<span class="galeria__lupa" aria-hidden="true">${ICONO.ampliar}</span></button>
      ${p.fotos.length > 1 ? `<div class="galeria__miniaturas">${p.fotos.map((u, i) => `<button type="button" class="galeria__mini marco marco--cuadrado" data-foto="${i}" aria-label="Ver foto ${i + 1} de ${p.fotos.length}"${i === 0 ? ' aria-current="true"' : ''}>${fotoMarco(u, '', { proporcion: [1, 1], enfoque: enfoqueDe(p, u), sizes: '120px', anchos: [160, 240] })}</button>`).join('')}</div>` : ''}
      <script type="application/json" data-fotos>${JSON.stringify(fotosJs)}</script>
    </div>` : '<div class="galeria"><div class="marco marco--vacio"><span>Foto próximamente</span></div></div>';

  const main = `
${migas(ruta)}
<section class="ficha contenedor">
  ${galeria}
  <div class="ficha__texto">
    ${etiquetas(p, { reservar: false })}
    <h1>${esc(p.nombre)}</h1>
    ${p.definicion ? `<p class="definicion definicion--grande">${esc(p.definicion)}</p>` : ''}
    ${p.nota ? `<p class="nota-pieza">${esc(p.nota)}</p>` : ''}
    <p class="texto-fijo">${esc(TEXTO_PIEZA)}</p>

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
      <span class="ficha__etiqueta">Tú eliges</span>
      <span>Material · color · tamaño · tejido · cojines</span>
    </div>

    <ul class="ficha__datos">
      <li><strong>${esc(NEGOCIO.garantia)}</strong><span>de garantía</span></li>
      <li><strong>${esc(NEGOCIO.fabricacion)}</strong><span>de fabricación</span></li>
    </ul>
    <p class="ficha__nota">En pedidos de varias piezas, según la cantidad.</p>

    ${p.agotada ? '<p class="aviso-agotado">Esta pieza está agotada por ahora. Escríbenos y te contamos si podemos hacerla de nuevo.</p>' : ''}
    ${btnWa(msg, 'Preguntar por esta pieza', { clase: 'btn btn-wa btn-ancho', pieza: p.nombre, extra: ` data-wa-pieza${inicialMat ? ` data-material="${esc(inicialMat.nombre)}"` : ''}` })}
    <p class="nota-visita">Te asesoramos sin costo.</p>
    <div class="ficha__secundarias">
      <button type="button" class="btn btn-borde" data-me-interesa="${esc(p.nombre)}">Me interesa: déjanos tus datos</button>
      ${botonCompartir(p).replace('class="boton-compartir"', 'class="boton-compartir boton-compartir--texto"').replace('</button>', '<span>Compartir</span></button>')}
    </div>
    <p class="ficha__enlaces">${c ? `<a href="/${c.slug}">Ver ${esc(c.nombre.toLowerCase())}</a>` : ''}${p.materiales.length ? p.materiales.map(m => ` · <a href="/materiales/${m.slug}">Más sobre ${esc(m.nombre.toLowerCase())}</a>`).join('') : ' · <a href="/materiales">Conoce los materiales</a>'}${p.exterior ? ' · <a href="/exterior">Muebles para exterior</a>' : ''}</p>
  </div>
</section>

${otras.length ? `<section class="seccion seccion--arena">
  <div class="contenedor">
    <div class="seccion__cab"><h2>Más de ${esc(c.nombre)}</h2><a href="/${c.slug}">Ver la colección</a></div>
    ${rejilla(d, otras, { compartir: true })}
    <p class="cierre-lista">Cuéntanos cuál te gustó.</p>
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
  return `<div class="visor" id="visor" hidden role="dialog" aria-modal="true" aria-label="Foto completa">
  <button type="button" class="visor__cerrar" data-cerrar-visor aria-label="Cerrar">${ICONO.cerrar}</button>
  <button type="button" class="visor__flecha visor__flecha--ant" data-visor-paso="-1" aria-label="Foto anterior">${ICONO.ant}</button>
  <img class="visor__img" alt="">
  <button type="button" class="visor__flecha visor__flecha--sig" data-visor-paso="1" aria-label="Foto siguiente">${ICONO.sig}</button>
  <p class="visor__cuenta" aria-live="polite"></p>
</div>`;
}

function modalMeInteresa() {
  return `<div class="modal" id="me-interesa" hidden>
  <div class="modal__caja" role="dialog" aria-modal="true" aria-labelledby="mi-titulo">
    <button type="button" class="modal__cerrar" data-cerrar aria-label="Cerrar">${ICONO.cerrar}</button>
    <p class="antetitulo">Me interesa</p>
    <h2 id="mi-titulo" data-mi-pieza></h2>
    <p>Déjanos tus datos y te escribimos por WhatsApp para contarte todo sobre esta pieza.</p>
    <form data-form="me_interesa" novalidate>
      <label>Nombre<input name="nombre" autocomplete="name" required minlength="2"></label>
      <label>Teléfono<input name="telefono" type="tel" autocomplete="tel" required minlength="7" placeholder="Ej: 300 000 0000"></label>
      <label class="casilla"><input type="checkbox" name="acepto" required> <span>Acepto el tratamiento de mis datos personales según la <a href="/ayuda-legal#datos" target="_blank" rel="noopener">Política de Tratamiento de Datos</a>.</span></label>
      <button type="submit" class="btn btn-wa btn-ancho">${ICONO.wa}<span>Enviar por WhatsApp</span></button>
    </form>
  </div>
</div>`;
}

// ---------- Linea Remanso ----------

export function linea(d) {
  const piezas = d.piezas.filter(p => p.insignia);
  const ruta = [['Inicio', '/'], ['Línea Insignia', '/linea-remanso']];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo(`Línea Insignia · ${plural(piezas.length, 'pieza', 'piezas')}`)}<h1>${esc(SEO.linea.h1)}</h1></div>
  <p>Remanso es el nombre que le damos a la pieza principal de cada colección: lo mejor de nuestro oficio. Como todas nuestras piezas, se teje a tu medida.</p>
</section>
<section class="seccion seccion--sin-arriba contenedor">
  <div class="rejilla-insignia rejilla-insignia--grande">
    ${piezas.map(p => tarjetaInsignia(d, p)).join('\n    ')}
  </div>
  <p class="texto-fijo">${esc(TEXTO_PIEZA)}</p>
</section>
${cierre({ titulo: '¿Te gustó alguna pieza Remanso?', texto: 'Te asesoramos sin costo con el material, las medidas y los tiempos.', msg: WA.linea, oscuro: true })}`;
  return pagina({
    headHtml: head({ title: SEO.linea.title, desc: SEO.linea.desc, ruta: '/linea-remanso', ogImagen: piezas[0] ? ogDe(fotoPrincipal(piezas[0])) : '', ld: [migasLD(ruta), listaLD('Línea Insignia', piezas)] }),
    activo: 'linea', waMsg: WA.linea, main
  });
}

// ---------- Materiales ----------

function texturaMaterial(d, m, sizes) {
  const url = d.fotosMateriales[m.clave];
  return url ? `<img src="${esc(cl(url, 'w_800,h_400,c_fill,f_auto,q_auto'))}" srcset="${esc(cl(url, 'w_600,h_300,c_fill,f_auto,q_auto'))} 600w, ${esc(cl(url, 'w_1200,h_600,c_fill,f_auto,q_auto'))} 1200w" sizes="${sizes}" width="1200" height="600" alt="Textura de ${esc(m.nombre.toLowerCase())} tejido" loading="lazy" decoding="async">` : '';
}

export function materiales(d) {
  const ruta = [['Inicio', '/'], ['Materiales', '/materiales']];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo('Materiales')}<h1>${esc(SEO.materiales.h1)}</h1></div>
  <p>${esc(REGLA_FIBRAS)}</p>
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
    <div class="seccion__cab"><div>${antetitulo('Para las mesas')}<h2>Maderas para mesas</h2></div><p>Cada tablón es único: la veta y los nudos cambian en cada corte, así que ninguna mesa es igual a otra.</p></div>
    <div class="rejilla-materiales rejilla-maderas">
      ${MADERAS_LISTA.map(w => {
        const url = d.fotosMateriales[w.clave];
        const hayFotos = MADERAS_LISTA.some(x => d.fotosMateriales[x.clave]);
        return `<div class="tarjeta-material tarjeta-madera">
        ${url ? `<div class="tarjeta-material__foto"><img src="${esc(cl(url, 'w_800,h_400,c_fill,f_auto,q_auto'))}" srcset="${esc(cl(url, 'w_600,h_300,c_fill,f_auto,q_auto'))} 600w, ${esc(cl(url, 'w_1200,h_600,c_fill,f_auto,q_auto'))} 1200w" sizes="(max-width: 620px) 100vw, 300px" width="1200" height="600" alt="Veta de madera de ${esc(w.nombre.toLowerCase())}" loading="lazy" decoding="async"></div>` : hayFotos ? '<div class="tarjeta-material__foto marco--vacio tarjeta-madera__sin-foto"><span>Foto próximamente</span></div>' : ''}
        <span class="tarjeta-material__grupo">Madera</span>
        <span class="tarjeta-material__nombre">${esc(w.nombre)}</span>
        <span class="tarjeta-material__desc">${esc(w.desc)}</span>
      </div>`;
      }).join('\n      ')}
    </div>
    <p class="maderas__nota">${esc(MISMA_FIBRA)} <a href="/comedores">Ver comedores</a></p>
  </div>
</section>
${cierre({ titulo: '¿No sabes qué material elegir?', texto: 'Cuéntanos dónde va a estar tu mueble y te asesoramos.', msg: WA.general })}`;
  return pagina({
    headHtml: head({ title: SEO.materiales.title, desc: SEO.materiales.desc, ruta: '/materiales', ld: [migasLD(ruta)] }),
    activo: 'materiales', main
  });
}

export function material(d, m) {
  const ruta = [['Inicio', '/'], ['Materiales', '/materiales'], [m.nombre, `/materiales/${m.slug}`]];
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
  <p class="destacado">Dónde funciona: ${esc(m.uso.toLowerCase())}.${m.clave === 'sintetico' ? ' <a href="/exterior">Ver muebles para exterior</a>.' : ''}</p>
</section>
${piezas.length ? `<section class="seccion seccion--arena">
  <div class="contenedor">
    <h2>Piezas en ${esc(m.nombre.toLowerCase())}</h2>
    ${cats.length ? `<p class="materiales-enlaces">Colecciones: ${cats.map(c => `<a href="/${c.slug}">${esc(c.nombre)}</a>`).join(' · ')}</p>` : ''}
    ${rejilla(d, piezas)}
  </div>
</section>` : ''}
${cierre({ titulo: `¿Quieres tu mueble en ${m.nombre.toLowerCase()}?`, texto: 'Te asesoramos para que sepas si es ideal para el lugar donde va a estar.', msg: WA.general })}`;
  return pagina({
    headHtml: head({ title: m.seo.title, desc: m.seo.desc, ruta: `/materiales/${m.slug}`, ld: [migasLD(ruta)] }),
    activo: 'materiales', main
  });
}

// ---------- Como trabajamos ----------

export function oficio() {
  const ruta = [['Inicio', '/'], ['Cómo trabajamos', '/como-trabajamos']];
  const pasos = [
    ['Selección de fibra', `Elegimos contigo el material según dónde vivirá la pieza. ${REGLA_FIBRAS}`, 'materiales'],
    ['Tejido artesanal', 'Tu pieza se teje a mano desde cero en nuestro taller de Las Palmas. Una pieza toma de 20 a 25 días; en pedidos de varias piezas, según la cantidad.', ''],
    ['Acabado y color', 'Defines el color del tejido y los cojines. Por lo general van en tela impermeable, y puedes elegir otra tela y el color.', ''],
    ['Entrega', 'Enviamos a toda Colombia; el costo del envío se valida según tu ubicación.', '']
  ];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo('Cómo trabajamos')}<h1>${esc(SEO.oficio.h1)}</h1></div>
  <p>Ninguna pieza existe antes de que la pidas.</p>
</section>
<section class="seccion seccion--arena">
  <div class="contenedor">
    <h2>Antes de tejer, conversamos</h2>
    <ol class="pasos-pedido">
      <li><strong>Nos escribes</strong><span>Por WhatsApp nos cuentas qué mueble buscas y para qué espacio.</span></li>
      <li><strong>Asesoría y cotización</strong><span>Te asesoramos sin costo y te enviamos la cotización con medidas, material y tiempos.</span></li>
      <li><strong>Confirmamos</strong><span>Acordamos el anticipo y la fecha estimada de entrega. Pagas en efectivo o por transferencia.</span></li>
    </ol>
  </div>
</section>
<section class="seccion contenedor">
  <h2>El oficio en 4 pasos</h2>
  <ol class="oficio">
    ${pasos.map(([t, txt, extra], i) => `<li>
      <span class="oficio__num">${String(i + 1).padStart(2, '0')}</span>
      <h3>${esc(t)}</h3>
      <p>${esc(txt)}</p>
      ${extra === 'materiales' ? '<p class="oficio__extra"><a href="/materiales">Conoce los seis materiales</a></p>' : ''}
    </li>`).join('\n    ')}
  </ol>
  <div class="oficio__pie">
    <a class="btn btn-borde" href="${esc(NEGOCIO.instagram)}" target="_blank" rel="noopener">${ICONO.ig}<span>Mira el proceso en video en Instagram</span></a>
    <p>El taller está en el ${esc(NEGOCIO.direccionCorta.replace('Km', 'km'))}. <a href="/contacto">Cómo llegar</a></p>
  </div>
</section>
<section class="franja-historia">
  <div class="contenedor contenedor--angosto">
    ${antetitulo('Nuestra historia', 'antetitulo--claro')}
    <h2 class="franja-historia__titulo">Una empresa familiar, tejiendo hace más de 15 años</h2>
    <p>Somos una familia que teje muebles a mano. Desde hace más de 15 años trabajamos en nuestro taller de Las Palmas, en Envigado, y llevamos nuestras piezas a hogares de toda Colombia.</p>
    <p class="lema">Un remanso es el lugar donde el agua se aquieta.</p>
    <p>De ahí viene nuestro nombre. Así queremos que se sienta cada casa con nuestros muebles: calma, refugio y trabajo hecho a mano, sin prisa y sin producción en serie. Por eso cada pieza tiene nombre propio y una historia corta detrás.</p>
  </div>
</section>
${cierre({ titulo: '¿Conversamos sobre tu próximo mueble?', texto: '4 años de garantía en todas las piezas.', msg: WA.general })}`;
  return pagina({
    headHtml: head({ title: SEO.oficio.title, desc: SEO.oficio.desc, ruta: '/como-trabajamos', ld: [migasLD(ruta)] }),
    activo: 'oficio', main
  });
}

// ---------- Contacto ----------

export function contacto() {
  const ruta = [['Inicio', '/'], ['Contacto', '/contacto']];
  const main = `
${migas(ruta)}
<section class="cabecera contenedor">
  <div>${antetitulo('Contacto')}<h1>${esc(SEO.contacto.h1)}</h1></div>
  <p>Te asesoramos sin costo. Escríbenos por WhatsApp o ven al taller.</p>
</section>
<section class="seccion seccion--sin-arriba contenedor contacto">
  <div class="contacto__datos">
    <div class="dato"><h2>Taller</h2><p>${esc(NEGOCIO.direccion)}</p><p>${esc(NEGOCIO.horario)}</p><div class="botones">${comoLlegar()}</div></div>
    <div class="dato"><h2>WhatsApp</h2><p>${esc(NEGOCIO.whatsappVisible)}</p>${btnWa(WA.general)}</div>
    <div class="dato"><h2>Instagram</h2><p><a href="${esc(NEGOCIO.instagram)}" target="_blank" rel="noopener">${esc(NEGOCIO.instagramUsuario)}</a></p></div>
    ${NEGOCIO.resenas ? `<div class="dato"><h2>¿Ya tienes tu mueble?</h2><a class="btn btn-borde" href="${esc(NEGOCIO.resenas)}" target="_blank" rel="noopener">Déjanos tu reseña</a></div>` : ''}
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
      <h2>Escríbenos</h2>
      <label>Nombre<input name="nombre" autocomplete="name" required minlength="2" placeholder="Tu nombre"></label>
      <label>Teléfono<input name="telefono" type="tel" autocomplete="tel" required minlength="7" placeholder="Ej: 300 000 0000"></label>
      <label>Mensaje<textarea name="mensaje" required placeholder="Cuéntanos qué necesitas"></textarea></label>
      <label class="casilla"><input type="checkbox" name="acepto" required> <span>Acepto el tratamiento de mis datos personales según la <a href="/ayuda-legal#datos">Política de Tratamiento de Datos</a>.</span></label>
      <button type="submit" class="btn btn-wa btn-ancho">${ICONO.wa}<span>Enviar por WhatsApp</span></button>
    </form>
    <form class="formulario" data-form="comentario" id="comentario" novalidate>
      <h2>¿Cómo te fue con nosotros?</h2>
      <p>Nos ayuda muchísimo saberlo, hayas comprado o no.</p>
      <label>Tu nombre<input name="nombre" required placeholder="Como quieres que aparezca"></label>
      <label>Ciudad (opcional)<input name="ciudad" placeholder="Ej: Medellín"></label>
      <label>¿En qué quedó tu contacto con nosotros?
        <select name="etapa" required>
          <option value="">Elige una opción</option>
          <option value="compro">Compré y ya tengo mi mueble</option>
          <option value="encargado">Ya encargué, lo estoy esperando</option>
          <option value="cotizo">Pedí cotización y lo estoy pensando</option>
          <option value="no_compro">Pregunté pero al final no compré</option>
          <option value="otro">Otra cosa</option>
        </select>
      </label>
      <label>¿Qué pieza? (opcional)<input name="pieza" placeholder="Ej: Mecedora Nana"></label>
      <label>Tu comentario<textarea name="mensaje" required placeholder="Cuéntanos cómo te fue"></textarea></label>
      <label class="casilla"><input type="checkbox" name="acepto" required> <span>Autorizo a El Remanso a publicar mi comentario y mi nombre en su página.</span></label>
      <p class="formulario__msg" data-msg role="status"></p>
      <button type="submit" class="btn btn-primario btn-ancho">Enviar mi comentario</button>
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
  const ruta = [['Inicio', '/'], ['Ayuda y legal', '/ayuda-legal']];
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

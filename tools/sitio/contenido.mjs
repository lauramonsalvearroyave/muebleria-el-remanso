// El Remanso — Contenido fijo del sitio: datos del negocio, SEO por pagina y
// textos de marca. Sale del brief de rediseno (diciembre 2026) y del manual
// de marca. Lo que vive en el panel (piezas, definiciones, fotos) NO va aqui:
// lo lee tools/sitio/datos.mjs desde Firestore.
//
// Regla del brief: los textos oficiales se copian exactos. Si algo falta, se
// deja fuera (y se anota en PENDIENTES), nunca se inventa.

export const SITIO = 'https://muebleriaelremanso.com';
export const GA4 = 'G-3PKHJ3M6CF';

export const NEGOCIO = {
  nombre: 'Mueblería Artesanal El Remanso',
  corto: 'El Remanso',
  lema: 'Si lo sueñas, lo creamos',
  frase: 'Manos con talento, que hacen tus sueños realidad.',
  direccion: 'Km 17 vía Las Palmas, Envigado, Antioquia',
  direccionCorta: 'Km 17 vía Las Palmas, Envigado',
  geo: { lat: 6.1443901, lng: -75.5252976 },
  maps: 'https://www.google.com/maps/search/?api=1&query=Muebler%C3%ADa%20El%20Remanso&query_place_id=ChIJV0bB1c2dRo4R-s8kU0s0J6c',
  mapsEmbed: 'https://maps.google.com/maps?cid=12044653226547793914&hl=es&z=16&output=embed',
  waze: 'https://waze.com/ul?q=Muebler%C3%ADa%20El%20Remanso&ll=6.1443901,-75.5252976&navigate=yes',
  horario: 'Todos los días, 8:00 a. m. a 6:00 p. m.',
  whatsapp: '573104599629',
  whatsappVisible: '+57 310 459 9629',
  instagram: 'https://www.instagram.com/muebleria_elremanso/',
  instagramUsuario: '@muebleria_elremanso',
  // Enlace de resenas del Perfil de Empresa de Google: pendiente. Mientras
  // este vacio, el boton "Dejanos tu resena" no se muestra.
  resenas: '',
  garantia: '4 años',
  fabricacion: '20 a 25 días',
  atributos: ['100 % artesanal', 'Interior y exterior', 'Hecho a tu medida']
};

// Texto fijo de cada pieza (textual, brief 4.2).
export const TEXTO_PIEZA = 'Hecha a tu medida. Pregúntanos por materiales, colores, tamaños y tejidos disponibles. Te asesoramos para que sepas si tu pieza es ideal para interior o exterior. El uso en exterior está disponible solo en materiales sintéticos.';

export const REGLA_FIBRAS = 'Las fibras naturales van en interior o espacios cubiertos; para sol y lluvia, sintético.';
export const MADERAS = 'Piñón de oreja, samán, teca, roble, o la misma fibra de la sala.';

// Madera: material posible de las mesas (ej. Mesa Manantial). No es una de
// las seis fibras: no tiene pagina de material ni entra en sus listados; en
// la ficha sale como dato fijo con las maderas que se ofrecen.
export const MADERA = { clave: 'madera', slug: '', nombre: 'Madera', uso: 'Piñón de oreja, samán, teca o roble' };

// Maderas para mesas (/materiales#maderas). Foto: settings/materials con la
// clave de cada una (se sube en el panel, Ajustes -> Fotos de los materiales).
// Descripciones: borrador para confirmar con el dueno.
export const MADERAS_LISTA = [
  { clave: 'pinon', nombre: 'Piñón de oreja', desc: 'Árbol nativo de tronco ancho. Da tablones grandes, de veta marcada y tonos que van del miel al café: ideal para mesas de una sola pieza.' },
  { clave: 'saman', nombre: 'Samán', desc: 'El árbol de copa enorme de las fincas colombianas. Sus tablones anchos, con el borde natural del tronco, hacen mesas cálidas y llenas de carácter.' },
  { clave: 'teca', nombre: 'Teca', desc: 'Densa y con aceites naturales que la protegen de la humedad. La más resistente para terrazas, y buena compañera de las piezas en sintético.' },
  { clave: 'roble', nombre: 'Roble', desc: 'Firme, de veta recta y tono medio. Aguanta muy bien el uso diario y da un aspecto sobrio y elegante.' }
];
export const MISMA_FIBRA = 'La mesa también puede tejerse en la misma fibra de la sala o de las sillas, para que el conjunto combine.';

// ---------- Idiomas (preparado para un segundo idioma, sin activar) ----------
// El sitio se genera hoy solo en espanol. Para activar el ingles: poner
// activo: true y completar CONTENIDO_EN (textos fijos), RUTAS_EN (direcciones
// en ingles) y los campos _en del panel. El generador ya recorre esta lista y
// head() ya escribe hreflang cuando una pagina tiene equivalente activo.
export const IDIOMAS = {
  es: { codigo: 'es', hreflang: 'es-CO', prefijo: '', activo: true, locale: 'es_CO' },
  en: { codigo: 'en', hreflang: 'en', prefijo: '/en', activo: false, locale: 'en_US' }
};
export const IDIOMA_DEFECTO = 'es';

// Mensajes de WhatsApp (brief 9.2). Con gclid, sitio.js agrega "(vi su anuncio)".
export const WA = {
  general: 'Hola Mueblería El Remanso, les escribo desde la página web. Me gustaría contarles una idea para un mueble.',
  categoria: nombre => `Hola Mueblería El Remanso, les escribo desde la página de ${nombre}.`,
  pieza: (nombre, material) => `Hola Mueblería El Remanso, les escribo desde la página web. Me interesa la pieza ${nombre}${material ? ` en ${material}` : ''}.`,
  linea: 'Hola Mueblería El Remanso, les escribo desde la página web. Me interesa una pieza de la Línea Remanso.',
  enlaces: 'Hola Mueblería El Remanso, les escribo desde Instagram. Quiero cotizar un mueble.'
};

// ---------- Materiales (siempre en este orden) ----------
// clave = la del panel (producto.material y settings/materials).
export const MATERIALES = [
  {
    clave: 'mimbre', slug: 'mimbre', nombre: 'Mimbre', grupo: 'Fibra natural', uso: 'Interior o espacios cubiertos',
    desc: 'Fibra clara y liviana que se dobla sin quebrarse. La más noble de todas: cálida al tacto, de tejido fino y fácil de combinar con cualquier cojinería.',
    seo: { title: 'Muebles de mimbre tejidos a mano · El Remanso', h1: 'Muebles de mimbre', desc: 'Muebles de mimbre tejidos a mano para interior o espacios cubiertos: salas, comedores, camas nido y más, hechos a tu medida en Envigado. 4 años de garantía.' }
  },
  {
    clave: 'rattan', slug: 'rattan', nombre: 'Rattán', grupo: 'Fibra natural', uso: 'Interior o espacios cubiertos',
    desc: 'La más firme de las fibras naturales. Su bejuco macizo sostiene estructuras grandes sin ceder, con un acabado elegante y sobrio.',
    seo: { title: 'Muebles en rattán hechos a mano · El Remanso', h1: 'Muebles en rattán', desc: 'Muebles en rattán tejidos a mano para interior o espacios cubiertos, hechos a tu medida en Envigado. Envíos a toda Colombia. 4 años de garantía.' }
  },
  {
    clave: 'yare', slug: 'yare', nombre: 'Yaré', grupo: 'Fibra natural', uso: 'Interior o espacios cubiertos',
    desc: 'Raíz tradicional colombiana, muy flexible y de una resistencia enorme. Aguanta el uso diario y con los años toma un tono más profundo.',
    seo: { title: 'Muebles en yaré tejidos a mano · El Remanso', h1: 'Muebles en yaré', desc: 'Muebles en yaré, fibra natural tejida a mano para interior, hechos a tu medida en nuestro taller de Envigado. Envíos a toda Colombia. 4 años de garantía.' }
  },
  {
    clave: 'calceta', slug: 'calceta-de-platano', nombre: 'Calceta de plátano', grupo: 'Fibra natural', uso: 'Interior o espacios cubiertos',
    desc: 'Se obtiene del tallo seco del plátano, lo que el cultivo ya no usa. De textura gruesa y tono tierra: da un tejido rústico, con mucho carácter.',
    seo: { title: 'Muebles en calceta de plátano · El Remanso', h1: 'Muebles en calceta de plátano', desc: 'Muebles tejidos a mano en calceta de plátano, una fibra natural para interior, hechos a tu medida en Envigado. Envíos a toda Colombia. 4 años de garantía.' }
  },
  {
    clave: 'sintetico', slug: 'sintetico', nombre: 'Sintético', grupo: 'Sintético', uso: 'Interior y exterior',
    desc: 'Fibra técnica tejida igual que la natural. No se decolora con el sol ni se daña con la lluvia, y no pierde la forma con el paso del tiempo.',
    seo: { title: 'Muebles en fibra sintética · El Remanso', h1: 'Muebles tejidos en sintético', desc: 'Muebles tejidos a mano en fibra sintética, que resiste sol y lluvia, para interior o exterior. Hechos a tu medida en Envigado. Envíos a toda Colombia.' }
  },
  {
    clave: 'piola', slug: 'piola-nautica', nombre: 'Piola náutica', grupo: 'Sintético', uso: 'Interior',
    desc: 'Cuerda trenzada de uso marino, suave al sentarse y muy resistente a la humedad y al roce. No se deshilacha ni se endurece con el tiempo.',
    seo: { title: 'Muebles en piola náutica · El Remanso', h1: 'Muebles en piola náutica', desc: 'Muebles tejidos a mano en piola náutica para interior, hechos a tu medida en nuestro taller de Envigado. Envíos a toda Colombia. 4 años de garantía.' }
  }
];

// ---------- Preguntas frecuentes ----------
// Base para todas las colecciones (brief 6.3): solo datos reales.
export const FAQ_BASE = [
  ['¿Puedo ponerla en una terraza o junto a la piscina?', 'Sí, en sintético, que resiste sol y lluvia. Las fibras naturales van en interior o espacios cubiertos.'],
  ['¿Cuánto tarda en estar lista?', 'Una pieza toma de 20 a 25 días de fabricación. Si tu pedido tiene varias piezas, el tiempo depende de la cantidad y te lo confirmamos en la cotización. Algunas piezas pueden estar para entrega inmediata.'],
  ['¿Puedo elegir los cojines?', 'Sí. Por lo general van en tela impermeable, y puedes elegir otra tela y el color.'],
  ['¿Hacen envíos fuera de Antioquia?', 'Enviamos a toda Colombia. El costo del envío se valida según tu ubicación.'],
  ['¿La asesoría tiene costo?', 'No. Te asesoramos sin costo para elegir la pieza, el material y las medidas.']
];

// ---------- Colecciones (las 5 categorias) ----------
// id = categoryId del panel. Orden = el del menu y las tarjetas.
export const CATEGORIAS = [
  {
    id: 'salas', slug: 'salas', etiquetaPieza: 'Sala tejida a mano', nombre: 'Salas', singular: 'sala',
    intro: 'Sofás, sillones y mesas de centro para recibir visita o quedarte en casa sin prisa. Los tejemos a mano en mimbre, rattán, yaré o calceta de plátano para interior, y en sintético cuando van al aire libre. Taller en Envigado, cerca de Medellín, con envíos a toda Colombia.',
    seo: { title: 'Salas en mimbre y rattán hechas a mano · El Remanso', h1: 'Salas tejidas a mano, a tu medida', desc: 'Salas tejidas a mano en mimbre, rattán, yaré o sintético para exterior. Eliges medidas, color y cojines. Taller en Envigado, envíos a toda Colombia.' },
    faq: []
  },
  {
    id: 'comedores', slug: 'comedores', etiquetaPieza: 'Comedor tejido a mano', nombre: 'Comedores', singular: 'comedor',
    intro: 'Mesas y sillas para comer en familia, en casa o en la finca. La mesa puede ir en la misma fibra de las sillas o en madera; las sillas se tejen en fibra natural para interior o en sintético para exterior. Hechos a tu medida en Envigado, con envíos a toda Colombia.',
    seo: { title: 'Comedores tejidos en mimbre y rattán · El Remanso', h1: 'Comedores tejidos a mano', desc: 'Comedores tejidos a mano, con mesa en la misma fibra o en teca, samán, roble o piñón de oreja. Hechos a tu medida en Envigado. Envíos a toda Colombia.' },
    faq: [['¿De qué madera puede ser la mesa?', `${MADERAS}`]]
  },
  {
    id: 'mesas-sillas-y-mecedoras', slug: 'mesas-sillas-y-mecedoras', etiquetaPieza: 'Tejida a mano', nombre: 'Mesas, Sillas y Mecedoras', singular: 'pieza',
    intro: 'Mecedoras, sillones, banquetas y mesas para el rincón donde te gusta conversar, leer o tomar el tinto. Se tejen en fibras naturales para interior o en sintético para la terraza. Taller en Envigado, envíos a toda Colombia.',
    seo: { title: 'Mesas, sillas y mecedoras tejidas · El Remanso', h1: 'Mesas, sillas y mecedoras tejidas a mano', desc: 'Mecedoras, sillones, banquetas y mesas tejidos a mano en fibras naturales y sintéticas, hechos a tu medida. Taller en Envigado, envíos a toda Colombia.' },
    faq: []
  },
  {
    id: 'camas-nido-y-columpios', slug: 'camas-nido-y-columpios', etiquetaPieza: 'Tejida a mano', nombre: 'Camas Nido y Columpios', singular: 'pieza',
    intro: 'Rincones para leer, mecerse y descansar, hechos a tu medida en mimbre, rattán o yaré para interior, y en sintético para terraza o piscina. Taller en Envigado, envíos a toda Colombia.',
    seo: { title: 'Camas nido y columpios tejidos a mano · El Remanso', h1: 'Camas nido y columpios tejidos a mano', desc: 'Camas nido y columpios tejidos a mano en mimbre, rattán o yaré, y en sintético para terraza o piscina. Hechos por encargo en Envigado. 4 años de garantía.' },
    // Instalacion y peso que soportan: pendiente del dueno (no se muestra).
    faq: []
  },
  {
    id: 'asoleadoras', slug: 'asoleadoras', etiquetaPieza: 'Asoleadora tejida a mano', nombre: 'Asoleadoras', singular: 'asoleadora',
    intro: 'Asoleadoras para la piscina, el jardín o la terraza, tejidas a mano en fibra sintética que resiste sol y lluvia. Hechas a tu medida en nuestro taller de Envigado, con envíos a toda Colombia.',
    seo: { title: 'Asoleadoras en fibra sintética para piscina · El Remanso', h1: 'Asoleadoras tejidas para sol y piscina', desc: 'Asoleadoras tejidas a mano en fibra sintética que resiste sol y lluvia, hechas a tu medida. 4 años de garantía. Taller en Envigado, envíos a toda Colombia.' },
    faq: []
  }
];

export const EXTERIOR = {
  slug: 'exterior', nombre: 'Muebles para exterior',
  intro: 'Salas, comedores, columpios y asoleadoras para la terraza, el jardín y la piscina. Se tejen en sintético, la fibra que aguanta el sol y la lluvia. Hechos a tu medida en Envigado, con envíos a toda Colombia.',
  porQue: 'El sintético es una fibra técnica tejida igual que la natural. No se decolora con el sol ni se daña con la lluvia, y no pierde la forma con el paso del tiempo.',
  seo: { title: 'Muebles para exterior tejidos a mano · El Remanso', h1: 'Muebles para exterior que resisten sol y lluvia', desc: 'Salas, comedores, columpios y asoleadoras tejidos en sintético para terraza y piscina. Hechos a tu medida en Envigado, envíos a toda Colombia.' },
  faq: [
    ['¿Qué muebles puedo dejar al aire libre?', 'Los que se tejen en sintético, que resiste sol y lluvia. Las fibras naturales van en interior o espacios cubiertos.'],
    ['¿Y si la terraza es cubierta?', 'En un espacio cubierto también puedes elegir fibras naturales: mimbre, rattán, yaré o calceta de plátano. Te asesoramos según el lugar.'],
    ['¿Cuánto tarda en estar lista?', 'Una pieza toma de 20 a 25 días de fabricación. Si tu pedido tiene varias piezas, el tiempo depende de la cantidad y te lo confirmamos en la cotización. Algunas piezas pueden estar para entrega inmediata.'],
    ['¿Puedo elegir los cojines?', 'Sí. Por lo general van en tela impermeable, y puedes elegir otra tela y el color.'],
    ['¿Hacen envíos fuera de Antioquia?', 'Enviamos a toda Colombia. El costo del envío se valida según tu ubicación.']
  ]
};

// ---------- SEO de las paginas fijas (brief, seccion 7) ----------
export const SEO = {
  inicio: { title: 'Mueblería Artesanal El Remanso · Envigado y Medellín', desc: 'Muebles tejidos a mano en mimbre, rattán, yaré y sintético, hechos a tu medida en nuestro taller de Envigado. 4 años de garantía y envíos a toda Colombia.' },
  colecciones: { title: 'Catálogo de muebles tejidos a mano · El Remanso', h1: 'Nuestro catálogo', desc: 'Salas, comedores, mesas, sillas, mecedoras, camas nido, columpios y asoleadoras tejidos a mano y hechos a tu medida. Pregúntanos por tu pieza.' },
  linea: { title: 'Línea Insignia Remanso · Lo mejor de nuestro oficio', h1: 'Línea Insignia', desc: 'Las piezas Remanso de cada categoría: sala, comedor, cama nido y asoleadora, tejidas a mano y hechas a tu medida en Envigado. 4 años de garantía.' },
  materiales: { title: 'Materiales: mimbre, rattán, yaré y más · El Remanso', h1: 'Seis materiales, un mismo oficio', desc: 'Mimbre, rattán, yaré, calceta de plátano, sintético y piola náutica: cómo es cada material y cuál va en interior o en exterior. Te asesoramos sin costo.' },
  oficio: { title: 'Muebles a la medida: así trabajamos · El Remanso', h1: 'Muebles a la medida, tejidos sin prisa', desc: 'Así hacemos tu mueble: asesoría sin costo, selección de fibra, tejido a mano a tu medida, acabado y entrega en toda Colombia. Tiempos según tu pedido.' },
  contacto: { title: 'Contacto y taller en Las Palmas · El Remanso', h1: 'Visítanos o escríbenos', desc: 'Taller en el km 17 vía Las Palmas, Envigado. Atendemos todos los días, de 8:00 a. m. a 6:00 p. m. Escríbenos por WhatsApp al +57 310 459 9629.' },
  enlaces: { title: 'El Remanso · Muebles tejidos a mano', h1: 'El Remanso', desc: 'Muebles tejidos a mano, hechos a tu medida. Cotiza por WhatsApp, mira el catálogo o visita el taller en Envigado.' },
  legal: { title: 'Ayuda y legal · El Remanso', desc: 'Preguntas frecuentes, garantía de 4 años, PQR, términos y condiciones, entregas, reembolsos y tratamiento de datos de Mueblería Artesanal El Remanso.' },
  noEncontrada: { title: 'Página no encontrada · El Remanso', desc: 'La página que buscas no existe o cambió de dirección. Mira nuestras colecciones de muebles tejidos a mano o escríbenos por WhatsApp.' }
};

// Piezas que no se publican hasta tener un dato (brief 4.1, punto 4).
// Foto de portada del inicio mientras el panel no tenga una elegida
// (settings/home: portadaUrl, portadaFormato 4:5 o 1:1, portadaEnfoque).
// Propuestas, en orden: Sala Vela, Sala Raíz, Comedor Encuentro (foto 3).
export const PORTADA_SUGERIDA = { pieza: 'Sala Raíz', foto: 0, formato: '4:5', enfoque: '' };

// "Nuestro catalogo" en el inicio (brief 6.1): frase de uso de cada coleccion
// y foto sugerida mientras el panel no tenga su "Foto de coleccion"
// (categories/{id}: fotoColeccion, fotoColeccionEnfoque). Fotos de dia, luz
// parecida y fondos limpios, distintas de las piezas Remanso.
export const COLECCION_FRASE = {
  salas: 'Para recibir y quedarte',
  comedores: 'Para compartir sin prisa',
  'mesas-sillas-y-mecedoras': 'Para cada rincón',
  'camas-nido-y-columpios': 'Para descansar y mecerte',
  asoleadoras: 'Para el sol y la piscina'
};
export const COLECCION_SUGERIDA = {
  salas: ['Sala Duna', 1],
  comedores: ['Comedor Encuentro', 1],
  'mesas-sillas-y-mecedoras': ['Mecedora Nana', 0],
  'camas-nido-y-columpios': ['Columpio Balance', 0],
  asoleadoras: ['Asoleadora Solana', 0]
};

export const PIEZAS_EN_ESPERA = {
  // Ya tiene nombre nuevo (Comedor Atalaya); se deja la regla por si el
  // panel todavia lo trae con el nombre viejo.
  'Comedor Mirador': 'Cambia de nombre a Comedor Atalaya (Sala Mirador lo conserva).'
};

// Pieza por tipo: con el nombre se sabe a que coleccion va una pieza Remanso
// mientras siga en la categoria aparte "remanso" del panel.
export const TIPO_A_CATEGORIA = [
  ['Cama Nido', 'camas-nido-y-columpios'],
  ['Columpio', 'camas-nido-y-columpios'],
  ['Asoleadora', 'asoleadoras'],
  ['Comedor', 'comedores'],
  ['Sala', 'salas'],
  ['Mesa', 'mesas-sillas-y-mecedoras'],
  ['Silla', 'mesas-sillas-y-mecedoras'],
  ['Sillones', 'mesas-sillas-y-mecedoras'],
  ['Mecedora', 'mesas-sillas-y-mecedoras'],
  ['Banquetas', 'mesas-sillas-y-mecedoras']
];

// Redirecciones (brief 5.3): ruta vieja -> nueva. /catalogo es especial: la
// arma generar.mjs, porque tambien traduce sus anclas viejas (#remanso,
// #salas, #pieza-<id> de los enlaces compartidos) a la pagina que toca.
export const REDIRECCIONES = {
  columpios: '/camas-nido-y-columpios',
  'sillas-y-mecedoras': '/mesas-sillas-y-mecedoras',
  clientes: '/colecciones',
  hoteles: '/colecciones'
};

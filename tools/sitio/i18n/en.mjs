// El Remanso — Version en ingles (preparada, SIN ACTIVAR).
//
// Primer borrador, marcado "por revisar": lo revisa el equipo antes de
// encender el ingles (contenido.mjs, IDIOMAS.en.activo). Los campos en
// ingles del panel (story_en, seoTitle_en, seoDescription_en) mandan sobre
// estos borradores cuando existan.
//
// Reglas: los nombres propios de las piezas no se traducen; el tipo va en
// ingles y despues del nombre ("Sala Remanso" -> "Remanso Living Room Set").
// Voz: cercana, frases cortas, sin tono corporativo (igual que en espanol).

export const ESTADO = 'por revisar';

// ---------- Marca ----------
export const MARCA = {
  nombre: 'El Remanso Handcrafted Furniture',        // nombre legal en espanol en datos estructurados
  lema: 'If you can dream it, we can make it',
  frase: 'Talented hands that make your dreams come true.',
  titular: 'Furniture with the soul of natural fiber',
  antetitulo: 'Handwoven in Envigado · Shipping across Colombia',
  explicacion: 'We handweave living room sets, dining sets, nest daybeds and sun loungers in natural and synthetic fibers. Every piece is made to order, to your measurements.',
  atributos: ['100% handmade', 'Indoor and outdoor', 'Made to measure'],
  remanso: 'A remanso is the place where the water grows still.',
  textoPieza: 'Made to measure. Ask us about available materials, colors, sizes and weaves. We help you decide whether your piece is right for indoors or outdoors. Outdoor use is only available in synthetic materials.',
  reglaFibras: 'Natural fibers belong indoors or in covered spaces; for sun and rain, synthetic.',
  asesoria: 'Free, no-obligation advice.',
  garantia: '4 years',
  fabricacion: '20 to 25 days',
  fabricacionNota: 'For orders of several pieces, depending on quantity.',
  horario: 'Every day, 8:00 a.m. to 6:00 p.m.',
  direccion: 'Km 17 Vía Las Palmas, Envigado, Antioquia, Colombia'
};

// ---------- Tipos de pieza (patron de nombres) ----------
// Orden: los tipos de dos palabras primero.
export const TIPOS = [
  ['Cama Nido', 'Nest Daybed'],
  ['Sala', 'Living Room Set'],
  ['Comedor', 'Dining Set'],
  ['Mesa', 'Table'],
  ['Silla', 'Chair'],
  ['Sillones', 'Armchair Set'],
  ['Banquetas', 'Bar Stools'],
  ['Mecedora', 'Rocking Chair'],
  ['Columpio', 'Hanging Chair'],
  ['Asoleadora', 'Sun Lounger']
];
export function nombreEn(nombre) {
  const fila = TIPOS.find(([t]) => nombre === t || nombre.startsWith(t + ' '));
  if (!fila) return nombre;
  return `${nombre.slice(fila[0].length).trim()} ${fila[1]}`.trim();
}

// ---------- Direcciones en ingles ----------
export const RUTAS = {
  '/': '/en/',
  '/colecciones': '/en/collections',
  '/salas': '/en/living-rooms',
  '/comedores': '/en/dining-sets',
  '/mesas-sillas-y-mecedoras': '/en/tables-chairs-rocking-chairs',
  '/camas-nido-y-columpios': '/en/daybeds-hanging-chairs',
  '/asoleadoras': '/en/sun-loungers',
  '/exterior': '/en/outdoor-furniture',
  '/linea-remanso': '/en/remanso-line',
  '/materiales': '/en/materials',
  '/materiales/mimbre': '/en/materials/wicker',
  '/materiales/rattan': '/en/materials/rattan',
  '/materiales/yare': '/en/materials/yare',
  '/materiales/calceta-de-platano': '/en/materials/plantain-fiber',
  '/materiales/sintetico': '/en/materials/synthetic-rattan',
  '/materiales/piola-nautica': '/en/materials/nautical-rope',
  '/como-trabajamos': '/en/how-we-work',
  '/contacto': '/en/contact'
  // /enlaces y /ayuda-legal quedan solo en espanol por ahora.
  // Piezas: /piezas/<slug> -> /en/pieces/<slug del nombre en ingles>
};

// ---------- Colecciones ----------
export const COLECCIONES = {
  salas: { nombre: 'Living Room Sets', frase: 'To welcome and to stay', h1: 'Handwoven living room sets, made to measure' },
  comedores: { nombre: 'Dining Sets', frase: 'To share without hurry', h1: 'Handwoven dining sets' },
  'mesas-sillas-y-mecedoras': { nombre: 'Tables, Chairs & Rocking Chairs', frase: 'For every corner', h1: 'Handwoven tables, chairs and rocking chairs' },
  'camas-nido-y-columpios': { nombre: 'Nest Daybeds & Hanging Chairs', frase: 'To rest and to sway', h1: 'Handwoven nest daybeds and hanging chairs' },
  asoleadoras: { nombre: 'Sun Loungers', frase: 'For the sun and the pool', h1: 'Woven sun loungers for sun and pool' }
};

// ---------- Materiales (siempre en este orden) ----------
export const MATERIALES = {
  mimbre: 'Wicker', rattan: 'Rattan', yare: 'Yaré palm', calceta: 'Plantain fiber', sintetico: 'Synthetic rattan', piola: 'Nautical rope', madera: 'Wood'
};

// ---------- WhatsApp en ingles (el equipo sabe que debe responder en ingles) ----------
export const WA = {
  general: "Hi Mueblería El Remanso, I'm writing from your website. I'd like to tell you about an idea for a piece of furniture.",
  categoria: nombre => `Hi Mueblería El Remanso, I'm writing from your website, from the ${nombre} page.`,
  pieza: (nombre, material) => `Hi Mueblería El Remanso, I'm writing from your website. I'm interested in the ${nombre}${material ? ` in ${material}` : ''}.`,
  linea: "Hi Mueblería El Remanso, I'm writing from your website. I'm interested in a piece from the Remanso Line.",
  anuncio: ' (I saw your ad)'
};

// ---------- SEO por pagina (palabra clave principal: hipotesis a validar) ----------
// title <= 60 caracteres; description de 140 a 160 (se revisan al activar).
export const SEO = {
  '/en/': { clave: 'handwoven furniture Medellín', title: 'El Remanso · Handwoven Furniture in Medellín, Colombia', h1: 'Furniture with the soul of natural fiber' },
  '/en/collections': { clave: 'handwoven furniture Colombia', title: 'Handwoven Furniture Catalog · El Remanso', h1: 'Our catalog' },
  '/en/living-rooms': { clave: 'rattan living room set', title: 'Rattan & Wicker Living Room Sets · El Remanso' },
  '/en/dining-sets': { clave: 'wicker dining set', title: 'Handwoven Wicker Dining Sets · El Remanso' },
  '/en/tables-chairs-rocking-chairs': { clave: 'wicker rocking chair', title: 'Woven Tables, Chairs & Rocking Chairs · El Remanso' },
  '/en/daybeds-hanging-chairs': { clave: 'hanging egg chair', title: 'Nest Daybeds & Hanging Chairs · El Remanso' },
  '/en/sun-loungers': { clave: 'pool sun loungers', title: 'Synthetic Rattan Pool Sun Loungers · El Remanso' },
  '/en/outdoor-furniture': { clave: 'outdoor furniture Medellín', title: 'Handwoven Outdoor Furniture · El Remanso' },
  '/en/remanso-line': { clave: 'designer handmade furniture', title: 'The Remanso Line · Our Finest Craft' },
  '/en/materials': { clave: 'natural fiber furniture', title: 'Materials: Wicker, Rattan, Yaré & More · El Remanso' },
  '/en/materials/wicker': { clave: 'wicker furniture', title: 'Handwoven Wicker Furniture · El Remanso' },
  '/en/materials/rattan': { clave: 'rattan furniture Colombia', title: 'Handmade Rattan Furniture · El Remanso' },
  '/en/materials/yare': { clave: 'yaré palm furniture', title: 'Handwoven Yaré Palm Furniture · El Remanso' },
  '/en/materials/plantain-fiber': { clave: 'banana fiber furniture', title: 'Plantain Fiber Furniture · El Remanso' },
  '/en/materials/synthetic-rattan': { clave: 'synthetic rattan outdoor furniture', title: 'Synthetic Rattan Furniture · El Remanso' },
  '/en/materials/nautical-rope': { clave: 'rope woven furniture', title: 'Nautical Rope Woven Furniture · El Remanso' },
  '/en/how-we-work': { clave: 'custom furniture Medellín', title: 'Custom Furniture: How We Work · El Remanso' },
  '/en/contact': { clave: 'furniture store Envigado', title: 'Contact & Workshop in Las Palmas · El Remanso' }
};

// ---------- Definiciones de las piezas (borrador, por revisar) ----------
// Clave: nombre en espanol, tal como esta en el panel.
export const DEFINICIONES = {
  'Sala Remanso': "Where time melts away and love finds its calm.",
  'Sala Cálida': 'The embrace you feel when you come home.',
  'Sala Cauce': 'Like a riverbed, it flows between nature and those who live in it.',
  'Sala Duna': "Warm as the sand at sunset.",
  'Sala Lumbre': "The warmth that brings together those we love, night after night.",
  'Sala Mirador': "To look far into the distance, without having to leave.",
  'Sala Nativa': 'Born from the earth, it stays in the heart.',
  'Sala Origen': "Where nature becomes the place we always come back to.",
  'Sala Orilla': "Where you arrive after a long day and finally rest.",
  'Sala Prado': "Fresh as the dew on a quiet morning.",
  'Sala Raíz': 'Its fibers carry the memory of who we are.',
  'Sala Refugio': "Where the world stands still, next to the one you love.",
  'Sala Serena': "A calm you can breathe, a silence that embraces you.",
  'Sala Sombra': "The cool pause that holds the afternoon.",
  'Sala Tregua': 'A gentle pause between the noise and your home.',
  'Sala Umbral': 'The first step toward a place to stay.',
  'Sala Vela': 'A soft, faithful light that keeps every conversation company.',
  'Comedor Remanso': "Sharing without hurry: the best gift of the day.",
  'Comedor Alero': 'Under the eaves of old houses, there’s always room for one more.',
  'Comedor Arraigo': "It ties our roots to the moments that stay with us.",
  'Comedor Atalaya': 'A small table with the whole city as its guest.',
  'Comedor Brisa': "Light and fresh, like the air that comes in when you open a window.",
  'Comedor Copa': "Up among the treetops, for an unhurried toast.",
  'Comedor Encuentro': 'Because around a table, there’s always something to share.',
  'Comedor Legado': 'Made to hold generations of stories around the table.',
  'Comedor Sobremesa': "The extra minute after the meal that turns into hours.",
  'Comedor Vínculo': 'It brings together hands, stories and glances at every meal.',
  'Banquetas Fonda': "Like the counter at a small-town bar, where everyone knows each other.",
  'Banquetas Tinto': "For the morning tinto, our Colombian black coffee, while someone cooks.",
  'Mecedora Nana': "Named for the one who rocks us to sleep.",
  'Mesa Manantial': "Where conversation begins and everything flows again.",
  'Silla Trama': 'Every woven thread, one more reason to stay.',
  'Sillones Pausa': 'Two chairs, a table, and time on your side.',
  'Sillones Tertulia': "For long conversations with no set time to end.",
  'Cama Nido Remanso': 'Where rest becomes the sweetest caress of the day.',
  'Cama Nido Abrigo': "The comfort of a shelter to curl up in and share.",
  'Cama Nido Aurora': 'It greets each new day with the tenderness of first light.',
  'Cama Nido Bruma': 'Soft and enveloping, like the mist that invites you to stay a little longer.',
  'Cama Nido Calma': 'A corner to read, daydream and rest the soul.',
  'Cama Nido Capullo': "A woven embrace where rest wraps around you.",
  'Cama Nido Savia': 'Life and handcrafted warmth flowing through its fibers.',
  'Columpio Balance': 'A gentle sway to find yourself again.',
  'Columpio Horizonte': "Suspended between sky and earth, made for daydreaming.",
  'Asoleadora Remanso': "Disconnect from the world, with nothing but the wind.",
  'Asoleadora Amanecer': 'Begin the day with the calm of someone who knows time is a gift.',
  'Asoleadora Cielo': 'An open space to breathe deeply and let the day go by.',
  'Asoleadora Solana': 'A place to let the sun embrace you, without hurry.'
};
// Maderas para mesas (mismo orden y claves que MADERAS_LISTA en contenido.mjs).
export const MADERAS_LISTA = [
  { clave: 'pinon', nombre: 'Ear pod tree (piñón de oreja)', desc: 'A native tree with a wide trunk. It gives large slabs with bold grain and tones from honey to brown: ideal for single-piece tables.' },
  { clave: 'saman', nombre: 'Saman', desc: 'The broad-canopied tree of Colombian country estates. Its wide slabs, with the natural edge of the trunk, make warm tables full of character.' },
  { clave: 'teca', nombre: 'Teak', desc: 'Dense, with natural oils that protect it from moisture. The most resistant for terraces, and a good match for synthetic pieces.' },
  { clave: 'roble', nombre: 'Oak', desc: 'Firm, with straight grain and a medium tone. It handles daily use very well and looks understated and elegant.' }
];
export const MISMA_FIBRA = 'The table can also be woven in the same fiber as the living room set or the chairs, so the whole set matches.';

// Nuestra historia (Como trabajamos).
export const HISTORIA = {
  titulo: 'A family business, weaving for more than 15 years',
  familia: 'We are a family that weaves furniture by hand. For more than 15 years we have worked in our Las Palmas workshop, in Envigado, and we take our pieces to homes all over Colombia.',
  nombre: 'That is where our name comes from. That is how we want every home with our furniture to feel: calm, shelter and handmade work, without hurry and without mass production. That is why every piece has its own name and a short story behind it.'
};

export const NOTAS = {
  'Mesa Manantial': 'Each one is unique: the grain and knots of every cut are never repeated.'
};

// Decisiones de traduccion (definitivas):
// - Los nombres propios de las piezas no se traducen; el tipo va en ingles
//   despues del nombre ("Remanso Living Room Set").
// - "Tinto" se explica dentro de la frase: "our Colombian black coffee".
// - "Nana": en ingles "nana" es abuela; la frase explica el sentido (quien nos
//   arrulla), que encaja con una mecedora.
// - "Te asesoramos sin costo": "Free, no-obligation advice." (forma usual en ingles).
// - "Remanso" se explica en la frase de marca: "A remanso is the place where
//   the water grows still."

// El Remanso — Contenido fijo en ingles (borrador "por revisar").
//
// Misma forma que tools/sitio/contenido.mjs: el generador usa este archivo
// cuando arma las paginas /en/. Solo cambian los textos; los datos (telefono,
// coordenadas, enlaces de Maps y Waze, Instagram) son los mismos.

import { NEGOCIO as NEGOCIO_ES } from '../contenido.mjs';
import { MARCA, WA as WA_EN, SEO as SEO_EN, COLECCIONES, MATERIALES as MAT_EN, MADERAS_LISTA as MAD_EN, MISMA_FIBRA as MISMA_EN } from './en.mjs';

export const NEGOCIO = {
  ...NEGOCIO_ES,
  lema: MARCA.lema,
  frase: MARCA.frase,
  direccion: 'Km 17 Vía Las Palmas, Envigado, Antioquia, Colombia',
  direccionCorta: 'Km 17 Vía Las Palmas, Envigado',
  horario: MARCA.horario,
  garantia: MARCA.garantia,
  fabricacion: MARCA.fabricacion,
  atributos: MARCA.atributos,
  mapsEmbed: NEGOCIO_ES.mapsEmbed.replace('hl=es', 'hl=en')
};

export const TEXTO_PIEZA = MARCA.textoPieza;
export const REGLA_FIBRAS = MARCA.reglaFibras;
export const MADERAS = 'Ear pod tree (piñón de oreja), saman, teak, oak, or the same fiber as the living room set.';
export const MADERA = { clave: 'madera', slug: '', nombre: MAT_EN.madera, uso: 'Ear pod tree, saman, teak or oak' };

export const WA = {
  general: WA_EN.general,
  categoria: WA_EN.categoria,
  pieza: WA_EN.pieza,
  linea: WA_EN.linea,
  enlaces: WA_EN.general
};

// Mismo orden y mismas claves que en espanol; slug = el de la pagina en espanol
// (las direcciones en ingles salen de en.mjs, RUTAS).
export const MATERIALES = [
  {
    clave: 'mimbre', slug: 'mimbre', nombre: MAT_EN.mimbre, grupo: 'Natural fiber', uso: 'Indoors or covered spaces',
    desc: 'A light, pale fiber that bends without breaking. The noblest of all: warm to the touch, finely woven and easy to pair with any cushions.',
    seo: { title: SEO_EN['/en/materials/wicker'].title, h1: 'Wicker furniture', desc: 'Handwoven wicker furniture for indoors or covered spaces: living room sets, dining sets, nest daybeds and more, made to measure in Envigado, Colombia.' }
  },
  {
    clave: 'rattan', slug: 'rattan', nombre: MAT_EN.rattan, grupo: 'Natural fiber', uso: 'Indoors or covered spaces',
    desc: 'The firmest of the natural fibers. Its solid cane holds large structures without giving way, with an elegant, understated finish.',
    seo: { title: SEO_EN['/en/materials/rattan'].title, h1: 'Rattan furniture', desc: 'Handwoven rattan furniture for indoors or covered spaces, made to measure in our Envigado workshop. Shipping across Colombia and a 4-year warranty.' }
  },
  {
    clave: 'yare', slug: 'yare', nombre: MAT_EN.yare, grupo: 'Natural fiber', uso: 'Indoors or covered spaces',
    desc: 'A traditional Colombian root, very flexible and remarkably strong. It handles daily use and takes on a deeper tone over the years.',
    seo: { title: SEO_EN['/en/materials/yare'].title, h1: 'Yaré palm furniture', desc: 'Furniture handwoven in yaré, a natural Colombian fiber for indoors, made to measure in our Envigado workshop. Shipping across Colombia, 4-year warranty.' }
  },
  {
    clave: 'calceta', slug: 'calceta-de-platano', nombre: MAT_EN.calceta, grupo: 'Natural fiber', uso: 'Indoors or covered spaces',
    desc: 'Made from the dry stem of the plantain plant, what the harvest no longer uses. Thick and earth-toned, it gives a rustic weave with plenty of character.',
    seo: { title: SEO_EN['/en/materials/plantain-fiber'].title, h1: 'Plantain fiber furniture', desc: 'Furniture handwoven in plantain fiber, a natural material for indoors, made to measure in Envigado, Colombia. Shipping nationwide and a 4-year warranty.' }
  },
  {
    clave: 'sintetico', slug: 'sintetico', nombre: MAT_EN.sintetico, grupo: 'Synthetic', uso: 'Indoors and outdoors',
    desc: 'A technical fiber woven just like natural fiber. It does not fade in the sun or get damaged by rain, and it keeps its shape over time.',
    seo: { title: SEO_EN['/en/materials/synthetic-rattan'].title, h1: 'Synthetic rattan furniture', desc: 'Furniture handwoven in synthetic rattan, which withstands sun and rain, for indoors or outdoors. Made to measure in Envigado, with shipping across Colombia.' }
  },
  {
    clave: 'piola', slug: 'piola-nautica', nombre: MAT_EN.piola, grupo: 'Synthetic', uso: 'Indoors',
    desc: 'Braided marine-grade rope, soft to sit on and highly resistant to moisture and wear. It does not fray or harden over time.',
    seo: { title: SEO_EN['/en/materials/nautical-rope'].title, h1: 'Nautical rope furniture', desc: 'Furniture handwoven in nautical rope for indoors, made to measure in our workshop in Envigado, Colombia. Shipping across the country and a 4-year warranty.' }
  }
];

export const FAQ_BASE = [
  ['Can I put it on a terrace or by the pool?', 'Yes, in synthetic rattan, which withstands sun and rain. Natural fibers belong indoors or in covered spaces.'],
  ['How long does it take?', 'One piece takes 20 to 25 days to make. If your order has several pieces, the time depends on the quantity and we confirm it in your quote. Some pieces may be ready for immediate delivery.'],
  ['Can I choose the cushions?', 'Yes. They are usually made with waterproof fabric, and you can choose another fabric and the color.'],
  ['Do you ship outside Antioquia?', 'We ship across Colombia. The shipping cost depends on your location.'],
  ['Is there a cost for advice?', 'No. We advise you free of charge to choose the piece, the material and the measurements.']
];

const c = (id, extra) => ({ id, ...extra });
export const CATEGORIAS = [
  c('salas', {
    slug: 'salas', etiquetaPieza: 'Handwoven Living Room Set', nombre: COLECCIONES.salas.nombre, singular: 'living room set',
    intro: 'Sofas, armchairs and coffee tables to welcome guests or stay home without hurry. We handweave them in wicker, rattan, yaré or plantain fiber for indoors, and in synthetic rattan for the outdoors. Workshop in Envigado, near Medellín, shipping across Colombia.',
    seo: { title: SEO_EN['/en/living-rooms'].title, h1: COLECCIONES.salas.h1, desc: 'Living room sets handwoven in wicker, rattan, yaré or synthetic rattan for outdoors. You choose size, color and cushions. Workshop in Envigado, Colombia.' },
    faq: []
  }),
  c('comedores', {
    slug: 'comedores', etiquetaPieza: 'Handwoven Dining Set', nombre: COLECCIONES.comedores.nombre, singular: 'dining set',
    intro: 'Tables and chairs for family meals, at home or at the country house. The table can match the chairs’ fiber or be made of wood; the chairs are woven in natural fiber for indoors or synthetic rattan for outdoors. Made to measure in Envigado, shipping across Colombia.',
    seo: { title: SEO_EN['/en/dining-sets'].title, h1: COLECCIONES.comedores.h1, desc: 'Handwoven dining sets with a table in the same fiber or in teak, saman, oak or ear pod tree wood. Made to measure in Envigado, shipping across Colombia.' },
    faq: [['What wood can the table be made of?', MADERAS]]
  }),
  c('mesas-sillas-y-mecedoras', {
    slug: 'mesas-sillas-y-mecedoras', etiquetaPieza: 'Handwoven', nombre: COLECCIONES['mesas-sillas-y-mecedoras'].nombre, singular: 'piece',
    intro: 'Rocking chairs, armchairs, bar stools and tables for the corner where you like to talk, read or have your coffee. Woven in natural fibers for indoors or synthetic rattan for the terrace. Workshop in Envigado, shipping across Colombia.',
    seo: { title: SEO_EN['/en/tables-chairs-rocking-chairs'].title, h1: COLECCIONES['mesas-sillas-y-mecedoras'].h1, desc: 'Rocking chairs, armchairs, bar stools and tables handwoven in natural and synthetic fibers, made to measure. Workshop in Envigado, shipping across Colombia.' },
    faq: []
  }),
  c('camas-nido-y-columpios', {
    slug: 'camas-nido-y-columpios', etiquetaPieza: 'Handwoven', nombre: COLECCIONES['camas-nido-y-columpios'].nombre, singular: 'piece',
    intro: 'Corners to read, sway and rest, made to measure in wicker, rattan or yaré for indoors, and in synthetic rattan for the terrace or the pool. Workshop in Envigado, shipping across Colombia.',
    seo: { title: SEO_EN['/en/daybeds-hanging-chairs'].title, h1: COLECCIONES['camas-nido-y-columpios'].h1, desc: 'Nest daybeds and hanging chairs handwoven in wicker, rattan or yaré, and in synthetic rattan for terrace or pool. Made to order in Envigado, 4-year warranty.' },
    faq: []
  }),
  c('asoleadoras', {
    slug: 'asoleadoras', etiquetaPieza: 'Handwoven Sun Lounger', nombre: COLECCIONES.asoleadoras.nombre, singular: 'sun lounger',
    intro: 'Sun loungers for the pool, the garden or the terrace, handwoven in synthetic rattan that withstands sun and rain. Made to measure in our Envigado workshop, shipping across Colombia.',
    seo: { title: SEO_EN['/en/sun-loungers'].title, h1: COLECCIONES.asoleadoras.h1, desc: 'Sun loungers handwoven in synthetic rattan that withstands sun and rain, made to measure. 4-year warranty. Workshop in Envigado, shipping across Colombia.' },
    faq: []
  })
];

export const EXTERIOR = {
  slug: 'exterior', nombre: 'Outdoor furniture',
  intro: 'Living room sets, dining sets, hanging chairs and sun loungers for the terrace, the garden and the pool. Woven in synthetic rattan, the fiber that handles sun and rain. Made to measure in Envigado, shipping across Colombia.',
  porQue: 'Synthetic rattan is a technical fiber woven just like natural fiber. It does not fade in the sun or get damaged by rain, and it keeps its shape over time.',
  seo: { title: SEO_EN['/en/outdoor-furniture'].title, h1: 'Outdoor furniture that withstands sun and rain', desc: 'Living room sets, dining sets, hanging chairs and sun loungers woven in synthetic rattan for terrace and pool. Made to measure in Envigado, Colombia.' },
  faq: [
    ['Which pieces can stay outdoors?', 'Those woven in synthetic rattan, which withstands sun and rain. Natural fibers belong indoors or in covered spaces.'],
    ['What if the terrace is covered?', 'In a covered space you can also choose natural fibers: wicker, rattan, yaré or plantain fiber. We advise you based on the place.'],
    FAQ_BASE[1], FAQ_BASE[2], FAQ_BASE[3]
  ]
};

export const SEO = {
  inicio: { title: SEO_EN['/en/'].title, desc: 'Furniture handwoven in wicker, rattan, yaré and synthetic rattan, made to measure in our Envigado workshop. 4-year warranty and shipping across Colombia.' },
  colecciones: { title: SEO_EN['/en/collections'].title, h1: SEO_EN['/en/collections'].h1, desc: 'Living room sets, dining sets, tables, chairs, rocking chairs, nest daybeds, hanging chairs and sun loungers, handwoven and made to measure. Ask us about yours.' },
  linea: { title: SEO_EN['/en/remanso-line'].title, h1: 'The Remanso Line', desc: 'The Remanso piece of each collection: living room set, dining set, nest daybed and sun lounger, handwoven and made to measure in Envigado. 4-year warranty.' },
  materiales: { title: SEO_EN['/en/materials'].title, h1: 'Six materials, one craft', desc: 'Wicker, rattan, yaré, plantain fiber, synthetic rattan and nautical rope: what each material is like and which one goes indoors or outdoors. Free advice.' },
  oficio: { title: SEO_EN['/en/how-we-work'].title, h1: 'Made to measure, woven without hurry', desc: 'How we make your furniture: free advice, choosing the fiber, weaving by hand to your measurements, finishing and delivery across Colombia. Timing per order.' },
  contacto: { title: SEO_EN['/en/contact'].title, h1: 'Visit us or write to us', desc: 'Workshop at Km 17 Vía Las Palmas, Envigado, Colombia. Open every day from 8:00 a.m. to 6:00 p.m. Write to us on WhatsApp at +57 310 459 9629. Free advice.' },
  noEncontrada: { title: 'Page not found · El Remanso', desc: 'The page you are looking for does not exist or has moved. Browse our collections of handwoven furniture made in Colombia or write to us on WhatsApp.' }
};

export const MADERAS_LISTA = MAD_EN;
export const MISMA_FIBRA = MISMA_EN;

export const COLECCION_FRASE = Object.fromEntries(Object.entries(COLECCIONES).map(([id, x]) => [id, x.frase]));

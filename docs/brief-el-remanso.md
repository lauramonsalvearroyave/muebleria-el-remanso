# Rediseño del sitio web de Mueblería Artesanal El Remanso

Instrucciones completas para quien construye el sitio. Este documento reemplaza todas las versiones anteriores del brief y responde al plan de la Fase 1. Adjuntos: Manual de marca, Manual de canales, Nomenclatura y carpeta de logos (02_Logos).

---

## 0. Estado y objetivo

**Estado:** Fase 1 aprobada (sección 13). Fase 2 revisada: antes de la Fase 3 se corrige el orden visual de las fotos y se aplican las respuestas del dueño (sección 14).

**El negocio:** Mueblería Artesanal El Remanso es un taller de muebles tejidos a mano en Envigado (km 17 vía Las Palmas, Antioquia). Hace cada pieza por encargo y a la medida, no publica precios y envía a toda Colombia.

**Objetivos, en este orden:**

1. Que Google pueda leer y mostrar cada categoría, material y pieza.
2. Que los anuncios (Google Ads y, más adelante, Meta) lleguen a una página específica y no al inicio.
3. Que cada página termine en una conversación por WhatsApp y que cada clic quede medido.
4. Que el sitio sea sutil, claro y bonito, fiel a la marca, y cómodo en celular.

**Tecnología (se mantiene):** sitio estático en GitHub Pages; catálogo, páginas y ajustes en Firebase (Firestore), editados desde el panel `admin.html`; un generador en GitHub Actions publica las páginas cada pocas horas o con "Publicar ahora". El generador se amplía para producir **todo** el sitio como HTML fijo. Trabaja en una rama aparte y publica solo con aprobación.

---

## 1. Cómo interpretar estas instrucciones

1. **Se copia exacto, sin reescribir:** nombres de piezas y sus definiciones, textos oficiales de marca, datos del negocio, colores, tipografías y logo.
2. **Es referencia, no se copia al pie de la letra:** el prototipo del lienzo "Web El Remanso" (Inicio, Pieza, Categoría, Cómo trabajamos y Enlaces). Sirve para entender estructura, jerarquía y tono. No copies su código ni sus medidas en píxeles. Constrúyelo responsive, pensando primero en celular.
3. **En el prototipo hay instrucciones que nunca son texto visible:**
   - Los recuadros rayados son espacios para fotos reales. Las etiquetas "Foto real: …" dicen qué foto va ahí y no se muestran.
   - Los recuadros del prototipo son verticales de prueba; en la web real las fotos de producto son 3:2 (sección 2.4).
   - Los textos entre corchetes `[ … ]` o `[Pendiente: …]` son información que falta. No la inventes: oculta ese bloque hasta tener el dato y anótalo en tus pendientes.
   - Cifras como "17 piezas" se calculan desde el catálogo; no se escriben a mano.
4. **Solo hay un ejemplo diseñado de cada plantilla** (la categoría Camas Nido y Columpios y la pieza Cama Nido Remanso). Aplica la plantilla a todas las categorías y piezas, cada una con sus propios datos. No repitas los textos de un ejemplo en otra página.
5. **Los ejemplos de este documento** (mensajes de WhatsApp, frases, preguntas frecuentes) son patrones: genera el equivalente para cada página.
6. **No agregues nada que no esté pedido:** ni precios, ni carrito, ni chat automático, ni ventanas emergentes, ni el verde de WhatsApp, ni secciones nuevas. Lo único que se agrega es lo que este documento pide.
7. **No borres lo que funciona.** Se conservan: páginas legales, formulario de contacto, formulario de comentarios «¿Cómo te fue con nosotros?», formulario «Me interesa» (nombre y teléfono que se envían por WhatsApp), filtros Destacados y Nuevos, etiqueta "Nuevo" que se quita sola, botón de compartir, panel `admin.html`, la página /exterior (la usa Google Ads) y /enlaces (la usa la bio de Instagram).
8. **Si algo del sitio actual contradice el manual de marca, gana el manual.** Si no está claro, no decidas: anótalo y pregunta.
9. **El panel es la fuente única del catálogo.** Nombres, definiciones, categorías y fotos viven ahí y todas las páginas se generan desde ahí.
10. **Trabaja por fases** (sección 12) y entrega un reporte al final de cada una.

---

## 2. Marca

### 2.1 Identidad

| Elemento | Regla |
| --- | --- |
| Nombre | Mueblería Artesanal El Remanso (en textos cortos: El Remanso) |
| Logo | Medallón oficial de 02_Logos. Sin recolorear, deformar, girar, recortar, sombras ni efectos. Una sola vez por página (en el encabezado; el pie no lo repite). Mínimo 28 px. Espacio libre alrededor igual o mayor a su radio. Reemplaza los actuales `logo-mark.png` y `logo-full.png`, también en el favicon y el `apple-touch-icon`. |
| Lema | Si lo sueñas, lo creamos |
| Frase de marca | Manos con talento, que hacen tus sueños realidad. |
| Titular del inicio | Muebles con el alma de la fibra natural |
| Atributos | 100 % artesanal · Interior y exterior · Hecho a tu medida (sin emojis) |
| Frase prohibida | "Con cariño" o "Hecho con cariño" en cualquier forma. Hoy está en la portada y en el pie de 14 páginas: se quita. |
| Voz | De tú, nunca de usted. Frases cortas, una idea por frase. Sin tecnicismos ni tono corporativo. |

### 2.2 Colores

| Nombre | Hex | Uso en la web |
| --- | --- | --- |
| Marfil (lino) | #FBF6EC | Fondo principal |
| Arena | #F1E7D4 | Fondos secundarios, recuadros, secciones alternas |
| Casi negro | #2B2620 | Texto principal, botón principal, franjas oscuras |
| Café | #33261C | Franjas oscuras alternas |
| Negro profundo | #14100C | Pie de página, texto sobre dorado |
| Dorado | #C08A2E | Acentos, líneas, etiqueta "Línea Insignia", botón de WhatsApp |
| Dorado claro | #F0B566 | Texto dorado sobre fondos oscuros |

- Botón de WhatsApp siempre dorado con texto negro profundo (hoy tiene texto blanco y no cumple contraste). Nunca verde.
- El dorado no se usa como color de texto pequeño sobre marfil. Todo el texto cumple contraste AA (4,5:1).
- Una sola jerarquía de botones (principal casi negro, WhatsApp dorado) y una sola forma de tarjeta (esquinas de unos 12 px), iguales en todo el sitio.

### 2.3 Tipografía (Google Fonts)

| Uso | Fuente |
| --- | --- |
| Títulos | Nunito 900 (800 en subtítulos) |
| Textos | Nunito Sans (400 a 700) |
| Lema y definiciones de piezas | Cormorant Garamond cursiva (se agrega) |

Carga con `font-display: swap` y `preconnect`.

### 2.4 Fotografía

- Solo fotos reales del taller, las manos, las fibras y los muebles en casas de clientes. Nada generado con IA. Las fotos grandes actuales de la portada y de las colecciones que parecen de IA se reemplazan por fotos reales del catálogo; donde no haya, el bloque se oculta. La primera pantalla del inicio usa la mejor foto real disponible mientras llegan las del taller.
- **Formato web:** la foto plana del catálogo, 3:2 horizontal (1800 × 1200), según la Nomenclatura. El 4:5 vertical es solo para el feed de Instagram.
- **Orden visual (obligatorio):** en cada grilla, todas las fotos se ven del mismo tamaño y alineadas. Ninguna foto define su propia altura.
  - Cada foto va dentro de un marco fijo 3:2 (`aspect-ratio: 3 / 2`) que llena el marco (`object-fit: cover`), centrada por defecto.
  - Para que el recorte no corte el mueble, el panel tiene un campo de punto de enfoque por foto (arriba, centro, abajo, izquierda, derecha) que se aplica con `object-position`.
  - La foto completa, en su proporción real, se ve solo al ampliarla en la ficha de la pieza (visor a pantalla completa).
  - Las tarjetas de una misma fila tienen la misma altura. Foto, etiqueta, nombre, definición y botones quedan alineados entre tarjetas; los botones ("Preguntar por esta pieza" y compartir) van siempre al pie de la tarjeta.
  - La etiqueta ("Línea Insignia" o "Nuevo") ocupa siempre el mismo espacio, aunque una tarjeta no la tenga, para que los nombres queden a la misma altura.
  - Las grillas tienen columnas iguales y la última fila se alinea a la izquierda, nunca centrada ni con anchos distintos. Las 5 colecciones van en una sola fila en computador, en 2 columnas en tablet y en 1 o 2 en celular.
  - Mismo marco en todas las grillas: colecciones, piezas, Línea Insignia, /exterior, materiales y "Más de [categoría]". La franja de Instagram usa marcos cuadrados iguales.
  - La galería de la ficha usa el mismo marco fijo para la foto principal y miniaturas cuadradas iguales.
  - El borde dorado al pasar el cursor o al enfocar debe ser igual en todas las tarjetas y solo con `:focus-visible` o `:hover`, sin cambiar el tamaño de la tarjeta.
- Texturas de material: 2:1. Las fotos de textura que hoy están en el panel son reales (confirmado por el dueño).
- Edición mínima. No ampliar fotos de menos de 900 px de ancho. Sin texto, oscurecidos ni difuminados sobre las fotos de producto.
- Nombres de archivo: `Plana_[Categoria]_[Nombre].jpg`. Varias fotos de una pieza se numeran (Umbral, Umbral2) y son la misma pieza.

---

## 3. Datos fijos del negocio

| Dato | Valor |
| --- | --- |
| Dirección | Km 17 vía Las Palmas, Envigado, Antioquia |
| Coordenadas | 6.1443901, -75.5252976 |
| Google Maps | `https://www.google.com/maps/search/?api=1&query=Muebler%C3%ADa%20El%20Remanso&query_place_id=ChIJV0bB1c2dRo4R-s8kU0s0J6c` (ID de lugar: ChIJV0bB1c2dRo4R-s8kU0s0J6c) |
| Waze | `https://waze.com/ul?q=Muebler%C3%ADa%20El%20Remanso&ll=6.1443901,-75.5252976&navigate=yes` |
| Horario | Todos los días, 8:00 a. m. a 6:00 p. m. |
| WhatsApp | +57 310 459 9629 (`https://wa.me/573104599629`) |
| Instagram | @muebleria_elremanso |
| Garantía | 4 años en todas las piezas, contados desde la entrega |
| Fabricación | De 20 a 25 días por pieza. En pedidos de varias piezas el tiempo depende de la cantidad y se confirma en la cotización. Algunas piezas pueden estar para entrega inmediata según disponibilidad. Nunca se presenta como un plazo fijo para cualquier pedido. |
| Envíos | A toda Colombia; el costo se valida según la ubicación |
| Asesoría | Te asesoramos sin costo. En la web no se ofrece ni se menciona la visita para medir: es muy amplia y ambigua con envíos a toda Colombia. |
| Pago | Efectivo o transferencia, con anticipo acordado |
| Cojines | Por lo general en tela impermeable; el cliente puede elegir otra tela y el color |
| Materiales (siempre en este orden) | Mimbre, rattán, yaré, calceta de plátano (fibras naturales: interior o espacios cubiertos); sintético (interior y exterior); piola náutica (interior) |
| Maderas para mesas | Piñón de oreja, samán, teca, roble, o la misma fibra de la sala |

---

## 4. Catálogo

### 4.1 Fuente y decisiones del dueño

El panel `admin.html` es la fuente única. Hoy tiene 47 piezas. Las tablas de 4.3 son la base oficial (Nomenclatura del 30 de octubre de 2026) más las piezas que ya están en el panel. Si una pieza del panel no aparece aquí, se publica con el nombre y la definición del panel. Si no tiene definición, no se inventa: se pide al dueño.

Aplica en el panel y en el sitio:

1. **Categorías (5):** Salas · Comedores · Mesas, Sillas y Mecedoras · Camas Nido y Columpios · Asoleadoras. "Mesas, Sillas y Mecedoras" incluye mesas (por ejemplo, Mesa Manantial).
2. **Línea Insignia:** las cuatro piezas Remanso pasan dentro de su propia categoría, con la etiqueta "Línea Insignia" y el nombre sin "· Línea Insignia": Sala Remanso, Comedor Remanso, Cama Nido Remanso, Asoleadora Remanso. La categoría aparte "Remanso" del panel desaparece.
3. **Sala Sombra** pasa a Salas.
4. **Sala Mirador conserva su nombre. Comedor Mirador cambia de nombre** (ningún nombre se repite entre categorías). [Pendiente: nombre nuevo; la definición se mantiene.] Mientras no haya nombre, esa pieza no se publica.
5. **Camas nido** con el tipo en el nombre, como ya están en el panel: Cama Nido Bruma, Calma, Aurora, Abrigo, Savia y Capullo.
6. Decoración (por ejemplo, Espejo Aura) está fuera del catálogo actual: no se crea categoría ni página.
7. Al reorganizar el panel, cuida que no se rompan URLs ni filtros; lo que cambie de dirección lleva redirección (sección 5.3).

### 4.2 Reglas de nombres y textos

- **Nombre completo** = tipo de pieza + nombre propio: Sala Cauce, Comedor Sobremesa, Mesa Manantial, Columpio Balance, Asoleadora Solana. Cuando es un juego, el tipo va en plural: Sillones Pausa, Banquetas Fonda.
- "Remanso" se reserva para la pieza de Línea Insignia de cada categoría (★).
- **Texto fijo de cada pieza (textual):** "Hecha a tu medida. Pregúntanos por materiales, colores, tamaños y tejidos disponibles. Te asesoramos para que sepas si tu pieza es ideal para interior o exterior. El uso en exterior está disponible solo en materiales sintéticos."
- **Botón de cada pieza:** "Preguntar por esta pieza". **Cierre de listados:** "Cuéntanos cuál te gustó."

### 4.3 Piezas

**Salas (17)**

| Pieza | Definición |
| --- | --- |
| Sala Remanso ★ | Donde el tiempo se disuelve y el amor encuentra su calma. |
| Sala Cálida | El abrazo que se siente al llegar a casa. |
| Sala Cauce | Como el cauce de un río, fluye entre la naturaleza y quien la habita. |
| Sala Lumbre | El calor que reúne a los que amamos, noche tras noche. |
| Sala Nativa | Nace de la tierra y se queda en el corazón. |
| Sala Raíz | Lleva en sus fibras la memoria de lo que somos. |
| Sala Refugio | El lugar donde el mundo se detiene, junto a quien amas. |
| Sala Serena | Una calma que se respira, un silencio que abraza. |
| Sala Umbral | El primer paso hacia un lugar para quedarse. |
| Sala Vela | Una luz tenue y fiel que acompaña cada conversación. |
| Sala Duna | Cálida como la arena al atardecer. |
| Sala Prado | Fresca como el rocío de una mañana tranquila. |
| Sala Origen | Donde lo natural se convierte en el lugar al que siempre volvemos. |
| Sala Mirador | Definición del panel |
| Sala Orilla | Definición del panel |
| Sala Tregua | Definición del panel |
| Sala Sombra | Definición del panel |

**Comedores (10)**

| Pieza | Definición |
| --- | --- |
| Comedor Remanso ★ | Compartir sin prisa, el regalo más grande del día. |
| Comedor Encuentro | Porque alrededor de una mesa siempre nace algo para compartir. |
| Comedor Sobremesa | El minuto extra que se convierte en horas. |
| Comedor Vínculo | Une manos, historias y miradas en cada comida. |
| Comedor Legado | Hecha para guardar generaciones de historias alrededor de la mesa. |
| Comedor Arraigo | Conecta nuestras raíces con los momentos que se quedan. |
| Comedor Brisa | Ligera y fresca, como el aire que entra al abrir la ventana. |
| Comedor [Pendiente: nombre nuevo] (antes Mirador) | Una mesa pequeña con la ciudad entera de invitada. |
| Comedor Alero | Bajo el alero de las casas viejas, siempre hay lugar para uno más. |
| Comedor Copa | A la altura de los árboles, para brindar sin prisa. |

**Mesas, Sillas y Mecedoras (7)**

| Pieza | Definición |
| --- | --- |
| Sillones Pausa | Dos sillas, una mesa y el tiempo a tu favor. |
| Sillones Tertulia | Para las conversaciones largas que no tienen hora de terminar. |
| Mecedora Nana | Como le decimos a quien nos arrulla. |
| Banquetas Fonda | Como la barra del pueblo, donde todos se conocen. |
| Banquetas Tinto | Para el tinto de la mañana, mientras alguien cocina. |
| Mesa Manantial | Definición del panel |
| Silla Trama | Definición del panel |

**Camas Nido y Columpios (9)**

| Pieza | Definición |
| --- | --- |
| Cama Nido Remanso ★ | Donde el descanso se vuelve la caricia más dulce del día. |
| Cama Nido Bruma | Suave y envolvente, como la niebla que invita a quedarse un poco más. |
| Cama Nido Calma | Un rincón para leer, soñar despiertos y descansar el alma. |
| Cama Nido Aurora | Recibe cada nuevo día con la ternura de una primera luz. |
| Cama Nido Abrigo | La comodidad de un refugio para acurrucarse y compartir. |
| Cama Nido Savia | Vida y calidez artesanal que fluyen entre sus fibras. |
| Cama Nido Capullo | Definición del panel |
| Columpio Balance | Un vaivén suave para reencontrarse con uno mismo. |
| Columpio Horizonte | Suspendido entre el cielo y la tierra, para soñar despierto. |

[Pendiente: confirmar si la Cama Ensenada, mencionada en el manual, es una pieza distinta o corresponde a una ya cargada.]

**Asoleadoras (4)**

| Pieza | Definición |
| --- | --- |
| Asoleadora Remanso ★ | Desconectarse del mundo, sin nada más que el viento. |
| Asoleadora Solana | Un lugar para dejar que el sol te abrace, sin prisa. |
| Asoleadora Amanecer | Comienza el día con la calma de quien sabe que el tiempo es un regalo. |
| Asoleadora Cielo | Un espacio abierto para respirar hondo y dejar que el día pase. |

---

## 5. Arquitectura del sitio

### 5.1 Mapa de páginas

```
/                                   Inicio
/colecciones                        Catálogo (reemplaza /catalogo)
  /salas
  /comedores
  /mesas-sillas-y-mecedoras
  /camas-nido-y-columpios
  /asoleadoras
/exterior                           Muebles para exterior (se conserva, función nueva)
/piezas/[tipo-nombre]               Una página por pieza publicada (hoy 47 en el panel)
/linea-remanso                      Línea Insignia
/materiales
  /materiales/mimbre
  /materiales/rattan
  /materiales/yare
  /materiales/calceta-de-platano
  /materiales/sintetico
  /materiales/piola-nautica
/como-trabajamos
/contacto
/enlaces                            Bio de Instagram (noindex, se rediseña)
/ayuda-legal                        Se conserva; cambian encabezado y pie
/proyectos                          Todavía no: solo cuando haya contenido real
/guias/[tema]                       Todavía no: solo cuando haya contenido real
```

### 5.2 Reglas de URL

- Minúsculas, sin tildes ni eñes, palabras separadas por guion.
- Pieza = tipo + nombre: `/piezas/sala-cauce`, `/piezas/comedor-sobremesa`, `/piezas/mesa-manantial`, `/piezas/sillones-pausa`, `/piezas/mecedora-nana`, `/piezas/cama-nido-bruma`, `/piezas/columpio-balance`, `/piezas/asoleadora-solana`, `/piezas/cama-nido-remanso`.
- Una URL por pieza; las fotos numeradas no generan páginas nuevas.

### 5.3 Redirecciones

GitHub Pages no permite redirecciones 301 de servidor. Se usan páginas de redirección (canonical + redirección inmediata), como ya hace el generador. Más adelante se puede poner Cloudflare para tener 301 reales.

| Desde | Hacia |
| --- | --- |
| /catalogo | /colecciones |
| /catalogo#remanso | /linea-remanso |
| /columpios | /camas-nido-y-columpios |
| /sillas-y-mecedoras (si existe) | /mesas-sillas-y-mecedoras |
| Cualquier URL actual de pieza o categoría que cambie | Su nueva URL |

/catalogo aparece en el mensaje de bienvenida y en las respuestas rápidas de WhatsApp Business: la redirección se mantiene de forma permanente y se avisa al dueño para actualizarlas.

### 5.4 Navegación

- **Menú:** Colecciones · Línea Insignia · Materiales · Cómo trabajamos · Contacto. En celular, menú desplegable con WhatsApp visible. /exterior no va en el menú.
- **Migas de pan** en categorías, piezas, materiales y /exterior (Inicio / Colecciones / Salas / Sala Cauce).
- **Pie de página** en todas las páginas, sin logo: nombre y lema; los seis materiales enlazados; ayuda y legal (garantía, preguntas frecuentes, PQR, términos, privacidad, entrega, reembolso y el enlace a la SIC una sola vez, hoy está repetido); enlace a Muebles para exterior; contacto (dirección escrita, horario, WhatsApp, Instagram y "Cómo llegar: Google Maps · Waze").
- **Botón flotante de WhatsApp** en todas las páginas, en celular y en computador (excepto /enlaces, donde ya es el botón principal): círculo dorado (#C08A2E) de 56 px abajo a la derecha, con el ícono oficial de WhatsApp en negro profundo (#14100C), `aria-label="Escríbenos por WhatsApp"` y, en computador, el texto "Escríbenos" al pasar el cursor. No tapa contenido ni el aviso de cookies, respeta el área segura del celular y lleva el mensaje prellenado de la página.
- **Ícono de WhatsApp:** en todos los botones de WhatsApp (encabezado, flotante, tarjetas, fichas y cierres) se usa el ícono oficial de WhatsApp, descargado de los recursos de marca de WhatsApp y no redibujado, en negro profundo sobre el dorado. Nunca una burbuja de chat genérica y nunca en verde. Así la gente reconoce que el botón abre WhatsApp, y se cumple el manual (sin verde) y las normas de WhatsApp (ícono en verde, blanco o negro, sin deformar).
- **Selector ES/EN:** se quita.

### 5.5 Ubicación del taller

La ubicación da confianza y es clave para el SEO local: Google cruza la dirección del sitio con el Perfil de Empresa, Maps y Waze.

| Dónde | Qué va |
| --- | --- |
| Pie (todas las páginas) | Dirección, horario y enlaces Google Maps y Waze |
| Inicio | Sección "Visítanos" antes del cierre |
| Contacto | Dirección, horario, mapa de Google y botones Google Maps y Waze |
| /enlaces | Bloque "Cómo llegar al taller" |
| Cómo trabajamos | Mención del taller de Las Palmas |
| Datos estructurados | `address`, `geo` y `hasMap` |

- Usa siempre los enlaces de la sección 3; no generes enlaces nuevos por nombre.
- El mapa embebido no se carga al abrir la página: primero una imagen o un botón "Ver mapa", y el mapa al tocarlo.
- Nombre, dirección, teléfono y horario iguales en el sitio, el Perfil de Empresa de Google y Waze.

### 5.6 Enlaces internos

- Cada pieza enlaza a su categoría, a los materiales en que se puede hacer y a 3 piezas de su categoría.
- Cada categoría enlaza a todas sus piezas, a los materiales que aplican y a las demás categorías.
- Cada material enlaza a las piezas y categorías que se tejen en él; sintético enlaza también a /exterior.
- /exterior enlaza a las piezas en sintético y a /materiales/sintetico y /asoleadoras.
- El inicio enlaza a las 5 categorías, a las 4 piezas Remanso, a Cómo trabajamos y a Contacto.

---

## 6. Plantillas de página

Cada página tiene una sola función. El inicio no resume todo el sitio: invita a entrar a las demás páginas.

### 6.1 Inicio (unos 5 o 6 pantallazos en portátil)

1. **Primera pantalla** (debe sentirse cálida y editorial, no de catálogo):
   - Foto de portada: la foto real con más ambiente disponible (luz cálida, un espacio de hogar, plantas, nada de fondos fríos o pisos de bodega). Es la única foto que puede ir en otra proporción: vertical 4:5 o cuadrada, a la derecha. Se elige en el panel con un campo "Foto de portada" (con su punto de enfoque), independiente de las fichas.
   - H1 de unos 52 a 56 px en computador (máximo 2 líneas) y unos 34 px en celular. Interlineado ajustado.
   - Contenido en un contenedor de máximo 1200 px, centrado verticalmente, con aire arriba y abajo.
   - Fondo con un degradado muy suave de marfil (#FBF6EC) a arena (#F1E7D4), solo en esta sección.
   - Encabezado fijo al hacer scroll, con una línea inferior sutil (#E2D4BC).
   - Contenido: "Tejido a mano en Envigado · Envíos a toda Colombia" + H1 "Muebles con el alma de la fibra natural" + una frase de explicación + los tres atributos + botón principal "Ver catálogo" y botón dorado "Escríbenos por WhatsApp".
2. **Franja del lema** sobre café: "Si lo sueñas, lo creamos" + frase de marca.
3. **Colecciones** ("Nuestro catálogo"):
   - Cada colección tiene en el panel su propia "Foto de colección" (con punto de enfoque), distinta de la foto de su pieza Remanso, para que el inicio no repita las mismas fotos en Colecciones y en Línea Insignia. Las 5 fotos se eligen para que se vean como un conjunto: luz parecida, de día, fondos limpios, el mueble completo.
   - Tarjetas verticales 4:5, más altas que las de las grillas de piezas, sin texto ni oscurecidos sobre la foto.
   - Debajo de cada foto: el nombre de la colección (reserva dos líneas, para que todo quede alineado aunque "Mesas, Sillas y Mecedoras" ocupe dos) y una frase corta de uso en lugar del número de piezas: Salas · "Para recibir y quedarte"; Comedores · "Para compartir sin prisa"; Mesas, Sillas y Mecedoras · "Para cada rincón"; Camas Nido y Columpios · "Para descansar y mecerte"; Asoleadoras · "Para el sol y la piscina". El número de piezas se ve solo en /colecciones y en cada colección.
   - Encabezado de la sección alineado a la izquierda: antetítulo, título y la frase debajo del título (no en una columna aparte a la derecha), y un enlace "Ver todas las piezas" al final de la fila.
   - Computador: 5 en una fila; celular: carrusel horizontal que se desliza, con la siguiente tarjeta asomándose.
4. **Línea Insignia:** las 4 piezas Remanso con etiqueta, nombre y definición.
5. **Franja de confianza** (fondo casi negro), cuatro datos centrados, cada uno con un ícono de línea dorado claro dentro de un círculo con contorno fino, sin líneas horizontales encima:
   - Escudo · "4 años" · "de garantía en todas las piezas"
   - Reloj · "20 a 25 días" · "de fabricación, según tu pedido"
   - Camión · "Toda Colombia" · "enviamos tu mueble a cualquier ciudad" (sin prometer costo; el costo según ubicación va en las preguntas frecuentes)
   - Burbuja de conversación · "Asesoría" · "sin costo, para elegir tu pieza"
   - Debajo, centrado, el enlace "Conoce cómo trabajamos". La frase "Un remanso es el lugar donde el agua se aquieta" sale de esta franja; vive en Cómo trabajamos.
   - Celular: 2 columnas.
6. **Instagram, sin imágenes:** franja delgada de una sola línea sobre fondo arena, entre la Línea Insignia y la franja de confianza: "Mira cómo tejemos cada pieza y cómo quedan en las casas de nuestros clientes" + botón con contorno "Síguenos en Instagram · @muebleria_elremanso" con el ícono de Instagram. En celular, el texto arriba y el botón debajo, a todo el ancho. No se muestran fotos del feed ni se extraen fotos de las plantillas.
7. **Visítanos:** foto real de la entrada del taller + "Ven a conocer el taller" + dirección y horario + botones Google Maps y Waze.
8. **Cierre:** "¿Conversamos sobre tu próximo mueble?" + "Te asesoramos sin costo." + "Ver catálogo" y WhatsApp.
9. Pie de página.

Materiales, oficio, historia y testimonios no van completos en el inicio.

### 6.2 Colecciones (/colecciones)

H1 "Nuestro catálogo" + "Cada pieza tiene nombre propio y una historia corta. Tú eliges material, color, tamaño, tejido y cojines." + las 5 categorías en tarjetas + bloque de Línea Insignia + cierre con WhatsApp. Aquí siguen funcionando los filtros Destacados y Nuevos y la etiqueta "Nuevo".

### 6.3 Categoría (ej. /camas-nido-y-columpios)

1. Migas de pan.
2. Antetítulo "Colección · N piezas" + H1 con la palabra clave (sección 7) + párrafo propio de 2 o 3 frases: usos, materiales posibles, interior o exterior y zona (Envigado, Medellín, toda Colombia).
3. Grilla de todas sus piezas: foto en marco fijo 3:2 (sección 2.4), etiqueta "Línea Insignia" si aplica, nombre, definición y enlace "Preguntar por esta pieza" (WhatsApp con el nombre de la pieza).
4. Texto fijo de pieza, una vez debajo de la grilla.
5. Preguntas frecuentes desplegables, solo con datos reales. Base para todas: exterior (sintético), tiempos ("¿Cuánto tarda en estar lista?" → "Una pieza toma de 20 a 25 días de fabricación. Si tu pedido tiene varias piezas, el tiempo depende de la cantidad y te lo confirmamos en la cotización. Algunas piezas pueden estar para entrega inmediata."), cojines, envíos y asesoría sin costo ("¿La asesoría tiene costo?" → "No. Te asesoramos sin costo para elegir la pieza, el material y las medidas."). Agrega las propias de cada categoría; si falta el dato, queda pendiente (por ejemplo, instalación y peso de camas nido y columpios).
6. Cierre: "Cuéntanos cuál te gustó" + WhatsApp con el mensaje de la categoría.
7. Enlaces a las otras colecciones.

### 6.4 Exterior (/exterior)

Página transversal para "muebles para exterior", la búsqueda que usa Google Ads. Reúne las piezas que se pueden hacer en sintético de todas las categorías (salas, comedores, camas nido y columpios, asoleadoras), explica en pocas frases por qué el sintético resiste sol y lluvia, incluye preguntas frecuentes de exterior y termina en WhatsApp. Misma plantilla visual de categoría. No compite con /asoleadoras ni con /materiales/sintetico: tiene su propia palabra clave (sección 7).

### 6.5 Pieza (ej. /piezas/cama-nido-remanso)

1. Migas de pan.
2. Galería: foto principal en marco fijo 3:2, miniaturas cuadradas iguales y visor a pantalla completa con la foto en su proporción real.
3. Etiqueta "Línea Insignia" si aplica + H1 con el nombre completo + definición en Cormorant cursiva + texto fijo.
4. Selector de material: si la pieza tiene materiales posibles marcados en el panel, muestra solo esos (si es uno solo, se muestra como dato fijo, sin selector); si no tiene ninguno, muestra los seis. Con sintético dice "Apta para exterior"; con los demás, "Para interior o espacios cubiertos".
5. "Tú eliges: material · color · tamaño · tejido · cojines".
6. Dos datos: "4 años" de garantía y "20 a 25 días" de fabricación, con la nota "En pedidos de varias piezas, según la cantidad".
7. Botón dorado "Preguntar por esta pieza" (WhatsApp con la pieza y el material elegido) + "Te asesoramos sin costo." Como segunda opción, el formulario «Me interesa» existente. Botón de compartir.
8. Medidas de referencia solo si existen en el panel.
9. "Más de [categoría]": 3 piezas de la misma categoría + "Cuéntanos cuál te gustó."

### 6.6 Línea Remanso (/linea-remanso)

Explica que "Remanso" es la pieza principal de cada categoría, lo mejor del oficio. Muestra las 4 piezas Remanso con su definición y enlace a su ficha. Cierre con WhatsApp.

### 6.7 Materiales (/materiales y una página por material)

- **/materiales:** los seis materiales en orden, cada uno con foto de textura 2:1, grupo (fibra natural o sintético), dónde funciona y enlace a su página. Incluye la regla "Las fibras naturales van en interior o espacios cubiertos; para sol y lluvia, sintético" y las maderas para mesas.
- **Cada material:** H1 con la palabra clave, la descripción oficial que ya está en el sitio (no inventar), dónde funciona, cuidados [Pendiente si no existen], fotos de textura y de piezas reales en ese material, piezas y categorías que se tejen en él, y cierre con WhatsApp.

### 6.8 Cómo trabajamos (/como-trabajamos)

1. H1 "Muebles a la medida, tejidos sin prisa" + "Ninguna pieza existe antes de que la pidas."
2. **Antes de tejer, conversamos:** 1) nos escribes por WhatsApp (qué mueble y para qué espacio); 2) te asesoramos sin costo y te enviamos la cotización con medidas, material y tiempos; 3) confirmamos anticipo y fecha estimada; pago en efectivo o transferencia.
3. **El oficio en 4 pasos,** cada uno con foto real: selección de fibra; tejido artesanal (una pieza toma de 20 a 25 días; en pedidos de varias piezas, según la cantidad; en el taller de Las Palmas); acabado y color (cojines); entrega (toda Colombia, costo según ubicación).
4. **Historia:** "Un remanso es el lugar donde el agua se aquieta. Así queremos que se sienta cada casa con nuestros muebles: calma, refugio y trabajo hecho a mano, sin prisa y sin producción en serie. Por eso cada pieza tiene nombre propio y una historia corta detrás." + foto real del taller.
5. Al final del oficio, enlace "Mira el proceso en video en Instagram".
6. Cierre: "¿Conversamos sobre tu próximo mueble?" + "4 años de garantía en todas las piezas." + "Ver catálogo" y WhatsApp.

### 6.9 Contacto (/contacto)

Dirección escrita, horario, WhatsApp, Instagram, mapa de Google (carga al tocarlo), botones Google Maps y Waze, formulario de contacto y formulario de comentarios existentes, y "Te asesoramos sin costo". Si existe el enlace de reseñas del Perfil de Empresa de Google, un botón "Déjanos tu reseña".

### 6.10 Enlaces (/enlaces)

Página oculta, solo para celular, a la que lleva la bio de Instagram. Misma URL, marca nueva.

- `<meta name="robots" content="noindex, follow">`; no va en el sitemap ni en el menú.
- Sin menú ni pie completo: una columna de máximo 440 px, rápida y liviana.
- **Contenido, en orden:**
  1. Medallón (única vez), "Mueblería Artesanal", H1 "El Remanso", "Muebles tejidos a mano, hechos a tu medida" y el lema.
  2. Botón dorado "Cotiza por WhatsApp" + "Cuéntanos tu idea y te asesoramos".
  3. Botón oscuro "Ver el catálogo" hacia /colecciones (hoy apunta a /catalogo).
  4. Accesos a las cinco categorías.
  5. "Cómo llegar al taller": dirección, horario y botones Google Maps y Waze.
  6. "Conoce cómo trabajamos".
  7. "¿Ya tienes tu mueble? Déjanos tu reseña" [Pendiente: enlace de reseñas; si no existe, se oculta].
  8. "4 años de garantía · Envíos a toda Colombia", los seis materiales y @muebleria_elremanso.
- Todos los enlaces internos llevan `?utm_source=instagram&utm_medium=bio&utm_campaign=enlaces`.
- Botones de 56 a 64 px de alto.

### 6.11 Ayuda legal (/ayuda-legal)

Se conserva el contenido, con dos correcciones confirmadas por el dueño:

- **Garantía:** "El término de la garantía es de cuatro (4) años en todas las piezas, contado desde la entrega" (confirmado por el dueño; reemplaza el texto de 1 año y "salvo que se indique un plazo mayor").
- **Medios de pago:** efectivo o transferencia, con anticipo acordado (reemplaza "te contamos al confirmar").

Cambian además encabezado, pie, tipografías y colores. El resto del texto legal no se modifica.

### 6.12 Proyectos y guías (para después)

- **/proyectos:** solo con entregas reales (foto del mueble en su espacio, con permiso) y testimonios autorizados del formulario. Nunca de ejemplo.
- **/guias/[tema]:** una guía al mes, de 600 a 1.000 palabras, que responda una pregunta real y enlace a categorías y materiales. Temas iniciales: mimbre o rattán, cuidado de fibras naturales, muebles para exterior y piscina, cómo pedir un mueble a la medida, cama nido o columpio.

---

## 7. SEO por página

Una palabra clave principal por página; dos páginas nunca compiten por la misma. Un solo H1. Title de máximo 60 caracteres y meta description de 140 a 160. Las palabras clave son hipótesis: se validan después con el Planificador de palabras clave y Search Console.

| URL | Palabra clave principal | Secundarias | Title | H1 | Meta description |
| --- | --- | --- | --- | --- | --- |
| / | mueblería artesanal Medellín | muebles tejidos a mano, muebles en fibra natural | Mueblería Artesanal El Remanso · Envigado y Medellín | Muebles con el alma de la fibra natural | Muebles tejidos a mano en mimbre, rattán, yaré y sintético, hechos a tu medida en Envigado. 4 años de garantía y envíos a toda Colombia. |
| /colecciones | muebles tejidos a mano | catálogo de muebles en fibra, muebles por encargo | Catálogo de muebles tejidos a mano · El Remanso | Nuestro catálogo | Salas, comedores, mesas, sillas, mecedoras, camas nido, columpios y asoleadoras tejidos a mano y hechos a tu medida. Pregúntanos por tu pieza. |
| /salas | salas en mimbre | sala en rattán, sala tejida para finca | Salas en mimbre y rattán hechas a mano · El Remanso | Salas tejidas a mano, a tu medida | Salas tejidas a mano en mimbre, rattán, yaré o sintético para exterior. Eliges medidas, color y cojines. Taller en Envigado, envíos a toda Colombia. |
| /comedores | comedor en mimbre | sillas de comedor tejidas, comedor para finca | Comedores tejidos en mimbre y rattán · El Remanso | Comedores tejidos a mano | Comedores tejidos a mano, con mesa en la misma fibra o en teca, samán, roble o piñón de oreja. Hechos a tu medida en Envigado. |
| /mesas-sillas-y-mecedoras | mecedora en mimbre | sillones tejidos, banquetas en fibra, mesas tejidas | Mesas, sillas y mecedoras tejidas · El Remanso | Mesas, sillas y mecedoras tejidas a mano | Mecedoras, sillones, banquetas y mesas tejidos a mano en fibras naturales y sintéticas, hechos a tu medida. Taller en Envigado, envíos a toda Colombia. |
| /camas-nido-y-columpios | silla colgante tejida | columpio tejido, cama nido, silla nido | Camas nido y columpios tejidos a mano · El Remanso | Camas nido y columpios tejidos a mano | Camas nido y columpios tejidos a mano en mimbre, rattán o yaré, y en sintético para terraza o piscina. Hechos por encargo en Envigado. |
| /asoleadoras | asoleadoras para piscina | asoleadoras en sintético, asoleadoras tejidas | Asoleadoras en fibra sintética para piscina · El Remanso | Asoleadoras tejidas para sol y piscina | Asoleadoras tejidas a mano en fibra sintética que resiste sol y lluvia, hechas a tu medida. Taller en Envigado, envíos a toda Colombia. |
| /exterior | muebles para exterior | muebles para terraza, muebles para piscina, muebles en sintético | Muebles para exterior tejidos a mano · El Remanso | Muebles para exterior que resisten sol y lluvia | Salas, comedores, columpios y asoleadoras tejidos en sintético para terraza y piscina. Hechos a tu medida en Envigado, envíos a toda Colombia. |
| /piezas/[nombre] | [tipo de pieza] tejida + nombre (ej. "cama nido tejida Remanso") | nombre de la pieza + El Remanso | [Nombre completo] · [Categoría] tejida a mano · El Remanso | [Nombre completo] | [Definición de la pieza]. Hecha a tu medida en el material, color y tamaño que elijas. 4 años de garantía. |
| /linea-remanso | muebles artesanales de diseño | Línea Insignia, piezas Remanso | Línea Insignia Remanso · Lo mejor de nuestro oficio | Línea Insignia | Las piezas Remanso de cada categoría: sala, comedor, cama nido y asoleadora, tejidas a mano y hechas a tu medida en Envigado. |
| /materiales | muebles en fibras naturales | qué fibra elegir, mimbre o rattán | Materiales: mimbre, rattán, yaré y más · El Remanso | Seis materiales, un mismo oficio | Mimbre, rattán, yaré, calceta de plátano, sintético y piola náutica: cómo es cada material y cuál va en interior o en exterior. |
| /materiales/mimbre | muebles de mimbre | cuidado del mimbre, mimbre para interior | Muebles de mimbre tejidos a mano · El Remanso | Muebles de mimbre | Muebles de mimbre tejidos a mano para interior o espacios cubiertos: salas, comedores, camas nido y más, hechos a tu medida en Envigado. |
| /materiales/rattan | muebles en rattán | rattan, muebles de rattán Medellín | Muebles en rattán hechos a mano · El Remanso | Muebles en rattán | Muebles en rattán tejidos a mano para interior o espacios cubiertos, hechos a tu medida en Envigado. Envíos a toda Colombia. |
| /materiales/yare | muebles en yaré | fibra de yaré | Muebles en yaré tejidos a mano · El Remanso | Muebles en yaré | Muebles en yaré, fibra natural tejida a mano para interior, hechos a tu medida en nuestro taller de Envigado. Envíos a toda Colombia. |
| /materiales/calceta-de-platano | muebles en calceta de plátano | fibra de plátano | Muebles en calceta de plátano · El Remanso | Muebles en calceta de plátano | Muebles tejidos a mano en calceta de plátano, una fibra natural para interior, hechos a tu medida en Envigado. Envíos a toda Colombia. |
| /materiales/sintetico | rattán sintético para exterior | muebles que resisten sol y lluvia, fibra sintética | Muebles en fibra sintética · El Remanso | Muebles tejidos en sintético | Muebles tejidos a mano en fibra sintética, que resiste sol y lluvia, para interior o exterior. Hechos a tu medida en Envigado. |
| /materiales/piola-nautica | muebles en piola náutica | muebles tejidos en cuerda | Muebles en piola náutica · El Remanso | Muebles en piola náutica | Muebles tejidos a mano en piola náutica para interior, hechos a tu medida en nuestro taller de Envigado. Envíos a toda Colombia. |
| /como-trabajamos | muebles a la medida Medellín | muebles por encargo, muebles personalizados | Muebles a la medida: así trabajamos · El Remanso | Muebles a la medida, tejidos sin prisa | Así hacemos tu mueble: asesoría sin costo, selección de fibra, tejido a mano a tu medida, acabado y entrega en toda Colombia. Tiempos según tu pedido. |
| /contacto | mueblería Las Palmas Envigado | mueblería en Envigado, cómo llegar | Contacto y taller en Las Palmas · El Remanso | Visítanos o escríbenos | Taller en el km 17 vía Las Palmas, Envigado. Atendemos todos los días de 8 a. m. a 6 p. m. Escríbenos por WhatsApp al +57 310 459 9629. |
| /enlaces | (no se posiciona; noindex) | — | El Remanso · Muebles tejidos a mano | El Remanso | Muebles tejidos a mano, hechos a tu medida. Cotiza por WhatsApp, mira el catálogo o visita el taller en Envigado. |

---

## 8. SEO técnico

| Prioridad | Requisito |
| --- | --- |
| Alta | El generador produce todo el sitio como HTML fijo desde el panel. Las páginas no leen Firestore al cargar; JavaScript solo para lo interactivo (galería, selector de material, WhatsApp, formulario «Me interesa», filtros, compartir, medición). |
| Alta | Panel `admin.html`: campos para definición, marca de Línea Insignia, materiales posibles, texto alternativo de cada foto y, si se puede, title y meta description propios. |
| Alta | `sitemap.xml` con todas las URLs indexables (sin /enlaces ni páginas de redirección), actualizado en cada publicación; `robots.txt` que lo declare. |
| Alta | `canonical` en cada página. |
| Alta | Datos estructurados JSON-LD: `FurnitureStore` en todo el sitio con nombre, dirección, `geo` (6.1443901, -75.5252976), `hasMap`, teléfono, horario (todos los días 08:00–18:00), URL, logo e Instagram en `sameAs`; `BreadcrumbList` donde haya migas; `ItemList` en categorías y /exterior. Sin `Product` con `offers`, porque no hay precios. |
| Alta | Indexación: al buscar el dominio, el sitio no apareció entre los primeros resultados. Revisa en el código que no haya `noindex` ni bloqueos en `robots.txt` fuera de /enlaces, y repórtalo. |
| Media | Imágenes WebP comprimidas, `srcset`, carga diferida debajo de la primera pantalla, `width` y `height` declarados, `alt` descriptivo ("Cama Nido Remanso tejida en rattán"). |
| Media | Imagen Open Graph de 1200 × 630 propia por página (hoy todas usan la misma) y `og:title` y `og:description` propios. |
| Media | Core Web Vitals en verde en celular (PageSpeed Insights). |
| Media | Página 404 con acceso a colecciones y WhatsApp. |
| Media | Accesibilidad: contraste AA, botones de 44 px como mínimo, navegación con teclado, `lang="es"`. |
| Baja | Sin enlaces rotos ni cadenas de redirecciones. |

---

## 9. Medición y anuncios

### 9.1 Eventos

| Herramienta | Evento | Cuándo | Parámetros |
| --- | --- | --- | --- |
| GA4 | `clic_whatsapp` (conserva el nombre: Google Ads ya lo usa como conversión) | Clic en cualquier botón de WhatsApp | `pagina`, `pieza`, `material` |
| GA4 | `formulario_enviado` | Envío de «Me interesa» o del formulario de contacto | `pagina`, `formulario` |
| GA4 | `clic_instagram` | Clic en cualquier enlace a Instagram | `pagina` |
| GA4 | `clic_como_llegar` | Clic en Google Maps o Waze | `destino` (google_maps o waze), `pagina` |
| Google Ads | Conversiones importadas de GA4 | — | — |
| Pixel de Meta | `Contact`, `Lead`, `FindLocation` | Mismos disparadores | Pendiente hasta crear la página de Facebook y tener el código del píxel; el aviso de cookies se implementa junto con el píxel |

- Los anuncios de Google se reconocen por el parámetro `gclid`. Se guarda durante toda la visita (no solo en la página de llegada) para que el "(vi su anuncio)" no se pierda si la persona navega antes de escribir.
- Se respetan los parámetros UTM de la bio de Instagram y de futuras campañas.

### 9.2 Mensajes de WhatsApp prellenados (patrón; genera el de cada página)

| Página | Mensaje |
| --- | --- |
| Inicio, Cómo trabajamos, Contacto | Hola El Remanso, les escribo desde la página web. Me gustaría contarles una idea para un mueble. |
| Categoría y /exterior | Hola El Remanso, les escribo desde la página de [Categoría o Muebles para exterior]. |
| Pieza | Hola El Remanso, les escribo desde la página web. Me interesa la pieza [Nombre completo] en [material elegido]. |
| Línea Remanso | Hola El Remanso, les escribo desde la página web. Me interesa una pieza de la Línea Remanso. |
| /enlaces | Hola El Remanso, les escribo desde Instagram. Quiero cotizar un mueble. |
| Visita con `gclid` | Al final del mensaje: "(vi su anuncio)" |

### 9.3 Páginas de destino

Las categorías y /exterior son las páginas de destino de los anuncios; no se crean páginas aparte. Cargan rápido en celular, el WhatsApp se ve sin hacer scroll y el contenido coincide con el anuncio.

---

## 10. Fuera del código (lista para el dueño en el reporte final)

- Verificar el dominio en Google Search Console, enviar el sitemap y revisar la indexación.
- En GA4, crear antes de publicar las definiciones personalizadas pagina, pieza, material, destino y formulario, para que los informes muestren los datos desde el primer día.
- Revisar el Perfil de Empresa de Google: medallón, categoría, dirección km 17, horario, WhatsApp, web y fotos reales. Obtener el enlace corto de reseñas para /enlaces, Contacto y la postventa por WhatsApp.
- Revisar el lugar en Waze: pin, nombre y horario iguales a Google.
- Nombre del lugar: en Maps y Waze figura como «Mueblería El Remanso» y el manual pide «Mueblería Artesanal El Remanso». Decidir si se ajusta; en Google puede pedir nueva verificación.
- Actualizar en WhatsApp Business el mensaje de bienvenida y las respuestas rápidas que enlazan a /catalogo.
- Crear la página de Facebook, vincularla a Instagram y obtener el código del píxel.
- Actualizar el Manual de marca, el Manual de canales y la Nomenclatura con la asesoría sin costo (en lugar de la visita para medir), el tiempo de fabricación según la cantidad de piezas, la categoría "Mesas, Sillas y Mecedoras", las piezas nuevas y el nombre nuevo del comedor.

---

## 11. Pendientes conocidos (no inventar)

- Nombre nuevo del Comedor Mirador.
- Si la Cama Ensenada es una pieza distinta.
- Definiciones de las piezas del panel que no la tengan.
- Fotos reales: piezas, taller, entrada del taller, cada paso del oficio, texturas de material e Instagram.
- Instalación y peso que soportan las camas nido y columpios.
- Cuidados de cada material.
- Medidas de referencia (si se quieren mostrar).
- Enlace de reseñas del Perfil de Empresa de Google.
- Código del píxel de Meta.
- Testimonios reales autorizados (para /proyectos).

---

## 12. Fases y entrega

1. **Plan:** aprobado (sección 13).
2. **Estructura y plantillas:** encabezado, pie, navegación y plantillas de inicio, colecciones, categoría, /exterior, pieza, materiales, Línea Remanso, Cómo trabajamos, contacto, /enlaces y ayuda legal.
3. **Contenido:** reorganización del panel (sección 4.1) y generación de todas las páginas desde el catálogo.
4. **SEO técnico y medición:** secciones 8 y 9.
5. **Verificación:** recorrido en celular y escritorio, PageSpeed, Prueba de resultados enriquecidos de Google, cada botón de WhatsApp, cada evento en GA4 (DebugView) y cada redirección.

Al final de cada fase: páginas creadas o cambiadas, pendientes encontrados, contradicciones entre el sitio y el manual, y cómo revisarlo. Todo en la rama aparte; se publica solo con aprobación.

### Lista de aceptación final

- [ ] En todas las grillas las fotos tienen el mismo tamaño, las tarjetas de cada fila la misma altura y nombres y botones quedan alineados.
- [ ] Ninguna página muestra precios, "con cariño", verde de WhatsApp, emojis en distintivos ni imágenes que parezcan de IA.
- [ ] El medallón oficial aparece una vez por página, sin alteraciones, y es el favicon.
- [ ] Todas las piezas publicadas tienen su página con nombre, definición y texto fijo textuales.
- [ ] Ningún nombre se repite entre categorías (salvo Remanso) y la categoría se llama "Mesas, Sillas y Mecedoras" en todo el sitio.
- [ ] Las piezas Remanso están dentro de su categoría con la etiqueta "Línea Insignia".
- [ ] Cada página tiene title, meta description, H1 y canonical únicos.
- [ ] Las páginas llegan completas sin JavaScript (se ve en "ver código fuente").
- [ ] Cada botón de WhatsApp abre el mensaje correcto y registra `clic_whatsapp`.
- [ ] Google Maps y Waze aparecen en el pie, el inicio, Contacto y /enlaces, abren el taller correcto y registran `clic_como_llegar`.
- [ ] /enlaces tiene la marca nueva, `noindex`, UTM en sus enlaces internos y apunta a /colecciones.
- [ ] /exterior conserva su dirección y funciona con la plantilla nueva.
- [ ] La dirección dice km 17 en todo el sitio.
- [ ] El inicio se lee en unos 5 o 6 pantallazos en portátil y funciona bien en celular.
- [ ] Las redirecciones llevan a la página correcta.

---

## 13. Respuesta al plan de la Fase 1 (resumen de lo aprobado)

| Punto del plan | Decisión |
| --- | --- |
| Tecnología | Aprobado: GitHub Pages + Firebase + panel; el generador produce todo el sitio en HTML fijo. |
| Redirecciones | Aprobado: páginas de redirección por ahora; Cloudflare después. |
| Catálogo | Del panel (47 piezas), con los ajustes de la sección 4.1. Sala Mirador conserva el nombre; Comedor Mirador cambia. |
| Categoría de sillas | "Mesas, Sillas y Mecedoras", incluye mesas. Dirección /mesas-sillas-y-mecedoras. |
| /exterior | Se conserva como página de muebles para exterior (sección 6.4). |
| Instagram, filtros, compartir | Se conservan: Instagram como fila liviana de fotos; filtros y compartir en colecciones y piezas. |
| Formato de fotos | 3:2 completas en la web; 4:5 solo en Instagram. |
| Fotos que parecen de IA | Se reemplazan por reales; la portada usa la mejor foto real disponible; lo demás se oculta hasta tener foto. |
| Medición | `clic_whatsapp` conserva el nombre; `gclid` guardado toda la visita; píxel y aviso de cookies pendientes. |
| /proyectos y /guias | No se crean todavía. |
| Agregado al plan | Ubicación (sección 5.5), /enlaces (sección 6.10), campos nuevos del panel, revisión de indexación en el código y páginas sin lectura de Firestore al cargar. |

---

## 14. Revisión de la Fase 2

| Punto | Decisión |
| --- | --- |
| Orden visual de las fotos | Corregir antes de la Fase 3, según la sección 2.4: marco fijo 3:2 con `object-fit: cover`, punto de enfoque por foto, tarjetas de igual altura, etiquetas que reservan su espacio, botones al pie, última fila alineada a la izquierda, 5 colecciones en una fila en computador y borde dorado igual en todas. La foto completa solo en el visor ampliado. |
| Garantía | 4 años. Actualizar /ayuda-legal y cualquier otro texto que diga 1 año. |
| Medios de pago | Efectivo o transferencia, con anticipo acordado. Actualizar las preguntas frecuentes de /ayuda-legal. |
| Fotos de textura | Son reales; se conservan. |
| Botón de WhatsApp en el menú de computador | Se conserva. |
| Pendientes de la Fase 2 | De acuerdo con dejarlos para la Fase 3: "materiales posibles" en el panel, reorganización del catálogo, pestaña "Páginas" del panel. Las secciones sin foto real siguen solo con texto. |
| Proceso automático de GitHub | Se cambia al generador nuevo en la Fase 4, antes de publicar. |
| Franja de Instagram | Se quita la fila de fotos y la extracción automática; se reemplaza por una franja de texto con botón (sección 6.1) y un enlace en Cómo trabajamos. Evento `clic_instagram`. Opcional a futuro: campo "reel de esta pieza" en el panel. |
| Botón de WhatsApp | Flotante en todas las páginas, en celular y computador (excepto /enlaces), con el ícono oficial de WhatsApp en negro sobre dorado en todos los botones (sección 5.4). |
| Primera pantalla del inicio | Debe sentirse cálida y editorial: foto de portada con ambiente (campo propio en el panel, puede ser 4:5), H1 de 52 a 56 px en 2 líneas, contenedor de 1200 px, degradado suave marfil a arena y encabezado fijo con línea sutil (sección 6.1). |
| Asesoría sin costo | En todo el sitio dice "Te asesoramos sin costo". Se quita toda mención a la visita para medir (franja de confianza, cierres, fichas, preguntas frecuentes, Cómo trabajamos, Contacto y meta descriptions). |
| "Nuestro catálogo" en el inicio | Rediseño de la sección: foto propia por colección (sin repetir las de Línea Insignia), tarjetas 4:5, nombre con dos líneas reservadas, frase de uso en lugar del número de piezas, encabezado a la izquierda y carrusel en celular (sección 6.1). |
| Tiempo de fabricación | "20 a 25 días" es por pieza. En todo el sitio se acompaña de "según tu pedido" o "en pedidos de varias piezas, según la cantidad", y el tiempo exacto se confirma en la cotización (secciones 3, 6.1, 6.3, 6.5, 6.8 y 7). |
| Franja de confianza | Sin las líneas doradas horizontales: íconos de línea en círculo, textos centrados y redactados de nuevo; la frase del remanso pasa solo a Cómo trabajamos (sección 6.1). |
| Garantía (frase legal) | Confirmada: "cuatro (4) años en todas las piezas, contado desde la entrega". |
| Etiqueta "Nuevo" de Sala Mirador y Sala Sombra | Confirmada: son piezas nuevas; la etiqueta se queda (se quita sola según la regla actual). |

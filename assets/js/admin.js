// El Remanso — Panel de administración (categorías y productos).
// Todo lo que se guarda aquí lo lee el sitio público desde Firestore
// (ver assets/js/catalog-render.js). Requiere iniciar sesión.

const MATERIALS = [
  { value: '', label: '(sin material)' },
  { value: 'mimbre', label: 'Mimbre' },
  { value: 'yare', label: 'Yaré' },
  { value: 'rattan', label: 'Rattán' },
  { value: 'calceta', label: 'Calceta de plátano' },
  { value: 'sintetico', label: 'Sintético' },
  { value: 'piola', label: 'Piola náutica' },
  { value: 'madera', label: 'Madera (mesas)' }
];

// Catálogo inicial: se usa una sola vez con el botón "Importar catálogo inicial"
// (solo aparece si la colección de productos está vacía).
const SEED_CATEGORIES = [
  { id: 'remanso', label: 'Remanso', teaser: '', flagship: true, order: 0, active: true },
  { id: 'sofas', label: 'Sofás', teaser: 'Para las tardes en familia.', flagship: false, order: 1, active: true },
  { id: 'sillas', label: 'Sillas y mecedoras', teaser: 'Para la mesa y para arrullar.', flagship: false, order: 2, active: true },
  { id: 'mesas', label: 'Mesas', teaser: 'El punto de encuentro de la casa.', flagship: false, order: 3, active: true },
  { id: 'columpios', label: 'Columpios', teaser: 'Para el jardín y para adentro.', flagship: false, order: 4, active: true },
  { id: 'accesorios', label: 'Accesorios y espejos', teaser: 'Los detalles que visten un hogar.', flagship: false, order: 5, active: true }
];

const SEED_PRODUCTS = [
  { id: 'seed-r1', categoryId: 'remanso', name: 'Poltrona Remanso', story: 'Remanso: el nombre de nuestro taller, y el de esta mecedora insignia tejida a mano.', material: 'rattan', order: 0, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-r2', categoryId: 'remanso', name: 'Set Remanso', story: 'El mismo nombre, ahora en sofá, poltronas y mesa de centro: nuestra combinación más querida.', material: 'rattan', order: 1, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-r3', categoryId: 'remanso', name: 'Columpio Nido Remanso', story: 'Nuestra pieza más pedida lleva, con orgullo, el nombre de la casa.', material: 'sintetico', order: 2, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-a1', categoryId: 'sofas', name: 'Sofá Yaguará 2 puestos', story: 'Yaguará: como el felino que camina con calma por nuestros montes.', material: 'rattan', order: 0, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-a2', categoryId: 'sofas', name: 'Sofá Yaguará 3 puestos', story: 'Yaguará: como el felino que camina con calma por nuestros montes.', material: 'rattan', order: 1, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-a3', categoryId: 'sofas', name: 'Set de sala Manso', story: 'Manso: sinónimo de calma — la misma raíz de nuestro propio nombre.', material: 'yare', order: 2, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-t1', categoryId: 'sillas', name: 'Mecedora de cuarto Nana', story: 'Nana: como le decimos a quien nos arrulla desde siempre.', material: 'mimbre', order: 0, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-t2', categoryId: 'sillas', name: 'Silla trenzada Cauca', story: 'Cauca: el río que ha visto tejer a varias generaciones.', material: 'mimbre', order: 1, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-t3', categoryId: 'sillas', name: 'Banca tejida Cariño', story: 'Porque así se teje cada pieza: con cariño.', material: 'yare', order: 2, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-t4', categoryId: 'sillas', name: 'Silla de bar Remolino', story: 'Remolino: como se siente una buena conversación en la barra.', material: 'rattan', order: 3, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-s1', categoryId: 'mesas', name: 'Juego de comedor Orilla', story: 'Orilla: el borde donde el río se detiene, como se detiene esta mesa.', material: 'rattan', order: 0, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-s2', categoryId: 'mesas', name: 'Mesa auxiliar Junco', story: 'Junco: la fibra que crece junto al agua tranquila.', material: 'mimbre', order: 1, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-s3', categoryId: 'mesas', name: 'Mesa de centro Raíz', story: 'Raíz: lo que sostiene, igual que el centro de una casa.', material: 'rattan', order: 2, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-v1', categoryId: 'columpios', name: 'Columpio de jardín Cauca', story: 'Cauca: el río que ha visto tejer a varias generaciones.', material: 'sintetico', order: 0, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-v2', categoryId: 'columpios', name: 'Columpio infantil Retoño', story: 'Retoño: como llamamos a los brotes nuevos de la familia.', material: 'mimbre', order: 1, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-e1', categoryId: 'accesorios', name: 'Espejo tejido Aura', story: 'Aura: ese brillo que rodea lo hecho con amor.', material: 'mimbre', order: 0, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-e2', categoryId: 'accesorios', name: 'Lámpara colgante Junco', story: 'Junco: la fibra que crece junto al agua tranquila.', material: 'yare', order: 1, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-e3', categoryId: 'accesorios', name: 'Matera tejida Raíz', story: 'Raíz: para las plantas que llevan años en la familia.', material: 'rattan', order: 2, active: true, soldOut: false, featured: false, isNew: false },
  { id: 'seed-e4', categoryId: 'accesorios', name: 'Cojín para mascotas Compañía', story: 'Compañía: porque las mascotas también son familia.', material: 'mimbre', order: 3, active: true, soldOut: false, featured: false, isNew: false }
];

let categories = [];
let products = [];
let invites = [];
let editingCategoryId = null; // null = creando una nueva
let editingProductId = null;
let subiendoFoto = false;   // bloquea Guardar mientras una foto se esta subiendo
let fallóLaSubida = false;  // para avisar si se guarda sin la foto que se intento subir
let currentUserRole = null; // 'admin' | 'colaborador'
let comments = [];
let catIdTouched = false;   // si tocan el identificador a mano, deja de seguir al nombre
let commentsError = null;
let fotosProducto = [];   // galeria de la pieza que se esta editando; la primera es la portada
// Punto de enfoque de cada foto (url -> arriba/abajo/izquierda/derecha/centro).
// Las grillas del sitio muestran todas las fotos en el mismo marco 3:2; esto
// dice que parte de la foto se conserva al recortar. Sin valor, el sitio usa
// el recorte automatico de Cloudinary, que busca el mueble solo.
let enfoquesProducto = {};
// Texto alternativo de cada foto (url -> texto). Vacio: el sitio usa
// "[nombre] tejida en [material]".
let altProducto = {};

function esc(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function slugify(str) {
  return String(str || '')
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function materialLabel(value) {
  const m = MATERIALS.find(x => x.value === value);
  return m ? m.label : '';
}

// ---------------- Categorías ----------------

// Foto de coleccion (brief 6.1): una foto de las piezas de la categoria,
// distinta de la de su pieza Remanso. Vacia: la sugerida del sitio.
let fotoColeccionSel = { url: '', enfoque: '' };

function renderFotoColeccion() {
  const prev = document.getElementById('catFotoPreview');
  if (!prev) return;
  const g = { centro: 'center', arriba: 'north', abajo: 'south', izquierda: 'west', derecha: 'east' }[fotoColeccionSel.enfoque] || 'auto';
  const u = fotoColeccionSel.url;
  prev.innerHTML = u
    ? `<img src="${esc(u.includes('/upload/') ? u.replace('/upload/', `/upload/e_trim:12/c_fill,ar_4:5,g_${g},w_300,f_auto,q_auto/`) : u)}" alt="" style="width:150px;aspect-ratio:4/5;object-fit:cover;border-radius:12px;display:block;">`
    : '<p class="form-note" style="margin:0;max-width:150px;">Sin elegir: se usa la sugerida.</p>';
  document.getElementById('catFotoEnfoque').value = fotoColeccionSel.enfoque;
  const id = editingCategoryId;
  const piezas = id ? products.filter(p => p.categoryId === id || (p.categoryIds || []).includes(id)) : [];
  const fotos = [];
  piezas.forEach(p => galeriaDe(p).forEach((f, i) => fotos.push({ u: f, n: p.name + (i ? ` (${i + 1})` : ''), remanso: /Remanso/.test(p.name || '') })));
  document.getElementById('catFotoOpciones').innerHTML = fotos.length
    ? fotos.map(f => `<button type="button" class="portada-opcion${f.u === u ? ' elegida' : ''}" data-cat-foto="${esc(f.u)}" title="${esc(f.n)}"><img src="${esc(miniatura(f.u))}" alt="" loading="lazy"><span>${esc(f.n)}${f.remanso ? ' · Remanso (mejor no)' : ''}</span></button>`).join('')
    : '<p class="form-note" style="margin:0;">Guarda la categoría y agrégale piezas con foto para elegir aquí.</p>';
}

function renderCategoryForm() {
  catIdTouched = false;
  const editing = categories.find(c => c.id === editingCategoryId);
  const form = document.getElementById('categoryForm');
  form.querySelector('#cat-id').value = editing ? editing.id : '';
  form.querySelector('#cat-id').disabled = false;   // editable: renombrar tambien cambia la URL
  form.querySelector('#cat-label').value = editing ? editing.label : '';
  form.querySelector('#cat-teaser').value = editing ? (editing.teaser || '') : '';
  form.querySelector('#cat-flagship').checked = editing ? !!editing.flagship : false;
  form.querySelector('#cat-show-catalog').checked = editing ? editing.showInCatalog !== false : true;
  form.querySelector('#cat-order').value = editing ? (editing.order ?? categories.length) : categories.length;
  fotoColeccionSel = { url: editing ? (editing.fotoColeccion || '') : '', enfoque: editing ? (editing.fotoColeccionEnfoque || '') : '' };
  renderFotoColeccion();
  document.getElementById('categoryFormTitle').textContent = editing ? `Editar categoría: ${editing.label}` : 'Agregar categoría';
  document.getElementById('categoryCancelBtn').style.display = editing ? '' : 'none';
  revisarDireccionCategoria();
}

// Si el identificador no corresponde al nombre, se avisa y se ofrece
// corregirlo. No se hace solo: cambiar una URL rompe los enlaces que ya
// circulan, y esa decision es de quien administra.
function revisarDireccionCategoria() {
  const caja = document.getElementById('catIdMismatch');
  const texto = document.getElementById('catIdMismatchText');
  const label = document.getElementById('cat-label').value.trim();
  const idActual = document.getElementById('cat-id').value.trim();
  const esperado = slugify(label);

  if (!editingCategoryId || !label || !esperado || esperado === idActual) {
    caja.style.display = 'none';
    return;
  }
  const afectados = products.filter(p => p.categoryId === editingCategoryId).length;
  texto.innerHTML =
    `La dirección de esta categoría no corresponde a su nombre:<br>` +
    `hoy es <code>#${esc(idActual)}</code> y por el nombre debería ser <code>#${esc(esperado)}</code>.` +
    (afectados ? `<br>Al corregirla se moverán ${afectados} producto(s).` : '');
  caja.style.display = '';
}

function renderCategoryList() {
  const list = document.getElementById('categoryList');
  if (!categories.length) {
    list.innerHTML = '<p class="admin-empty">Todavía no hay categorías.</p>';
    return;
  }
  list.innerHTML = categories.map(c => {
    const count = products.filter(p => p.categoryId === c.id).length;
    const adicionales = products.filter(p => p.categoryId !== c.id && (p.categoryIds || []).includes(c.id)).length;
    const isHidden = c.active === false;
    const soloPaginas = c.showInCatalog === false;
    return `
      <div class="admin-row">
        <div class="info">
          <strong>${esc(c.label)} ${c.flagship ? '<span class="tag-pill">Línea insignia</span>' : ''} ${isHidden ? '<span class="tag-pill">Oculta</span>' : ''} ${soloPaginas ? '<span class="tag-pill">Solo páginas</span>' : ''}</strong>
          <span>ID: ${esc(c.id)} · orden ${c.order ?? 0} · ${count} producto(s)${adicionales ? ` · ${adicionales} más como categoría adicional` : ''}</span>
        </div>
        <div class="actions">
          <button class="btn btn-outline btn-sm" data-edit-cat="${esc(c.id)}" type="button">Editar</button>
          <button class="btn btn-outline btn-sm" data-toggle-active-cat="${esc(c.id)}" type="button">${isHidden ? 'Mostrar' : 'Ocultar'}</button>
          <button class="btn btn-light btn-sm" data-delete-cat="${esc(c.id)}" type="button">Eliminar</button>
        </div>
      </div>`;
  }).join('');
}

async function toggleCategoryActive(id) {
  const cat = categories.find(c => c.id === id);
  if (!cat) return;
  try {
    await window.ErFirebase.saveCategory(id, { active: cat.active === false });
    await loadData();
  } catch (err) {
    alert('No se pudo actualizar: ' + err.message);
  }
}

async function saveCategoryFromForm(e) {
  e.preventDefault();
  const form = e.target;
  const idInput = form.querySelector('#cat-id').value.trim();
  const label = form.querySelector('#cat-label').value.trim();
  if (!label) { alert('El nombre de la categoría es obligatorio.'); return; }

  const existing = categories.find(c => c.id === editingCategoryId);

  // De donde sale el identificador (y por tanto la URL):
  //  - categoria nueva            -> del identificador escrito, o del nombre
  //  - lo editaron a mano         -> se respeta tal cual
  //  - cambio el nombre           -> la URL sigue al nombre nuevo
  //  - el nombre quedo igual      -> la URL no se toca
  // Lo ultimo importa: hay categorias cuyo id no coincide con su nombre a
  // proposito (accesorios / "Accesorios y espejos"), y editar cualquier otro
  // campo no deberia proponer un renombrado.
  let id;
  if (!editingCategoryId || catIdTouched) {
    id = slugify(idInput || label);
  } else if (existing && existing.label !== label) {
    id = slugify(label);
  } else {
    id = editingCategoryId;
  }
  if (!id) { alert('No se pudo generar un identificador válido para la categoría.'); return; }
  const data = {
    label,
    teaser: form.querySelector('#cat-teaser').value.trim(),
    flagship: form.querySelector('#cat-flagship').checked,
    showInCatalog: form.querySelector('#cat-show-catalog').checked,
    order: Number(form.querySelector('#cat-order').value) || 0,
    active: existing ? existing.active !== false : true,
    fotoColeccion: fotoColeccionSel.url,
    fotoColeccionEnfoque: fotoColeccionSel.enfoque
  };

  try {
    // Si al editar cambio el identificador, la direccion del catalogo tambien
    // cambia — y hay que llevarse los productos a la nueva.
    if (editingCategoryId && id !== editingCategoryId) {
      const afectados = products.filter(p => p.categoryId === editingCategoryId).length;
      const ok = confirm(
        `La dirección de esta categoría va a cambiar:

` +
        `  /catalogo#${editingCategoryId}
  →  /catalogo#${id}

` +
        (afectados ? `Se moverán ${afectados} producto(s) a la nueva dirección.
` : '') +
        `Los enlaces antiguos a #${editingCategoryId} dejarán de funcionar.

¿Continuar?`
      );
      if (!ok) return;
      await window.ErFirebase.renameCategory(editingCategoryId, id, data);
    } else {
      await window.ErFirebase.saveCategory(id, data);
    }
    editingCategoryId = null;
    await loadData();
    form.reset();
    renderCategoryForm();
  } catch (err) {
    alert('No se pudo guardar la categoría: ' + err.message);
  }
}

async function deleteCategoryById(id) {
  const count = products.filter(p => p.categoryId === id).length;
  if (count > 0) {
    alert(`No puedes eliminar esta categoría todavía: tiene ${count} producto(s). Muévelos a otra categoría o elimínalos primero.`);
    return;
  }
  const paginas = window.ErPaginasAdmin ? window.ErPaginasAdmin.paginasQueUsan(id) : [];
  if (paginas.length) {
    alert(`No puedes eliminar esta categoría: la usa la página ${paginas.map(p => '/' + p.slug).join(', ')}. Cámbiale la categoría a esa página primero (pestaña Páginas).`);
    return;
  }
  if (!confirm('¿Eliminar esta categoría? Esta acción no se puede deshacer.')) return;
  try {
    await window.ErFirebase.deleteCategory(id);
    await loadData();
  } catch (err) {
    alert('No se pudo eliminar: ' + err.message);
  }
}

// ---------------- Productos ----------------

function categoryOptionsHtml(selectedId) {
  return categories.map(c => `<option value="${esc(c.id)}" ${c.id === selectedId ? 'selected' : ''}>${esc(c.label)}</option>`).join('');
}

function materialOptionsHtml(selected) {
  return MATERIALS.map(m => `<option value="${esc(m.value)}" ${m.value === selected ? 'selected' : ''}>${esc(m.label)}</option>`).join('');
}

// Una pieza vive en su categoria principal (su seccion de /catalogo) y puede
// aparecer ademas en otras paginas de categoria: un juego de exterior es
// "Salas" en el catalogo y tambien sale en /exterior.
const CATEGORIA_EXTERIOR = 'exterior';
const MATERIALES_INTEMPERIE = ['sintetico', 'piola'];

function categoriasAdicionalesMarcadas() {
  return Array.from(document.querySelectorAll('#prod-extra-categories input:checked')).map(i => i.value);
}

function renderCategoriasAdicionales(seleccionadas) {
  const principal = document.getElementById('prod-category').value;
  const cont = document.getElementById('prod-extra-categories');
  const otras = categories.filter(c => c.id !== principal);
  cont.innerHTML = otras.length
    ? otras.map(c => `<label><input type="checkbox" value="${esc(c.id)}" ${seleccionadas.includes(c.id) ? 'checked' : ''}> ${esc(c.label)}</label>`).join('')
    : '<span class="form-note" style="margin:0;">No hay otras categorías.</span>';
  revisarExterior();
}

// Exterior solo admite lo que aguanta sol y lluvia. Se avisa, no se impide:
// quien administra puede saber algo que el sistema no (una pieza mixta).
function revisarExterior() {
  const aviso = document.getElementById('prodExteriorWarning');
  if (!aviso) return '';
  const material = document.getElementById('prod-material').value;
  const enExterior = document.getElementById('prod-category').value === CATEGORIA_EXTERIOR ||
    categoriasAdicionalesMarcadas().includes(CATEGORIA_EXTERIOR);
  aviso.textContent = enExterior && !MATERIALES_INTEMPERIE.includes(material)
    ? 'Exterior solo admite piezas en sintético o piola náutica: las fibras naturales se dañan a la intemperie. Revisa el material.'
    : '';
  return aviso.textContent;
}

// "Nuevo" se quita solo a los DIAS_NUEVO dias: isNew guarda la fecha en
// que se marco (o false). Misma regla que assets/js/catalog-render.js y
// assets/js/paginas.mjs. Las marcadas antes (isNew: true) cuentan desde
// NUEVO_DESDE_ANTES.
const DIAS_NUEVO = 15;
const NUEVO_DESDE_ANTES = '2026-11-12T00:00:00-05:00';
function nuevaDesde(p) {
  if (!p || !p.isNew) return null;
  const desde = Date.parse(p.isNew === true ? NUEVO_DESDE_ANTES : p.isNew);
  return isNaN(desde) ? null : desde;
}
function esNueva(p) {
  const desde = nuevaDesde(p);
  return desde !== null && Date.now() - desde < DIAS_NUEVO * 86400000;
}
function nuevaHasta(p) {
  const desde = nuevaDesde(p);
  return desde === null ? '' : new Date(desde + DIAS_NUEVO * 86400000).toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
}
// Al guardar: si ya estaba como nueva, se conserva su fecha (guardar otra
// vez no reinicia los 15 dias); si se acaba de marcar, cuenta desde hoy.
function valorNuevo(marcada, existente) {
  if (!marcada) return false;
  return esNueva(existente) ? existente.isNew : new Date().toISOString();
}

// Linea Insignia: el campo nuevo, o (antes de reorganizar el catalogo) el
// nombre que termina en "Remanso". Misma regla que tools/sitio/datos.mjs.
function esInsignia(p) {
  if (!p) return false;
  if (typeof p.insignia === 'boolean') return p.insignia;
  return /\bRemanso(\s*·\s*L[ií]nea Insignia)?\s*$/i.test(p.name || '');
}

function renderMaterialesPosibles(marcados) {
  document.getElementById('prod-materiales').innerHTML = MATERIALS.filter(m => m.value)
    .map(m => `<label><input type="checkbox" value="${esc(m.value)}" ${marcados.includes(m.value) ? 'checked' : ''}> ${esc(m.label)}</label>`).join('');
}
function materialesMarcados() {
  return Array.from(document.querySelectorAll('#prod-materiales input:checked')).map(i => i.value);
}

// Contadores de Google: el titulo hasta 60 caracteres y la descripcion entre
// 140 y 160. Fuera de eso el sitio usa los automaticos (tools/sitio).
const SEO_TITULO_MAX = 60, SEO_DESC_MIN = 140, SEO_DESC_MAX = 160;
function seoTituloValido(t) { return t.length > 0 && t.length <= SEO_TITULO_MAX; }
function seoDescValida(t) { return t.length >= SEO_DESC_MIN && t.length <= SEO_DESC_MAX; }
function actualizarContadoresSeo() {
  // Espanol ('') y version en ingles ('-en') usan las mismas reglas.
  for (const sufijo of ['', '-en']) {
  const t = document.getElementById(`prod-seo-title${sufijo}`).value.trim();
  const dsc = document.getElementById(`prod-seo-desc${sufijo}`).value.trim();
  const ct = document.getElementById(`prod-seo-title${sufijo}-cuenta`);
  const cd = document.getElementById(`prod-seo-desc${sufijo}-cuenta`);
  ct.textContent = t ? `${t.length}/${SEO_TITULO_MAX}${seoTituloValido(t) ? '' : ' · muy largo, se usará el automático'}` : 'automático';
  ct.style.color = t && !seoTituloValido(t) ? '#9A3B2A' : '';
  cd.textContent = dsc ? `${dsc.length} (${SEO_DESC_MIN}–${SEO_DESC_MAX})${seoDescValida(dsc) ? '' : ' · se usará la automática'}` : 'automática';
  cd.style.color = dsc && !seoDescValida(dsc) ? '#9A3B2A' : '';
  }
}

function renderProductForm() {
  const editing = products.find(p => p.id === editingProductId);
  const form = document.getElementById('productForm');
  form.querySelector('#prod-name').value = editing ? editing.name : '';
  form.querySelector('#prod-insignia').checked = esInsignia(editing);
  renderMaterialesPosibles(editing && Array.isArray(editing.materiales) ? editing.materiales : (editing && editing.material ? [editing.material] : []));
  form.querySelector('#prod-seo-title').value = editing ? (editing.seoTitle || '') : '';
  form.querySelector('#prod-seo-desc').value = editing ? (editing.seoDescription || '') : '';
  document.getElementById('prodSeoBlock').open = !!(editing && (editing.seoTitle || editing.seoDescription));
  actualizarContadoresSeo();
  form.querySelector('#prod-story').value = editing ? (editing.story || '') : '';
  // Version en ingles (si queda vacia, el sitio usa la traduccion automatica).
  form.querySelector('#prod-story-en').value = editing ? (editing.story_en || '') : '';
  form.querySelector('#prod-seo-title-en').value = editing ? (editing.seoTitle_en || '') : '';
  form.querySelector('#prod-seo-desc-en').value = editing ? (editing.seoDescription_en || '') : '';
  form.querySelector('#prod-en-revisado').checked = !!(editing && editing.en_revisado === true);
  document.getElementById('prod-en-estado').textContent = editing && editing.en_revisado === true
    ? '(revisada)'
    : '(si lo dejas vacío, se usa la traducción ya hecha; las piezas nuevas salen sin definición en inglés)';
  document.getElementById('prodEnBlock').open = false;
  actualizarContadoresSeo();
  form.querySelector('#prod-category').innerHTML = categoryOptionsHtml(editing ? editing.categoryId : (categories[0] && categories[0].id));
  form.querySelector('#prod-material').innerHTML = materialOptionsHtml(editing ? editing.material : '');
  renderCategoriasAdicionales(editing && Array.isArray(editing.categoryIds) ? editing.categoryIds : []);
  form.querySelector('#prod-order').value = editing ? (editing.order ?? 0) : 0;
  form.querySelector('#prod-soldout').checked = editing ? !!editing.soldOut : false;
  form.querySelector('#prod-featured').checked = editing ? !!editing.featured : false;
  form.querySelector('#prod-new').checked = editing ? esNueva(editing) : false;
  const notaNuevo = form.querySelector('#prod-new-hasta');
  if (notaNuevo) notaNuevo.textContent = editing && esNueva(editing) ? `(hasta el ${nuevaHasta(editing)})` : `(se quita solo a los ${DIAS_NUEVO} días)`;
  fotosProducto = editing ? galeriaDe(editing) : [];
  enfoquesProducto = editing && editing.fotoEnfoque ? { ...editing.fotoEnfoque } : {};
  altProducto = editing && editing.fotoAlt ? { ...editing.fotoAlt } : {};
  form.querySelector('#prod-image-path').value = '';
  renderGaleriaProducto();
  document.getElementById('uploadStatus').textContent = '';
  fallóLaSubida = false;

  document.getElementById('productFormTitle').textContent = editing ? `Editar producto: ${editing.name}` : 'Agregar producto';
  document.getElementById('productCancelBtn').style.display = editing ? '' : 'none';

  const isCollaborator = currentUserRole === 'colaborador';
  document.getElementById('productAdminFields').style.display = isCollaborator ? 'none' : '';
  document.getElementById('prodSeoBlock').style.display = isCollaborator ? 'none' : '';
  document.getElementById('collaboratorNotice').style.display = isCollaborator ? '' : 'none';
  // Un colaborador no puede crear productos nuevos, solo editar los existentes.
  document.getElementById('productFormCard').style.display = (isCollaborator && !editing) ? 'none' : '';
  form.querySelector('#prod-name').required = !isCollaborator;
}

function renderProductList() {
  const list = document.getElementById('productList');
  const filterValue = document.getElementById('productFilter').value;
  const filtered = filterValue
    ? products.filter(p => p.categoryId === filterValue || (p.categoryIds || []).includes(filterValue))
    : products;

  if (!filtered.length) {
    list.innerHTML = '<p class="admin-empty">No hay productos para mostrar.</p>';
    return;
  }

  list.innerHTML = filtered.map(p => {
    const cat = categories.find(c => c.id === p.categoryId);
    const tambien = (p.categoryIds || [])
      .filter(id => id !== p.categoryId)
      .map(id => (categories.find(c => c.id === id) || {}).label)
      .filter(Boolean);
    const thumb = p.imageUrl ? `<img src="${esc(p.imageUrl)}" alt="">` : '';
    const isHidden = p.active === false;
    const pills = [];
    const nFotos = galeriaDe(p).length;
    if (nFotos > 1) pills.push(`<span class="tag-pill">${nFotos} fotos</span>`);
    if (esInsignia(p)) pills.push('<span class="tag-pill">Línea Insignia</span>');
    if (p.featured) pills.push('<span class="tag-pill">Destacado</span>');
    if (esNueva(p)) pills.push(`<span class="tag-pill">Nuevo · hasta ${esc(nuevaHasta(p))}</span>`);
    if (p.soldOut) pills.push('<span class="tag-pill">Agotado</span>');
    if (isHidden) pills.push('<span class="tag-pill">Oculto</span>');
    return `
      <div class="admin-row">
        <div class="thumb">${thumb}</div>
        <div class="info">
          <strong>${esc(p.name)}</strong>
          <span>${esc(cat ? cat.label : '(sin categoría)')} ${p.material ? '· ' + esc(materialLabel(p.material)) : ''}${tambien.length ? ' · también en ' + esc(tambien.join(', ')) : ''}</span>
          <div class="pills">${pills.join('')}</div>
        </div>
        <div class="actions">
          <button class="btn btn-outline btn-sm" data-edit-prod="${esc(p.id)}" type="button">Editar</button>
          ${currentUserRole === 'admin' ? `<button class="btn btn-outline btn-sm" data-toggle-active-prod="${esc(p.id)}" type="button">${isHidden ? 'Mostrar' : 'Ocultar'}</button>` : ''}
          ${currentUserRole === 'colaborador' ? '' : `<button class="btn btn-light btn-sm" data-delete-prod="${esc(p.id)}" type="button">Eliminar</button>`}
        </div>
      </div>`;
  }).join('');
}

async function toggleProductActive(id) {
  const prod = products.find(p => p.id === id);
  if (!prod) return;
  try {
    await window.ErFirebase.saveProduct(id, { active: prod.active === false });
    await loadData();
  } catch (err) {
    alert('No se pudo actualizar: ' + err.message);
  }
}

async function saveProductFromForm(e) {
  e.preventDefault();
  const form = e.target;
  const name = form.querySelector('#prod-name').value.trim();
  const categoryId = form.querySelector('#prod-category').value;
  if (!name) { alert('El nombre del producto es obligatorio.'); return; }
  if (!categoryId) { alert('Primero crea al menos una categoría.'); return; }

  if (subiendoFoto) { alert('Espera a que termine de subir la foto antes de guardar.'); return; }

  if (fallóLaSubida && !fotosProducto.length) {
    if (!confirm('La ultima foto no se pudo subir, asi que este producto va a quedar sin imagen. ¿Guardar de todos modos?')) return;
  }

  if (currentUserRole !== 'colaborador' && revisarExterior()) {
    if (!confirm('Esta pieza va en Exterior pero su material no es sintético ni piola náutica, y las fibras naturales se dañan a la intemperie. ¿Guardar de todos modos?')) return;
  }

  const saveBtn = document.getElementById('productSaveBtn');
  saveBtn.disabled = true;
  saveBtn.textContent = 'Guardando...';

  try {
    const existing = products.find(p => p.id === editingProductId);
    // Un colaborador solo puede tocar imagen y promociones — las reglas de
    // seguridad de Firestore exigen esto también, esto es solo para la UI.
    // La primera foto es la portada y se sigue guardando en imageUrl. Asi el
    // resto del sitio -- inicio, datos para Google, piezas con una sola foto --
    // funciona exactamente igual que antes, sin migrar nada.
    const fotos = {
      imageUrl: fotosProducto[0] || '',
      images: fotosProducto.slice(1)
    };
    const data = currentUserRole === 'colaborador' ? {
      ...fotos,
      soldOut: form.querySelector('#prod-soldout').checked,
      featured: form.querySelector('#prod-featured').checked,
      isNew: valorNuevo(form.querySelector('#prod-new').checked, existing)
    } : {
      name,
      story: form.querySelector('#prod-story').value.trim(),
      categoryId,
      categoryIds: categoriasAdicionalesMarcadas().filter(id => id !== categoryId),
      material: form.querySelector('#prod-material').value,
      order: Number(form.querySelector('#prod-order').value) || 0,
      soldOut: form.querySelector('#prod-soldout').checked,
      featured: form.querySelector('#prod-featured').checked,
      isNew: valorNuevo(form.querySelector('#prod-new').checked, existing),
      active: existing ? existing.active !== false : true,
      fotoEnfoque: enfoquesGuardables(),
      fotoAlt: altGuardables(),
      insignia: form.querySelector('#prod-insignia').checked,
      materiales: materialesMarcados(),
      seoTitle: form.querySelector('#prod-seo-title').value.trim(),
      seoDescription: form.querySelector('#prod-seo-desc').value.trim(),
      story_en: form.querySelector('#prod-story-en').value.trim(),
      seoTitle_en: form.querySelector('#prod-seo-title-en').value.trim(),
      seoDescription_en: form.querySelector('#prod-seo-desc-en').value.trim(),
      en_revisado: form.querySelector('#prod-en-revisado').checked,
      ...fotos,
      imagePath: ''
    };

    await window.ErFirebase.saveProduct(editingProductId, data);

    editingProductId = null;
    await loadData();
    form.reset();
    renderProductForm();
  } catch (err) {
    alert('No se pudo guardar el producto: ' + err.message);
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = 'Guardar producto';
  }
}

async function deleteProductById(id) {
  const prod = products.find(p => p.id === id);
  if (!confirm(`¿Eliminar "${prod ? prod.name : ''}"? Esta acción no se puede deshacer.`)) return;
  try {
    await window.ErFirebase.deleteProduct(id);
    if (prod && prod.imagePath) await window.ErFirebase.deleteProductImage(prod.imagePath);
    await loadData();
  } catch (err) {
    alert('No se pudo eliminar: ' + err.message);
  }
}

// ---------------- Galeria de fotos de una pieza ----------------
// Una pieza puede tener varias fotos: distintos angulos, colores de cojineria
// o un detalle del tejido. La primera de la lista es la portada y es la que
// se guarda en imageUrl; las demas van en images. Esa separacion es a
// proposito: las piezas que solo tienen una foto siguen funcionando igual
// que siempre, sin tocarles nada.

const MAX_FOTOS = 10;

function galeriaDe(p) {
  const todas = [p.imageUrl, ...(Array.isArray(p.images) ? p.images : [])];
  const vistas = new Set();
  return todas
    .map(u => (u || '').trim())
    .filter(u => u && !vistas.has(u) && vistas.add(u));
}

// Miniatura liviana para el panel. Solo aplica a Cloudinary; una foto que vive
// en el repositorio se muestra tal cual.
function miniatura(url) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  // Sin recortar aqui: el marco 3:2 y el enfoque se ven igual que en el sitio.
  return url.replace('/upload/', '/upload/e_trim:12/w_400,c_limit,f_auto,q_auto/');
}

const ENFOQUES = [
  ['', 'Automático'], ['centro', 'Centro'], ['arriba', 'Arriba'], ['abajo', 'Abajo'], ['izquierda', 'Izquierda'], ['derecha', 'Derecha']
];
const POSICION = { centro: 'center', arriba: 'center top', abajo: 'center bottom', izquierda: 'left center', derecha: 'right center' };

// Solo se guardan los de las fotos que siguen en la pieza.
function enfoquesGuardables() {
  const o = {};
  fotosProducto.forEach(u => { if (enfoquesProducto[u]) o[u] = enfoquesProducto[u]; });
  return o;
}

function altGuardables() {
  const o = {};
  fotosProducto.forEach(u => { const t = (altProducto[u] || '').trim(); if (t) o[u] = t; });
  return o;
}

// Una fila por foto, en el orden de la galeria. Va aparte de las miniaturas
// para que escribir no choque con arrastrarlas.
function renderAltFotos() {
  const bloque = document.getElementById('prodAltBlock');
  if (!bloque) return;
  bloque.style.display = fotosProducto.length && currentUserRole !== 'colaborador' ? '' : 'none';
  document.getElementById('prodAltList').innerHTML = fotosProducto.map((url, i) => `
    <div class="alt-fila">
      <img src="${esc(miniatura(url))}" alt="">
      <input type="text" data-alt="${i}" maxlength="140" value="${esc(altProducto[url] || '')}" aria-label="Texto alternativo de la foto ${i + 1}" placeholder="Foto ${i + 1}${i === 0 ? ' (portada)' : ''}: ¿qué se ve?">
    </div>`).join('');
}

function renderGaleriaProducto() {
  const cont = document.getElementById('prodGallery');
  if (!cont) return;
  renderAltFotos();

  if (!fotosProducto.length) {
    cont.innerHTML = '<p class="foto-galeria-vacia">Esta pieza todavía no tiene fotos. El catálogo va a mostrar el aviso de “foto próximamente”.</p>';
    document.getElementById('imgWarning').textContent = '';
    return;
  }

  cont.innerHTML = fotosProducto.map((url, i) => `
    <figure class="foto-item" draggable="true" data-i="${i}" title="Arrastra para cambiar el orden">
      <img src="${esc(miniatura(url))}" alt="" style="aspect-ratio:3/2;object-fit:cover;object-position:${POSICION[enfoquesProducto[url]] || 'center'}">
      ${i === 0 ? '<span class="foto-portada">Portada</span>' : ''}
      <div class="foto-acciones">
        <button type="button" data-mover="-1" aria-label="Mover antes" ${i === 0 ? 'disabled' : ''}>◀</button>
        <button type="button" data-mover="1" aria-label="Mover después" ${i === fotosProducto.length - 1 ? 'disabled' : ''}>▶</button>
        <button type="button" data-quitar aria-label="Quitar esta foto">✕</button>
      </div>
      ${currentUserRole === 'colaborador' ? '' : `<label class="foto-enfoque">Enfoque
        <select data-enfoque aria-label="Punto de enfoque de la foto ${i + 1}">${ENFOQUES.map(([v, t]) => `<option value="${v}"${(enfoquesProducto[url] || '') === v ? ' selected' : ''}>${t}</option>`).join('')}</select>
      </label>`}
    </figure>`).join('');

  // Una ruta mal escrita es el error tipico cuando la foto vive en el
  // repositorio: aqui se ve de una en vez de descubrirlo en el sitio publico.
  cont.querySelectorAll('.foto-item img').forEach(img => {
    img.addEventListener('error', () => { img.closest('.foto-item').classList.add('falta'); });
  });

  avisarProporciones();
}

// El catalogo recorta a 3:2. Avisar antes de guardar evita descubrirlo cuando
// la foto ya esta publicada y se ve cortada.
function avisarProporciones() {
  const aviso = document.getElementById('imgWarning');
  if (!aviso) return;
  const revisadas = fotosProducto.slice();
  const malas = [];
  let pendientes = revisadas.length;
  if (!pendientes) { aviso.textContent = ''; return; }

  revisadas.forEach((url, i) => {
    const img = new Image();
    const listo = () => {
      if (img.naturalWidth) {
        const ratio = img.naturalWidth / img.naturalHeight;
        if (ratio < 1.42 || ratio > 1.58) {
          malas.push(`la ${i + 1}ª (${img.naturalWidth}×${img.naturalHeight})`);
        }
      }
      if (--pendientes === 0) {
        // Si cambiaron las fotos mientras se median, este aviso ya no aplica.
        if (revisadas.join('|') !== fotosProducto.join('|')) return;
        aviso.textContent = malas.length
          ? 'Ojo con ' + malas.join(', ') + ': el catálogo usa 3:2 — lo ideal es 1800×1200 — así que se van a ver recortadas.'
          : '';
      }
    };
    img.onload = listo;
    img.onerror = listo;
    img.src = url;
  });
}

function agregarFotos(urls) {
  const nuevas = urls.map(u => (u || '').trim()).filter(Boolean);
  let rechazadas = 0;
  nuevas.forEach(u => {
    if (fotosProducto.includes(u)) return;
    if (fotosProducto.length >= MAX_FOTOS) { rechazadas++; return; }
    fotosProducto.push(u);
  });
  renderGaleriaProducto();
  if (rechazadas) alert(`Una pieza puede tener hasta ${MAX_FOTOS} fotos. Se dejaron por fuera ${rechazadas}.`);
}

function moverFoto(desde, hasta) {
  if (desde === hasta || desde < 0 || hasta < 0) return;
  if (desde >= fotosProducto.length || hasta >= fotosProducto.length) return;
  const [foto] = fotosProducto.splice(desde, 1);
  fotosProducto.splice(hasta, 0, foto);
  renderGaleriaProducto();
}

function conectarGaleriaProducto() {
  const cont = document.getElementById('prodGallery');
  if (!cont) return;

  cont.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-enfoque]');
    if (!sel) return;
    const url = fotosProducto[Number(sel.closest('.foto-item').dataset.i)];
    if (sel.value) enfoquesProducto[url] = sel.value; else delete enfoquesProducto[url];
    renderGaleriaProducto();
  });

  cont.addEventListener('click', (e) => {
    if (e.target.closest('[data-enfoque]')) return;
    const item = e.target.closest('.foto-item');
    if (!item) return;
    const i = Number(item.dataset.i);
    const mover = e.target.closest('[data-mover]');
    if (mover) { moverFoto(i, i + Number(mover.dataset.mover)); return; }
    if (e.target.closest('[data-quitar]')) {
      // Quitarla de la lista no la borra de Cloudinary: si fue sin querer,
      // se vuelve a poner con su direccion. Por eso no se pide confirmacion.
      fotosProducto.splice(i, 1);
      renderGaleriaProducto();
    }
  });

  let arrastrando = null;
  cont.addEventListener('dragstart', (e) => {
    const item = e.target.closest('.foto-item');
    if (!item) return;
    arrastrando = Number(item.dataset.i);
    item.classList.add('arrastrando');
    e.dataTransfer.effectAllowed = 'move';
    // Firefox no inicia el arrastre si no se escribe algo aqui.
    e.dataTransfer.setData('text/plain', String(arrastrando));
  });
  cont.addEventListener('dragover', (e) => {
    if (arrastrando === null) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  });
  cont.addEventListener('drop', (e) => {
    const item = e.target.closest('.foto-item');
    if (arrastrando === null || !item) return;
    e.preventDefault();
    moverFoto(arrastrando, Number(item.dataset.i));
    arrastrando = null;
  });
  cont.addEventListener('dragend', () => {
    arrastrando = null;
    cont.querySelectorAll('.arrastrando').forEach(el => el.classList.remove('arrastrando'));
  });
}

// ---------------- Subida de fotos (Cloudinary) ----------------
// El sitio es estatico: GitHub Pages entrega archivos pero no los recibe, asi
// que subir una foto necesita un servicio externo. Se usa Cloudinary con un
// "upload preset" sin firma, que es lo que permite subir desde el navegador
// sin tener un servidor propio.
//
// Estos dos datos son publicos por diseno (viajan en el codigo del panel). La
// proteccion no esta en ocultarlos, sino en como se configura el preset en
// Cloudinary: solo imagenes, con tamano maximo y en una carpeta fija.
// Ver docs/configurar-cloudinary.md
const CLOUDINARY_CLOUD_NAME = 'pu28ccmt';
const CLOUDINARY_UPLOAD_PRESET = 'el-remanso';

function cloudinaryListo() {
  return CLOUDINARY_CLOUD_NAME !== 'PENDIENTE' && CLOUDINARY_UPLOAD_PRESET !== 'PENDIENTE';
}

async function subirACloudinary(file) {
  if (!cloudinaryListo()) {
    throw new Error('Falta configurar Cloudinary. Ver docs/configurar-cloudinary.md');
  }
  const fd = new FormData();
  fd.append('file', file);
  fd.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
    method: 'POST',
    body: fd
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const motivo = (data.error && data.error.message) || `Cloudinary respondio ${res.status}`;
    throw new Error(motivo);
  }
  // La foto se guarda y se entrega tal cual se subio: sin transformaciones,
  // para no alterar los 1800 x 1200 a calidad 95 del original.
  return data.secure_url;
}

// Subida de varias fotos a la vez para una pieza. Van una detras de otra y no
// en paralelo a proposito: asi el aviso dice por cual va, y si una falla las
// demas siguen su camino en vez de caerse todas juntas.
function conectarSubidaMultiple() {
  const fileInput = document.getElementById('prod-image-file');
  const status = document.getElementById('uploadStatus');
  if (!fileInput || !status) return;

  fileInput.addEventListener('change', async () => {
    const archivos = Array.from(fileInput.files || []);
    if (!archivos.length) return;

    // Sin esto se puede guardar con la subida a medias: el producto quedaria
    // sin las fotos sin que se note.
    subiendoFoto = true;
    fileInput.disabled = true;
    const guardar = document.getElementById('productSaveBtn');
    if (guardar) guardar.disabled = true;

    const fallos = [];
    let subidas = 0;
    for (let i = 0; i < archivos.length; i++) {
      status.className = 'upload-status';
      status.textContent = archivos.length > 1
        ? `Subiendo ${i + 1} de ${archivos.length}: ${archivos[i].name}...`
        : `Subiendo ${archivos[i].name}...`;
      try {
        const url = await subirACloudinary(archivos[i]);
        agregarFotos([url]);        // aparece en la galeria apenas sube
        subidas++;
      } catch (err) {
        console.error('Fallo la subida a Cloudinary:', err);
        fallos.push(archivos[i].name);
      }
    }

    fallóLaSubida = fallos.length > 0;
    if (!fallos.length) {
      status.className = 'upload-status ok';
      status.textContent = subidas === 1 ? 'Listo, foto subida.' : `Listo, ${subidas} fotos subidas.`;
    } else {
      status.className = 'upload-status error';
      status.textContent = `No se pudieron subir ${fallos.length} de ${archivos.length}: ${fallos.join(', ')}.` +
        (subidas ? ' Las demás sí quedaron.' : '');
    }

    subiendoFoto = false;
    if (guardar) guardar.disabled = false;
    fileInput.disabled = false;
    fileInput.value = '';   // permite volver a elegir el mismo archivo
  });
}

// Conecta un boton de archivo con un campo de ruta y su previsualizacion.
function conectarSubida({ fileId, pathId, statusId, previewId, warningId }) {
  const fileInput = document.getElementById(fileId);
  const pathInput = document.getElementById(pathId);
  const status = document.getElementById(statusId);
  if (!fileInput || !pathInput) return;

  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    if (!file) return;

    status.className = 'upload-status';
    status.textContent = 'Subiendo ' + file.name + '...';
    fileInput.disabled = true;

    // Sin esto se puede guardar con la subida a medias y el campo vacio:
    // el producto quedaria sin foto sin que se note.
    subiendoFoto = true;
    const botonesGuardar = ['productSaveBtn', 'homeImagesSaveBtn']
      .map(id => document.getElementById(id)).filter(Boolean);
    botonesGuardar.forEach(b => { b.disabled = true; });

    try {
      const url = await subirACloudinary(file);
      pathInput.value = url;
      fallóLaSubida = false;
      previsualizarRuta(url, previewId, warningId || null);
      status.className = 'upload-status ok';
      status.textContent = 'Listo, foto subida.';
    } catch (err) {
      console.error('Fallo la subida a Cloudinary:', err);
      fallóLaSubida = true;
      status.className = 'upload-status error';
      status.textContent = 'No se pudo subir: ' + err.message;
    } finally {
      subiendoFoto = false;
      botonesGuardar.forEach(b => { b.disabled = false; });
      fileInput.disabled = false;
      fileInput.value = '';   // permite volver a elegir el mismo archivo
    }
  });
}

// ---------------- Fotos por ruta ----------------
// Las fotos viven en el repositorio y GitHub Pages las sirve. Aqui solo se
// guarda su ruta; no se sube ningun archivo. Firebase Storage no esta
// disponible en el plan gratuito, ver docs/activar-storage.md.

const CARPETA_PRODUCTOS = 'assets/img/productos/';

// "Poltrona Remanso" -> assets/img/productos/poltrona-remanso.jpg
function rutaSugerida(nombre) {
  const slug = slugify(nombre);
  return slug ? CARPETA_PRODUCTOS + slug + '.jpg' : '';
}

// Muestra la foto y avisa si la ruta no existe, que es el error tipico:
// el nombre del archivo no coincide con lo que se escribio.
function previsualizarRuta(ruta, contenedorId, avisoId) {
  const cont = document.getElementById(contenedorId);
  const aviso = avisoId ? document.getElementById(avisoId) : null;
  if (aviso) aviso.textContent = '';
  if (!cont) return;
  if (!ruta) { cont.innerHTML = ''; return; }

  const img = new Image();
  img.onload = () => {
    cont.innerHTML = '';
    cont.appendChild(img);
    if (aviso) {
      const ratio = img.naturalWidth / img.naturalHeight;
      if (ratio < 1.42 || ratio > 1.58) {
        aviso.textContent = 'Esta foto es ' + img.naturalWidth + ' x ' + img.naturalHeight +
          ' (proporcion ' + ratio.toFixed(2) + ':1). El catalogo usa 3:2 \u2014 lo ideal es 1800 x 1200 \u2014 asi que se va a ver recortada.';
      }
    }
  };
  img.onerror = () => {
    cont.innerHTML = '';
    if (aviso) aviso.textContent = 'No se encuentra ese archivo. Revisa que la foto este en la carpeta y que el nombre coincida exactamente: minusculas, sin tildes ni espacios.';
  };
  img.alt = '';
  img.src = ruta;
}
// ---------------- Reorganizar el catálogo (rediseño, Fase 3) ----------------
// Se corre una vez al publicar el rediseño. Primero calcula y muestra los
// cambios; solo guarda si se confirma. Repetirla no cambia nada.

const CATEGORIA_REMANSO = 'remanso';
// El tipo de mueble va al comienzo del nombre (mismo orden que
// tools/sitio/contenido.mjs, TIPO_A_CATEGORIA).
const TIPO_A_CATEGORIA = [
  ['Cama Nido', 'camas-nido-y-columpios'], ['Columpio', 'camas-nido-y-columpios'],
  ['Asoleadora', 'asoleadoras'], ['Comedor', 'comedores'], ['Sala', 'salas'],
  ['Mesa', 'mesas-sillas-y-mecedoras'], ['Silla', 'mesas-sillas-y-mecedoras'],
  ['Sillones', 'mesas-sillas-y-mecedoras'], ['Mecedora', 'mesas-sillas-y-mecedoras'],
  ['Banquetas', 'mesas-sillas-y-mecedoras']
];
const NOMBRES_COLECCION = { 'mesas-sillas-y-mecedoras': 'Mesas, Sillas y Mecedoras' };
let reorgPlan = null;

function categoriaPorTipo(nombre) {
  const fila = TIPO_A_CATEGORIA.find(([tipo]) => nombre === tipo || nombre.startsWith(tipo + ' '));
  return fila ? fila[1] : null;
}

function planReorganizacion() {
  const ids = new Set(categories.map(c => c.id));
  const cambios = [];   // { id, nombre, data, notas[] }
  const problemas = [];
  for (const p of products) {
    const data = {}, notas = [];
    const nombre = String(p.name || '').replace(/\s*·\s*L[ií]nea Insignia\s*$/i, '').trim();
    if (nombre !== p.name) { data.name = nombre; notas.push(`nombre: “${p.name}” → “${nombre}”`); }
    const insignia = /\bRemanso$/.test(nombre);
    if (insignia && p.insignia !== true) { data.insignia = true; notas.push('Línea Insignia: sí'); }
    if (p.categoryId === CATEGORIA_REMANSO) {
      const destino = categoriaPorTipo(nombre);
      if (!destino || !ids.has(destino)) {
        problemas.push(`${nombre}: no se sabe a qué colección va (no existe la categoría “${destino || 'según el nombre'}”). Muévela a mano.`);
      } else {
        data.categoryId = destino;
        notas.push(`categoría: Remanso → ${(categories.find(c => c.id === destino) || {}).label || destino}`);
      }
    }
    if (Array.isArray(p.categoryIds) && p.categoryIds.includes(CATEGORIA_REMANSO)) {
      data.categoryIds = p.categoryIds.filter(id => id !== CATEGORIA_REMANSO && id !== (data.categoryId || p.categoryId));
      notas.push('ya no aparece también en Remanso');
    }
    if (!Array.isArray(p.materiales) && p.material) {
      data.materiales = [p.material];
      notas.push(`materiales posibles: ${materialLabel(p.material)}`);
    }
    if (notas.length) cambios.push({ id: p.id, nombre, data, notas });
  }
  const categoriasCambio = [];
  for (const [id, label] of Object.entries(NOMBRES_COLECCION)) {
    const c = categories.find(x => x.id === id);
    if (c && c.label !== label) categoriasCambio.push({ id, data: { label }, nota: `“${c.label}” → “${label}”` });
  }
  const quedanEnRemanso = products.some(p => p.categoryId === CATEGORIA_REMANSO &&
    !((cambios.find(c => c.id === p.id) || { data: {} }).data.categoryId));
  const borrarRemanso = ids.has(CATEGORIA_REMANSO) && !quedanEnRemanso;
  return { cambios, categoriasCambio, borrarRemanso, problemas };
}

function revisarReorganizacion() {
  reorgPlan = planReorganizacion();
  const { cambios, categoriasCambio, borrarRemanso, problemas } = reorgPlan;
  const res = document.getElementById('reorgResult');
  const nada = !cambios.length && !categoriasCambio.length && !borrarRemanso;
  res.innerHTML = nada && !problemas.length
    ? '<p><strong>El catálogo ya está organizado.</strong> No hay nada que cambiar.</p>'
    : `${cambios.length ? `<p><strong>${cambios.length} pieza(s):</strong></p><ul>${cambios.map(c => `<li><strong>${esc(c.nombre)}</strong>: ${esc(c.notas.join(' · '))}</li>`).join('')}</ul>` : ''}
       ${categoriasCambio.length ? `<p><strong>Categorías:</strong></p><ul>${categoriasCambio.map(c => `<li>${esc(c.nota)}</li>`).join('')}</ul>` : ''}
       ${borrarRemanso ? '<p>Se borra la categoría <strong>Remanso</strong> (queda vacía: la Línea Insignia vive ahora dentro de cada colección).</p>' : ''}
       ${problemas.length ? `<p style="color:#9A3B2A;"><strong>Revisar a mano:</strong></p><ul>${problemas.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}`;
  document.getElementById('reorgApplyBtn').style.display = nada ? 'none' : '';
}

async function aplicarReorganizacion() {
  if (!reorgPlan) return;
  if (!respaldoDescargado) { alert('Primero descarga la copia de seguridad (paso 1).'); return; }
  if (!confirm('¿Aplicar estos cambios al catálogo? Se guardan de inmediato.')) return;
  const btn = document.getElementById('reorgApplyBtn');
  btn.disabled = true;
  btn.textContent = 'Aplicando...';
  const fallos = [];
  try {
    for (const c of reorgPlan.cambios) {
      try { await window.ErFirebase.saveProduct(c.id, c.data); } catch (err) { fallos.push(`${c.nombre}: ${err.message}`); }
    }
    for (const c of reorgPlan.categoriasCambio) {
      try { await window.ErFirebase.saveCategory(c.id, c.data); } catch (err) { fallos.push(`categoría ${c.id}: ${err.message}`); }
    }
    // La categoria se borra solo si todo lo anterior salio bien.
    if (reorgPlan.borrarRemanso && !fallos.length) {
      try { await window.ErFirebase.deleteCategory(CATEGORIA_REMANSO); } catch (err) { fallos.push(`borrar Remanso: ${err.message}`); }
    }
    await loadData();
    revisarReorganizacion();
    alert(fallos.length
      ? 'Algunos cambios no se guardaron:\n' + fallos.join('\n') + '\nPuedes volver a intentarlo: lo que ya quedó no se repite.'
      : 'Listo: el catálogo quedó reorganizado.');
  } finally {
    btn.disabled = false;
    btn.textContent = 'Aplicar cambios';
  }
}

// ---------------- Copia de seguridad del catálogo ----------------
// Antes de reorganizar: un archivo JSON con todas las categorías y productos
// (y los ajustes de Instagram y materiales), descargado en este computador.
// "Restaurar" lo devuelve tal cual.

let respaldoDescargado = false;

async function descargarRespaldo() {
  const btn = document.getElementById('backupBtn');
  const msg = document.getElementById('backupMsg');
  btn.disabled = true;
  msg.textContent = 'Preparando la copia...';
  try {
    const datos = await window.ErFirebase.respaldoCatalogo();
    const texto = JSON.stringify(datos, null, 1);
    const nombre = `respaldo-catalogo-el-remanso-${datos.fecha.slice(0, 16).replace(/[:T]/g, '-')}.json`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([texto], { type: 'application/json' }));
    a.download = nombre;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    respaldoDescargado = true;
    msg.textContent = `Copia descargada: ${nombre} (${datos.categories.length} categorías, ${datos.products.length} productos). Guárdala hasta confirmar que todo quedó bien.`;
  } catch (err) {
    msg.textContent = 'No se pudo hacer la copia: ' + err.message;
  } finally {
    btn.disabled = false;
  }
}

async function restaurarRespaldo() {
  const archivo = document.getElementById('restoreFile').files[0];
  const msg = document.getElementById('restoreMsg');
  if (!archivo) { msg.textContent = 'Elige primero el archivo de la copia.'; return; }
  let datos;
  try {
    datos = JSON.parse(await archivo.text());
    if (datos.proyecto !== 'el-remanso-web' || !Array.isArray(datos.categories) || !Array.isArray(datos.products)) throw new Error('no es una copia del catálogo de El Remanso');
  } catch (err) {
    msg.textContent = 'Archivo no válido: ' + err.message;
    return;
  }
  if (!confirm(`¿Restaurar la copia del ${new Date(datos.fecha).toLocaleString('es-CO')}? Se reemplazan ${datos.categories.length} categorías y ${datos.products.length} productos por como estaban en ese momento.`)) return;
  const btn = document.getElementById('restoreBtn');
  btn.disabled = true;
  const fallos = [];
  let hechos = 0;
  const total = datos.categories.length + datos.products.length;
  for (const [coleccion, docs] of [['categories', datos.categories], ['products', datos.products]]) {
    for (const d of docs) {
      const { id, ...resto } = d;
      try { await window.ErFirebase.restaurarDocumento(coleccion, id, resto); } catch (err) { fallos.push(`${coleccion}/${id}: ${err.message}`); }
      msg.textContent = `Restaurando... ${++hechos} de ${total}`;
    }
  }
  await loadData();
  btn.disabled = false;
  msg.textContent = fallos.length
    ? `Terminó con ${fallos.length} error(es): ${fallos.slice(0, 3).join(' · ')}`
    : `Listo: se restauraron ${total} documentos.`;
}

// ---------------- Tabla de materiales posibles ----------------
// Todas las piezas en filas y una casilla por fibra. Solo se guardan las
// filas que cambiaron (campo `materiales`).

let tablaMaterialesInicial = {};

function materialesDeProducto(p) {
  if (Array.isArray(p.materiales)) return p.materiales;
  return p.material ? [p.material] : [];
}

function renderTablaMateriales() {
  const fibras = MATERIALS.filter(m => m.value);
  const tabla = document.getElementById('matTable');
  tablaMaterialesInicial = {};
  const porCategoria = categories.map(c => ({ c, piezas: products.filter(p => p.categoryId === c.id).sort((a, b) => (a.order || 0) - (b.order || 0) || String(a.name).localeCompare(String(b.name), 'es')) }))
    .filter(g => g.piezas.length);
  const sinCategoria = products.filter(p => !categories.some(c => c.id === p.categoryId));
  if (sinCategoria.length) porCategoria.push({ c: { label: '(sin categoría)' }, piezas: sinCategoria });
  tabla.innerHTML = `<thead><tr><th>Pieza</th>${fibras.map(f => `<th>${esc(f.label)}</th>`).join('')}</tr></thead><tbody>${
    porCategoria.map(({ c, piezas }) => `<tr class="grupo"><td colspan="${fibras.length + 1}">${esc(c.label)}</td></tr>${
      piezas.map(p => {
        const marcados = materialesDeProducto(p);
        tablaMaterialesInicial[p.id] = marcados.slice().sort().join(',');
        return `<tr data-prod="${esc(p.id)}"><td>${esc(p.name)}${p.active === false ? ' <small>(oculta)</small>' : ''}</td>${
          fibras.map(f => `<td><input type="checkbox" value="${esc(f.value)}" aria-label="${esc(p.name)}: ${esc(f.label)}"${marcados.includes(f.value) ? ' checked' : ''}></td>`).join('')}</tr>`;
      }).join('')}`).join('')
  }</tbody>`;
  document.getElementById('matTableMsg').textContent = '';
}

function valorFila(fila) {
  return Array.from(fila.querySelectorAll('input:checked')).map(i => i.value).sort().join(',');
}

function marcarFilaMateriales(e) {
  const fila = e.target.closest('tr[data-prod]');
  if (!fila) return;
  fila.classList.toggle('cambiada', valorFila(fila) !== tablaMaterialesInicial[fila.dataset.prod]);
  const n = document.querySelectorAll('#matTable tr.cambiada').length;
  document.getElementById('matTableMsg').textContent = n ? `${n} pieza(s) con cambios sin guardar.` : '';
}

async function guardarTablaMateriales() {
  const filas = Array.from(document.querySelectorAll('#matTable tr.cambiada'));
  const msg = document.getElementById('matTableMsg');
  if (!filas.length) { msg.textContent = 'No hay cambios.'; return; }
  const btn = document.getElementById('matTableSave');
  btn.disabled = true;
  msg.textContent = 'Guardando...';
  const fallos = [];
  for (const fila of filas) {
    const materiales = valorFila(fila).split(',').filter(Boolean);
    try { await window.ErFirebase.saveProduct(fila.dataset.prod, { materiales }); } catch (err) { fallos.push(err.message); }
  }
  btn.disabled = false;
  await loadData();
  msg.textContent = fallos.length
    ? `No se guardaron ${fallos.length} pieza(s): ${fallos[0]}`
    : `Guardado (${filas.length} pieza(s)). Se verá en el sitio al publicar.`;
}

// ---------------- Foto de portada del inicio (brief 6.1) ----------------
// settings/home: portadaUrl, portadaFormato ('4:5' o '1:1'), portadaEnfoque.
// Vacia, el sitio usa la sugerida (tools/sitio/contenido.mjs, PORTADA_SUGERIDA).

const PORTADA_SUGERIDAS = [['Sala Vela', 0], ['Sala Raíz', 0], ['Comedor Encuentro', 2]];
let portada = { url: '', formato: '4:5', enfoque: '' };

function fotosDelCatalogo() {
  const sugeridas = PORTADA_SUGERIDAS.map(([n, i]) => {
    const p = products.find(x => String(x.name || '').trim() === n);
    return p ? galeriaDe(p)[i] : null;
  }).filter(Boolean);
  const todas = [];
  products.filter(p => p.active !== false).forEach(p => galeriaDe(p).forEach((u, i) => todas.push({ u, n: p.name + (i ? ` (${i + 1})` : '') })));
  todas.sort((a, b) => (sugeridas.includes(b.u) - sugeridas.includes(a.u)) || (sugeridas.indexOf(a.u) - sugeridas.indexOf(b.u)));
  return { todas, sugeridas };
}

function recortePortada(url, ancho) {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  const g = { centro: 'center', arriba: 'north', abajo: 'south', izquierda: 'west', derecha: 'east' }[portada.enfoque] || 'auto';
  return url.replace('/upload/', `/upload/e_trim:12/c_fill,ar_${portada.formato === '1:1' ? '1:1' : '4:5'},g_${g},w_${ancho},f_auto,q_auto/`);
}

function renderPortada() {
  const prev = document.getElementById('portadaPreview');
  if (!prev) return;
  prev.innerHTML = portada.url
    ? `<img src="${esc(recortePortada(portada.url, 360))}" alt="" style="width:220px;aspect-ratio:${portada.formato === '1:1' ? '1/1' : '4/5'};object-fit:cover;border-radius:12px;display:block;">`
    : '<p class="form-note" style="margin:0;">Sin foto elegida: el sitio usa la sugerida (Sala Vela).</p>';
  document.getElementById('portadaFormato').value = portada.formato;
  document.getElementById('portadaEnfoque').value = portada.enfoque;
  const { todas, sugeridas } = fotosDelCatalogo();
  document.getElementById('portadaOpciones').innerHTML = todas.map(f => `
    <button type="button" class="portada-opcion${f.u === portada.url ? ' elegida' : ''}" data-portada="${esc(f.u)}" title="${esc(f.n)}">
      <img src="${esc(miniatura(f.u))}" alt="" loading="lazy">
      <span>${esc(f.n)}${sugeridas.includes(f.u) ? ' · sugerida' : ''}</span>
    </button>`).join('');
}

async function cargarPortada() {
  const h = homeSettings || {};
  portada = { url: h.portadaUrl || '', formato: h.portadaFormato === '1:1' ? '1:1' : '4:5', enfoque: h.portadaEnfoque || '' };
  renderPortada();
}

async function guardarPortada(quitar) {
  const msg = document.getElementById('portadaMsg');
  if (quitar) portada = { url: '', formato: '4:5', enfoque: '' };
  msg.textContent = 'Guardando...';
  try {
    await window.ErFirebase.saveHomeSettings({ portadaUrl: portada.url, portadaFormato: portada.formato, portadaEnfoque: portada.enfoque });
    homeSettings = { ...(homeSettings || {}), portadaUrl: portada.url, portadaFormato: portada.formato, portadaEnfoque: portada.enfoque };
    renderPortada();
    msg.textContent = 'Guardado. Se verá en el inicio al publicar (Páginas → Publicar ahora).';
  } catch (err) {
    msg.textContent = 'No se pudo guardar: ' + err.message;
  }
}

function conectarPortada() {
  const opciones = document.getElementById('portadaOpciones');
  if (!opciones) return;
  opciones.addEventListener('click', (e) => {
    const b = e.target.closest('[data-portada]');
    if (!b) return;
    portada.url = b.dataset.portada;
    renderPortada();
  });
  document.getElementById('portadaFormato').addEventListener('change', (e) => { portada.formato = e.target.value; renderPortada(); });
  document.getElementById('portadaEnfoque').addEventListener('change', (e) => { portada.enfoque = e.target.value; renderPortada(); });
  document.getElementById('portadaGuardar').addEventListener('click', () => guardarPortada(false));
  document.getElementById('portadaQuitar').addEventListener('click', () => guardarPortada(true));
  document.getElementById('portadaArchivo').addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const msg = document.getElementById('portadaMsg');
    msg.textContent = 'Subiendo la foto...';
    try {
      portada.url = await subirACloudinary(file);
      renderPortada();
      msg.textContent = 'Foto subida. Revisa el recorte y guarda.';
    } catch (err) {
      msg.textContent = 'No se pudo subir: ' + err.message;
    } finally {
      e.target.value = '';
    }
  });
}

// ---------------- Importar catálogo inicial ----------------

async function runSeed() {
  const aviso = products.length > 0
    ? 'Ya hay productos guardados. Los del catálogo se van a sobrescribir con su versión original (se pierden los cambios y las fotos que les hayas puesto). ¿Continuar?'
    : 'Esto va a crear las 6 categorías y los 19 productos del catálogo. ¿Continuar?';
  if (!confirm(aviso)) return;
  const btn = document.getElementById('seedBtn');
  btn.disabled = true;
  try {
    await window.ErFirebase.seedInitialCatalog(SEED_CATEGORIES, SEED_PRODUCTS);
    await loadData();
    alert('Catálogo importado. Ya puedes editar cada producto para subir su foto real.');
  } catch (err) {
    alert('No se pudo importar: ' + err.message);
  } finally {
    btn.disabled = false;
  }
}

// Borrado total. Se pide escribir BORRAR a proposito: un solo clic de mas
// sobre un confirm normal se lleva por delante todo el catalogo.
async function runWipe() {
  const { products: np, categories: nc, photos } = await window.ErFirebase.countCatalog();
  if (np === 0 && nc === 0) { alert('El catálogo ya está vacío.'); return; }

  const detalle = `Se van a borrar ${nc} categoría(s), ${np} producto(s)` +
    (photos ? ` y ${photos} foto(s) subidas a Storage` : '') + '.';
  const escrito = prompt(`${detalle}

Esto NO se puede deshacer.
Escribe BORRAR para confirmar:`);
  if ((escrito || '').trim().toUpperCase() !== 'BORRAR') {
    alert('Cancelado, no se borró nada.');
    return;
  }

  const btn = document.getElementById('wipeBtn');
  btn.disabled = true;
  btn.textContent = 'Borrando...';
  try {
    const res = await window.ErFirebase.wipeCatalog();
    await loadData();
    alert(`Listo: se borraron ${res.categories} categoría(s) y ${res.products} producto(s). Ya puedes importar el catálogo de nuevo.`);
  } catch (err) {
    alert('No se pudo vaciar: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Vaciar el catálogo';
  }
}

// ---------------- Carga de datos + navegación por pestañas ----------------

async function loadData() {
  categories = await window.ErFirebase.fetchAllCategories();
  products = await window.ErFirebase.fetchAllProducts();

  renderCategoryList();
  renderProductList();
  if (currentUserRole === 'admin') await loadComments();   // nunca lanza, ver loadComments
  renderCategoryForm();
  renderProductForm();

  document.getElementById('productFilter').innerHTML =
    '<option value="">Todas las categorías</option>' + categoryOptionsHtml(null);

  // Importar y vaciar son siempre visibles para un administrador: hacen falta
  // justamente cuando ya hay datos y se quiere reemplazar todo.
  const isAdmin = currentUserRole === 'admin';
  document.getElementById('seedBlock').style.display = isAdmin ? '' : 'none';
  document.getElementById('reorgBlock').style.display = isAdmin ? '' : 'none';
  document.getElementById('matTableBlock').style.display = isAdmin ? '' : 'none';
  if (!document.getElementById('matTableWrap').hidden) renderTablaMateriales();
  document.getElementById('seedText').textContent = products.length === 0
    ? 'Importa de una vez las 6 categorías y los 19 productos del catálogo, con su nombre, material e historia. Después editas cada uno para subirle su foto.'
    : 'Ya hay productos guardados. Si vuelves a importar, los del catálogo se sobrescriben con su versión original y los demás se quedan como están.';

  const wipeBlock = document.getElementById('wipeBlock');
  wipeBlock.style.display = isAdmin && (products.length > 0 || categories.length > 0) ? '' : 'none';
  document.getElementById('wipeCounts').textContent =
    `Hay ${categories.length} categoría(s) y ${products.length} producto(s) guardados.`;

  await loadCustomers();
  await loadOrders();

  if (currentUserRole === 'admin') {
    invites = await window.ErFirebase.fetchInvites();
    renderInviteList();
    await loadHomeSettings();
    await loadMaterialImages();
    await loadSiteSettings();
    await loadLeads();
    await loadTeamMembers();
    // Modulo aparte (assets/js/admin-paginas.mjs). Nunca lanza: si las reglas
    // de Firestore aun no permiten "pages", lo explica en su propia pestana.
    if (window.ErPaginasAdmin) await window.ErPaginasAdmin.cargar();
    if (window.ErInstagramAdmin) await window.ErInstagramAdmin.cargar();
  }
}

// ---------------- Fotos de inicio (hero + "Nuestra historia") ----------------

let homeSettings = {};


async function loadHomeSettings() {
  homeSettings = await window.ErFirebase.fetchHomeSettings();
  await cargarPortada();
  const heroPreview = document.getElementById('homeHeroPreview');
  const aboutPreview = document.getElementById('homeAboutPreview');
  heroPreview.innerHTML = homeSettings.heroImageUrl ? `<img src="${esc(homeSettings.heroImageUrl)}" alt="">` : '';
  aboutPreview.innerHTML = homeSettings.aboutImageUrl ? `<img src="${esc(homeSettings.aboutImageUrl)}" alt="">` : '';
  document.getElementById('home-hero-path').value = homeSettings.heroImageUrl || '';
  document.getElementById('home-about-path').value = homeSettings.aboutImageUrl || '';
}

function handleHomeImageSelect(e, previewId) {
  previsualizarRuta(e.target.value.trim(), previewId, null);
}

async function saveHomeImagesFromForm(e) {
  e.preventDefault();
  const errorEl = document.getElementById('homeImagesError');
  const btn = document.getElementById('homeImagesSaveBtn');
  errorEl.textContent = '';
  btn.disabled = true;
  btn.textContent = 'Guardando...';
  try {
    // Se guardan rutas del repositorio, no archivos subidos.
    await window.ErFirebase.saveHomeSettings({
      heroImageUrl: document.getElementById('home-hero-path').value.trim(),
      heroImagePath: '',
      aboutImageUrl: document.getElementById('home-about-path').value.trim(),
      aboutImagePath: ''
    });
    await loadHomeSettings();
  } catch (err) {
    errorEl.textContent = 'No se pudo guardar: ' + err.message;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar fotos de inicio';
  }
}

// ---------------- Fotos de los materiales ----------------
// Las seis del bloque "Nuestros materiales" del Inicio. Se guardan en
// settings/materials como { mimbre: url, yare: url, ... }.

// Fibras y maderas para mesas (settings/materials; la pagina /materiales#maderas).
const MATERIALES_FOTO = ['mimbre', 'yare', 'rattan', 'calceta', 'sintetico', 'piola', 'pinon', 'saman', 'teca', 'roble'];

function capitalizar(k) { return k.charAt(0).toUpperCase() + k.slice(1); }

let materialImages = {};

async function loadMaterialImages() {
  try {
    materialImages = await window.ErFirebase.fetchMaterialImages();
  } catch (err) {
    console.error('No se pudieron cargar las fotos de materiales:', err);
    materialImages = {};
  }
  MATERIALES_FOTO.forEach(k => {
    const url = materialImages[k] || '';
    document.getElementById(`mat-${k}-path`).value = url;
    previsualizarRuta(url, `mat${capitalizar(k)}Preview`, null);
  });
}

async function saveMaterialImagesFromForm(e) {
  e.preventDefault();
  const errorEl = document.getElementById('materialImagesError');
  const btn = document.getElementById('materialImagesSaveBtn');
  errorEl.textContent = '';
  btn.disabled = true;
  btn.textContent = 'Guardando...';
  try {
    const data = {};
    MATERIALES_FOTO.forEach(k => {
      data[k] = document.getElementById(`mat-${k}-path`).value.trim();
    });
    await window.ErFirebase.saveMaterialImages(data);
    await loadMaterialImages();
  } catch (err) {
    errorEl.textContent = 'No se pudo guardar: ' + err.message;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar fotos de materiales';
  }
}

// ---------------- Ajustes: número de WhatsApp ----------------

async function loadSiteSettings() {
  const settings = await window.ErFirebase.fetchSiteSettings();
  document.getElementById('whatsapp-number').value = settings.whatsappNumber || '';
  document.getElementById('google-tag-id').value = settings.googleTagId || '';
}

// ---------------- Ajustes: etiqueta de Google Ads / Tag Manager ----------------
// Se guarda en settings/site y el generador la pone en assets/data/paginas.js,
// que cargan todas las paginas. GA4 sigue escrito en el HTML como siempre.

async function saveGoogleTagFromForm(e) {
  e.preventDefault();
  const msg = document.getElementById('googleTagMsg');
  const btn = document.getElementById('googleTagSaveBtn');
  const input = document.getElementById('google-tag-id');
  const id = input.value.trim().toUpperCase();
  msg.className = 'form-msg';
  msg.textContent = '';
  if (id && !/^(AW|GTM|G|DC)-[A-Z0-9]+$/.test(id)) {
    msg.className = 'form-msg error';
    msg.textContent = 'No parece un ID de Google. Debe empezar por AW-, GTM- o G- (ej: AW-123456789).';
    return;
  }
  if (id === 'G-3PKHJ3M6CF') {
    msg.className = 'form-msg error';
    msg.textContent = 'Ese es Google Analytics, que ya está instalado. Aquí va otra etiqueta (la de Ads o Tag Manager).';
    return;
  }
  btn.disabled = true;
  try {
    await window.ErFirebase.saveSiteSettings({ googleTagId: id });
    input.value = id;
    msg.className = 'form-msg ok';
    msg.textContent = id ? 'Guardada. Para activarla ya en el sitio: Páginas → "Publicar ahora".' : 'Etiqueta quitada. Para aplicarlo ya en el sitio: Páginas → "Publicar ahora".';
  } catch (err) {
    msg.className = 'form-msg error';
    msg.textContent = 'No se pudo guardar: ' + err.message;
  } finally {
    btn.disabled = false;
  }
}

async function saveWhatsappFromForm(e) {
  e.preventDefault();
  const errorEl = document.getElementById('whatsappError');
  const btn = document.getElementById('whatsappSaveBtn');
  errorEl.textContent = '';
  const digits = document.getElementById('whatsapp-number').value.replace(/\D/g, '');
  if (digits.length < 10) {
    errorEl.textContent = 'Escribe el número completo con indicativo de país (ej: 57 para Colombia), solo números.';
    return;
  }
  btn.disabled = true;
  btn.textContent = 'Guardando...';
  try {
    await window.ErFirebase.saveSiteSettings({ whatsappNumber: digits });
    document.getElementById('whatsapp-number').value = digits;
  } catch (err) {
    errorEl.textContent = 'No se pudo guardar: ' + err.message;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar número';
  }
}

// ---------------- Clientes (CRM) ----------------
// Colaborador puede ver y agregar (clientes nuevos, compras nuevas);
// solo administrador puede editar o borrar. Ver reglas de seguridad.

let customers = [];
let editingCustomerId = null;
let purchases = [];

async function loadCustomers() {
  customers = await window.ErFirebase.fetchCustomers();
  document.getElementById('purchase-material').innerHTML = materialOptionsHtml('');
  renderCustomerList();
  renderCustomerForm();
}

function clientesFiltrados() {
  const texto = document.getElementById('customerSearch').value.trim().toLowerCase();
  if (!texto) return customers;
  // Se busca por nombre, telefono y cedula. El telefono se compara sin
  // espacios ni guiones para que "300 123" encuentre "3001234567".
  const limpio = texto.replace(/[^\w]/g, '');
  return customers.filter(c => {
    const tel = String(c.phone || '').replace(/[^\w]/g, '');
    return String(c.name || '').toLowerCase().includes(texto)
        || String(c.cedula || '').toLowerCase().includes(texto)
        || (limpio && tel.includes(limpio));
  });
}

function renderCustomerList() {
  const list = document.getElementById('customerList');
  const lista = clientesFiltrados();

  document.getElementById('customerCount').textContent =
    lista.length === customers.length
      ? `${customers.length} cliente(s)`
      : `${lista.length} de ${customers.length}`;

  if (!customers.length) {
    list.innerHTML = '<p class="admin-empty">Todavía no hay clientes guardados.</p>';
    return;
  }
  if (!lista.length) {
    list.innerHTML = '<p class="admin-empty">Ningún cliente coincide con la búsqueda.</p>';
    return;
  }
  list.innerHTML = lista.map(c => `
    <div class="admin-row">
      <div class="info">
        <strong>${esc(c.name)}</strong>
        <span>${c.cedula ? 'CC ' + esc(c.cedula) + ' · ' : ''}${esc(c.email || c.phone || '')}</span>
      </div>
      <div class="actions">
        <button class="btn btn-outline btn-sm" data-edit-cust="${esc(c.id)}" type="button">Ver / Editar</button>
        ${currentUserRole === 'admin' ? `<button class="btn btn-light btn-sm" data-delete-cust="${esc(c.id)}" type="button">Eliminar</button>` : ''}
      </div>
    </div>`).join('');
}

function renderCustomerForm() {
  const editing = customers.find(c => c.id === editingCustomerId);
  const form = document.getElementById('customerForm');

  if (editing) {
    document.getElementById('cust-name').value = editing.name || '';
    document.getElementById('cust-cedula').value = editing.cedula || '';
    document.getElementById('cust-email').value = editing.email || '';
    document.getElementById('cust-phone').value = editing.phone || '';
    document.getElementById('cust-likes').value = editing.likes || '';
    document.getElementById('cust-notes').value = editing.notes || '';
    document.getElementById('cust-consent').checked = !!editing.consent;
  } else {
    form.reset();
  }
  document.getElementById('cust-material').innerHTML = materialOptionsHtml(editing ? editing.material : '');

  document.getElementById('customerFormTitle').textContent = editing ? `Editar cliente: ${editing.name}` : 'Agregar cliente';
  document.getElementById('customerCancelBtn').style.display = editing ? '' : 'none';

  const isReadOnly = currentUserRole === 'colaborador' && !!editing;
  ['cust-name', 'cust-cedula', 'cust-email', 'cust-phone', 'cust-material', 'cust-likes', 'cust-notes', 'cust-consent'].forEach(id => {
    document.getElementById(id).disabled = isReadOnly;
  });
  document.getElementById('customerReadOnlyNotice').style.display = isReadOnly ? '' : 'none';
  document.getElementById('customerSaveBtn').style.display = isReadOnly ? 'none' : '';

  const detail = document.getElementById('customerDetail');
  if (editing) {
    detail.style.display = '';
    loadPurchases(editing.id);
  } else {
    detail.style.display = 'none';
    purchases = [];
  }
}

async function saveCustomerFromForm(e) {
  e.preventDefault();
  const name = document.getElementById('cust-name').value.trim();
  if (!name) { alert('El nombre es obligatorio.'); return; }

  const btn = document.getElementById('customerSaveBtn');
  btn.disabled = true;
  btn.textContent = 'Guardando...';
  try {
    const data = {
      name,
      cedula: document.getElementById('cust-cedula').value.trim(),
      email: document.getElementById('cust-email').value.trim(),
      phone: document.getElementById('cust-phone').value.trim(),
      material: document.getElementById('cust-material').value,
      likes: document.getElementById('cust-likes').value.trim(),
      notes: document.getElementById('cust-notes').value.trim(),
      consent: document.getElementById('cust-consent').checked
    };
    editingCustomerId = await window.ErFirebase.saveCustomer(editingCustomerId, data);
    await loadCustomers();
  } catch (err) {
    alert('No se pudo guardar el cliente: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar cliente';
  }
}

async function deleteCustomerById(id) {
  const cust = customers.find(c => c.id === id);

  // Un cliente con pedidos no se borra de una: son registros de venta, y
  // borrarlo dejaria pedidos apuntando a un cliente que ya no existe.
  const suyos = orders.filter(o => o.customerId === id).length;
  if (suyos > 0) {
    alert(`No puedes eliminar a "${cust ? cust.name : ''}" todavía: tiene ${suyos} pedido(s) registrado(s). Elimina primero sus pedidos en la pestaña Pedidos.`);
    return;
  }

  if (!confirm(`¿Eliminar a "${cust ? cust.name : ''}"? Se borran también sus compras antiguas. Esta acción no se puede deshacer.`)) return;
  try {
    await window.ErFirebase.deleteCustomer(id);
    if (editingCustomerId === id) editingCustomerId = null;
    await loadCustomers();
  } catch (err) {
    alert('No se pudo eliminar: ' + err.message);
  }
}

async function loadPurchases(customerId) {
  purchases = await window.ErFirebase.fetchPurchases(customerId);
  renderPurchaseList();
}

function renderPurchaseList() {
  const list = document.getElementById('purchaseList');
  if (!purchases.length) {
    list.innerHTML = '<p class="admin-empty">Todavía no hay compras registradas.</p>';
    return;
  }
  list.innerHTML = purchases.map(p => `
    <div class="admin-row">
      <div class="info">
        <strong>${esc(p.product || '')}</strong>
        <span>${p.material ? esc(materialLabel(p.material)) + ' · ' : ''}${p.value ? '$' + Number(p.value).toLocaleString('es-CO') : ''}${p.date ? ' · ' + esc(p.date) : ''}</span>
      </div>
      ${currentUserRole === 'admin' ? `<div class="actions"><button class="btn btn-light btn-sm" data-delete-purchase="${esc(p.id)}" type="button">Eliminar</button></div>` : ''}
    </div>`).join('');
}

async function savePurchaseFromForm(e) {
  e.preventDefault();
  if (!editingCustomerId) return;
  const product = document.getElementById('purchase-product').value.trim();
  if (!product) { alert('El producto es obligatorio.'); return; }
  try {
    await window.ErFirebase.addPurchase(editingCustomerId, {
      product,
      material: document.getElementById('purchase-material').value,
      value: Number(document.getElementById('purchase-value').value) || 0,
      date: document.getElementById('purchase-date').value
    });
    document.getElementById('purchaseForm').reset();
    await loadPurchases(editingCustomerId);
  } catch (err) {
    alert('No se pudo agregar la compra: ' + err.message);
  }
}

async function deletePurchaseById(purchaseId) {
  if (!editingCustomerId) return;
  if (!confirm('¿Eliminar esta compra?')) return;
  await window.ErFirebase.deletePurchase(editingCustomerId, purchaseId);
  await loadPurchases(editingCustomerId);
}

// ---------------- Interesados (leads) ----------------

let leads = [];

async function loadLeads() {
  leads = await window.ErFirebase.fetchLeads();
  renderLeadList();
}

function renderLeadList() {
  const list = document.getElementById('leadList');
  if (!leads.length) {
    list.innerHTML = '<p class="admin-empty">Todavía no hay personas interesadas.</p>';
    return;
  }
  list.innerHTML = leads.map(l => {
    const when = l.createdAt && l.createdAt.toDate ? l.createdAt.toDate().toLocaleString('es-CO') : '';
    const detail = l.product ? `Producto: ${esc(l.product)}` : (l.message ? esc(l.message) : '');
    return `
      <div class="admin-row">
        <div class="info">
          <strong>${esc(l.name || '(sin nombre)')}</strong>
          <span>${esc(l.phone || '')} · ${when}</span>
          ${detail ? `<span>${detail}</span>` : ''}
        </div>
        <div class="pills">
          <label style="display:flex; align-items:center; gap:6px; font-size:.85rem;">
            <input type="checkbox" data-contacted="${esc(l.id)}" ${l.contacted ? 'checked' : ''}> Contactado
          </label>
        </div>
        <div class="actions">
          ${l.convertedToCustomerId
            ? '<span style="font-size:.85rem; color:var(--ink-soft);">Ya es cliente</span>'
            : `<button class="btn btn-outline btn-sm" data-convert-lead="${esc(l.id)}" type="button">Convertir en cliente</button>`}
          <button class="btn btn-light btn-sm" data-delete-lead="${esc(l.id)}" type="button">Eliminar</button>
        </div>
      </div>`;
  }).join('');
}

async function toggleLeadContacted(id, contacted) {
  await window.ErFirebase.updateLead(id, { contacted });
  const lead = leads.find(l => l.id === id);
  if (lead) lead.contacted = contacted;
}

async function deleteLeadById(id) {
  if (!confirm('¿Eliminar este registro? Esta acción no se puede deshacer.')) return;
  await window.ErFirebase.deleteLead(id);
  await loadLeads();
}

async function convertLeadById(id) {
  const lead = leads.find(l => l.id === id);
  if (!lead) return;
  try {
    const customerId = await window.ErFirebase.convertLeadToCustomer(lead);
    await loadLeads();
    await loadCustomers();
    editingCustomerId = customerId;
    switchTab('customers');
    renderCustomerForm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    alert('No se pudo convertir en cliente: ' + err.message);
  }
}

// ---------------- Equipo: miembros actuales ----------------

let teamMembers = [];
let currentUserUid = null;

async function loadTeamMembers() {
  teamMembers = await window.ErFirebase.fetchTeamMembers();
  renderTeamMemberList();
}

function renderTeamMemberList() {
  const list = document.getElementById('teamMemberList');
  if (!teamMembers.length) {
    list.innerHTML = '<p class="admin-empty">No hay miembros del equipo todavía.</p>';
    return;
  }
  list.innerHTML = teamMembers.map(m => `
    <div class="admin-row">
      <div class="info">
        <strong>${esc(m.name) || esc(m.email) || '(sin datos)'}</strong>
        <span>${esc(m.role)}${m.email ? ' · ' + esc(m.email) : ''}</span>
      </div>
      <div class="actions">
        ${m.uid === currentUserUid
          ? '<span style="font-size:.85rem; color:var(--ink-soft);">(tu cuenta)</span>'
          : `<button class="btn btn-light btn-sm" data-remove-team="${esc(m.uid)}" type="button">Quitar acceso</button>`}
      </div>
    </div>`).join('');
}

async function removeTeamMemberById(uid) {
  const member = teamMembers.find(m => m.uid === uid);
  if (!confirm(`¿Quitarle el acceso a "${member ? (member.email || uid) : uid}"?`)) return;
  try {
    await window.ErFirebase.removeTeamMember(uid);
    await loadTeamMembers();
  } catch (err) {
    alert('No se pudo quitar el acceso: ' + err.message);
  }
}

function renderInviteList() {
  const list = document.getElementById('inviteList');
  if (!list) return;
  if (!invites.length) {
    list.innerHTML = '<p class="admin-empty">Todavía no has generado invitaciones.</p>';
    return;
  }
  const sorted = [...invites].sort((a, b) => (a.used === b.used) ? 0 : (a.used ? 1 : -1));
  list.innerHTML = sorted.map(inv => `
    <div class="admin-row">
      <div class="info">
        <strong style="font-family:monospace; letter-spacing:.05em;">${esc(inv.id)}</strong>
        <span>${inv.email ? esc(inv.email) : 'Cualquier correo'}</span>
      </div>
      <div class="pills">
        ${inv.used ? '<span class="tag-pill">Usada</span>' : '<span class="tag-pill">Disponible</span>'}
      </div>
    </div>`).join('');
}

function applyRoleUI() {
  const isCollaborator = currentUserRole === 'colaborador';
  const catBtn = document.getElementById('tabBtnCategories');
  const teamBtn = document.getElementById('tabBtnTeam');
  const homeBtn = document.getElementById('tabBtnHome');
  const leadsBtn = document.getElementById('tabBtnLeads');
  if (catBtn) catBtn.style.display = isCollaborator ? 'none' : '';
  if (teamBtn) teamBtn.style.display = isCollaborator ? 'none' : '';
  if (homeBtn) homeBtn.style.display = isCollaborator ? 'none' : '';
  if (leadsBtn) leadsBtn.style.display = isCollaborator ? 'none' : '';
  const commentsBtn = document.getElementById('tabBtnComments');
  if (commentsBtn) commentsBtn.style.display = isCollaborator ? 'none' : '';
  const pagesBtn = document.getElementById('tabBtnPages');
  if (pagesBtn) pagesBtn.style.display = isCollaborator ? 'none' : '';
  switchTab(isCollaborator ? 'products' : 'categories');
}

// ---------------- Pedidos ----------------
// Dos estados independientes a proposito: un mueble puede estar entregado y
// sin pagar, o pagado y sin entregar. Con una sola lista habria que elegir
// cual de los dos hechos registrar, y el otro -- que suele ser el que hay que
// perseguir -- se perderia.

const ESTADOS_PEDIDO = [
  { value: 'cotizado',   label: 'Cotizado' },
  { value: 'en_proceso', label: 'En proceso' },
  { value: 'listo',      label: 'Listo' },
  { value: 'entregado',  label: 'Entregado' },
  { value: 'cancelado',  label: 'Cancelado' }
];

const ESTADOS_PAGO = [
  { value: 'sin_anticipo', label: 'Sin anticipo' },
  { value: 'anticipo',     label: 'Anticipo pagado' },
  { value: 'pagado',       label: 'Pagado completo' }
];

let orders = [];
let editingOrderId = null;

function etiquetaEstado(lista, valor) {
  const e = lista.find(x => x.value === valor);
  return e ? e.label : '';
}

function opcionesHtml(lista, seleccionado, todosLabel) {
  const primera = todosLabel ? `<option value="">${esc(todosLabel)}</option>` : '';
  return primera + lista.map(o =>
    `<option value="${esc(o.value)}"${o.value === seleccionado ? ' selected' : ''}>${esc(o.label)}</option>`
  ).join('');
}

function pesos(n) {
  const v = Number(n) || 0;
  return '$' + v.toLocaleString('es-CO');
}

// Saldo = lo que falta por cobrar. Es el numero que de verdad importa.
function saldoDe(o) {
  return Math.max(0, (Number(o.value) || 0) - (Number(o.deposit) || 0));
}

function renderOrderForm() {
  const editing = orders.find(o => o.id === editingOrderId);
  const form = document.getElementById('orderForm');

  document.getElementById('ord-customer').innerHTML =
    '<option value="">Elige un cliente</option>' +
    customers.map(c => `<option value="${esc(c.id)}"${editing && editing.customerId === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('');

  document.getElementById('ord-status').innerHTML =
    opcionesHtml(ESTADOS_PEDIDO, editing ? editing.status : 'cotizado');
  document.getElementById('ord-payment-status').innerHTML =
    opcionesHtml(ESTADOS_PAGO, editing ? editing.paymentStatus : 'sin_anticipo');
  document.getElementById('ord-material').innerHTML =
    materialOptionsHtml(editing ? editing.material : '');

  const campos = {
    'ord-product': 'product', 'ord-value': 'value', 'ord-deposit': 'deposit',
    'ord-payment-method': 'paymentMethod', 'ord-money-place': 'moneyPlace',
    'ord-balance-date': 'balanceDate', 'ord-delivery-date': 'deliveryDate',
    'ord-address': 'address', 'ord-notes': 'notes'
  };
  Object.entries(campos).forEach(([id, campo]) => {
    document.getElementById(id).value = editing ? (editing[campo] ?? '') : '';
  });

  document.getElementById('orderFormTitle').textContent =
    editing ? `Editar pedido: ${editing.product}` : 'Agregar pedido';
  document.getElementById('orderCancelBtn').style.display = editing ? '' : 'none';
  actualizarSaldoEnFormulario();
}

function actualizarSaldoEnFormulario() {
  const total = Number(document.getElementById('ord-value').value) || 0;
  const anticipo = Number(document.getElementById('ord-deposit').value) || 0;
  const nota = document.getElementById('ordBalance');
  if (!total && !anticipo) { nota.textContent = ''; return; }
  const saldo = Math.max(0, total - anticipo);
  nota.textContent = saldo > 0
    ? `Saldo pendiente: ${pesos(saldo)}`
    : 'Sin saldo pendiente.';
  nota.className = 'balance-note' + (saldo > 0 ? ' pendiente' : ' saldado');
}

function pedidosFiltrados() {
  const texto = document.getElementById('orderSearch').value.trim().toLowerCase();
  const estado = document.getElementById('orderStatusFilter').value;
  const pago = document.getElementById('orderPaymentFilter').value;

  return orders.filter(o => {
    if (estado && o.status !== estado) return false;
    if (pago && o.paymentStatus !== pago) return false;
    if (!texto) return true;
    return [o.customerName, o.product, o.address].some(v =>
      String(v || '').toLowerCase().includes(texto));
  });
}

function renderOrderTotals(lista) {
  const box = document.getElementById('orderTotals');
  if (!lista.length) { box.innerHTML = ''; return; }

  const activos = lista.filter(o => o.status !== 'cancelado');
  const porCobrar = activos.reduce((a, o) => a + saldoDe(o), 0);
  const vendido = activos.reduce((a, o) => a + (Number(o.value) || 0), 0);
  const entregadosSinPagar = activos.filter(o => o.status === 'entregado' && o.paymentStatus !== 'pagado').length;

  box.innerHTML = `
    <div class="stage-chip"><strong>${lista.length}</strong><span>pedido(s)</span></div>
    <div class="stage-chip"><strong>${pesos(vendido)}</strong><span>valor total</span></div>
    <div class="stage-chip stage-no_compro"><strong>${pesos(porCobrar)}</strong><span>por cobrar</span></div>
    ${entregadosSinPagar ? `<div class="stage-chip stage-no_compro"><strong>${entregadosSinPagar}</strong><span>entregado(s) sin pagar</span></div>` : ''}`;
}

function renderOrderList() {
  const list = document.getElementById('orderList');
  const lista = pedidosFiltrados();

  document.getElementById('orderCount').textContent =
    lista.length === orders.length
      ? `${orders.length} pedido(s)`
      : `${lista.length} de ${orders.length}`;

  renderOrderTotals(lista);

  if (!orders.length) {
    list.innerHTML = '<p class="admin-empty">Todavía no hay pedidos. Agrega el primero con el formulario de arriba.</p>';
    return;
  }
  if (!lista.length) {
    list.innerHTML = '<p class="admin-empty">Ningún pedido coincide con la búsqueda.</p>';
    return;
  }

  list.innerHTML = lista.map(o => {
    const saldo = saldoDe(o);
    const detalle = [
      o.material ? materialLabel(o.material) : '',
      o.value ? pesos(o.value) : '',
      o.deliveryDate ? 'entrega ' + o.deliveryDate : ''
    ].filter(Boolean).join(' · ');

    const alerta = o.status === 'entregado' && o.paymentStatus !== 'pagado' && saldo > 0
      ? `<span class="tag-pill tag-alerta">debe ${pesos(saldo)}</span>` : '';

    return `
      <div class="admin-row">
        <div class="info">
          <strong>${esc(o.product || '(sin pieza)')}</strong>
          <span>${esc(o.customerName || '(sin cliente)')}${detalle ? ' · ' + esc(detalle) : ''}</span>
          ${saldo > 0 ? `<span>Saldo: ${pesos(saldo)}${o.balanceDate ? ' · pago acordado ' + esc(o.balanceDate) : ''}</span>` : ''}
        </div>
        <div class="pills">
          <span class="tag-pill estado-${esc(o.status || '')}">${esc(etiquetaEstado(ESTADOS_PEDIDO, o.status))}</span>
          <span class="tag-pill pago-${esc(o.paymentStatus || '')}">${esc(etiquetaEstado(ESTADOS_PAGO, o.paymentStatus))}</span>
          ${alerta}
        </div>
        <div class="actions">
          ${currentUserRole === 'admin' ? `
            <button class="btn btn-outline btn-sm" data-edit-order="${esc(o.id)}" type="button">Editar</button>
            <button class="btn btn-light btn-sm" data-delete-order="${esc(o.id)}" type="button">Eliminar</button>` : ''}
        </div>
      </div>`;
  }).join('');
}

async function saveOrderFromForm(e) {
  e.preventDefault();
  const customerId = document.getElementById('ord-customer').value;
  const product = document.getElementById('ord-product').value.trim();
  if (!customerId) { alert('Elige a qué cliente pertenece el pedido.'); return; }
  if (!product) { alert('Escribe qué pieza es.'); return; }

  const cliente = customers.find(c => c.id === customerId);
  const btn = document.getElementById('orderSaveBtn');
  btn.disabled = true;
  btn.textContent = 'Guardando...';
  try {
    await window.ErFirebase.saveOrder(editingOrderId, {
      customerId,
      // Se guarda el nombre ademas del id para poder buscar y listar sin
      // tener que cruzar con la coleccion de clientes en cada fila.
      customerName: cliente ? cliente.name : '',
      product,
      material: document.getElementById('ord-material').value,
      value: Number(document.getElementById('ord-value').value) || 0,
      deposit: Number(document.getElementById('ord-deposit').value) || 0,
      paymentMethod: document.getElementById('ord-payment-method').value.trim(),
      moneyPlace: document.getElementById('ord-money-place').value.trim(),
      balanceDate: document.getElementById('ord-balance-date').value,
      deliveryDate: document.getElementById('ord-delivery-date').value,
      address: document.getElementById('ord-address').value.trim(),
      notes: document.getElementById('ord-notes').value.trim(),
      status: document.getElementById('ord-status').value,
      paymentStatus: document.getElementById('ord-payment-status').value
    });
    editingOrderId = null;
    await loadOrders();
    document.getElementById('orderForm').reset();
    renderOrderForm();
  } catch (err) {
    alert('No se pudo guardar el pedido: ' + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Guardar pedido';
  }
}

async function loadOrders() {
  try {
    orders = await window.ErFirebase.fetchOrders();
  } catch (err) {
    // Igual que con los comentarios: que un fallo aqui no tumbe el panel.
    console.error('No se pudieron cargar los pedidos:', err);
    orders = [];
    document.getElementById('orderList').innerHTML =
      `<p class="admin-empty" style="color:#9A3B2A;">No se pudieron leer los pedidos: <strong>${esc(err.message || '')}</strong><br>Falta agregar la regla de la colección <code>orders</code> en la consola de Firebase. Está en <code>docs/firestore.rules</code>.</p>`;
    return;
  }
  renderOrderList();
  renderOrderForm();
}

// ---------------- Comentarios de clientes ----------------

const STAGE_LABELS = {
  compro:    'Compró',
  encargado: 'Encargado, esperando',
  cotizo:    'Cotizó, lo está pensando',
  no_compro: 'No compró',
  otro:      'Otra cosa'
};

// El conteo por etapa es lo que muestra donde se esta cayendo la venta.
function renderCommentStats() {
  const box = document.getElementById('commentStats');
  if (!comments.length) { box.innerHTML = ''; return; }

  const counts = {};
  for (const c of comments) counts[c.stage || 'otro'] = (counts[c.stage || 'otro'] || 0) + 1;

  box.innerHTML = Object.keys(STAGE_LABELS)
    .filter(k => counts[k])
    .map(k => `<div class="stage-chip stage-${k}"><strong>${counts[k]}</strong><span>${esc(STAGE_LABELS[k])}</span></div>`)
    .join('');
}

function renderCommentList() {
  const list = document.getElementById('commentList');

  // El contador de la pestaña avisa sin tener que entrar a mirar.
  const pendientes = comments.filter(c => !c.published).length;
  const badge = document.getElementById('pendingBadge');
  badge.textContent = pendientes;
  badge.hidden = pendientes === 0;

  if (commentsError) {
    list.innerHTML = `<p class="admin-empty" style="color:#9A3B2A;">
      No se pudieron leer los comentarios: <strong>${esc(commentsError.message || '')}</strong><br>
      Falta agregar la regla de la colección <code>testimonials</code> en la consola de Firebase.
      Está en <code>docs/reglas-firestore-comentarios.md</code>.</p>`;
    return;
  }

  if (!comments.length) {
    list.innerHTML = '<p class="admin-empty">Todavía no ha llegado ningún comentario. Manda el enlace de arriba por WhatsApp después de cada entrega.</p>';
    return;
  }

  // Lo que falta revisar va primero; dentro de cada grupo, lo más reciente.
  const ordenados = [...comments].sort((a, b) => Number(!!a.published) - Number(!!b.published));
  list.innerHTML = ordenados.map(c => {
    const when = c.createdAt && c.createdAt.toDate ? c.createdAt.toDate().toLocaleString('es-CO') : '';
    const who = [c.name, c.city].filter(Boolean).join(' · ');
    const stage = STAGE_LABELS[c.stage] || STAGE_LABELS.otro;
    return `
      <div class="admin-row${c.published ? '' : ' is-pending'}">
        <div class="info">
          <strong>${esc(who || '(sin nombre)')}</strong>
          <span>${esc(stage)}${c.piece ? ' · ' + esc(c.piece) : ''}${when ? ' · ' + when : ''}</span>
          <span class="quote-preview">"${esc(c.quote || '')}"</span>
        </div>
        <div class="pills">
          <span class="tag-pill">${c.published ? 'Publicado' : 'Sin publicar'}</span>
        </div>
        <div class="actions">
          <button class="btn btn-outline btn-sm" data-toggle-comment="${esc(c.id)}" type="button">${c.published ? 'Ocultar' : 'Publicar'}</button>
          <button class="btn btn-light btn-sm" data-delete-comment="${esc(c.id)}" type="button">Eliminar</button>
        </div>
      </div>`;
  }).join('');
}

function bindCommentActions() {
  const list = document.getElementById('commentList');

  list.addEventListener('click', async (e) => {
    const toggle = e.target.closest('[data-toggle-comment]');
    if (toggle) {
      const c = comments.find(x => x.id === toggle.dataset.toggleComment);
      if (!c) return;
      // Al publicar el primero le damos un orden al final de la fila.
      const order = c.order != null ? c.order : comments.filter(x => x.published).length;
      await window.ErFirebase.updateTestimonial(c.id, { published: !c.published, order });
      await loadComments();
      return;
    }

    const del = e.target.closest('[data-delete-comment]');
    if (del) {
      if (!confirm('¿Eliminar este comentario? No se puede deshacer.')) return;
      await window.ErFirebase.deleteTestimonial(del.dataset.deleteComment);
      await loadComments();
    }
  });

  document.getElementById('copyOpinionLink').addEventListener('click', async (e) => {
    const url = new URL('/contacto#comentario', location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      e.target.textContent = 'Copiado';
      setTimeout(() => { e.target.textContent = 'Copiar'; }, 1800);
    } catch (err) {
      prompt('Copia este enlace:', url);
    }
  });
}

// Si falla (tipicamente porque falta la regla de Firestore), se avisa en su
// propio panel y no se propaga: lo demas del panel tiene que seguir cargando.
async function loadComments() {
  try {
    comments = await window.ErFirebase.fetchAllTestimonials();
    commentsError = null;
  } catch (err) {
    comments = [];
    commentsError = err;
    console.error('No se pudieron cargar los comentarios:', err);
  }
  renderCommentStats();
  renderCommentList();
}

function switchTab(tab) {
  document.getElementById('categoriesPanel').style.display = tab === 'categories' ? '' : 'none';
  document.getElementById('productsPanel').style.display = tab === 'products' ? '' : 'none';
  document.getElementById('pagesPanel').style.display = tab === 'pages' ? '' : 'none';
  document.getElementById('customersPanel').style.display = tab === 'customers' ? '' : 'none';
  document.getElementById('leadsPanel').style.display = tab === 'leads' ? '' : 'none';
  document.getElementById('ordersPanel').style.display = tab === 'orders' ? '' : 'none';
  document.getElementById('commentsPanel').style.display = tab === 'comments' ? '' : 'none';
  document.getElementById('homePanel').style.display = tab === 'home' ? '' : 'none';
  document.getElementById('teamPanel').style.display = tab === 'team' ? '' : 'none';
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
}

function wireEvents() {
  document.querySelectorAll('.admin-tab').forEach(t => {
    t.addEventListener('click', () => switchTab(t.dataset.tab));
  });

  document.getElementById('categoryForm').addEventListener('submit', saveCategoryFromForm);

  // El identificador (y por tanto la URL) sigue al nombre mientras se escribe.
  // Si alguien lo edita a mano, se respeta y deja de seguirlo.
  const catLabel = document.getElementById('cat-label');
  const catId = document.getElementById('cat-id');
  catLabel.addEventListener('input', () => {
    if (!catIdTouched) catId.value = slugify(catLabel.value);
    revisarDireccionCategoria();
  });
  catId.addEventListener('input', () => { catIdTouched = true; revisarDireccionCategoria(); });
  document.getElementById('categoryCancelBtn').addEventListener('click', () => {
    editingCategoryId = null;
    document.getElementById('categoryForm').reset();
    renderCategoryForm();
  });
  document.getElementById('categoryList').addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit-cat]');
    const delBtn = e.target.closest('[data-delete-cat]');
    const toggleBtn = e.target.closest('[data-toggle-active-cat]');
    if (editBtn) { editingCategoryId = editBtn.dataset.editCat; renderCategoryForm(); window.scrollTo({ top: document.getElementById('categoryForm').offsetTop - 100, behavior: 'smooth' }); }
    if (delBtn) deleteCategoryById(delBtn.dataset.deleteCat);
    if (toggleBtn) toggleCategoryActive(toggleBtn.dataset.toggleActiveCat);
  });

  document.getElementById('productForm').addEventListener('submit', saveProductFromForm);
  document.getElementById('productCancelBtn').addEventListener('click', () => {
    editingProductId = null;
    document.getElementById('productForm').reset();
    renderProductForm();
  });
  document.getElementById('productList').addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit-prod]');
    const delBtn = e.target.closest('[data-delete-prod]');
    const toggleBtn = e.target.closest('[data-toggle-active-prod]');
    if (editBtn) { editingProductId = editBtn.dataset.editProd; renderProductForm(); window.scrollTo({ top: document.getElementById('productForm').offsetTop - 100, behavior: 'smooth' }); }
    if (delBtn) deleteProductById(delBtn.dataset.deleteProd);
    if (toggleBtn) toggleProductActive(toggleBtn.dataset.toggleActiveProd);
  });
  document.getElementById('productFilter').addEventListener('change', renderProductList);
  document.getElementById('prod-category').addEventListener('change', () =>
    renderCategoriasAdicionales(categoriasAdicionalesMarcadas()));
  document.getElementById('prod-material').addEventListener('change', revisarExterior);
  document.getElementById('prod-extra-categories').addEventListener('change', revisarExterior);
  const rutaInput = document.getElementById('prod-image-path');
  conectarGaleriaProducto();
  conectarSubidaMultiple();
  document.getElementById('prodAltList').addEventListener('input', (e) => {
    const campo = e.target.closest('[data-alt]');
    if (!campo) return;
    const url = fotosProducto[Number(campo.dataset.alt)];
    if (url) altProducto[url] = campo.value;
  });
  document.getElementById('prod-seo-title').addEventListener('input', actualizarContadoresSeo);
  document.getElementById('prod-seo-desc').addEventListener('input', actualizarContadoresSeo);
  document.getElementById('prod-seo-title-en').addEventListener('input', actualizarContadoresSeo);
  document.getElementById('prod-seo-desc-en').addEventListener('input', actualizarContadoresSeo);
  conectarPortada();
  document.getElementById('catFotoOpciones').addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat-foto]');
    if (!b) return;
    fotoColeccionSel.url = b.dataset.catFoto;
    renderFotoColeccion();
  });
  document.getElementById('catFotoEnfoque').addEventListener('change', (e) => { fotoColeccionSel.enfoque = e.target.value; renderFotoColeccion(); });
  document.getElementById('catFotoQuitar').addEventListener('click', () => { fotoColeccionSel = { url: '', enfoque: '' }; renderFotoColeccion(); });
  document.getElementById('reorgPreviewBtn').addEventListener('click', revisarReorganizacion);
  document.getElementById('backupBtn').addEventListener('click', descargarRespaldo);
  document.getElementById('restoreBtn').addEventListener('click', restaurarRespaldo);
  document.getElementById('matTableToggle').addEventListener('click', () => {
    const wrap = document.getElementById('matTableWrap');
    wrap.hidden = !wrap.hidden;
    document.getElementById('matTableToggle').textContent = wrap.hidden ? 'Abrir la tabla' : 'Cerrar la tabla';
    if (!wrap.hidden) renderTablaMateriales();
  });
  document.getElementById('matTable').addEventListener('change', marcarFilaMateriales);
  document.getElementById('matTableSave').addEventListener('click', guardarTablaMateriales);
  document.getElementById('reorgApplyBtn').addEventListener('click', aplicarReorganizacion);
  const agregarRuta = () => {
    const ruta = rutaInput.value.trim();
    if (!ruta) return;
    agregarFotos([ruta]);
    rutaInput.value = '';
  };
  document.getElementById('addPathBtn').addEventListener('click', agregarRuta);
  rutaInput.addEventListener('keydown', (e) => {
    // Enter aqui agregaria la foto y enviaria el formulario a la vez.
    if (e.key === 'Enter') { e.preventDefault(); agregarRuta(); }
  });
  document.getElementById('materialImagesForm').addEventListener('submit', saveMaterialImagesFromForm);
  MATERIALES_FOTO.forEach(k => {
    conectarSubida({ fileId: `mat-${k}-file`, pathId: `mat-${k}-path`,
                     statusId: `mat${capitalizar(k)}Status`, previewId: `mat${capitalizar(k)}Preview` });
  });

  conectarSubida({ fileId: 'home-hero-file', pathId: 'home-hero-path',
                   statusId: 'heroUploadStatus', previewId: 'homeHeroPreview' });
  conectarSubida({ fileId: 'home-about-file', pathId: 'home-about-path',
                   statusId: 'aboutUploadStatus', previewId: 'homeAboutPreview' });

  document.getElementById('catIdFixBtn').addEventListener('click', () => {
    const nuevo = slugify(document.getElementById('cat-label').value.trim());
    if (!nuevo) return;
    document.getElementById('cat-id').value = nuevo;
    catIdTouched = true;            // asi saveCategoryFromForm hace el renombrado
    revisarDireccionCategoria();
  });

  document.getElementById('suggestPathBtn').addEventListener('click', () => {
    const nombre = document.getElementById('prod-name').value.trim();
    const ruta = rutaSugerida(nombre);
    if (!ruta) { alert('Escribe primero el nombre de la pieza.'); return; }
    rutaInput.value = ruta;
  });
  document.getElementById('seedBtn').addEventListener('click', runSeed);
  document.getElementById('wipeBtn').addEventListener('click', runWipe);
  // ----- Clientes: buscador -----
  document.getElementById('customerSearch').addEventListener('input', renderCustomerList);

  // ----- Pedidos -----
  document.getElementById('orderStatusFilter').innerHTML = opcionesHtml(ESTADOS_PEDIDO, '', 'Todos los estados');
  document.getElementById('orderPaymentFilter').innerHTML = opcionesHtml(ESTADOS_PAGO, '', 'Todos los pagos');
  document.getElementById('orderForm').addEventListener('submit', saveOrderFromForm);
  document.getElementById('orderSearch').addEventListener('input', renderOrderList);
  document.getElementById('orderStatusFilter').addEventListener('change', renderOrderList);
  document.getElementById('orderPaymentFilter').addEventListener('change', renderOrderList);
  ['ord-value', 'ord-deposit'].forEach(id =>
    document.getElementById(id).addEventListener('input', actualizarSaldoEnFormulario));
  document.getElementById('orderCancelBtn').addEventListener('click', () => {
    editingOrderId = null;
    document.getElementById('orderForm').reset();
    renderOrderForm();
  });
  document.getElementById('orderList').addEventListener('click', async (e) => {
    const edit = e.target.closest('[data-edit-order]');
    if (edit) {
      editingOrderId = edit.dataset.editOrder;
      renderOrderForm();
      window.scrollTo({ top: document.getElementById('orderFormCard').offsetTop - 100, behavior: 'smooth' });
      return;
    }
    const del = e.target.closest('[data-delete-order]');
    if (del) {
      if (!confirm('¿Eliminar este pedido? No se puede deshacer.')) return;
      await window.ErFirebase.deleteOrder(del.dataset.deleteOrder);
      await loadOrders();
    }
  });

  bindCommentActions();

  document.getElementById('logoutBtn').addEventListener('click', () => window.ErFirebase.signOut());

  document.getElementById('showSignupLink').addEventListener('click', (e) => {
    e.preventDefault();
    showView('signupView');
  });
  document.getElementById('showLoginLink').addEventListener('click', (e) => {
    e.preventDefault();
    showView('loginView');
  });

  document.getElementById('signupForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const code = document.getElementById('signup-code').value.trim();
    const name = document.getElementById('signup-name').value.trim();
    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const errorEl = document.getElementById('signupError');
    errorEl.textContent = '';
    const btn = e.target.querySelector('button[type="submit"]');
    btn.disabled = true;
    try {
      await window.ErFirebase.redeemInviteAndSignUp(code, name, email, password);
      // onAuthChange lleva a la persona directo al panel.
    } catch (err) {
      errorEl.textContent = err.message || 'No se pudo crear la cuenta. Revisa el código e intenta de nuevo.';
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById('home-hero-path').addEventListener('input', (e) => handleHomeImageSelect(e, 'homeHeroPreview'));
  document.getElementById('home-about-path').addEventListener('input', (e) => handleHomeImageSelect(e, 'homeAboutPreview'));
  document.getElementById('homeImagesForm').addEventListener('submit', saveHomeImagesFromForm);
  document.getElementById('whatsappForm').addEventListener('submit', saveWhatsappFromForm);
  document.getElementById('googleTagForm').addEventListener('submit', saveGoogleTagFromForm);

  document.getElementById('leadList').addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-delete-lead]');
    const convertBtn = e.target.closest('[data-convert-lead]');
    if (delBtn) deleteLeadById(delBtn.dataset.deleteLead);
    if (convertBtn) convertLeadById(convertBtn.dataset.convertLead);
  });
  document.getElementById('leadList').addEventListener('change', (e) => {
    const checkbox = e.target.closest('[data-contacted]');
    if (checkbox) toggleLeadContacted(checkbox.dataset.contacted, checkbox.checked);
  });

  document.getElementById('customerForm').addEventListener('submit', saveCustomerFromForm);
  document.getElementById('customerCancelBtn').addEventListener('click', () => {
    editingCustomerId = null;
    document.getElementById('customerForm').reset();
    renderCustomerForm();
  });
  document.getElementById('customerList').addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-edit-cust]');
    const delBtn = e.target.closest('[data-delete-cust]');
    if (editBtn) { editingCustomerId = editBtn.dataset.editCust; renderCustomerForm(); window.scrollTo({ top: document.getElementById('customerForm').offsetTop - 100, behavior: 'smooth' }); }
    if (delBtn) deleteCustomerById(delBtn.dataset.deleteCust);
  });
  document.getElementById('purchaseForm').addEventListener('submit', savePurchaseFromForm);
  document.getElementById('purchaseList').addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-delete-purchase]');
    if (delBtn) deletePurchaseById(delBtn.dataset.deletePurchase);
  });

  document.getElementById('teamMemberList').addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-team]');
    if (removeBtn) removeTeamMemberById(removeBtn.dataset.removeTeam);
  });

  document.getElementById('noAccessLogoutBtn').addEventListener('click', () => window.ErFirebase.signOut());

  document.getElementById('inviteForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('invite-email');
    try {
      const code = await window.ErFirebase.createInvite(emailInput.value.trim());
      document.getElementById('newInviteCode').textContent = code;
      document.getElementById('newInviteBox').style.display = '';
      emailInput.value = '';
      invites = await window.ErFirebase.fetchInvites();
      renderInviteList();
    } catch (err) {
      alert('No se pudo generar la invitación: ' + err.message);
    }
  });

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const errorEl = document.getElementById('loginError');
    errorEl.textContent = '';
    try {
      await window.ErFirebase.signIn(email, password);
      // onAuthChange se encarga de mostrar el panel.
    } catch (err) {
      errorEl.textContent = 'No se pudo iniciar sesión. Revisa el correo y la contraseña.';
    }
  });
}

function showView(name) {
  ['loginView', 'signupView', 'noAccessView', 'adminView'].forEach(id => {
    document.getElementById(id).style.display = id === name ? '' : 'none';
  });
}

let currentUserEmail = '';

async function enterAdminView() {
  currentUserRole = await window.ErFirebase.fetchMyRole();
  if (!currentUserRole) {
    showView('noAccessView');
    return;
  }
  showView('adminView');
  document.getElementById('adminUserEmail').textContent = currentUserEmail;
  applyRoleUI();
  await loadData();
}

document.addEventListener('DOMContentLoaded', () => {
  wireEvents();
  switchTab('categories');

  const waitForFirebase = setInterval(() => {
    if (!window.ErFirebase) return;
    clearInterval(waitForFirebase);

    window.ErFirebase.onAuthChange(async (user) => {
      if (!user) {
        showView('loginView');
        return;
      }
      currentUserEmail = user.email;
      currentUserUid = user.uid;
      await enterAdminView();
    });
  }, 50);
});

// El Remanso — Lo interactivo del sitio (rediseno). Todo el contenido ya
// viene en el HTML; esto solo agrega: menu del celular, WhatsApp con su
// mensaje y su medicion, galeria, selector de material, filtros, compartir,
// formularios y el mapa que carga al tocarlo. No lee Firestore al abrir: solo
// lo carga al enviar un formulario, para guardar el registro.

(function () {
  'use strict';
  var NUMERO = '573104599629';
  // Idioma de la pagina: los textos que arma este archivo salen en ese idioma.
  var EN = document.documentElement.lang === 'en';
  function T(es, en) { return EN ? en : es; }
  var ANUNCIO = T(' (vi su anuncio)', ' (I saw your ad)');

  function medir(evento, datos) {
    if (typeof window.gtag === 'function') window.gtag('event', evento, datos || {});
  }
  function pagina() { return location.pathname || '/'; }

  // ---------- Google Ads: la visita vino de un anuncio ----------
  // El gclid se guarda durante toda la visita: si la persona navega antes de
  // escribir, el "(vi su anuncio)" no se pierde (brief 9.1).
  var deAnuncio = false;
  try {
    if (/[?&]gclid=/.test(location.search)) sessionStorage.setItem('er_anuncio', '1');
    deAnuncio = sessionStorage.getItem('er_anuncio') === '1';
  } catch (e) { deAnuncio = /[?&]gclid=/.test(location.search); }

  function waUrl(msg) {
    return 'https://wa.me/' + NUMERO + '?text=' + encodeURIComponent(msg + (deAnuncio ? ANUNCIO : ''));
  }
  function refrescarWa(a) {
    if (a.dataset.wa) a.href = waUrl(a.dataset.wa);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('a[data-wa]').forEach(refrescarWa);

    // ---------- Menu del celular ----------
    var boton = document.querySelector('.menu-boton');
    var menu = document.getElementById('menu-principal');
    if (boton && menu) {
      boton.addEventListener('click', function () {
        var abierto = menu.classList.toggle('abierto');
        boton.setAttribute('aria-expanded', String(abierto));
        boton.setAttribute('aria-label', abierto ? T('Cerrar el menú', 'Close menu') : T('Abrir el menú', 'Open menu'));
      });
    }

    // ---------- "Nuevo" se quita solo ----------
    // La pagina se publica cada pocas horas: aqui se revisa la fecha en vivo.
    var ahora = Date.now();
    document.querySelectorAll('[data-nuevo-hasta]').forEach(function (el) {
      if (Number(el.dataset.nuevoHasta) <= ahora) el.remove();
    });
    document.querySelectorAll('[data-nueva]').forEach(function (el) {
      if (Number(el.dataset.nueva) <= ahora) el.removeAttribute('data-nueva');
    });

    flotante();
    alinearEtiquetas();
    volverArriba();
    puntosCarrusel();
    filtros();
    galeria();
    selectorMaterial();
    meInteresa();
    formularios();
    mapa();
    idioma();
  });

  // ---------- Idioma ----------
  // El interruptor ES | EN se mide y recuerda la eleccion. A quien tiene el
  // navegador en el otro idioma se le ofrece, una sola vez, cambiar.
  function guardar(clave, valor) { try { localStorage.setItem(clave, valor); } catch (e) {} }
  function leer(clave) { try { return localStorage.getItem(clave); } catch (e) { return null; } }
  function idioma() {
    var actual = EN ? 'en' : 'es';
    document.addEventListener('click', function (ev) {
      var a = ev.target.closest && ev.target.closest('a[data-idioma]');
      if (!a) return;
      guardar('er_idioma', a.dataset.idioma);
      medir('cambiar_idioma', { pagina: pagina(), idioma: a.dataset.idioma, origen: a.closest('.aviso-idioma') ? 'aviso' : 'selector' });
    });
    var otro = actual === 'es' ? 'en' : 'es';
    var destino = document.querySelector('.idioma a[data-idioma="' + otro + '"]');
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    if (!destino || nav.slice(0, 2).toLowerCase() !== otro) return;
    if (leer('er_idioma') || leer('er_aviso_idioma')) return;
    var cab = document.querySelector('.encabezado');
    if (!cab) return;
    var aviso = document.createElement('div');
    aviso.className = 'aviso-idioma';
    aviso.lang = otro;
    var textos = otro === 'en'
      ? ['This page is also available in English.', 'View in English', 'Close']
      : ['Esta página también está en español.', 'Ver en español', 'Cerrar'];
    aviso.innerHTML = '<div class="contenedor"><p></p><a class="aviso-idioma__ir" data-idioma="' + otro + '"></a>' +
      '<button type="button" class="aviso-idioma__cerrar">&times;</button></div>';
    aviso.querySelector('p').textContent = textos[0];
    var ir = aviso.querySelector('a');
    ir.textContent = textos[1];
    ir.href = destino.getAttribute('href') + location.search + location.hash;
    ir.hreflang = otro;
    var cerrar = aviso.querySelector('button');
    cerrar.setAttribute('aria-label', textos[2]);
    cerrar.addEventListener('click', function () {
      guardar('er_aviso_idioma', '1');
      aviso.remove();
      medir('cerrar_aviso_idioma', { pagina: pagina(), idioma: otro });
    });
    cab.insertAdjacentElement('afterend', aviso);
  }

  // ---------- Medicion de clics ----------
  // origen: desde que parte de la pagina se hizo el clic (para saber que
  // botones y que tarjetas funcionan).
  function origenDe(el) {
    if (el.dataset.origen) return el.dataset.origen;
    var zonas = [['.wa-flotante', 'flotante'], ['.encabezado', 'encabezado'], ['.pie', 'pie'], ['.tarjeta-pieza', 'tarjeta'],
      ['.tarjeta-insignia', 'insignia'], ['.carrusel-colecciones', 'carrusel'], ['.rejilla-colecciones', 'colecciones'],
      ['.heroe', 'portada'], ['.ficha', 'ficha'], ['.cierre', 'cierre'], ['.modal', 'formulario'], ['.contacto', 'contacto'], ['.enlaces', 'enlaces']];
    for (var i = 0; i < zonas.length; i++) if (el.closest(zonas[i][0])) return zonas[i][1];
    return 'pagina';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    if (a.dataset.verPieza) {
      medir('ver_pieza', { pieza: a.dataset.verPieza.slice(0, 100), origen: origenDe(a), lista: pagina(), posicion: Number(a.dataset.posicion) || 0 });
    } else if (a.dataset.verColeccion) {
      medir('ver_coleccion', { coleccion: a.dataset.verColeccion, origen: origenDe(a), posicion: Number(a.dataset.posicion) || 0, pagina: pagina() });
    }
    if (/^https:\/\/wa\.me\//.test(a.href)) {
      refrescarWa(a);
      var datos = { pagina: pagina(), idioma: document.documentElement.lang || 'es', origen: origenDe(a) };
      if (a.dataset.pieza) datos.pieza = a.dataset.pieza.slice(0, 100);
      if (a.dataset.material) datos.material = a.dataset.material;
      medir('clic_whatsapp', datos);
    } else if (a.dataset.destino) {
      medir('clic_como_llegar', { destino: a.dataset.destino, pagina: pagina() });
    } else if (/instagram\.com/.test(a.href)) {
      medir('clic_instagram', { pagina: pagina() });
    }
  });

  // ---------- Filtros del catalogo (Destacados, Nuevos, colecciones) ----------
  function filtros() {
    var botones = document.querySelectorAll('[data-filtro]');
    if (!botones.length) return;
    var tarjetas = document.querySelectorAll('.tarjeta-pieza');
    var nuevos = document.querySelector('[data-filtro="nuevas"]');
    if (nuevos && !document.querySelector('.tarjeta-pieza[data-nueva]')) nuevos.hidden = true;
    botones.forEach(function (b) {
      b.addEventListener('click', function () {
        botones.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        var f = b.dataset.filtro;
        tarjetas.forEach(function (t) {
          var ver = f === 'todas' ||
            (f === 'destacadas' && t.hasAttribute('data-destacada')) ||
            (f === 'nuevas' && t.hasAttribute('data-nueva')) ||
            t.dataset.cat === f;
          t.hidden = !ver;
        });
        if (window.alinearEtiquetas) window.alinearEtiquetas();
        medir('filtrar_catalogo', { filtro: f });
      });
    });
    // /colecciones#nuevos y #destacados abren con el filtro puesto.
    var ancla = { '#nuevos': 'nuevas', '#destacados': 'destacadas' }[location.hash];
    var inicial = ancla && document.querySelector('[data-filtro="' + ancla + '"]:not([hidden])');
    if (inicial) { inicial.click(); document.getElementById('piezas').scrollIntoView(); }
  }

  // ---------- Galeria de la ficha y visor a pantalla completa ----------
  // La foto principal va en el marco fijo 3:2; las miniaturas la cambian. Al
  // tocar la principal se abre el visor con la foto completa, en su
  // proporcion real (brief 2.4).
  function galeria() {
    var g = document.querySelector('[data-galeria]');
    var datos = g && g.querySelector('[data-fotos]');
    var visor = document.getElementById('visor');
    if (!datos || !visor) return;
    var fotos = JSON.parse(datos.textContent);
    var img = g.querySelector('.galeria__img');
    var pieza = (document.querySelector('h1') || {}).textContent || '';
    var actual = 0;
    var vImg = visor.querySelector('.visor__img');
    var cuenta = visor.querySelector('.visor__cuenta');
    var ultimoFoco = null;

    function mostrar(i) {
      actual = (i + fotos.length) % fotos.length;
      img.srcset = fotos[actual].marco;
      if (fotos[actual].alt) img.alt = fotos[actual].alt;
      g.querySelectorAll('[data-foto]').forEach(function (x) {
        if (Number(x.dataset.foto) === actual) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current');
      });
    }
    function pintarVisor() {
      var f = fotos[actual].completa;
      vImg.src = f.src; vImg.width = f.w; vImg.height = f.h;
      vImg.alt = img.alt;
      cuenta.textContent = fotos.length > 1 ? (actual + 1) + ' / ' + fotos.length : '';
      visor.querySelectorAll('[data-visor-paso]').forEach(function (b) { b.hidden = fotos.length < 2; });
    }
    function abrir() {
      ultimoFoco = document.activeElement;
      pintarVisor();
      visor.hidden = false;
      document.body.style.overflow = 'hidden';
      visor.querySelector('[data-cerrar-visor]').focus();
      medir('ver_foto', { pieza: pieza.slice(0, 100) });
    }
    function cerrar() {
      visor.hidden = true;
      document.body.style.overflow = '';
      mostrar(actual);
      if (ultimoFoco) ultimoFoco.focus();
    }
    function paso(n) { actual = (actual + n + fotos.length) % fotos.length; pintarVisor(); }

    g.querySelectorAll('[data-foto]').forEach(function (b) {
      b.addEventListener('click', function () { mostrar(Number(b.dataset.foto)); });
    });
    g.querySelector('[data-ampliar]').addEventListener('click', abrir);
    visor.addEventListener('click', function (e) {
      var b = e.target.closest('[data-visor-paso]');
      if (b) paso(Number(b.dataset.visorPaso));
      else if (e.target.closest('[data-cerrar-visor]') || e.target === visor) cerrar();
    });
    document.addEventListener('keydown', function (e) {
      if (visor.hidden) return;
      if (e.key === 'Escape') cerrar();
      if (e.key === 'ArrowRight') paso(1);
      if (e.key === 'ArrowLeft') paso(-1);
    });
    var x0 = null;
    visor.addEventListener('touchstart', function (e) { x0 = e.changedTouches[0].clientX; }, { passive: true });
    visor.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) paso(dx < 0 ? 1 : -1);
      x0 = null;
    }, { passive: true });
  }

  // ---------- Boton flotante de WhatsApp ----------
  // Para que no tape contenido (brief 5.4): se oculta mientras se ve un boton
  // grande de WhatsApp de la pagina (ficha, primera pantalla, cierre) o las
  // acciones de la ficha, y vuelve a aparecer al seguir bajando.
  function flotante() {
    var boton = document.querySelector('.wa-flotante');
    if (!boton || !('IntersectionObserver' in window)) return;
    var visibles = new Set();
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) { if (e.isIntersecting) visibles.add(e.target); else visibles.delete(e.target); });
      boton.classList.toggle('wa-flotante--oculto', visibles.size > 0);
    }, { rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('main .btn-wa, main [data-me-interesa]').forEach(function (b) { io.observe(b); });
  }

  // ---------- Etiquetas alineadas por fila ----------
  // En cada fila de tarjetas, si alguna tiene etiqueta (Linea Insignia,
  // Nuevo...), las demas reservan ese alto para que los nombres queden
  // alineados; en las filas sin etiquetas no se reserva nada.
  function alinearEtiquetas() {
    var rejillas = document.querySelectorAll('.rejilla-piezas');
    if (!rejillas.length) return;
    var hacer = function () {
      rejillas.forEach(function (r) {
        var filas = {};
        r.querySelectorAll('.tarjeta-pieza:not([hidden])').forEach(function (t) {
          var e = t.querySelector('.etiquetas');
          if (!e) return;
          e.style.minHeight = '';
          var y = Math.round(t.offsetTop);
          (filas[y] = filas[y] || []).push(e);
        });
        Object.keys(filas).forEach(function (y) {
          var alto = Math.max.apply(null, filas[y].map(function (e) { return e.children.length ? e.offsetHeight : 0; }));
          if (alto) filas[y].forEach(function (e) { if (!e.children.length) e.style.minHeight = alto + 'px'; });
        });
      });
    };
    hacer();
    window.alinearEtiquetas = hacer;
    var espera;
    window.addEventListener('resize', function () { clearTimeout(espera); espera = setTimeout(hacer, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(hacer);
  }

  // ---------- Puntos del carrusel de colecciones (celular) ----------
  // Un punto por tarjeta: muestran que hay mas y en cual vas; al tocarlos
  // llevan a esa tarjeta. En computador las 5 van en fila y se ocultan (CSS).
  function puntosCarrusel() {
    document.querySelectorAll('.carrusel-colecciones').forEach(function (carrusel) {
      var tarjetas = Array.prototype.slice.call(carrusel.children);
      if (tarjetas.length < 2) return;
      var caja = document.createElement('div');
      caja.className = 'carrusel-puntos';
      caja.setAttribute('role', 'group');
      caja.setAttribute('aria-label', T('Colecciones del carrusel', 'Collections carousel'));
      var puntos = tarjetas.map(function (t, i) {
        var nombre = (t.querySelector('.tarjeta-coleccion__nombre') || {}).textContent || (T('Colección ', 'Collection ') + (i + 1));
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'carrusel-punto';
        b.setAttribute('aria-label', T('Ver ', 'See ') + nombre.trim());
        b.addEventListener('click', function () {
          carrusel.scrollTo({ left: t.offsetLeft - carrusel.offsetLeft - parseFloat(getComputedStyle(carrusel).scrollPaddingLeft || 0), behavior: 'smooth' });
        });
        caja.appendChild(b);
        return b;
      });
      carrusel.insertAdjacentElement('afterend', caja);
      var marcar = function () {
        var fin = carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth - 4;
        var paso = tarjetas[1].offsetLeft - tarjetas[0].offsetLeft;
        var actual = fin ? tarjetas.length - 1 : Math.round(carrusel.scrollLeft / paso);
        puntos.forEach(function (p, i) {
          if (i === actual) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current');
        });
      };
      carrusel.addEventListener('scroll', marcar, { passive: true });
      window.addEventListener('resize', marcar);
      marcar();
    });
  }

  // ---------- Volver arriba (como en el sitio anterior) ----------
  // Aparece tras bajar un poco; sube con desplazamiento suave (o directo si
  // la persona pidio menos movimiento en su sistema).
  function volverArriba() {
    var b = document.querySelector('.volver-arriba');
    if (!b) return;
    var revisar = function () {
      var ver = window.scrollY > 480;
      b.classList.toggle('visible', ver);
      b.tabIndex = ver ? 0 : -1;
    };
    window.addEventListener('scroll', revisar, { passive: true });
    revisar();
    b.addEventListener('click', function () {
      var suave = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      window.scrollTo({ top: 0, behavior: suave ? 'smooth' : 'auto' });
      var destino = document.getElementById('contenido');
      if (destino) { destino.setAttribute('tabindex', '-1'); destino.focus({ preventScroll: true }); }
    });
  }

  // ---------- Selector de material ----------
  function selectorMaterial() {
    var caja = document.querySelector('[data-selector-material]');
    if (!caja) return;
    var uso = caja.querySelector('[data-uso]');
    var wa = document.querySelector('[data-wa-pieza]');
    var pieza = caja.dataset.pieza;
    caja.querySelectorAll('[data-material]').forEach(function (b) {
      b.addEventListener('click', function () {
        caja.querySelectorAll('[data-material]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        uso.textContent = b.dataset.exterior === '1' ? T('Apta para exterior', 'Suitable for outdoors') : T('Para interior o espacios cubiertos', 'For indoors or covered spaces');
        var mat = b.dataset.material;
        if (wa) {
          wa.dataset.wa = EN
            ? "Hi Mueblería El Remanso, I'm writing from your website. I'm interested in the " + pieza + ' in ' + mat.toLowerCase() + '.'
            : 'Hola Mueblería El Remanso, les escribo desde la página web. Me interesa la pieza ' + pieza + ' en ' + mat.toLowerCase() + '.';
          wa.dataset.material = mat;
          refrescarWa(wa);
        }
      });
    });
  }

  // ---------- Compartir ----------
  var menuCompartir = null;
  function cerrarCompartir() { if (menuCompartir) { menuCompartir.remove(); menuCompartir = null; } }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-compartir]');
    if (!b) {
      if (menuCompartir && !e.target.closest('.menu-compartir')) cerrarCompartir();
      return;
    }
    var abierto = menuCompartir && menuCompartir.dataset.de === b.dataset.compartir;
    cerrarCompartir();
    if (abierto) return;
    var url = location.origin + b.dataset.compartir;
    var nombre = b.dataset.nombre;
    var texto = T('Mira esta pieza de Mueblería El Remanso, tejida a mano: ', 'Take a look at this handwoven piece by Mueblería El Remanso: ') + nombre;
    var m = document.createElement('div');
    m.className = 'menu-compartir';
    m.dataset.de = b.dataset.compartir;
    m.innerHTML = '<button type="button" data-accion="copiar">' + T('Copiar enlace', 'Copy link') + '</button>' +
      '<a target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(texto + '\n' + url) + '">' + T('Enviar por WhatsApp', 'Send via WhatsApp') + '</a>' +
      '<a href="mailto:?subject=' + encodeURIComponent(T('Una pieza de Mueblería El Remanso: ', 'A piece by Mueblería El Remanso: ') + nombre) + '&body=' + encodeURIComponent(texto + '\n\n' + url) + '">' + T('Enviar por correo', 'Send by email') + '</a>';
    document.body.appendChild(m);
    var r = b.getBoundingClientRect();
    var izq = Math.min(Math.max(8, r.right - m.offsetWidth), document.documentElement.clientWidth - m.offsetWidth - 8);
    m.style.left = (izq + window.scrollX) + 'px';
    m.style.top = (r.bottom + 8 + window.scrollY) + 'px';
    menuCompartir = m;
    m.addEventListener('click', function (ev) {
      var accion = ev.target.closest('[data-accion="copiar"]');
      medir('compartir_pieza', { pieza: nombre.slice(0, 100), medio: accion ? 'copiar' : (ev.target.closest('a') || {}).href && /wa\.me/.test(ev.target.closest('a').href) ? 'whatsapp' : 'correo' });
      if (accion) {
        var hecho = function () { accion.textContent = T('¡Enlace copiado!', 'Link copied!'); setTimeout(cerrarCompartir, 1200); };
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(hecho, hecho); else hecho();
      } else {
        setTimeout(cerrarCompartir, 100);
      }
    });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarCompartir(); });

  // ---------- Firebase solo al enviar un formulario ----------
  var firebase = null;
  function conFirebase() {
    if (!firebase) {
      firebase = import('/assets/js/firebase-init.js').then(function () { return window.ErFirebase; });
    }
    return firebase;
  }

  // ---------- Me interesa ----------
  function meInteresa() {
    var modal = document.getElementById('me-interesa');
    if (!modal) return;
    var form = modal.querySelector('form');
    var titulo = modal.querySelector('[data-mi-pieza]');
    var pieza = '';
    var ultimoFoco = null;
    function cerrar() { modal.hidden = true; document.body.style.overflow = ''; if (ultimoFoco) ultimoFoco.focus(); }
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-me-interesa]');
      if (b) {
        pieza = b.dataset.meInteresa;
        titulo.textContent = pieza;
        ultimoFoco = b;
        form.reset();
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
        form.querySelector('input').focus();
        medir('me_interesa', { pieza: pieza.slice(0, 100), pagina: pagina() });
      } else if (e.target === modal || e.target.closest('[data-cerrar]')) {
        cerrar();
      }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) cerrar(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var nombre = form.nombre.value.trim();
      var tel = form.telefono.value.trim();
      var msg = (EN
        ? ["Hi Mueblería El Remanso, I'm writing from your website. I'm interested in this piece:", 'Piece: ' + pieza, 'Name: ' + nombre, 'Phone: ' + tel, 'I accept the processing of my personal data.']
        : ['Hola Mueblería El Remanso, les escribo desde la página web. Me interesa esta pieza:', 'Pieza: ' + pieza, 'Nombre: ' + nombre, 'Teléfono: ' + tel, 'Acepto el tratamiento de mis datos personales.']).join('\n');
      window.open(waUrl(msg), '_blank');
      medir('formulario_enviado', { pagina: pagina(), formulario: 'me_interesa' });
      medir('clic_whatsapp', { pagina: pagina(), pieza: pieza.slice(0, 100) });
      conFirebase().then(function (fb) { return fb && fb.saveLead({ source: 'interes', product: pieza, name: nombre, phone: tel, consent: true }); }).catch(function () {});
      cerrar();
    });
  }

  // ---------- Formularios de contacto y comentario ----------
  function formularios() {
    var contacto = document.querySelector('[data-form="contacto"]');
    if (contacto) {
      contacto.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!contacto.reportValidity()) return;
        var nombre = contacto.nombre.value.trim();
        var tel = contacto.telefono.value.trim();
        var mensaje = contacto.mensaje.value.trim();
        var msg = (EN
          ? ["Hi Mueblería El Remanso, I'm writing from your website.", 'Name: ' + nombre, 'Phone: ' + tel, 'Message: ' + mensaje, 'I accept the processing of my personal data.']
          : ['Hola Mueblería El Remanso, les escribo desde la página web.', 'Nombre: ' + nombre, 'Teléfono: ' + tel, 'Mensaje: ' + mensaje, 'Acepto el tratamiento de mis datos personales.']).join('\n');
        window.open(waUrl(msg), '_blank');
        medir('formulario_enviado', { pagina: pagina(), formulario: 'contacto' });
        medir('clic_whatsapp', { pagina: pagina() });
        conFirebase().then(function (fb) { return fb && fb.saveLead({ source: 'contacto', name: nombre, phone: tel, message: mensaje, consent: true }); }).catch(function () {});
        contacto.reset();
      });
    }
    var opinion = document.querySelector('[data-form="comentario"]');
    if (opinion) {
      var aviso = opinion.querySelector('[data-msg]');
      opinion.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!opinion.reportValidity()) return;
        var boton = opinion.querySelector('button[type="submit"]');
        boton.disabled = true;
        aviso.textContent = '';
        aviso.className = 'formulario__msg';
        var datos = {
          name: opinion.nombre.value.trim(), city: opinion.ciudad.value.trim(), stage: opinion.etapa.value,
          piece: opinion.pieza.value.trim(), quote: opinion.mensaje.value.trim(), consent: true, order: 0
        };
        conFirebase().then(function (fb) { return fb.submitTestimonial(datos); }).then(function () {
          opinion.reset();
          aviso.textContent = T('¡Gracias! Recibimos tu comentario.', 'Thank you! We received your comment.');
          aviso.className = 'formulario__msg ok';
          medir('formulario_enviado', { pagina: pagina(), formulario: 'comentario' });
        }).catch(function () {
          aviso.textContent = T('No se pudo enviar. Inténtalo de nuevo o escríbenos por WhatsApp.', 'It could not be sent. Try again or write to us on WhatsApp.');
          aviso.className = 'formulario__msg error';
        }).then(function () { boton.disabled = false; });
      });
    }
  }

  // ---------- Mapa: carga solo al tocarlo (brief 5.5) ----------
  function mapa() {
    // Mapa siempre visible: se mide cuando la persona llega a verlo.
    var visible = document.querySelector('[data-mapa-visible]');
    if (visible && 'IntersectionObserver' in window) {
      var obs = new IntersectionObserver(function (es) {
        if (es.some(function (x) { return x.isIntersecting; })) { medir('mapa_visto', { pagina: pagina() }); obs.disconnect(); }
      }, { threshold: 0.5 });
      obs.observe(visible);
    }
    var caja = document.querySelector('[data-mapa]');
    var boton = caja && caja.querySelector('[data-ver-mapa]');
    if (!boton) return;
    boton.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = caja.dataset.mapa;
      f.title = T('Mapa del taller de El Remanso', 'Map of the El Remanso workshop');
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      caja.innerHTML = '';
      caja.appendChild(f);
      medir('ver_mapa', { pagina: pagina() });
    });
  }
})();

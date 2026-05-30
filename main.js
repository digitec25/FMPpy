/* ─────────────────────────────────────────
   FMP — Fletes y Mudanzas Perera
   main.js
───────────────────────────────────────── */

const PAGES = ['inicio', 'servicios', 'nosotros', 'testimonios', 'contacto'];

/**
 * Navega a la página indicada y actualiza el estado visual del nav.
 * @param {string} id - nombre de la página
 */
function goto(id) {
  PAGES.forEach(p => {
    const page = document.getElementById('page-' + p);
    const link = document.getElementById('nl-' + p);
    if (page) page.classList.remove('active');
    if (link) link.classList.remove('active');
  });

  const target = document.getElementById('page-' + id);
  const link   = document.getElementById('nl-' + id);
  if (target) target.classList.add('active');
  if (link)   link.classList.add('active');

  window.scrollTo({ top: 0, behavior: 'smooth' });

  /* Actualizar URL sin recargar la página */
  history.pushState({ page: id }, '', '#' + id);
}

/**
 * Abre/cierra el menú mobile.
 */
function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

/**
 * Cierra el menú mobile.
 */
function closeMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
}

/* ─── Al cargar: leer hash de la URL ─── */
document.addEventListener('DOMContentLoaded', () => {
  const hash = window.location.hash.replace('#', '');
  if (hash && PAGES.includes(hash)) {
    goto(hash);
  }

  /* Cerrar menú mobile al hacer clic fuera */
  document.addEventListener('click', (e) => {
    const menu = document.getElementById('mobile-menu');
    const hamburger = document.getElementById('hamburger');
    if (
      menu &&
      menu.classList.contains('open') &&
      !menu.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMenu();
    }
  });
});

/* ─── Navegación con el botón atrás/adelante del browser ─── */
window.addEventListener('popstate', (e) => {
  if (e.state && e.state.page) {
    goto(e.state.page);
  }
});

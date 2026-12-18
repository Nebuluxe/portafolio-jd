/* --------------------------------------------------------------
   portafolio v2 — Menú de navegación móvil (ARIA)
-------------------------------------------------------------- */

export function initMenu() {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('menu-list');
  if (!btn || !nav) return;

  const list = nav.querySelector('ul');
  const links = list.querySelectorAll('a');

  function abrir() {
    btn.setAttribute('aria-expanded', 'true');
    list.classList.add('nav--open');
  }

  function cerrar() {
    btn.setAttribute('aria-expanded', 'false');
    list.classList.remove('nav--open');
  }

  btn.addEventListener('click', () => {
    btn.getAttribute('aria-expanded') === 'true' ? cerrar() : abrir();
  });

  links.forEach((a) => a.addEventListener('click', cerrar));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && list.classList.contains('nav--open')) {
      cerrar();
    }
  });
}

/* --------------------------------------------------------------
   portafolio v2 — Filtros de la matriz de stack tecnológico
-------------------------------------------------------------- */

export function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.stack-card');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setCardVisible(card, mostrar) {
    if (reduce) {
      card.style.display = mostrar ? '' : 'none';
      return;
    }

    if (mostrar) {
      card.classList.remove('stack-card--hidden');
      card.style.display = '';
      // Forzar reflow para permitir la transición de opacidad
      void card.offsetWidth;
      card.style.opacity = '1';
      card.style.pointerEvents = 'auto';
    } else {
      card.style.opacity = '0';
      card.style.pointerEvents = 'none';
      setTimeout(() => {
        card.classList.add('stack-card--hidden');
        card.style.display = 'none';
      }, 220);
    }
  }

  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => {
        b.setAttribute('aria-pressed', 'false');
        b.classList.remove('active');
      });

      btn.setAttribute('aria-pressed', 'true');
      btn.classList.add('active');

      const categoria = btn.getAttribute('data-category');
      cards.forEach((card) => {
        const coincide =
          categoria === 'all' || card.getAttribute('data-category') === categoria;
        setCardVisible(card, coincide);
      });
    });
  });
}

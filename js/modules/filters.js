/* --------------------------------------------------------------
   portafolio v3.0 — Filtros de la matriz de stack tecnológico
   Con cancelación de timers para evitar condiciones de carrera.
-------------------------------------------------------------- */

export function initFilters() {
  const btns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.stack-card');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hideTimers = new WeakMap();

  function cancelTimer(card) {
    const prev = hideTimers.get(card);
    if (prev) {
      clearTimeout(prev);
      hideTimers.delete(card);
    }
  }

  function setCardVisible(card, mostrar) {
    cancelTimer(card);

    if (reduce) {
      card.classList.toggle('stack-card--hidden', !mostrar);
      card.style.display = mostrar ? '' : 'none';
      card.style.opacity = mostrar ? '1' : '0';
      return;
    }

    if (mostrar) {
      card.classList.remove('stack-card--hidden');
      card.style.display = '';
      void card.offsetWidth;
      card.style.opacity = '1';
      card.style.pointerEvents = 'auto';
    } else {
      card.style.opacity = '0';
      card.style.pointerEvents = 'none';
      const timer = setTimeout(() => {
        card.classList.add('stack-card--hidden');
        card.style.display = 'none';
        hideTimers.delete(card);
      }, 220);
      hideTimers.set(card, timer);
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

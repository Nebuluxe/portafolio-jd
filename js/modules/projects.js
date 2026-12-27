/* --------------------------------------------------------------
   portafolio v3.0 — Detalle de proyecto en diálogo accesible
   Usa el diagrama SVG de la tarjeta para casos de estudio empresariales.
-------------------------------------------------------------- */

export function initProjects({ projects }) {
  const dialog = document.getElementById('proyecto-dialog');
  if (!dialog) return;
  const cerrarBtn = dialog.querySelector('.dialog-cerrar');

  const campos = {
    media: document.getElementById('detalle-media'),
    img: document.getElementById('detalle-img'),
    titulo: document.getElementById('detalle-titulo'),
    problema: document.getElementById('detalle-problema'),
    enfoque: document.getElementById('detalle-enfoque'),
    stack: document.getElementById('detalle-stack'),
    links: document.getElementById('detalle-links'),
  };

  function render(proyecto, indice) {
    // Limpiar SVG previo si lo hubiera
    const prevSvg = campos.media.querySelector('svg');
    if (prevSvg) prevSvg.remove();
    campos.media.classList.remove('detail-media--svg');

    if (proyecto.type === 'enterprise') {
      const trigger = document.querySelector(`[data-open-project="${indice}"]`);
      const cardSvg = trigger?.closest('.project-card')?.querySelector('.project-media svg');
      if (cardSvg) {
        campos.img.style.display = 'none';
        campos.media.classList.add('detail-media--svg');
        const clone = cardSvg.cloneNode(true);
        clone.setAttribute('role', 'img');
        clone.setAttribute('aria-label', proyecto.alt || proyecto.title);
        campos.media.appendChild(clone);
      } else {
        campos.img.style.display = '';
        campos.img.src = proyecto.image;
        campos.img.alt = proyecto.alt;
      }
    } else {
      campos.img.style.display = '';
      campos.img.src = proyecto.image;
      campos.img.alt = proyecto.alt;
    }

    campos.titulo.textContent = proyecto.title;
    campos.problema.textContent = proyecto.problema;
    campos.enfoque.textContent = proyecto.enfoque;

    campos.stack.textContent = '';
    proyecto.stack.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      campos.stack.appendChild(li);
    });

    campos.links.textContent = '';
    proyecto.links.forEach((l) => {
      const a = document.createElement('a');
      a.href = l.url;
      a.target = '_blank';
      a.rel = 'noopener';
      a.className = 'btn btn-outline btn-sm';
      a.textContent = l.label;
      campos.links.appendChild(a);
    });
  }

  function abrir(indice) {
    const proyecto = projects[indice];
    if (!proyecto) return;
    render(proyecto, indice);
    dialog.showModal();
  }

  function cerrar() {
    dialog.close();
  }

  document.querySelectorAll('[data-open-project]').forEach((btn) => {
    btn.addEventListener('click', () => {
      abrir(Number(btn.getAttribute('data-open-project')));
    });
  });

  cerrarBtn?.addEventListener('click', cerrar);

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) cerrar();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dialog.open) cerrar();
  });
}

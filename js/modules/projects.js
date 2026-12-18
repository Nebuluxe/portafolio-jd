/* --------------------------------------------------------------
   portafolio v2 — Detalle de proyecto en diálogo accesible
-------------------------------------------------------------- */

export function initProjects({ projects }) {
  const dialog = document.getElementById('proyecto-dialog');
  const cerrarBtn = dialog.querySelector('.dialog-cerrar');

  const campos = {
    img: document.getElementById('detalle-img'),
    titulo: document.getElementById('detalle-titulo'),
    problema: document.getElementById('detalle-problema'),
    enfoque: document.getElementById('detalle-enfoque'),
    stack: document.getElementById('detalle-stack'),
    links: document.getElementById('detalle-links'),
  };

  function render(proyecto) {
    campos.img.src = proyecto.image;
    campos.img.alt = proyecto.alt;
    campos.titulo.textContent = proyecto.title;
    campos.problema.textContent = proyecto.problema;
    campos.enfoque.textContent = proyecto.enfoque;
    campos.stack.innerHTML = proyecto.stack.map((s) => `<li>${s}</li>`).join('');
    campos.links.innerHTML = proyecto.links
      .map(
        (l) =>
          `<a href="${l.url}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">${l.label}</a>`
      )
      .join('');
  }

  function abrir(indice) {
    render(projects[indice]);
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

  cerrarBtn.addEventListener('click', cerrar);

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) cerrar();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dialog.open) cerrar();
  });
}

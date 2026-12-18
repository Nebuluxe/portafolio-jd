/* --------------------------------------------------------------
   portafolio v2.1 — Copiar email al portapapeles con toast
   El email se inyecta desde js/modules/config.js.
-------------------------------------------------------------- */

export function initCopy(CONFIG) {
  const toast = document.getElementById('toast');
  const btns = document.querySelectorAll('.copy-email');
  const emailLink = document.getElementById('contact-email');
  let timer;

  const esPlaceholder =
    !CONFIG.email ||
    CONFIG.email.includes('TU_EMAIL') ||
    CONFIG.email.includes('@dominio.com');

  // Rellena el enlace de contacto si hay email real
  if (emailLink) {
    if (esPlaceholder) {
      emailLink.textContent = 'Pendiente de configurar';
      emailLink.href = '#';
      emailLink.style.color = 'var(--color-text-dim)';
      emailLink.style.textDecoration = 'none';
    } else {
      emailLink.textContent = CONFIG.email;
      emailLink.href = 'mailto:' + CONFIG.email;
    }
  }

  btns.forEach((btn) => {
    if (esPlaceholder) {
      btn.disabled = true;
      btn.textContent = 'Email pendiente';
      btn.style.opacity = '0.5';
      btn.style.cursor = 'not-allowed';
      return;
    }

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.email);
        mostrarToast('Email copiado al portapapeles');
      } catch (err) {
        console.error('No se pudo copiar el email:', err);
        mostrarToast('No se pudo copiar el email');
      }
    });
  });

  function mostrarToast(msg) {
    toast.textContent = msg;
    toast.classList.add('toast--show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('toast--show'), 2500);
  }
}

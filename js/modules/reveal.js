/* --------------------------------------------------------------
   portafolio v2 — Revelado suave al hacer scroll (IntersectionObserver)
-------------------------------------------------------------- */

export function initReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--visible');
          if (!reduce) {
            entry.target.classList.add('reveal--animated');
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
}

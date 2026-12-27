/* --------------------------------------------------------------
   portafolio v3.0 — Punto de entrada (ES modules, sin bundler)
   Joaquín Andrés Díaz Silva — Nebuluxe / Jdiaz
-------------------------------------------------------------- */

import { CONFIG } from './modules/config.js';
import { initMenu } from './modules/menu.js';
import { initTerminal, renderStaticTerminal } from './modules/terminal.js';
import { initFilters } from './modules/filters.js';
import { initProjects } from './modules/projects.js';
import { initCopy } from './modules/copy.js';
import { initReveal } from './modules/reveal.js';
import { initPetCompanion } from './modules/pet-companion.js';
import { PROJECTS } from './modules/projects-data.js';

document.addEventListener('DOMContentLoaded', () => {
  const anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();

  const isMiniMonitor = new URLSearchParams(window.location.search).has('mini');

  if (isMiniMonitor) {
    // Corta la recursión y evita inicializar animaciones/controladores en el mini-PC
    document.documentElement.classList.add('is-mini-monitor');
    document.getElementById('corner-office')?.remove();
    document.getElementById('office-egg-dialog')?.remove();
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      el.classList.add('reveal--visible');
    });
    renderStaticTerminal(document.getElementById('terminal-output'));
    return;
  }

  initMenu();
  initTerminal();
  initFilters();
  initProjects({ projects: PROJECTS });
  initCopy(CONFIG);
  initReveal();
  initPetCompanion();
});

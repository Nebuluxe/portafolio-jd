/* --------------------------------------------------------------
   portafolio v2 — Punto de entrada (ES modules, sin bundler)
   Joaquín Andrés Díaz Silva — Nebuluxe / Jdiaz
-------------------------------------------------------------- */

import { CONFIG } from './modules/config.js';
import { initMenu } from './modules/menu.js';
import { initTerminal } from './modules/terminal.js';
import { initFilters } from './modules/filters.js';
import { initProjects } from './modules/projects.js';
import { initCopy } from './modules/copy.js';
import { initReveal } from './modules/reveal.js';
import { initPetCompanion } from './modules/pet-companion.js';
import { PROJECTS } from './modules/projects-data.js';

document.addEventListener('DOMContentLoaded', () => {
  const anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();

  initMenu();
  initTerminal();
  initFilters();
  initProjects({ projects: PROJECTS });
  initCopy(CONFIG);
  initReveal();
  initPetCompanion();
});

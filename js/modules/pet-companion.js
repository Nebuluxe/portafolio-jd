/* --------------------------------------------------------------
   portafolio v2.6 — Mascotas pixel art: Kuki y Hashi
   Contrato unificado de clases, ritmo fluido, alineación de suelo.
-------------------------------------------------------------- */

const PET_CONFIG = {
  kuki: {
    states: ['idle', 'walk', 'jump', 'grooming', 'stretch', 'sleep'],
    weights: { idle: 20, walk: 30, jump: 25, sleep: 10, stretch: 10, grooming: 5 },
    durations: {
      idle: [3000, 7000],
      walk: [800, 1500],
      jump: [600, 1200],
      sleep: [6000, 12000],
      stretch: [1200, 2000],
      grooming: [2000, 4000]
    },
    moveRange: [-36, 0],   // Kuki: translate3d X acotado (-36px a 0px)
    yOffset: 0             // offset Y base para Kuki (suelo común)
  },
  hashi: {
    states: ['idle', 'sleep', 'grooming', 'stretch', 'walk'],
    weights: { idle: 35, sleep: 30, grooming: 15, stretch: 10, walk: 10 },
    durations: {
      idle: [4000, 9000],
      sleep: [5000, 11000],
      grooming: [2500, 4500],
      stretch: [2000, 3000],
      walk: [1000, 2000]
    },
    moveRange: [-24, 0],   // Hashi: translate3d X acotado (-24px a 0px)
    yOffset: -1            // Hashi tiene offset Y base ligeramente distinto
  }
};

// Contrato unificado:
// - data-state="idle|walk|jump|grooming|stretch|sleep" en el elemento .pet
// - Clases .pet__sprite--<estado> en el <img> controlan la animación
// - El JS cambia el atributo src real con fallback onerror a idle.png

const STATE_ASSET_MAP = {
  kuki: {
    idle: 'img/pet/kuki/idle.png',
    walk: 'img/pet/kuki/walk.png',
    jump: 'img/pet/kuki/jump.png',
    grooming: 'img/pet/kuki/grooming.png',
    stretch: 'img/pet/kuki/stretch.png',
    sleep: 'img/pet/kuki/sleep.png'
  },
  hashi: {
    idle: 'img/pet/hashi/idle.png',
    walk: 'img/pet/hashi/walk.png',
    jump: 'img/pet/hashi/jump.png',
    grooming: 'img/pet/hashi/grooming.png',
    stretch: 'img/pet/hashi/stretch.png',
    sleep: 'img/pet/hashi/sleep.png'
  }
};

export function initPetCompanion() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const container = document.querySelector('.pet-companion');

  if (!container) return;

  const petEls = container.querySelectorAll('.pet');
  if (petEls.length === 0) return;

  const pets = {};

  petEls.forEach((petEl) => {
    const gender = petEl.classList.contains('pet--kuki') ? 'kuki' : 'hashi';
    const sprite = petEl.querySelector('.pet__sprite');
    if (!sprite) return;

    const cfg = PET_CONFIG[gender];
    const assets = STATE_ASSET_MAP[gender];

    // Leer data-state inicial si existe, sino idle
    const initialState = petEl.dataset.state || 'idle';

    const state = {
      gender,
      el: petEl,
      sprite,
      current: initialState,
      timer: null,
      x: 0,
      dir: 1,
      moveRange: cfg.moveRange,
      yOffset: cfg.yOffset,
      weights: cfg.weights,
      durations: cfg.durations,
      states: cfg.states,
      assets,
      assetQueue: {}  // para preload affidable
    };

    pets[gender] = state;

    // Aplicar estado inicial siguiendo el contrato unificado
    setState(gender, initialState, /* init */ true);
  });

  function getRandomDuration(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function weightedRandom(weights) {
    const total = Object.values(weights).reduce((sum, w) => sum + w, 0);
    let random = Math.random() * total;
    for (const [state, weight] of Object.entries(weights)) {
      random -= weight;
      if (random <= 0) return state;
    }
    return 'idle';
  }

  function setState(gender, stateName, init = false) {
    const s = pets[gender];
    if (!s) return;

    if (!init && s.timer) {
      clearTimeout(s.timer);
      s.timer = null;
    }

    s.current = stateName;

    // === Contrato unificado: cambiar src real con fallback onerror ===
    const img = s.sprite;
    const targetSrc = s.assets[stateName] || s.assets.idle;

    // Prevenir errores 404: onerror fallback a idle.png
    img.onerror = function() {
      this.src = s.assets.idle;
    };
    img.onload = function() {
      // Imagen cargada correctamente, mantener src
    };
    img.src = targetSrc;

    // Aplicar clase de estado en el sprite para keyframes CSS
    img.className = `pet__sprite pet__sprite--${stateName}`;

    // Actualizar data-state en .pet para contrato CSS/HTML
    s.el.dataset.state = stateName;

    // Movimiento X aleatorio dentro del rango seguro (solo para walk/jump)
    if (stateName === 'walk' || stateName === 'jump') {
      const [minX, maxX] = s.moveRange;
      // Range asegurado: valores negativos (moverse hacia el centro/izquierda del carril)
      s.x = Math.floor(Math.random() * (Math.abs(minX) + 1)) + minX; // within [minX, 0]
      s.dir = minX < 0 ? -1 : 1; // dirección basada en rango
    } else {
      // Estados estáticos: X centrado, dirección adelante
      s.x = 0;
      s.dir = 1;
    }

    // Aplicar variables CSS para posición y offset Y
    s.el.style.setProperty('--pet-x', `${s.x}px`);
    s.el.style.setProperty('--pet-dir', s.dir.toString());
    s.el.style.setProperty('--pet-y', `${s.yOffset}px`);

    const [min, max] = s.durations[stateName];
    const duration = getRandomDuration(min, max);

    s.timer = setTimeout(() => {
      const nextState = weightedRandom(s.weights);
      setState(gender, nextState);
    }, duration);
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      Object.values(pets).forEach((s) => {
        if (s.timer) {
          clearTimeout(s.timer);
          s.timer = null;
        }
      });
    } else {
      // Reiniciar estados al volver (volver a idle para coherencia)
      Object.values(pets).forEach((s) => {
        setState(s.gender, 'idle');
      });
    }
  }

  // Iniciar máquinas de estados
  Object.values(pets).forEach((s) => {
    setState(s.gender, 'idle');
  });

  document.addEventListener('visibilitychange', handleVisibilityChange);

  return {
    destroy: () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      Object.values(pets).forEach((s) => {
        if (s.timer) clearTimeout(s.timer);
      });
    }
  };
}
/* --------------------------------------------------------------
   portafolio v4.1 — Mascotas duales + Oficina interactiva + Arcade
   - Escena de esquina (#corner-office): oficina original con monitor ?mini=1 en vivo.
   - Easter Egg (#office-egg-dialog / #egg-office): habitación isométrica con
     ventana climática, 2 títulos Duoc UC (lazy-load + máscara de registro),
     máquina Arcade Nebuluxe (games-js/embed.html via postMessage),
     monitor interactivo, planta, logro ★ Visitante VIP (8/8) y SFX 8-bit.
-------------------------------------------------------------- */

import { CONFIG } from './config.js';

const STATE_ASSET_MAP = {
  kuki: {
    idle: 'img/pet/kuki/idle.png',
    walk: 'img/pet/kuki/walk.png',
    walk1: 'img/pet/kuki/walk-1.png',
    jump: 'img/pet/kuki/jump.png',
    grooming: 'img/pet/kuki/grooming.png',
    stretch: 'img/pet/kuki/stretch.png',
    sleep: 'img/pet/kuki/sleep.png',
    eat: 'img/pet/kuki/eat.png',
    sandbox: 'img/pet/kuki/sandbox.png'
  },
  hashi: {
    idle: 'img/pet/hashi/idle.png',
    walk: 'img/pet/hashi/walk.png',
    walk1: 'img/pet/hashi/walk-1.png',
    jump: 'img/pet/hashi/jump.png',
    grooming: 'img/pet/hashi/grooming.png',
    stretch: 'img/pet/hashi/stretch.png',
    sleep: 'img/pet/hashi/sleep.png',
    eat: 'img/pet/hashi/eat.png',
    sandbox: 'img/pet/hashi/sandbox.png'
  }
};

const STATE_LABELS = {
  idle: 'atento',
  walk: 'explorando',
  jump: 'jugando',
  grooming: 'acicalándose',
  stretch: 'estirándose',
  sleep: 'durmiendo',
  eat: 'comiendo',
  sandbox: 'en el arenero'
};

const REACTION_BUBBLES = {
  pet: ['♥', 'miau!', 'purr~', '^_^'],
  eat: ['ñam!', 'miau~'],
  sleep: ['zzz...', 'zzZ'],
  sandbox: ['...', 'shhh'],
  play: ['wiii!', 'miau!', 'zoom!'],
  coffee: ['☕ listo!', 'deploy ok!', 'purr.NET'],
  monitor: ['0 errors ✓', 'dotnet run!', 'deploy? no!'],
  plant: ['🌿 +1', 'qué fresco!'],
  weatherNight: ['🌙 calma', 'zzz...'],
  weatherSunset: ['🌅 lindo', 'miau~'],
  weatherRain: ['☔ qué frío', 'llueve~'],
  weatherDay: ['🐦?!', 'solcito!'],
  vip: ['★ VIP!', 'miau! ★'],
  arcadeReturn: ['buena partida! 🕹️', 'GG miau!', 'pro player!'],
  roam: ['miau!', '?!']
};

const DIPLOMAS = {
  analista: {
    key: 'diploma-analista',
    title: 'Analista Programador Computacional',
    date: 'Titulado el 24 de octubre de 2023 · Duoc UC',
    honor: 'Aprobado con Dos Votos de Distinción',
    image: 'img/titulo-analista.jpeg',
    alt: 'Diploma de Analista Programador Computacional — Duoc UC'
  },
  ingenieria: {
    key: 'diploma-ingenieria',
    title: 'Ingeniero en Informática',
    date: 'Titulado el 26 de diciembre de 2024 · Duoc UC',
    honor: 'Aprobado con Dos Votos de Distinción',
    image: 'img/titulo-ingieneria.jpeg',
    alt: 'Diploma de Ingeniero en Informática — Duoc UC'
  }
};

const WEATHERS = [
  { id: 'night', label: 'Noche', bubble: 'weatherNight' },
  { id: 'sunset', label: 'Atardecer', bubble: 'weatherSunset' },
  { id: 'rain', label: 'Lluvia Lo-Fi', bubble: 'weatherRain' },
  { id: 'day', label: 'Día', bubble: 'weatherDay' }
];

const SCREEN_MODES = ['code', 'build', 'terminal', 'matrix'];
const DISCOVERY_TOTAL = 12;

const PERSON_ASSET_MAP = {
  jd: {
    idle: 'img/person/jd/idle.png',
    greet: 'img/person/jd/greet.png',
    walk1: 'img/person/jd/walk-1.png',
    walk2: 'img/person/jd/walk-2.png',
    petCat: 'img/person/jd/pet-cat.png',
    sitPc: 'img/person/jd/sit-pc.png',
    arcade: 'img/person/jd/arcade.png',
    coffee: 'img/person/jd/coffee.png',
    lookBack: 'img/person/jd/look-back.png',
    plant: 'img/person/jd/plant.png'
  },
  mc: {
    idle: 'img/person/mc/idle.png',
    greet: 'img/person/mc/greet.png',
    walk1: 'img/person/mc/walk-1.png',
    walk2: 'img/person/mc/walk-2.png',
    petCat: 'img/person/mc/pet-cat.png',
    sitPc: 'img/person/mc/sit-pc.png',
    arcade: 'img/person/mc/arcade.png',
    coffee: 'img/person/mc/coffee.png',
    lookBack: 'img/person/mc/look-back.png',
    plant: 'img/person/mc/plant.png'
  },
  couple: 'img/person/couple/couple-hug.png'
};

const PERSON_STATE_LABELS = {
  idle: 'atento',
  walk: 'andando',
  greet: 'hola',
  petCat: 'mimos',
  sitPc: 'en PC',
  arcade: 'arcade',
  coffee: 'café',
  lookBack: 'mirando',
  plant: 'regando',
  hug: 'abrazados ♥'
};

const PERSON_BUBBLES = {
  greet: ['¡hola! ✌️', 'hey!', '¡bienvenido!'],
  pc: ['npm run dev', 'dotnet run!', '0 errors ✓', 'commit!'],
  arcade: ['¡un crédito!', 'GG!', 'combo x5'],
  coffee: ['☕ rico café', 'energia +1', 'pausa dev'],
  plant: ['🌿 listo!', 'agüita!'],
  window: ['qué vista!', 'lindo cielo', '🏔️'],
  diploma: ['Duoc UC 🎓', '¡logrado!'],
  petCat: ['miau bebé ♥', 'qué lindo!', 'purr~'],
  lampOn: ['💡 luz cálida', 'más acogedor'],
  lampOff: ['🌙 modo dark', 'ambiente dev'],
  hug: ['♥', 'te amo!', 'nosotros ♥'],
  vip: ['★ ¡VIP! ♥', '¡lo lograste!']
};

const PERSON_CONFIG = {
  jd: {
    label: 'JD',
    speed: 78,
    homeSpot: 'centerLeft',
    spotWeights: { centerLeft: 18, pc: 24, arcade: 16, coffee: 12, window: 10, diploma: 8, plant: 4, petCat: 8 }
  },
  mc: {
    label: 'Melanie',
    speed: 74,
    homeSpot: 'centerRight',
    spotWeights: { centerRight: 18, pc: 12, arcade: 12, coffee: 18, window: 12, diploma: 8, plant: 10, petCat: 10 }
  }
};

const PERSON_SPOTS = {
  centerLeft:  { xPct: 0.45, yPct: 0.69, faceDir: 1,  actions: ['idle', 'coffee', 'greet'] },
  centerRight: { xPct: 0.58, yPct: 0.68, faceDir: -1, actions: ['idle', 'coffee', 'greet'] },
  pc:          { xPct: 0.474, yPct: 0.562, faceDir: 1, actions: ['sitPc'], exclusive: true, zIndexOverride: 375 },
  arcade:      { xPct: 0.688, yPct: 0.648, faceDir: 1,  actions: ['arcade'], exclusive: true },
  coffee:      { xPct: 0.252, yPct: 0.592, faceDir: 1,  actions: ['coffee'], exclusive: true },
  window:      { xPct: 0.245, yPct: 0.562, faceDir: 1,  actions: ['lookBack'], exclusive: true },
  diploma:     { xPct: 0.642, yPct: 0.535, faceDir: -1, actions: ['lookBack'] },
  plant:       { xPct: 0.568, yPct: 0.535, faceDir: 1,  actions: ['plant'], exclusive: true },
  petCat:      { dynamicCat: true, actions: ['petCat'], exclusive: true }
};

const COUPLE_CENTER = { xPct: 0.525, yPct: 0.69 };

/* Restringe coordenadas normalizadas (xPct, yPct) dentro del diamante del piso */
function clampToFloorDiamond(xPct, yPct) {
  const cy = Math.max(0.45, Math.min(0.89, yPct));
  const halfSpan = cy <= 0.653
    ? 0.06 + (cy - 0.35) / (0.653 - 0.35) * 0.33
    : 0.06 + (0.95 - cy) / (0.95 - 0.653) * 0.33;
  const cx = Math.max(0.5 - halfSpan, Math.min(0.5 + halfSpan, xPct));
  return { xPct: cx, yPct: cy };
}

const PERSON_DURATIONS = {
  idle:     [3400, 6200],
  greet:    [2000, 2800],
  petCat:   [2800, 4000],
  sitPc:    [6500, 11000],
  arcade:   [5000, 8500],
  coffee:   [3800, 6200],
  lookBack: [3600, 6000],
  plant:    [3200, 4800]
};

const PERSON_CLASS_STATE = {
  idle: 'idle',
  walk: 'walk',
  greet: 'greet',
  petCat: 'pet-cat',
  sitPc: 'sit-pc',
  arcade: 'arcade',
  coffee: 'coffee',
  lookBack: 'look-back',
  plant: 'plant',
  hug: 'hug'
};

const POOP_ASSETS = {
  open: 'img/caca-ojos-abiertos.png',
  closed: 'img/caca-ojos-cerrados.png'
};

const POOP_BUBBLES = {
  spawn: ['holi~ ✨', '¡listo! ^_^', 'miau... 💩'],
  clean: ['¡limpio! 🧹', '¡gracias! ✨', 'qué alivio 😅']
};

let personSpritesPreloaded = false;
function preloadPersonSprites() {
  if (personSpritesPreloaded) return;
  personSpritesPreloaded = true;
  ['jd', 'mc'].forEach((k) => {
    Object.values(PERSON_ASSET_MAP[k]).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  });
  const coupleImg = new Image();
  coupleImg.src = PERSON_ASSET_MAP.couple;
  Object.values(POOP_ASSETS).forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}

const PROP_TARGETS = {
  food: {
    selector: '.pet__desk_plate',
    anchorX: 0.16,
    anchorY: 0.72,
    offsetX: -18,
    offsetY: 4,
    faceDir: 1
  },
  water: {
    selector: '.pet__desk_plate',
    anchorX: 0.88,
    anchorY: 0.56,
    offsetX: 20,
    offsetY: 4,
    faceDir: -1
  },
  sandbox: {
    selector: '.pet__desk_sand_box',
    anchorX: 0.48,
    anchorY: 0.72,
    offsetX: 0,
    offsetY: 2,
    faceDir: -1
  },
  bedHashi: {
    selector: '.pet__desk_beds',
    anchorX: 0.26,
    anchorY: 0.66,
    offsetX: 0,
    offsetY: 2,
    faceDir: 1
  },
  bedKuki: {
    selector: '.pet__desk_beds',
    anchorX: 0.76,
    anchorY: 0.82,
    offsetX: 0,
    offsetY: 2,
    faceDir: -1
  },
  window: {
    selector: '.room-window',
    anchorX: 0.6,
    anchorY: 1.05,
    offsetX: 16,
    offsetY: 56,
    faceDir: -1
  },
  arcade: {
    selector: '.room-arcade',
    anchorX: 0.12,
    anchorY: 0.94,
    offsetX: -16,
    offsetY: 10,
    faceDir: 1
  }
};

const PET_CONFIG = {
  kuki: {
    label: 'Kuki',
    speed: 68,
    yOffset: 0,
    spots: {
      home:    { x: 0,   y: 0,   faceDir: 1,  actions: ['idle', 'grooming', 'stretch', 'jump'] },
      floor:   { x: -34, y: -14, faceDir: -1, actions: ['idle', 'stretch', 'jump', 'grooming'] },
      desk:    { x: 42,  y: -48, faceDir: -1, actions: ['idle', 'jump', 'stretch'] },
      food:    { prop: 'food',    actions: ['eat'],     desktopOnly: true },
      water:   { prop: 'water',   actions: ['eat'],     desktopOnly: true },
      sandbox: { prop: 'sandbox', actions: ['sandbox'], desktopOnly: true },
      window:  { prop: 'window',  actions: ['idle', 'stretch'], desktopOnly: true },
      arcade:  { prop: 'arcade',  actions: ['idle', 'jump'],    desktopOnly: true },
      bed:     { prop: 'bedKuki', actions: ['sleep'],   desktopOnly: true }
    },
    spotWeights: { home: 15, floor: 13, desk: 11, food: 12, water: 8, sandbox: 8, window: 10, arcade: 9, bed: 14 },
    durations: {
      idle:     [2600, 5000],
      jump:     [1200, 2200],
      grooming: [2400, 4200],
      stretch:  [1800, 2800],
      sleep:    [7500, 12500],
      eat:      [3500, 5500],
      sandbox:  [2800, 4200]
    }
  },
  hashi: {
    label: 'Hashi',
    speed: 52,
    yOffset: -1,
    spots: {
      home:    { x: 0,   y: 0,   faceDir: -1, actions: ['idle', 'grooming', 'stretch'] },
      floor:   { x: -24, y: -10, faceDir: -1, actions: ['grooming', 'idle', 'stretch'] },
      desk:    { x: 18,  y: -46, faceDir: -1, actions: ['idle', 'grooming'] },
      food:    { prop: 'food',     actions: ['eat'],     desktopOnly: true },
      water:   { prop: 'water',    actions: ['eat'],     desktopOnly: true },
      sandbox: { prop: 'sandbox',  actions: ['sandbox'], desktopOnly: true },
      window:  { prop: 'window',   actions: ['idle', 'grooming'], desktopOnly: true },
      arcade:  { prop: 'arcade',   actions: ['idle', 'grooming'], desktopOnly: true },
      bed:     { prop: 'bedHashi', actions: ['sleep'],   desktopOnly: true }
    },
    spotWeights: { home: 16, floor: 11, desk: 9, food: 10, water: 6, sandbox: 6, window: 10, arcade: 9, bed: 23 },
    durations: {
      idle:     [3200, 6500],
      jump:     [1000, 1600],
      grooming: [3000, 5000],
      stretch:  [2200, 3400],
      sleep:    [9000, 15000],
      eat:      [3800, 6000],
      sandbox:  [2600, 4000]
    }
  }
};

/* ---------- Sintetizador 8-bit opcional (Web Audio API, silenciado por defecto) ---------- */
function createRetroSfx() {
  let ctx = null;
  let enabled = false;

  function ensureCtx() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration = 0.08, type = 'square', gainVal = 0.045, delay = 0) {
    if (!enabled) return;
    const ac = ensureCtx();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const t0 = ac.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(gainVal, t0);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.01);
  }

  return {
    isEnabled: () => enabled,
    toggle: () => {
      enabled = !enabled;
      if (enabled) {
        ensureCtx();
        tone(523, 0.07, 'square', 0.04, 0);
        tone(659, 0.09, 'square', 0.04, 0.07);
      }
      return enabled;
    },
    play: (kind) => {
      if (!enabled) return;
      if (kind === 'pet') {
        tone(587, 0.07, 'triangle', 0.06, 0);
        tone(880, 0.1, 'triangle', 0.05, 0.06);
      } else if (kind === 'eat') {
        tone(320, 0.06, 'square', 0.035, 0);
        tone(420, 0.06, 'square', 0.035, 0.08);
      } else if (kind === 'weather') {
        tone(392, 0.08, 'sine', 0.05, 0);
        tone(523, 0.12, 'sine', 0.05, 0.07);
      } else if (kind === 'diploma') {
        tone(523, 0.08, 'triangle', 0.05, 0);
        tone(659, 0.08, 'triangle', 0.05, 0.08);
        tone(784, 0.14, 'triangle', 0.05, 0.16);
      } else if (kind === 'monitor') {
        tone(740, 0.05, 'square', 0.03, 0);
      } else if (kind === 'plant') {
        tone(440, 0.07, 'sine', 0.05, 0);
        tone(660, 0.09, 'sine', 0.04, 0.05);
      } else if (kind === 'vip') {
        [523, 659, 784, 1046].forEach((f, i) => {
          tone(f, 0.14, 'square', 0.04, i * 0.09);
        });
      }
    }
  };
}

let spritesPreloaded = false;
function preloadPetSprites() {
  if (spritesPreloaded) return;
  spritesPreloaded = true;
  Object.values(STATE_ASSET_MAP).forEach((map) => {
    Object.values(map).forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  });
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(list) {
  return list[randInt(0, list.length - 1)];
}

function pickWeighted(weights, allowedKeys) {
  const entries = Object.entries(weights).filter(([k]) => allowedKeys.includes(k));
  const total = entries.reduce((sum, [, w]) => sum + w, 0);
  if (total <= 0) return allowedKeys[0] || 'home';
  let r = Math.random() * total;
  for (const [key, w] of entries) {
    r -= w;
    if (r <= 0) return key;
  }
  return entries[entries.length - 1][0];
}

export function initMiniMonitorSync() {
  const miniIframe = document.querySelector('#corner-office .pet__monitor_iframe');
  if (!miniIframe) return;

  const targetSrc = miniIframe.getAttribute('data-src');
  if (targetSrc && !miniIframe.getAttribute('src')) {
    miniIframe.setAttribute('src', targetSrc);
  }

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        try {
          miniIframe.contentWindow?.scrollTo(0, window.scrollY);
        } catch (_) {}
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

function createPetScene(stage, options = {}) {
  const {
    interactive = false,
    compactHidesProps = false,
    statusEl = null,
    onScore = null,
    onDiscover = null,
    sfx = null,
    reduceMotion = false
  } = options;

  const container = stage?.querySelector('.pet-companion');
  if (!stage || !container) return null;

  const petEls = container.querySelectorAll('.pet');
  if (petEls.length === 0) return null;

  const pets = {};
  let paused = false;
  let peopleCtrl = null;

  // Popó interactiva kawaii dentro del arenero (solo en #egg-office)
  const poopEl = stage.querySelector('[data-pet-prop="poop"]');
  const poopSprite = poopEl?.querySelector('.office-poop__sprite') || null;
  const poopBubble = poopEl?.querySelector('.office-poop__bubble') || null;
  let hasPoop = false;
  let poopBlinkTimer = null;
  let poopCleanTimer = null;

  function showStaticBubble(elBubble, list) {
    if (!elBubble || !list?.length) return;
    elBubble.textContent = pickRandom(list);
    elBubble.classList.remove('pet__bubble--active');
    void elBubble.offsetWidth;
    elBubble.classList.add('pet__bubble--active');
  }

  function clearPoopTimers() {
    if (poopBlinkTimer) { clearTimeout(poopBlinkTimer); poopBlinkTimer = null; }
    if (poopCleanTimer) { clearTimeout(poopCleanTimer); poopCleanTimer = null; }
  }

  function schedulePoopBlink(isOpen = true) {
    if (poopBlinkTimer) { clearTimeout(poopBlinkTimer); poopBlinkTimer = null; }
    if (!hasPoop || !poopSprite || paused || reduceMotion || document.hidden) return;
    const delay = isOpen ? randInt(1800, 3200) : randInt(450, 700);
    poopBlinkTimer = setTimeout(() => {
      if (!hasPoop || !poopSprite || paused || reduceMotion || document.hidden) return;
      const nextOpen = !isOpen;
      const nextSrc = nextOpen ? POOP_ASSETS.open : POOP_ASSETS.closed;
      if (!poopSprite.src.endsWith(nextSrc)) {
        poopSprite.src = nextSrc;
      }
      schedulePoopBlink(nextOpen);
    }, delay);
  }

  function spawnPoop() {
    if (!poopEl || !poopSprite || hasPoop) return;
    clearPoopTimers();
    hasPoop = true;
    poopSprite.src = POOP_ASSETS.open;
    poopEl.classList.remove('is-cleaning', 'is-spawning');
    poopEl.hidden = false;
    void poopEl.offsetWidth;
    poopEl.classList.add('is-spawning');
    showStaticBubble(poopBubble, POOP_BUBBLES.spawn);
    schedulePoopBlink(true);
  }

  function cleanPoop() {
    if (!poopEl || !poopSprite || !hasPoop) return false;
    if (poopBlinkTimer) { clearTimeout(poopBlinkTimer); poopBlinkTimer = null; }
    hasPoop = false;
    poopSprite.src = POOP_ASSETS.closed;
    sfx?.play('plant');
    if (onScore) onScore(2);
    const cat = pickRandom(Object.values(pets));
    if (cat?.bubble) showStaticBubble(cat.bubble, POOP_BUBBLES.clean);
    poopEl.classList.remove('is-spawning');
    poopEl.classList.add('is-cleaning');
    poopCleanTimer = setTimeout(() => {
      poopCleanTimer = null;
      poopEl.hidden = true;
      poopEl.classList.remove('is-cleaning');
      poopSprite.src = POOP_ASSETS.open;
    }, 280);
    return true;
  }

  const exclusiveGroups = {
    food: 'plates',
    water: 'plates',
    sandbox: 'sandbox'
  };

  function getScale() {
    const val = parseFloat(getComputedStyle(stage).getPropertyValue('--pet-scale'));
    return Number.isFinite(val) && val > 0 ? val : 1;
  }

  function isCompactViewport() {
    return compactHidesProps && window.innerWidth <= 768;
  }

  function updateStatus() {
    if (!statusEl) return;
    const parts = [];
    if (peopleCtrl) {
      parts.push(...peopleCtrl.getStatusParts());
    }
    ['kuki', 'hashi']
      .filter((k) => pets[k])
      .forEach((k) => parts.push(`${pets[k].cfg.label}: ${STATE_LABELS[pets[k].state] || pets[k].state}`));
    statusEl.textContent = parts.join(' · ');
  }

  function showBubble(s, kind) {
    if (!s || !s.bubble) return;
    const optionsList = REACTION_BUBBLES[kind] || REACTION_BUBBLES.pet;
    s.bubble.textContent = pickRandom(optionsList);
    s.bubble.classList.remove('pet__bubble--active');
    void s.bubble.offsetWidth;
    s.bubble.classList.add('pet__bubble--active');
  }

  function getVisiblePropEl(propKey) {
    const targetCfg = PROP_TARGETS[propKey];
    if (!targetCfg) return null;
    const el = stage.querySelector(targetCfg.selector);
    if (!el || el.offsetWidth === 0 || el.offsetHeight === 0) return null;
    return el;
  }

  function resolveSpotCoordinates(s, spotKey) {
    const scale = getScale();
    const spot = s.cfg.spots[spotKey];

    if (spot.prop && PROP_TARGETS[spot.prop]) {
      const targetCfg = PROP_TARGETS[spot.prop];
      const propEl = getVisiblePropEl(spot.prop);

      if (propEl) {
        const propRect = propEl.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();

        if (containerRect.width > 0 && propRect.width > 0) {
          const homeCenterX = containerRect.left + s.el.offsetLeft + s.el.offsetWidth / 2;
          const homeBottomY = containerRect.top + s.el.offsetTop + s.el.offsetHeight;

          const targetCenterX = propRect.left + propRect.width * targetCfg.anchorX + targetCfg.offsetX * scale;
          const targetBottomY = propRect.top + propRect.height * targetCfg.anchorY + targetCfg.offsetY * scale;

          return {
            x: Math.round(targetCenterX - homeCenterX),
            y: Math.round(targetBottomY - homeBottomY),
            faceDir: targetCfg.faceDir
          };
        }
      }
    }

    return {
      x: Math.round((spot.x || 0) * scale),
      y: Math.round(((spot.y || 0) + s.cfg.yOffset) * scale),
      faceDir: spot.faceDir ?? s.dir
    };
  }

  const isOfficeScene = stage.classList.contains('office-scene');

  function updateCatZIndex(s, targetYOffset = null) {
    if (!isOfficeScene || !s?.el) return;
    const scale = getScale();
    const stageH = stage.clientHeight || Math.round(490 * scale);
    const homeBottomFromTop = stageH - (parseFloat(getComputedStyle(container).bottom) || 0);
    const yOff = typeof targetYOffset === 'number' ? targetYOffset : s.y;
    const footY = homeBottomFromTop + yOff;
    s.el.style.zIndex = String(100 + Math.round(footY / Math.max(scale, 0.1)));
  }

  function applyVisualState(s, stateName, faceDir) {
    const targetSrc = s.assets[stateName] || s.assets.idle;
    s.sprite.onerror = () => { s.sprite.src = s.assets.idle; };
    if (!s.sprite.src.endsWith(targetSrc)) {
      s.sprite.src = targetSrc;
    }
    s.sprite.className = `pet__sprite pet__sprite--${stateName}`;
    s.el.dataset.state = stateName;
    s.state = stateName;
    if (typeof faceDir === 'number') {
      s.dir = faceDir;
      s.el.style.setProperty('--pet-dir', String(faceDir));
    }
    updateCatZIndex(s);
    updateStatus();
  }

  function clearTimer(s) {
    if (s.timer) {
      clearTimeout(s.timer);
      s.timer = null;
    }
    if (s.walkInterval) {
      clearInterval(s.walkInterval);
      s.walkInterval = null;
    }
  }

  function isGroupOccupiedByOther(gender, spotKey) {
    const group = exclusiveGroups[spotKey];
    if (!group) return false;
    const other = Object.values(pets).find((p) => p.gender !== gender);
    if (!other) return false;
    return exclusiveGroups[other.spotKey] === group || exclusiveGroups[other.targetSpotKey] === group;
  }

  function scheduleNextDecision(gender) {
    const s = pets[gender];
    if (!s || paused || reduceMotion || document.hidden) return;

    const compact = isCompactViewport();
    const availableSpots = Object.keys(s.cfg.spots).filter((spotKey) => {
      const spot = s.cfg.spots[spotKey];
      if (compact && spot.desktopOnly) return false;
      if (spot.prop && !getVisiblePropEl(spot.prop)) return false;
      if (isGroupOccupiedByOther(gender, spotKey)) return false;
      return true;
    });

    const nextSpotKey = pickWeighted(s.cfg.spotWeights, availableSpots);
    const spot = s.cfg.spots[nextSpotKey];
    let actions = spot.actions;
    if (compact && nextSpotKey === 'home') {
      actions = [...actions, 'sleep'];
    }
    moveToAndAct(gender, nextSpotKey, pickRandom(actions));
  }

  function moveToAndAct(gender, spotKey, actionName, bubbleKind = null) {
    const s = pets[gender];
    if (!s) return;
    clearTimer(s);

    const scale = getScale();
    const coords = resolveSpotCoordinates(s, spotKey);
    const dx = coords.x - s.x;
    const dy = coords.y - s.y;
    const dist = Math.hypot(dx, dy);

    s.targetSpotKey = spotKey;

    if (!paused && !reduceMotion && dist > 6) {
      const moveMs = Math.max(550, Math.round((dist / (s.cfg.speed * scale)) * 1000));
      const walkDir = dx < -2 ? -1 : dx > 2 ? 1 : s.dir;

      s.walkFrame = 0;
      applyVisualState(s, 'walk', walkDir);
      s.el.style.setProperty('--pet-move-ms', `${moveMs}ms`);
      s.el.style.setProperty('--pet-x', `${coords.x}px`);
      s.el.style.setProperty('--pet-y', `${coords.y}px`);
      s.x = coords.x;
      s.y = coords.y;
      updateCatZIndex(s, coords.y);

      s.walkInterval = setInterval(() => {
        s.walkFrame = s.walkFrame === 0 ? 1 : 0;
        const nextSrc = s.walkFrame === 0 ? s.assets.walk : (s.assets.walk1 || s.assets.walk);
        if (!s.sprite.src.endsWith(nextSrc)) {
          s.sprite.src = nextSrc;
        }
      }, 190);

      s.timer = setTimeout(() => {
        arriveAndAct(gender, spotKey, actionName, coords.faceDir, bubbleKind);
      }, moveMs);
    } else {
      s.el.style.setProperty('--pet-move-ms', '0ms');
      s.el.style.setProperty('--pet-x', `${coords.x}px`);
      s.el.style.setProperty('--pet-y', `${coords.y}px`);
      s.x = coords.x;
      s.y = coords.y;
      updateCatZIndex(s, coords.y);
      arriveAndAct(gender, spotKey, actionName, coords.faceDir, bubbleKind);
    }
  }

  function arriveAndAct(gender, spotKey, actionName, faceDir, bubbleKind = null) {
    const s = pets[gender];
    if (!s) return;

    clearTimer(s);
    s.spotKey = spotKey;
    s.targetSpotKey = null;
    s.el.style.setProperty('--pet-move-ms', '0ms');

    applyVisualState(s, actionName, faceDir);
    if (bubbleKind) showBubble(s, bubbleKind);

    if (paused || reduceMotion) return;

    const [min, max] = s.cfg.durations[actionName] || [2500, 5000];
    s.timer = setTimeout(() => {
      if (actionName === 'sandbox') {
        spawnPoop();
      }
      scheduleNextDecision(gender);
    }, randInt(min, max));
  }

  function snapToCurrentSpots() {
    Object.values(pets).forEach((s) => {
      const spot = s.cfg.spots[s.spotKey];
      if (!spot) return;
      if (isCompactViewport() && spot.desktopOnly) {
        moveToAndAct(s.gender, 'home', 'idle');
      } else {
        const coords = resolveSpotCoordinates(s, s.spotKey);
        s.el.style.setProperty('--pet-move-ms', '0ms');
        s.el.style.setProperty('--pet-x', `${coords.x}px`);
        s.el.style.setProperty('--pet-y', `${coords.y}px`);
        s.x = coords.x;
        s.y = coords.y;
        updateCatZIndex(s, coords.y);
      }
    });
  }

  function triggerReaction(target, action, bubbleKind) {
    if (!target) return;
    clearTimer(target);
    applyVisualState(target, action, target.dir);
    showBubble(target, bubbleKind);
    if (!paused && !reduceMotion) {
      target.timer = setTimeout(() => scheduleNextDecision(target.gender), 2000);
    }
  }

  function petCat(gender) {
    const s = pets[gender];
    if (!s) return;
    sfx?.play('pet');
    if (onScore) onScore(1);
    if (onDiscover) onDiscover(gender);
    triggerReaction(s, pickRandom(['jump', 'stretch']), 'pet');
  }

  function sendToEat() {
    const all = Object.values(pets);
    const eating = all.find((p) => p.spotKey === 'food' || p.targetSpotKey === 'food' || p.spotKey === 'water' || p.targetSpotKey === 'water');
    const target = all.find((p) => p !== eating) || all[0];
    if (!target) return;
    sfx?.play('eat');
    const spotKey = Math.random() < 0.65 ? 'food' : 'water';
    if (onScore) onScore(1);
    moveToAndAct(target.gender, spotKey, 'eat', 'eat');
  }

  function sendToSleep() {
    Object.values(pets).forEach((s) => {
      moveToAndAct(s.gender, 'bed', 'sleep', 'sleep');
    });
  }

  function sendToSandbox() {
    const all = Object.values(pets);
    const occupied = all.find((p) => p.spotKey === 'sandbox' || p.targetSpotKey === 'sandbox');
    const target = all.find((p) => p !== occupied) || all[0];
    if (!target) return;
    moveToAndAct(target.gender, 'sandbox', 'sandbox', 'sandbox');
  }

  function sendToPlay() {
    sfx?.play('pet');
    if (onScore) onScore(2);
    const plan = { kuki: 'desk', hashi: 'floor' };
    Object.values(pets).forEach((s) => {
      moveToAndAct(s.gender, plan[s.gender] || 'home', 'jump', 'play');
    });
  }

  function sendToCoffee() {
    const target = pickRandom(Object.values(pets));
    sfx?.play('monitor');
    if (onScore) onScore(1);
    if (onDiscover) onDiscover('coffee');
    triggerReaction(target, 'jump', 'coffee');
    peopleCtrl?.sendToCoffee();
  }

  function sendToMonitor() {
    const target = pickRandom(Object.values(pets));
    sfx?.play('monitor');
    if (onScore) onScore(1);
    if (onDiscover) onDiscover('monitor');
    triggerReaction(target, 'idle', 'monitor');
    peopleCtrl?.sendToWork();
  }

  function sendToPlant() {
    const target = pickRandom(Object.values(pets));
    sfx?.play('plant');
    if (onScore) onScore(1);
    triggerReaction(target, 'stretch', 'plant');
    peopleCtrl?.sendToPlant();
  }

  function reactToWeather(weatherObj) {
    sfx?.play('weather');
    if (onDiscover) onDiscover('window');
    if (weatherObj.id === 'night' || weatherObj.id === 'rain') {
      stage.dataset.lamp = 'on';
    }
    if (weatherObj.id === 'rain') {
      const target = pets.hashi || pets.kuki;
      moveToAndAct(target.gender, 'bed', 'sleep', weatherObj.bubble);
    } else if (weatherObj.id === 'day' || weatherObj.id === 'sunset') {
      const target = pets.kuki || pets.hashi;
      if (getVisiblePropEl('window')) {
        moveToAndAct(target.gender, 'window', 'idle', weatherObj.bubble);
      } else {
        triggerReaction(target, 'idle', weatherObj.bubble);
      }
    } else {
      triggerReaction(pickRandom(Object.values(pets)), 'stretch', weatherObj.bubble);
    }
    peopleCtrl?.sendToWindow();
  }

  function celebrateVip() {
    sfx?.play('vip');
    Object.values(pets).forEach((s) => {
      triggerReaction(s, 'jump', 'vip');
    });
    peopleCtrl?.celebrateVip();
  }

  function celebrateArcade() {
    sfx?.play('pet');
    const target = pickRandom(Object.values(pets));
    triggerReaction(target, 'jump', 'arcadeReturn');
    peopleCtrl?.sendToArcade();
  }

  function sendToRoam() {
    const spots = ['home', 'floor', 'desk', 'window'];
    Object.values(pets).forEach((s, idx) => {
      const pick = spots[(idx + randInt(0, spots.length - 1)) % spots.length];
      const safeSpot = s.cfg.spots[pick]?.prop && !getVisiblePropEl(s.cfg.spots[pick].prop) ? 'home' : pick;
      moveToAndAct(s.gender, safeSpot, pickRandom(s.cfg.spots[safeSpot].actions), 'roam');
    });
    peopleCtrl?.sendToRoam();
  }

  petEls.forEach((petEl) => {
    const gender = petEl.classList.contains('pet--kuki') ? 'kuki' : 'hashi';
    const sprite = petEl.querySelector('.pet__sprite');
    const bubble = petEl.querySelector('.pet__bubble');
    if (!sprite) return;

    const cfg = PET_CONFIG[gender];
    pets[gender] = {
      gender,
      el: petEl,
      sprite,
      bubble,
      cfg,
      assets: STATE_ASSET_MAP[gender],
      state: 'idle',
      spotKey: 'home',
      targetSpotKey: null,
      x: 0,
      y: cfg.yOffset,
      dir: gender === 'kuki' ? 1 : -1,
      walkFrame: 0,
      timer: null,
      walkInterval: null
    };

    const s = pets[gender];
    s.el.style.setProperty('--pet-move-ms', '0ms');
    s.el.style.setProperty('--pet-x', '0px');
    s.el.style.setProperty('--pet-y', `${s.y}px`);
    applyVisualState(s, 'idle', s.dir);

    if (interactive) {
      petEl.addEventListener('click', () => petCat(gender));
    }
  });

  if (interactive) {
    stage.querySelector('[data-pet-prop="plate"]')?.addEventListener('click', sendToEat);
    stage.querySelector('[data-pet-prop="beds"]')?.addEventListener('click', sendToSleep);
    stage.querySelector('[data-pet-prop="sandbox"]')?.addEventListener('click', () => {
      if (hasPoop) {
        cleanPoop();
      } else {
        sendToSandbox();
      }
    });
    poopEl?.addEventListener('click', () => {
      cleanPoop();
    });
    stage.querySelector('[data-pet-prop="coffee"]')?.addEventListener('click', sendToCoffee);

    const monitorBtn = stage.querySelector('[data-pet-prop="monitor"]');
    if (monitorBtn) {
      let screenIdx = 0;
      monitorBtn.addEventListener('click', () => {
        screenIdx = (screenIdx + 1) % SCREEN_MODES.length;
        monitorBtn.dataset.screenMode = SCREEN_MODES[screenIdx];
        sendToMonitor();
      });
    }

    const plantBtn = stage.querySelector('[data-pet-prop="plant"]');
    if (plantBtn) {
      plantBtn.addEventListener('click', () => {
        plantBtn.classList.remove('is-wiggling');
        void plantBtn.offsetWidth;
        plantBtn.classList.add('is-wiggling');
        sendToPlant();
      });
    }
  }

  function createPeopleController() {
    const peopleWrap = stage.querySelector('.office-people');
    if (!peopleWrap) return null;

    const coupleEl = peopleWrap.querySelector('.person--couple');
    const coupleBubble = coupleEl?.querySelector('.person__bubble') || null;
    const people = {};
    let hugging = false;
    let hugTimer = null;

    function getStageDims() {
      const scale = getScale();
      return {
        scale,
        w: stage.clientWidth || Math.round(760 * scale),
        h: stage.clientHeight || Math.round(490 * scale)
      };
    }

    function showPersonBubble(elBubble, kind) {
      if (!elBubble) return;
      const list = PERSON_BUBBLES[kind] || PERSON_BUBBLES.greet;
      elBubble.textContent = pickRandom(list);
      elBubble.classList.remove('pet__bubble--active');
      void elBubble.offsetWidth;
      elBubble.classList.add('pet__bubble--active');
    }

    function clearPersonTimers(p) {
      if (p.timer) { clearTimeout(p.timer); p.timer = null; }
      if (p.walkInterval) { clearInterval(p.walkInterval); p.walkInterval = null; }
    }

    function setZIndex(el, footY, scale, override = null) {
      if (typeof override === 'number') {
        el.style.zIndex = String(override);
      } else {
        el.style.zIndex = String(100 + Math.round(footY / Math.max(scale, 0.1)));
      }
    }

    function applyPersonVisual(p, stateName, faceDir, zOverride = null) {
      const assets = p.assets;
      const cssState = PERSON_CLASS_STATE[stateName] || 'idle';
      let src = assets[stateName] || assets.idle;
      if (stateName === 'walk') {
        src = p.walkFrame === 0 ? assets.walk1 : assets.walk2;
      }
      p.sprite.onerror = () => { p.sprite.src = assets.idle; };
      if (!p.sprite.src.endsWith(src)) {
        p.sprite.src = src;
      }
      p.sprite.className = `person__sprite person__sprite--${cssState}`;
      p.el.dataset.state = cssState;
      p.state = stateName;
      if (typeof faceDir === 'number') {
        p.dir = faceDir;
        p.el.style.setProperty('--person-dir', String(faceDir));
      }
      if (typeof zOverride === 'number') {
        setZIndex(p.el, p.y, getScale(), zOverride);
      }
      updateStatus();
    }

    function resolvePersonSpot(spotKey) {
      const { scale, w, h } = getStageDims();
      const spot = PERSON_SPOTS[spotKey];
      if (!spot) {
        return { x: Math.round(w * 0.5), y: Math.round(h * 0.74), faceDir: 1, zOverride: null };
      }

      if (spot.dynamicCat) {
        const catKeys = Object.keys(pets);
        const catKey = pickRandom(catKeys);
        const cat = pets[catKey];
        const stageRect = stage.getBoundingClientRect();
        const catRect = cat?.el?.getBoundingClientRect();
        if (stageRect.width > 0 && catRect && catRect.width > 0) {
          const catCenterX = catRect.left + catRect.width / 2 - stageRect.left;
          const catBottomY = catRect.bottom - stageRect.top;
          const inBed = cat.spotKey === 'bed' || cat.state === 'sleep';
          const standLeft = catKey === 'hashi' ? true : (catKey === 'kuki' ? false : catCenterX > w * 0.48);
          const xOffset = inBed ? (standLeft ? -62 * scale : 62 * scale) : (standLeft ? -48 * scale : 48 * scale);
          const rawX = catCenterX + xOffset;
          const rawY = inBed ? Math.min(catBottomY - 22 * scale, h * 0.72) : catBottomY + 2 * scale;
          const clamped = clampToFloorDiamond(rawX / w, rawY / h);
          return {
            x: Math.round(clamped.xPct * w),
            y: Math.round(clamped.yPct * h),
            faceDir: standLeft ? 1 : -1,
            zOverride: null,
            catKey
          };
        }
        return { x: Math.round(w * 0.46), y: Math.round(h * 0.70), faceDir: 1, zOverride: null, catKey };
      }

      const clampedSpot = spot.zIndexOverride ? spot : clampToFloorDiamond(spot.xPct, spot.yPct);
      return {
        x: Math.round(w * clampedSpot.xPct),
        y: Math.round(h * clampedSpot.yPct),
        faceDir: spot.faceDir ?? 1,
        zOverride: spot.zIndexOverride ?? null
      };
    }

    function isSpotOccupiedByOther(id, spotKey) {
      const spot = PERSON_SPOTS[spotKey];
      if (!spot || !spot.exclusive) return false;
      const other = Object.values(people).find((p) => p.id !== id);
      if (!other) return false;
      return other.spotKey === spotKey || other.targetSpotKey === spotKey;
    }

    function endCoupleHug(resumeTimers = true) {
      if (hugTimer) { clearTimeout(hugTimer); hugTimer = null; }
      if (!hugging) return;
      hugging = false;
      if (coupleEl) coupleEl.hidden = true;

      Object.values(people).forEach((p, idx) => {
        p.el.classList.remove('is-hidden-for-couple');
        const coords = resolvePersonSpot(p.cfg.homeSpot);
        p.spotKey = p.cfg.homeSpot;
        p.targetSpotKey = null;
        p.x = coords.x;
        p.y = coords.y;
        p.el.style.setProperty('--person-move-ms', '0ms');
        p.el.style.setProperty('--person-x', `${coords.x}px`);
        p.el.style.setProperty('--person-y', `${coords.y}px`);
        setZIndex(p.el, coords.y, getScale(), null);
        applyPersonVisual(p, 'idle', coords.faceDir);
        if (resumeTimers && !paused && !reduceMotion && !document.hidden) {
          clearPersonTimers(p);
          p.timer = setTimeout(() => scheduleNextPersonDecision(p.id), 1800 + idx * 900);
        }
      });
      updateStatus();
    }

    function movePersonTo(id, spotKey, actionName, bubbleKind = null, onArriveExtra = null) {
      const p = people[id];
      if (!p) return 0;
      clearPersonTimers(p);

      const { scale } = getStageDims();
      const coords = resolvePersonSpot(spotKey);
      const dx = coords.x - p.x;
      const dy = coords.y - p.y;
      const dist = Math.hypot(dx, dy);

      p.targetSpotKey = spotKey;

      const finish = () => {
        clearPersonTimers(p);
        p.spotKey = spotKey;
        p.targetSpotKey = null;
        p.el.style.setProperty('--person-move-ms', '0ms');
        setZIndex(p.el, coords.y, getScale(), coords.zOverride);
        applyPersonVisual(p, actionName, coords.faceDir, coords.zOverride);

        if (actionName === 'petCat' && coords.catKey && pets[coords.catKey]) {
          triggerReaction(pets[coords.catKey], pickRandom(['jump', 'stretch']), 'pet');
        }
        if (bubbleKind) showPersonBubble(p.bubble, bubbleKind);
        if (onArriveExtra) onArriveExtra(coords);

        if (!paused && !reduceMotion && !hugging) {
          const [min, max] = PERSON_DURATIONS[actionName] || [3000, 5500];
          p.timer = setTimeout(() => scheduleNextPersonDecision(id), randInt(min, max));
        }
      };

      if (!paused && !reduceMotion && dist > 6) {
        const moveMs = Math.max(500, Math.round((dist / (p.cfg.speed * scale)) * 1000));
        const walkDir = dx < -2 ? -1 : dx > 2 ? 1 : p.dir;
        p.walkFrame = 0;
        applyPersonVisual(p, 'walk', walkDir);
        setZIndex(p.el, coords.y, scale, null);
        p.el.style.setProperty('--person-move-ms', `${moveMs}ms`);
        p.el.style.setProperty('--person-x', `${coords.x}px`);
        p.el.style.setProperty('--person-y', `${coords.y}px`);
        p.x = coords.x;
        p.y = coords.y;

        p.walkInterval = setInterval(() => {
          p.walkFrame = p.walkFrame === 0 ? 1 : 0;
          const nextSrc = p.walkFrame === 0 ? p.assets.walk1 : p.assets.walk2;
          if (!p.sprite.src.endsWith(nextSrc)) {
            p.sprite.src = nextSrc;
          }
        }, 210);

        p.timer = setTimeout(finish, moveMs);
        return moveMs;
      }

      p.el.style.setProperty('--person-move-ms', '0ms');
      p.el.style.setProperty('--person-x', `${coords.x}px`);
      p.el.style.setProperty('--person-y', `${coords.y}px`);
      p.x = coords.x;
      p.y = coords.y;
      finish();
      return 0;
    }

    function scheduleNextPersonDecision(id) {
      const p = people[id];
      if (!p || paused || reduceMotion || hugging || document.hidden) return;

      // 10% de probabilidad de abrazo espontáneo si ambos están libres
      const other = Object.values(people).find((o) => o.id !== id);
      if (other && other.spotKey !== 'pc' && other.targetSpotKey !== 'pc' && Math.random() < 0.1) {
        triggerCoupleHug(false);
        return;
      }

      const allowed = Object.keys(p.cfg.spotWeights).filter((k) => !isSpotOccupiedByOther(id, k));
      const nextSpotKey = pickWeighted(p.cfg.spotWeights, allowed);
      const spot = PERSON_SPOTS[nextSpotKey];
      const action = pickRandom(spot?.actions || ['idle']);
      movePersonTo(id, nextSpotKey, action);
    }

    function triggerCoupleHug(withScore = true) {
      if (!coupleEl || !people.jd || !people.mc) return;
      if (hugTimer) { clearTimeout(hugTimer); hugTimer = null; }
      hugging = true;

      const { scale, w, h } = getStageDims();
      const jdX = Math.round(w * (COUPLE_CENTER.xPct - 0.025));
      const mcX = Math.round(w * (COUPLE_CENTER.xPct + 0.025));
      const meetY = Math.round(h * COUPLE_CENTER.yPct);

      let maxMoveMs = 0;
      [
        { p: people.jd, x: jdX, dir: 1 },
        { p: people.mc, x: mcX, dir: -1 }
      ].forEach(({ p, x, dir }) => {
        clearPersonTimers(p);
        p.el.classList.remove('is-hidden-for-couple');
        const dist = Math.hypot(x - p.x, meetY - p.y);
        if (!paused && !reduceMotion && dist > 6) {
          const moveMs = Math.max(450, Math.round((dist / (p.cfg.speed * scale)) * 1000));
          maxMoveMs = Math.max(maxMoveMs, moveMs);
          p.walkFrame = 0;
          applyPersonVisual(p, 'walk', x < p.x ? -1 : x > p.x ? 1 : dir);
          setZIndex(p.el, meetY, scale, null);
          p.el.style.setProperty('--person-move-ms', `${moveMs}ms`);
          p.el.style.setProperty('--person-x', `${x}px`);
          p.el.style.setProperty('--person-y', `${meetY}px`);
          p.x = x;
          p.y = meetY;
          p.walkInterval = setInterval(() => {
            p.walkFrame = p.walkFrame === 0 ? 1 : 0;
            const nextSrc = p.walkFrame === 0 ? p.assets.walk1 : p.assets.walk2;
            if (!p.sprite.src.endsWith(nextSrc)) p.sprite.src = nextSrc;
          }, 210);
        } else {
          p.el.style.setProperty('--person-move-ms', '0ms');
          p.el.style.setProperty('--person-x', `${x}px`);
          p.el.style.setProperty('--person-y', `${meetY}px`);
          p.x = x;
          p.y = meetY;
          applyPersonVisual(p, 'idle', dir);
        }
      });

      hugTimer = setTimeout(() => {
        Object.values(people).forEach((p) => {
          clearPersonTimers(p);
          p.el.classList.add('is-hidden-for-couple');
        });
        const dims = getStageDims();
        const cx = Math.round(dims.w * COUPLE_CENTER.xPct);
        const cy = Math.round(dims.h * COUPLE_CENTER.yPct);
        coupleEl.style.setProperty('--person-move-ms', '0ms');
        coupleEl.style.setProperty('--person-x', `${cx}px`);
        coupleEl.style.setProperty('--person-y', `${cy}px`);
        setZIndex(coupleEl, cy, dims.scale, null);
        coupleEl.hidden = false;
        showPersonBubble(coupleBubble, 'hug');
        sfx?.play('pet');
        if (withScore && onScore) onScore(2);
        updateStatus();

        hugTimer = setTimeout(() => endCoupleHug(true), 4500);
      }, maxMoveMs + 40);
    }

    function pickAvailable(preferredOrder = ['jd', 'mc']) {
      return preferredOrder.find((id) => people[id]) || Object.keys(people)[0];
    }

    function ensureNotHugging() {
      if (hugging) endCoupleHug(false);
    }

    function sendToWork() {
      ensureNotHugging();
      const id = (people.jd?.spotKey === 'pc' || people.jd?.targetSpotKey === 'pc') ? 'mc' : pickAvailable(['jd', 'mc']);
      movePersonTo(id, 'pc', 'sitPc', 'pc');
    }

    function sendToCoffee() {
      ensureNotHugging();
      const id = (people.mc?.spotKey === 'coffee' || people.mc?.targetSpotKey === 'coffee') ? 'jd' : pickAvailable(['mc', 'jd']);
      movePersonTo(id, 'coffee', 'coffee', 'coffee');
    }

    function sendToPlant() {
      ensureNotHugging();
      const id = (people.mc?.spotKey === 'plant' || people.mc?.targetSpotKey === 'plant') ? 'jd' : pickAvailable(['mc', 'jd']);
      movePersonTo(id, 'plant', 'plant', 'plant');
    }

    function sendToWindow() {
      ensureNotHugging();
      const id = pickAvailable(Math.random() < 0.5 ? ['jd', 'mc'] : ['mc', 'jd']);
      movePersonTo(id, 'window', 'lookBack', 'window');
    }

    function sendToArcade() {
      ensureNotHugging();
      const id = pickAvailable(Math.random() < 0.5 ? ['jd', 'mc'] : ['mc', 'jd']);
      movePersonTo(id, 'arcade', 'arcade', 'arcade');
    }

    function sendToPetCat() {
      ensureNotHugging();
      const id = pickAvailable(Math.random() < 0.5 ? ['mc', 'jd'] : ['jd', 'mc']);
      movePersonTo(id, 'petCat', 'petCat', 'petCat');
    }

    function sendToRoam() {
      ensureNotHugging();
      const pool = ['arcade', 'coffee', 'window', 'diploma', 'plant', 'pc'];
      Object.keys(people).forEach((id, i) => {
        const chosen = pool[(i * 2 + randInt(0, 1)) % pool.length];
        const spot = PERSON_SPOTS[chosen];
        movePersonTo(id, chosen, pickRandom(spot.actions));
      });
    }

    function celebrateVip() {
      if (hugging) {
        showPersonBubble(coupleBubble, 'vip');
        return;
      }
      Object.values(people).forEach((p) => {
        clearPersonTimers(p);
        applyPersonVisual(p, 'greet', p.dir);
        showPersonBubble(p.bubble, 'vip');
        if (!paused && !reduceMotion) {
          p.timer = setTimeout(() => scheduleNextPersonDecision(p.id), 2800);
        }
      });
    }

    function snapPeople() {
      if (hugging && coupleEl) {
        const dims = getStageDims();
        const cx = Math.round(dims.w * COUPLE_CENTER.xPct);
        const cy = Math.round(dims.h * COUPLE_CENTER.yPct);
        coupleEl.style.setProperty('--person-move-ms', '0ms');
        coupleEl.style.setProperty('--person-x', `${cx}px`);
        coupleEl.style.setProperty('--person-y', `${cy}px`);
        setZIndex(coupleEl, cy, dims.scale, null);
        return;
      }
      Object.values(people).forEach((p) => {
        const coords = resolvePersonSpot(p.spotKey || p.cfg.homeSpot);
        p.x = coords.x;
        p.y = coords.y;
        p.el.style.setProperty('--person-move-ms', '0ms');
        p.el.style.setProperty('--person-x', `${coords.x}px`);
        p.el.style.setProperty('--person-y', `${coords.y}px`);
        setZIndex(p.el, coords.y, getScale(), coords.zOverride);
      });
    }

    // Initialize JD and Melanie elements
    ['jd', 'mc'].forEach((id) => {
      const el = peopleWrap.querySelector(`.person--${id}`);
      const sprite = el?.querySelector('.person__sprite');
      const bubble = el?.querySelector('.person__bubble');
      if (!el || !sprite) return;

      const cfg = PERSON_CONFIG[id];
      const p = {
        id,
        el,
        sprite,
        bubble,
        cfg,
        assets: PERSON_ASSET_MAP[id],
        state: 'idle',
        spotKey: cfg.homeSpot,
        targetSpotKey: null,
        x: 0,
        y: 0,
        dir: id === 'jd' ? 1 : -1,
        walkFrame: 0,
        timer: null,
        walkInterval: null
      };
      people[id] = p;

      if (interactive) {
        el.addEventListener('click', () => {
          ensureNotHugging();
          clearPersonTimers(p);
          sfx?.play('pet');
          if (onScore) onScore(1);
          if (onDiscover) onDiscover(id);
          applyPersonVisual(p, 'greet', p.dir);
          showPersonBubble(p.bubble, 'greet');
          if (!paused && !reduceMotion) {
            p.timer = setTimeout(() => scheduleNextPersonDecision(id), 2400);
          }
        });
      }
    });

    if (coupleEl && interactive) {
      coupleEl.addEventListener('click', () => {
        showPersonBubble(coupleBubble, 'hug');
        sfx?.play('pet');
        if (onScore) onScore(1);
      });
    }

    // Extra interactive furniture wired cleanly inside #egg-office
    if (interactive) {
      stage.querySelector('[data-pet-prop="lamp"]')?.addEventListener('click', () => {
        const next = stage.dataset.lamp === 'off' ? 'on' : 'off';
        stage.dataset.lamp = next;
        sfx?.play('monitor');
        if (onScore) onScore(1);
        if (onDiscover) onDiscover('lamp');
        const target = hugging ? null : pickRandom(Object.values(people));
        if (target) showPersonBubble(target.bubble, next === 'on' ? 'lampOn' : 'lampOff');
      });

      stage.querySelector('[data-pet-prop="couple-frame"]')?.addEventListener('click', () => {
        if (onDiscover) onDiscover('couple-frame');
        triggerCoupleHug(true);
      });

      stage.querySelector('[data-pet-prop="coffee-station"]')?.addEventListener('click', () => {
        sfx?.play('monitor');
        if (onScore) onScore(1);
        if (onDiscover) onDiscover('coffee');
        sendToCoffee();
      });

      stage.querySelectorAll('[data-open-diploma]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (hugging) return;
          const id = pickAvailable(['jd', 'mc']);
          movePersonTo(id, 'diploma', 'lookBack', 'diploma');
        });
      });
    }

    snapPeople();
    Object.values(people).forEach((p) => {
      const coords = resolvePersonSpot(p.spotKey);
      applyPersonVisual(p, 'idle', coords.faceDir);
    });

    return {
      pause: () => {
        if (hugTimer) { clearTimeout(hugTimer); hugTimer = null; }
        Object.values(people).forEach((p) => clearPersonTimers(p));
        if (hugging) endCoupleHug(false);
      },
      resume: () => {
        snapPeople();
        if (reduceMotion || document.hidden) return;
        Object.values(people).forEach((p, idx) => {
          clearPersonTimers(p);
          p.timer = setTimeout(() => scheduleNextPersonDecision(p.id), 1400 + idx * 1100);
        });
      },
      snap: snapPeople,
      sendToWork,
      sendToCoffee,
      sendToPlant,
      sendToWindow,
      sendToArcade,
      sendToPetCat,
      sendToRoam,
      triggerCoupleHug: () => triggerCoupleHug(true),
      celebrateVip,
      getStatusParts: () => {
        if (hugging) return ['JD & Melanie: abrazando ♥'];
        return ['jd', 'mc']
          .filter((id) => people[id])
          .map((id) => `${people[id].cfg.label}: ${PERSON_STATE_LABELS[people[id].state] || people[id].state}`);
      }
    };
  }

  peopleCtrl = createPeopleController();

  function pause() {
    paused = true;
    Object.values(pets).forEach((s) => clearTimer(s));
    clearPoopTimers();
    peopleCtrl?.pause();
  }

  function resume() {
    paused = false;
    snapToCurrentSpots();
    peopleCtrl?.resume();
    updateStatus();
    if (reduceMotion || document.hidden) return;
    if (hasPoop) schedulePoopBlink(true);
    Object.values(pets).forEach((s, i) => {
      clearTimer(s);
      s.timer = setTimeout(() => scheduleNextDecision(s.gender), 800 + i * 900);
    });
  }

  function handleCommand(cmd) {
    if (cmd === 'pet') {
      Object.keys(pets).forEach((g) => petCat(g));
      peopleCtrl?.sendToPetCat();
    } else if (cmd === 'eat') {
      sendToEat();
    } else if (cmd === 'sleep') {
      sendToSleep();
    } else if (cmd === 'play') {
      sendToPlay();
    } else if (cmd === 'roam') {
      sendToRoam();
    } else if (cmd === 'work') {
      peopleCtrl?.sendToWork();
    } else if (cmd === 'hug') {
      peopleCtrl?.triggerCoupleHug();
    }
  }

  return {
    pause,
    resume,
    snapToCurrentSpots: () => {
      snapToCurrentSpots();
      peopleCtrl?.snap();
    },
    handleCommand,
    reactToWeather,
    celebrateVip,
    celebrateArcade,
    updateStatus
  };
}

export function initPetCompanion() {
  preloadPetSprites();
  initMiniMonitorSync();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sfx = createRetroSfx();

  const cornerStage = document.getElementById('corner-office');
  const eggDialog = document.getElementById('office-egg-dialog');
  const eggStage = document.getElementById('egg-office');
  const statusEl = document.getElementById('pet-status');
  const scoreEl = document.getElementById('pet-score');
  const discoveryEl = document.getElementById('pet-discovery');
  const sfxToggleBtn = document.getElementById('pet-sfx-toggle');
  const windowTooltip = document.getElementById('window-tooltip');

  const diplomaViewer = document.getElementById('diploma-viewer');
  const diplomaFrame = document.getElementById('diploma-frame');
  const diplomaImg = document.getElementById('diploma-img');
  const diplomaTitle = document.getElementById('diploma-title');
  const diplomaDate = document.getElementById('diploma-date');
  const diplomaHonor = document.getElementById('diploma-honor');
  const diplomaClose = document.getElementById('diploma-close');

  const arcadeViewer = document.getElementById('arcade-viewer');
  const arcadeIframe = document.getElementById('arcade-iframe');
  const arcadeGameLabel = document.getElementById('arcade-game-label');
  const arcadeExternalLink = document.getElementById('arcade-external-link');
  const arcadeClose = document.getElementById('arcade-close');

  const cornerScene = cornerStage
    ? createPetScene(cornerStage, {
        interactive: false,
        compactHidesProps: true,
        reduceMotion
      })
    : null;

  let careScore = 0;
  function addScore(delta) {
    careScore += delta;
    if (scoreEl) scoreEl.textContent = `♥ ${careScore}`;
  }

  const discovered = new Set();
  let vipUnlocked = false;
  let eggScene = null;

  function markDiscovered(id) {
    if (!id || discovered.has(id)) return;
    discovered.add(id);
    if (!discoveryEl) return;
    if (discovered.size >= DISCOVERY_TOTAL && !vipUnlocked) {
      vipUnlocked = true;
      discoveryEl.textContent = '★ Visitante VIP';
      discoveryEl.classList.add('office-discovery--complete');
      eggScene?.celebrateVip();
    } else if (!vipUnlocked) {
      discoveryEl.textContent = `★ ${discovered.size}/${DISCOVERY_TOTAL}`;
    }
  }

  eggScene = eggStage
    ? createPetScene(eggStage, {
        interactive: true,
        compactHidesProps: false,
        statusEl,
        onScore: addScore,
        onDiscover: markDiscovered,
        sfx,
        reduceMotion
      })
    : null;

  if (eggScene) eggScene.pause();
  if (cornerScene) cornerScene.resume();

  // Botón de sonido 8-bit opcional (silenciado por defecto)
  sfxToggleBtn?.addEventListener('click', () => {
    const on = sfx.toggle();
    sfxToggleBtn.setAttribute('aria-pressed', String(on));
    sfxToggleBtn.textContent = on ? '🔊' : '🔇';
    sfxToggleBtn.setAttribute('aria-label', on ? 'Silenciar sonidos retro' : 'Activar sonidos retro 8-bit');
  });

  // Ciclo de clima en la ventana
  let weatherIdx = 0;
  function cycleWeather() {
    if (!eggStage) return;
    weatherIdx = (weatherIdx + 1) % WEATHERS.length;
    const w = WEATHERS[weatherIdx];
    eggStage.dataset.weather = w.id;
    if (windowTooltip) windowTooltip.textContent = w.label;
    eggScene?.reactToWeather(w);
  }

  eggStage?.querySelector('[data-pet-prop="window"]')?.addEventListener('click', cycleWeather);

  // Botones de la barra de controles
  document.querySelectorAll('#office-egg-dialog [data-pet-cmd]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-pet-cmd');
      if (cmd === 'weather') {
        cycleWeather();
      } else {
        eggScene?.handleCommand(cmd);
      }
    });
  });

  // Visor interno de títulos universitarios (carga bajo demanda)
  function openDiploma(key) {
    const data = DIPLOMAS[key];
    if (!data || !diplomaViewer || !diplomaImg) return;
    diplomaFrame.dataset.diploma = key;
    diplomaImg.src = data.image;
    diplomaImg.alt = data.alt;
    diplomaTitle.textContent = data.title;
    diplomaDate.textContent = data.date;
    diplomaHonor.textContent = data.honor;
    diplomaViewer.hidden = false;
    diplomaViewer.scrollTop = 0;
    sfx.play('diploma');
    markDiscovered(data.key);
    diplomaClose?.focus({ preventScroll: true });
  }

  function closeDiploma() {
    if (!diplomaViewer) return;
    diplomaViewer.hidden = true;
  }

  eggStage?.querySelectorAll('[data-open-diploma]').forEach((btn) => {
    btn.addEventListener('click', () => openDiploma(btn.getAttribute('data-open-diploma')));
  });

  diplomaClose?.addEventListener('click', closeDiploma);
  diplomaViewer?.addEventListener('click', (e) => {
    if (e.target === diplomaViewer) closeDiploma();
  });

  // Visor interno del Arcade Games JS (carga bajo demanda + postMessage)
  let resolvedArcadeUrl = null;
  let lastPlayedGame = null;

  async function resolveGamesEmbedUrl() {
    if (resolvedArcadeUrl) return resolvedArcadeUrl;

    const params = new URLSearchParams(window.location.search);
    const portOverride = params.get('gamesPort');
    const isLocalHost = ['localhost', '127.0.0.1'].includes(window.location.hostname);

    if (portOverride && isLocalHost) {
      resolvedArcadeUrl = `http://${window.location.hostname}:${portOverride}/embed.html`;
      return resolvedArcadeUrl;
    }

    if (isLocalHost) {
      const localCandidate = `http://${window.location.hostname}:${CONFIG.gamesLocalPort}/embed.html`;
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 700);
      try {
        const res = await fetch(localCandidate, { method: 'HEAD', signal: controller.signal });
        if (res.ok) {
          resolvedArcadeUrl = localCandidate;
          return resolvedArcadeUrl;
        }
      } catch (_) {
        // Fallback a GitHub Pages si no hay servidor local de games-js
      } finally {
        clearTimeout(timeout);
      }
    }

    resolvedArcadeUrl = CONFIG.gamesProdEmbedUrl;
    return resolvedArcadeUrl;
  }

  async function openArcade() {
    if (!arcadeViewer || !arcadeIframe) return;
    closeDiploma();
    lastPlayedGame = null;
    if (arcadeGameLabel) arcadeGameLabel.textContent = 'Catálogo · 10 juegos';
    if (arcadeExternalLink) arcadeExternalLink.href = CONFIG.gamesExternalUrl;
    arcadeViewer.hidden = false;
    eggScene?.pause();
    sfx.play('diploma');
    markDiscovered('arcade');

    const url = await resolveGamesEmbedUrl();
    if (!arcadeViewer.hidden) {
      arcadeIframe.src = url;
      arcadeClose?.focus({ preventScroll: true });
    }
  }

  function closeArcade() {
    if (!arcadeViewer || arcadeViewer.hidden) return;
    arcadeViewer.hidden = true;
    if (arcadeIframe) arcadeIframe.src = 'about:blank';
    eggScene?.resume();
    if (lastPlayedGame) {
      lastPlayedGame = null;
      eggScene?.celebrateArcade();
    }
  }

  eggStage?.querySelector('[data-open-arcade]')?.addEventListener('click', openArcade);
  arcadeClose?.addEventListener('click', closeArcade);

  function handleArcadeMessage(e) {
    const data = e.data;
    if (!data || data.source !== 'nebuluxe-games') return;
    if (!arcadeViewer || arcadeViewer.hidden) return;

    if (data.type === 'game-start') {
      lastPlayedGame = data.title || data.game || 'juego';
      if (arcadeGameLabel) arcadeGameLabel.textContent = lastPlayedGame;
      addScore(2);
      sfx.play('pet');
    } else if (data.type === 'game-back') {
      if (arcadeGameLabel) arcadeGameLabel.textContent = 'Catálogo · 10 juegos';
    } else if (data.type === 'request-close') {
      closeArcade();
    }
  }

  window.addEventListener('message', handleArcadeMessage);

  // Si Escape se presiona con arcade o diploma abierto, cerrar solo ese visor
  eggDialog?.addEventListener('cancel', (e) => {
    if (arcadeViewer && !arcadeViewer.hidden) {
      e.preventDefault();
      closeArcade();
    } else if (diplomaViewer && !diplomaViewer.hidden) {
      e.preventDefault();
      closeDiploma();
    }
  });

  // Hover fallback para el pill "Abrir oficina interactiva ↗"
  const triggers = document.querySelectorAll('[data-open-office-egg]');
  if (cornerStage) {
    triggers.forEach((el) => {
      el.addEventListener('mouseenter', () => cornerStage.classList.add('is-hint-visible'));
      el.addEventListener('mouseleave', () => cornerStage.classList.remove('is-hint-visible'));
      el.addEventListener('focus', () => cornerStage.classList.add('is-hint-visible'));
      el.addEventListener('blur', () => cornerStage.classList.remove('is-hint-visible'));
    });
  }

  function openEgg() {
    if (!eggDialog || eggDialog.open) return;
    preloadPersonSprites();
    cornerScene?.pause();
    document.body.classList.add('office-egg-open');
    eggDialog.showModal();
    requestAnimationFrame(() => {
      eggScene?.resume();
    });
  }

  function closeEgg() {
    if (!eggDialog || !eggDialog.open) return;
    closeArcade();
    closeDiploma();
    eggDialog.close();
  }

  triggers.forEach((el) => {
    el.addEventListener('click', openEgg);
  });

  eggDialog?.querySelector('.office-egg-close')?.addEventListener('click', closeEgg);

  eggDialog?.addEventListener('click', (e) => {
    if (e.target === eggDialog) closeEgg();
  });

  eggDialog?.addEventListener('close', () => {
    closeArcade();
    closeDiploma();
    eggScene?.pause();
    document.body.classList.remove('office-egg-open');
    cornerScene?.resume();
  });

  function handleVisibilityChange() {
    if (document.hidden) {
      cornerScene?.pause();
      eggScene?.pause();
    } else if (eggDialog?.open) {
      eggScene?.resume();
    } else {
      cornerScene?.resume();
    }
  }

  let resizeTimer = null;
  function handleResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (eggDialog?.open) {
        eggScene?.snapToCurrentSpots();
      } else {
        cornerScene?.snapToCurrentSpots();
      }
    }, 150);
  }

  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('resize', handleResize);

  return {
    destroy: () => {
      clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('message', handleArcadeMessage);
      cornerScene?.pause();
      eggScene?.pause();
    }
  };
}

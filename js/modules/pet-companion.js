/* --------------------------------------------------------------
   portafolio v4.0 — Mascotas duales + Oficina interactiva isométrica
   - Escena de esquina (#corner-office): oficina original con monitor ?mini=1 en vivo.
   - Easter Egg (#office-egg-dialog / #egg-office): habitación isométrica con
     ventana climática, 2 títulos Duoc UC (lazy-load + máscara de registro),
     monitor interactivo, planta, logro ★ Visitante VIP y SFX 8-bit opcionales.
-------------------------------------------------------------- */

const STATE_ASSET_MAP = {
  kuki: {
    idle: 'img/pet/kuki/idle.png',
    walk: 'img/pet/kuki/walk.png',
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
const DISCOVERY_TOTAL = 7;

const PROP_TARGETS = {
  food: {
    selector: '.pet__desk_plate',
    anchorX: 0.42,
    anchorY: 0.78,
    offsetX: 38,
    offsetY: 12,
    faceDir: -1
  },
  water: {
    selector: '.pet__desk_plate',
    anchorX: 0.68,
    anchorY: 0.56,
    offsetX: 36,
    offsetY: 14,
    faceDir: -1
  },
  sandbox: {
    selector: '.pet__desk_sand_box',
    anchorX: 0.48,
    anchorY: 0.72,
    offsetX: 0,
    offsetY: 4,
    faceDir: -1
  },
  bedHashi: {
    selector: '.pet__desk_beds',
    anchorX: 0.28,
    anchorY: 0.66,
    offsetX: 0,
    offsetY: 4,
    faceDir: 1
  },
  bedKuki: {
    selector: '.pet__desk_beds',
    anchorX: 0.74,
    anchorY: 0.84,
    offsetX: 0,
    offsetY: 4,
    faceDir: -1
  },
  window: {
    selector: '.room-window',
    anchorX: 0.6,
    anchorY: 1.05,
    offsetX: 16,
    offsetY: 56,
    faceDir: -1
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
      bed:     { prop: 'bedKuki', actions: ['sleep'],   desktopOnly: true }
    },
    spotWeights: { home: 16, floor: 14, desk: 12, food: 13, water: 9, sandbox: 9, window: 11, bed: 16 },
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
      bed:     { prop: 'bedHashi', actions: ['sleep'],   desktopOnly: true }
    },
    spotWeights: { home: 18, floor: 12, desk: 10, food: 11, water: 7, sandbox: 7, window: 11, bed: 24 },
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
    const parts = ['kuki', 'hashi']
      .filter((k) => pets[k])
      .map((k) => `${pets[k].cfg.label}: ${STATE_LABELS[pets[k].state] || pets[k].state}`);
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
    updateStatus();
  }

  function clearTimer(s) {
    if (s.timer) {
      clearTimeout(s.timer);
      s.timer = null;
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

      applyVisualState(s, 'walk', walkDir);
      s.el.style.setProperty('--pet-move-ms', `${moveMs}ms`);
      s.el.style.setProperty('--pet-x', `${coords.x}px`);
      s.el.style.setProperty('--pet-y', `${coords.y}px`);
      s.x = coords.x;
      s.y = coords.y;

      s.timer = setTimeout(() => {
        arriveAndAct(gender, spotKey, actionName, coords.faceDir, bubbleKind);
      }, moveMs);
    } else {
      s.el.style.setProperty('--pet-move-ms', '0ms');
      s.el.style.setProperty('--pet-x', `${coords.x}px`);
      s.el.style.setProperty('--pet-y', `${coords.y}px`);
      s.x = coords.x;
      s.y = coords.y;
      arriveAndAct(gender, spotKey, actionName, coords.faceDir, bubbleKind);
    }
  }

  function arriveAndAct(gender, spotKey, actionName, faceDir, bubbleKind = null) {
    const s = pets[gender];
    if (!s) return;

    s.spotKey = spotKey;
    s.targetSpotKey = null;
    s.el.style.setProperty('--pet-move-ms', '0ms');

    applyVisualState(s, actionName, faceDir);
    if (bubbleKind) showBubble(s, bubbleKind);

    if (paused || reduceMotion) return;

    const [min, max] = s.cfg.durations[actionName] || [2500, 5000];
    s.timer = setTimeout(() => {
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
  }

  function sendToMonitor() {
    const target = pickRandom(Object.values(pets));
    sfx?.play('monitor');
    if (onScore) onScore(1);
    if (onDiscover) onDiscover('monitor');
    triggerReaction(target, 'idle', 'monitor');
  }

  function sendToPlant() {
    const target = pickRandom(Object.values(pets));
    sfx?.play('plant');
    if (onScore) onScore(1);
    triggerReaction(target, 'stretch', 'plant');
  }

  function reactToWeather(weatherObj) {
    sfx?.play('weather');
    if (onDiscover) onDiscover('window');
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
  }

  function celebrateVip() {
    sfx?.play('vip');
    Object.values(pets).forEach((s) => {
      triggerReaction(s, 'jump', 'vip');
    });
  }

  function sendToRoam() {
    const spots = ['home', 'floor', 'desk', 'window'];
    Object.values(pets).forEach((s, idx) => {
      const pick = spots[(idx + randInt(0, spots.length - 1)) % spots.length];
      const safeSpot = s.cfg.spots[pick]?.prop && !getVisiblePropEl(s.cfg.spots[pick].prop) ? 'home' : pick;
      moveToAndAct(s.gender, safeSpot, pickRandom(s.cfg.spots[safeSpot].actions), 'roam');
    });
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
      timer: null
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
    stage.querySelector('[data-pet-prop="sandbox"]')?.addEventListener('click', sendToSandbox);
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

  function pause() {
    paused = true;
    Object.values(pets).forEach((s) => clearTimer(s));
  }

  function resume() {
    paused = false;
    snapToCurrentSpots();
    updateStatus();
    if (reduceMotion || document.hidden) return;
    Object.values(pets).forEach((s, i) => {
      clearTimer(s);
      s.timer = setTimeout(() => scheduleNextDecision(s.gender), 800 + i * 900);
    });
  }

  function handleCommand(cmd) {
    if (cmd === 'pet') {
      Object.keys(pets).forEach((g) => petCat(g));
    } else if (cmd === 'eat') {
      sendToEat();
    } else if (cmd === 'sleep') {
      sendToSleep();
    } else if (cmd === 'play') {
      sendToPlay();
    } else if (cmd === 'roam') {
      sendToRoam();
    }
  }

  return {
    pause,
    resume,
    snapToCurrentSpots,
    handleCommand,
    reactToWeather,
    celebrateVip,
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

  // Si Escape se presiona con el visor de título abierto, cerrar solo el visor
  eggDialog?.addEventListener('cancel', (e) => {
    if (diplomaViewer && !diplomaViewer.hidden) {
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
    cornerScene?.pause();
    document.body.classList.add('office-egg-open');
    eggDialog.showModal();
    requestAnimationFrame(() => {
      eggScene?.resume();
    });
  }

  function closeEgg() {
    if (!eggDialog || !eggDialog.open) return;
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
      cornerScene?.pause();
      eggScene?.pause();
    }
  };
}

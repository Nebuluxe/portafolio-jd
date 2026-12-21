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
  }
};

const PET_CONFIG = {
  kuki: {
    speed: 68,
    yOffset: 0,
    spots: {
      home:    { x: 0,   y: 0,   faceDir: 1,  actions: ['idle', 'grooming', 'stretch', 'jump', 'sleep'] },
      floor:   { x: -55, y: -14, faceDir: -1, actions: ['idle', 'stretch', 'jump', 'grooming'] },
      desk:    { x: -18, y: -44, faceDir: -1, actions: ['idle', 'jump', 'stretch'] },
      food:    { prop: 'food',    actions: ['eat'],     desktopOnly: true },
      water:   { prop: 'water',   actions: ['eat'],     desktopOnly: true },
      sandbox: { prop: 'sandbox', actions: ['sandbox'], desktopOnly: true }
    },
    spotWeights: { home: 22, floor: 18, desk: 18, food: 16, water: 12, sandbox: 14 },
    durations: {
      idle:     [2600, 5200],
      jump:     [1200, 2200],
      grooming: [2400, 4200],
      stretch:  [1800, 2800],
      sleep:    [6500, 11000],
      eat:      [3500, 5500],
      sandbox:  [2800, 4200]
    }
  },
  hashi: {
    speed: 52,
    yOffset: -1,
    spots: {
      home:    { x: 0,   y: 0,   faceDir: -1, actions: ['idle', 'sleep', 'grooming', 'stretch'] },
      floor:   { x: -42, y: -12, faceDir: -1, actions: ['sleep', 'grooming', 'idle'] },
      desk:    { x: -62, y: -46, faceDir: -1, actions: ['sleep', 'idle', 'grooming'] },
      food:    { prop: 'food',    actions: ['eat'],     desktopOnly: true },
      water:   { prop: 'water',   actions: ['eat'],     desktopOnly: true },
      sandbox: { prop: 'sandbox', actions: ['sandbox'], desktopOnly: true }
    },
    spotWeights: { home: 30, floor: 20, desk: 16, food: 14, water: 10, sandbox: 10 },
    durations: {
      idle:     [3500, 7000],
      jump:     [1000, 1600],
      grooming: [3000, 5000],
      stretch:  [2200, 3400],
      sleep:    [7500, 13000],
      eat:      [3800, 6000],
      sandbox:  [2600, 4000]
    }
  }
};

export function initPetCompanion() {
  const stage = document.querySelector('.pet-stage');
  const container = document.querySelector('.pet-companion');
  if (!container) return;

  const petEls = container.querySelectorAll('.pet');
  if (petEls.length === 0) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pets = {};
  const exclusiveGroups = {
    food: 'plates',
    water: 'plates',
    sandbox: 'sandbox'
  };

  function getScale() {
    if (!stage) return 1;
    const val = parseFloat(getComputedStyle(stage).getPropertyValue('--pet-scale'));
    return Number.isFinite(val) && val > 0 ? val : 1;
  }

  function isCompactViewport() {
    return window.innerWidth <= 768;
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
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

  function resolveSpotCoordinates(s, spotKey) {
    const scale = getScale();
    const spot = s.cfg.spots[spotKey];

    if (spot.prop && PROP_TARGETS[spot.prop]) {
      const targetCfg = PROP_TARGETS[spot.prop];
      const propEl = stage ? stage.querySelector(targetCfg.selector) : document.querySelector(targetCfg.selector);

      if (propEl && propEl.offsetWidth > 0 && propEl.offsetHeight > 0) {
        const propRect = propEl.getBoundingClientRect();
        const petRect = s.el.getBoundingClientRect();

        const homeCenterX = (petRect.left - s.x) + petRect.width / 2;
        const homeBottomY = petRect.bottom - s.y;

        const targetCenterX = propRect.left + propRect.width * targetCfg.anchorX + targetCfg.offsetX * scale;
        const targetBottomY = propRect.top + propRect.height * targetCfg.anchorY + targetCfg.offsetY * scale;

        return {
          x: Math.round(targetCenterX - homeCenterX),
          y: Math.round(targetBottomY - homeBottomY),
          faceDir: targetCfg.faceDir
        };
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
    if (typeof faceDir === 'number') {
      s.dir = faceDir;
      s.el.style.setProperty('--pet-dir', String(faceDir));
    }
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
    if (!s || reduceMotion || document.hidden) return;

    const compact = isCompactViewport();
    const availableSpots = Object.keys(s.cfg.spots).filter((spotKey) => {
      const spot = s.cfg.spots[spotKey];
      if (compact && spot.desktopOnly) return false;
      if (isGroupOccupiedByOther(gender, spotKey)) return false;
      return true;
    });

    const nextSpotKey = pickWeighted(s.cfg.spotWeights, availableSpots);
    const spot = s.cfg.spots[nextSpotKey];
    const nextAction = spot.actions[randInt(0, spot.actions.length - 1)];

    moveToAndAct(gender, nextSpotKey, nextAction);
  }

  function moveToAndAct(gender, spotKey, actionName) {
    const s = pets[gender];
    if (!s) return;
    clearTimer(s);

    const scale = getScale();
    const coords = resolveSpotCoordinates(s, spotKey);
    const dx = coords.x - s.x;
    const dy = coords.y - s.y;
    const dist = Math.hypot(dx, dy);

    s.targetSpotKey = spotKey;

    if (dist > 6) {
      const moveMs = Math.max(550, Math.round((dist / (s.cfg.speed * scale)) * 1000));
      const walkDir = dx < -2 ? -1 : dx > 2 ? 1 : s.dir;

      applyVisualState(s, 'walk', walkDir);
      s.el.style.setProperty('--pet-move-ms', `${moveMs}ms`);
      s.el.style.setProperty('--pet-x', `${coords.x}px`);
      s.el.style.setProperty('--pet-y', `${coords.y}px`);
      s.x = coords.x;
      s.y = coords.y;

      s.timer = setTimeout(() => {
        arriveAndAct(gender, spotKey, actionName, coords.faceDir);
      }, moveMs);
    } else {
      arriveAndAct(gender, spotKey, actionName, coords.faceDir);
    }
  }

  function arriveAndAct(gender, spotKey, actionName, faceDir) {
    const s = pets[gender];
    if (!s) return;

    s.spotKey = spotKey;
    s.targetSpotKey = null;
    s.el.style.setProperty('--pet-move-ms', '0ms');

    applyVisualState(s, actionName, faceDir);

    const [min, max] = s.cfg.durations[actionName] || [2500, 5000];
    s.timer = setTimeout(() => {
      scheduleNextDecision(gender);
    }, randInt(min, max));
  }

  petEls.forEach((petEl) => {
    const gender = petEl.classList.contains('pet--kuki') ? 'kuki' : 'hashi';
    const sprite = petEl.querySelector('.pet__sprite');
    if (!sprite) return;

    const cfg = PET_CONFIG[gender];
    pets[gender] = {
      gender,
      el: petEl,
      sprite,
      cfg,
      assets: STATE_ASSET_MAP[gender],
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
  });

  if (reduceMotion) {
    return { destroy: () => {} };
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      Object.values(pets).forEach((s) => clearTimer(s));
    } else {
      Object.values(pets).forEach((s, i) => {
        s.timer = setTimeout(() => scheduleNextDecision(s.gender), 800 + i * 900);
      });
    }
  }

  function handleResize() {
    if (isCompactViewport()) {
      Object.values(pets).forEach((s) => {
        if (exclusiveGroups[s.spotKey] || exclusiveGroups[s.targetSpotKey]) {
          moveToAndAct(s.gender, 'home', 'idle');
        }
      });
    }
  }

  Object.values(pets).forEach((s, idx) => {
    s.timer = setTimeout(() => {
      scheduleNextDecision(s.gender);
    }, 1200 + idx * 1400);
  });

  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('resize', handleResize);

  return {
    destroy: () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      Object.values(pets).forEach((s) => clearTimer(s));
    }
  };
}
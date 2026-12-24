(() => {
  const glCanvas = document.getElementById('gl-scene');
  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d');

  // Passcode Lock Screen UI
  const PASSCODE = '2512'; // Đổi mật khẩu 4 chữ số tại đây
  const passcodeOverlay = document.getElementById('passcode-overlay');
  const passcodeCard = document.getElementById('passcode-card');
  const passDotsEl = document.getElementById('pass-dots');
  const passFlakes = passDotsEl.querySelectorAll('.pass-flake');
  const passKeys = document.querySelectorAll('[data-digit]');
  const passDelBtn = document.getElementById('pass-del-btn');

  // Personalization Setup Panel UI
  const setupOverlay = document.getElementById('setup-overlay');
  const setupNameInput = document.getElementById('setup-name-input');
  const setupPhotoInput = document.getElementById('setup-photo-input');
  const setupUploadBtn = document.getElementById('setup-upload-btn');
  const setupPhotoCount = document.getElementById('setup-photo-count');
  const setupSlots = document.querySelectorAll('#setup-slots .photo-slot');
  const setupStartTree1Btn = document.getElementById('setup-start-tree1');
  const nextTree2Btn = document.getElementById('next-tree2-btn');
  const gift2Prompt = document.getElementById('gift2-prompt');
  const gift2AcceptBtn = document.getElementById('gift2-accept-btn');
  const gift2LaterBtn = document.getElementById('gift2-later-btn');
  const tree2GiftHotspot = document.getElementById('tree2-gift-hotspot');
  const tree2PhotosLayer = document.getElementById('tree2-photos-layer');

  // Chooser UI
  const chooserOverlay = document.getElementById('chooser-overlay');
  const choiceCards = document.querySelectorAll('[data-pick]');

  // Tree 1 UI Elements
  const snowHillEl = document.getElementById('snow-hill');
  const envelopeBtn = document.getElementById('envelope-btn');
  const cardModal = document.getElementById('card-modal');
  const cardBackdrop = document.getElementById('card-backdrop');
  const closeCardBtn = document.getElementById('close-card-btn');
  const openGiftBtn = document.getElementById('open-gift-btn');
  const galaxyLayer = document.getElementById('galaxy-layer');
  const zoomModal = document.getElementById('zoom-modal');
  const zoomImg = document.getElementById('zoom-img');

  // Tree 2 UI Elements (noel.js)
  const noelCodePanel = document.getElementById('noel-code-panel');
  const codeLinesEl = document.getElementById('code-lines');
  const pinkGreeting = document.getElementById('pink-greeting');
  const pgTitle = document.getElementById('pg-title');
  const pgDivider = document.getElementById('pg-divider');
  const pgTo = document.getElementById('pg-to');
  const pgRecipient = document.getElementById('pg-recipient');

  // ============================================================================
  // WEB AUDIO ENGINE — "LAST CHRISTMAS" (D Major, 108 BPM, Lush Music-Box & Pad)
  // ============================================================================
  function createLastChristmasPlayer() {
    const BPM = 108;
    const BEAT = 60 / BPM;
    const NOTE = {
      A1: 55.0, B1: 61.74, D2: 73.42, E2: 82.41,
      A2: 110.0, B2: 123.47, D3: 146.83, E3: 164.81, Fs3: 185.0, G3: 196.0, A3: 220.0, B3: 246.94,
      Cs4: 277.18, D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88,
      Cs5: 554.37, D5: 587.33, E5: 659.25, Fs5: 739.99, G5: 783.99, A5: 880.0,
    };

    // 4-chord iconic progression (each 8 beats = 2 bars)
    const CHORDS = [
      { beat: 0, bass: NOTE.D2, notes: [NOTE.D3, NOTE.Fs3, NOTE.A3, NOTE.D4] },
      { beat: 8, bass: NOTE.B1, notes: [NOTE.B2, NOTE.Fs3, NOTE.B3, NOTE.D4] },
      { beat: 16, bass: NOTE.E2, notes: [NOTE.E3, NOTE.B3, NOTE.D4, NOTE.G4] },
      { beat: 24, bass: NOTE.A1, notes: [NOTE.A2, NOTE.E3, NOTE.G3, NOTE.Cs4] },
      { beat: 32, bass: NOTE.D2, notes: [NOTE.D3, NOTE.Fs3, NOTE.A3, NOTE.D4] },
      { beat: 40, bass: NOTE.B1, notes: [NOTE.B2, NOTE.Fs3, NOTE.B3, NOTE.D4] },
      { beat: 48, bass: NOTE.E2, notes: [NOTE.E3, NOTE.B3, NOTE.D4, NOTE.G4] },
      { beat: 56, bass: NOTE.A1, notes: [NOTE.A2, NOTE.E3, NOTE.G3, NOTE.Cs4] },
    ];

    // Section A (0..32): Iconic "Last Christmas" Chorus | Section B (32..64): Sparkling Bell Interlude + Echo
    const MELODY = [
      // "Last Christmas, I gave you my heart" (D)
      [0.0, NOTE.A4, 1.45, 0.95], [1.5, NOTE.A4, 0.95, 0.9], [2.5, NOTE.G4, 0.95, 0.85], [3.5, NOTE.D4, 0.45, 0.72],
      [4.0, NOTE.A4, 0.48, 0.88], [4.5, NOTE.A4, 0.48, 0.92], [5.0, NOTE.B4, 0.48, 0.98], [5.5, NOTE.G4, 1.45, 0.9],
      [7.0, NOTE.E4, 0.45, 0.72], [7.5, NOTE.Fs4, 0.45, 0.78],
      // "But the very next day, you gave it away" (Bm)
      [8.0, NOTE.G4, 0.48, 0.86], [8.5, NOTE.G4, 0.48, 0.9], [9.0, NOTE.Fs4, 0.48, 0.88], [9.5, NOTE.E4, 1.4, 0.85],
      [11.0, NOTE.E4, 0.45, 0.76], [11.5, NOTE.Fs4, 0.45, 0.82], [12.0, NOTE.G4, 0.48, 0.88],
      [12.5, NOTE.Fs4, 0.48, 0.86], [13.0, NOTE.E4, 0.48, 0.82], [13.5, NOTE.D4, 2.1, 0.86],
      // "This year, to save me from tears" (Em7)
      [16.0, NOTE.B4, 1.45, 0.98], [17.5, NOTE.B4, 0.48, 0.94], [18.0, NOTE.A4, 1.5, 0.92],
      [20.0, NOTE.E4, 0.45, 0.76], [20.5, NOTE.B4, 0.48, 0.92], [21.0, NOTE.B4, 0.48, 0.96],
      [21.5, NOTE.Cs5, 0.48, 1.0], [22.0, NOTE.A4, 1.45, 0.92], [23.5, NOTE.Fs4, 0.45, 0.78],
      // "I'll give it to someone special" (A7)
      [24.0, NOTE.G4, 0.48, 0.86], [24.5, NOTE.A4, 0.48, 0.9], [25.0, NOTE.B4, 0.48, 0.96],
      [25.5, NOTE.A4, 0.48, 0.9], [26.0, NOTE.G4, 0.48, 0.86], [26.5, NOTE.Fs4, 0.48, 0.86],
      [27.0, NOTE.E4, 0.95, 0.82], [28.0, NOTE.Fs4, 0.48, 0.86], [28.5, NOTE.E4, 0.48, 0.82], [29.0, NOTE.D4, 2.5, 0.88],

      // Section B: Sparkling 80s Synth-Bell Hook & Music-Box Shimmer (32..64)
      [32.0, NOTE.A5, 0.95, 0.72], [33.0, NOTE.Fs5, 0.95, 0.68], [34.0, NOTE.D5, 1.4, 0.72], [35.5, NOTE.A4, 0.48, 0.6],
      [36.0, NOTE.A5, 0.5, 0.74], [36.5, NOTE.A5, 0.5, 0.76], [37.0, NOTE.B4 * 2, 0.5, 0.8], [37.5, NOTE.G5, 1.5, 0.72],
      [40.0, NOTE.G5, 0.5, 0.7], [40.5, NOTE.G5, 0.5, 0.72], [41.0, NOTE.Fs5, 0.5, 0.72], [41.5, NOTE.E5, 1.4, 0.7],
      [43.5, NOTE.Fs5, 0.5, 0.68], [44.0, NOTE.G5, 0.5, 0.72], [44.5, NOTE.Fs5, 0.5, 0.7], [45.0, NOTE.E5, 0.5, 0.66], [45.5, NOTE.D5, 2.0, 0.74],
      [48.0, NOTE.B4 * 2, 1.4, 0.76], [49.5, NOTE.B4 * 2, 0.5, 0.72], [50.0, NOTE.A5, 1.5, 0.74],
      [52.0, NOTE.E5, 0.5, 0.64], [52.5, NOTE.B4 * 2, 0.5, 0.74], [53.0, NOTE.B4 * 2, 0.5, 0.76], [53.5, NOTE.Cs5 * 2, 0.5, 0.78], [54.0, NOTE.A5, 1.6, 0.72],
      [56.0, NOTE.G5, 0.5, 0.7], [56.5, NOTE.A5, 0.5, 0.74], [57.0, NOTE.B4 * 2, 0.5, 0.76], [57.5, NOTE.A5, 0.5, 0.72],
      [58.0, NOTE.G5, 0.5, 0.68], [58.5, NOTE.Fs5, 0.5, 0.68], [59.0, NOTE.E5, 1.0, 0.66],
      [60.0, NOTE.Fs5, 0.5, 0.7], [60.5, NOTE.E5, 0.5, 0.68], [61.0, NOTE.D5, 2.4, 0.76],
    ];

    let ac = null;
    let master = null;
    let reverb = null;
    let noiseBuf = null;
    let isPlaying = false;
    let timerId = null;
    let nextStepBeat = 0;
    let loopStartTime = 0;

    function buildImpulse(ctxAudio, duration = 2.2, decay = 2.4) {
      const len = Math.floor(ctxAudio.sampleRate * duration);
      const buf = ctxAudio.createBuffer(2, len, ctxAudio.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
        }
      }
      return buf;
    }

    function ensureAudio() {
      if (!ac) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        ac = new AudioCtx();
        master = ac.createGain();
        master.gain.value = 0.52;

        reverb = ac.createConvolver();
        reverb.buffer = buildImpulse(ac);
        const wetGain = ac.createGain();
        wetGain.gain.value = 0.34;

        master.connect(ac.destination);
        master.connect(reverb);
        reverb.connect(wetGain);
        wetGain.connect(ac.destination);

        // Short white-noise buffer for sleigh-bell shimmer
        const nLen = Math.floor(ac.sampleRate * 0.08);
        noiseBuf = ac.createBuffer(1, nLen, ac.sampleRate);
        const nd = noiseBuf.getChannelData(0);
        for (let i = 0; i < nLen; i++) nd[i] = (Math.random() * 2 - 1) * Math.exp(-i / (nLen * 0.25));
      }
      if (ac.state === 'suspended') {
        ac.resume().catch(() => {});
      }
      return true;
    }

    function playBellLead(freq, startT, durBeats, vel) {
      const dur = durBeats * BEAT;
      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, startT);
      g.gain.linearRampToValueAtTime(0.16 * vel, startT + 0.014);
      g.gain.exponentialRampToValueAtTime(0.045 * vel, startT + Math.min(0.32, dur * 0.6));
      g.gain.exponentialRampToValueAtTime(0.0001, startT + dur + 0.38);

      // Warm electric-piano / celesta body
      const osc1 = ac.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, startT);

      const osc2 = ac.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, startT);
      const g2 = ac.createGain();
      g2.gain.setValueAtTime(0.26, startT);
      g2.gain.exponentialRampToValueAtTime(0.01, startT + 0.22);

      // Delicate music-box chime ping on attack
      const osc3 = ac.createOscillator();
      osc3.type = 'sine';
      osc3.frequency.setValueAtTime(freq * 3, startT);
      const g3 = ac.createGain();
      g3.gain.setValueAtTime(0.08, startT);
      g3.gain.exponentialRampToValueAtTime(0.001, startT + 0.12);

      osc1.connect(g);
      osc2.connect(g2);
      g2.connect(g);
      osc3.connect(g3);
      g3.connect(g);
      g.connect(master);

      const stopT = startT + dur + 0.42;
      osc1.start(startT);
      osc2.start(startT);
      osc3.start(startT);
      osc1.stop(stopT);
      osc2.stop(stopT);
      osc3.stop(stopT);
    }

    function playPadChord(notes, startT, durBeats) {
      const dur = durBeats * BEAT;
      const filter = ac.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1180, startT);
      filter.Q.value = 0.7;

      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, startT);
      g.gain.linearRampToValueAtTime(0.042, startT + 0.28);
      g.gain.setValueAtTime(0.038, startT + dur - 0.35);
      g.gain.exponentialRampToValueAtTime(0.0001, startT + dur + 0.35);

      filter.connect(g);
      g.connect(master);

      notes.forEach((f, idx) => {
        const osc = ac.createOscillator();
        osc.type = idx % 2 === 0 ? 'triangle' : 'sawtooth';
        osc.frequency.setValueAtTime(f, startT);
        osc.detune.setValueAtTime(idx % 2 === 0 ? -5 : 5, startT);
        osc.connect(filter);
        osc.start(startT);
        osc.stop(startT + dur + 0.4);
      });
    }

    function playBass(freq, startT, durBeats) {
      const dur = durBeats * BEAT;
      const osc = ac.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startT);

      const lp = ac.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(240, startT);

      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, startT);
      g.gain.linearRampToValueAtTime(0.15, startT + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, startT + dur);

      osc.connect(lp);
      lp.connect(g);
      g.connect(master);
      osc.start(startT);
      osc.stop(startT + dur + 0.05);
    }

    function playSleighTick(startT, accent) {
      if (!noiseBuf) return;
      const src = ac.createBufferSource();
      src.buffer = noiseBuf;
      const hp = ac.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(accent ? 8600 : 7200, startT);
      hp.Q.value = 3.2;

      const g = ac.createGain();
      g.gain.setValueAtTime(accent ? 0.022 : 0.011, startT);
      g.gain.exponentialRampToValueAtTime(0.0001, startT + 0.075);

      src.connect(hp);
      hp.connect(g);
      g.connect(master);
      src.start(startT);
    }

    function scheduleWindow() {
      if (!isPlaying || !ac) return;
      const horizon = ac.currentTime + 0.25;
      while (loopStartTime + nextStepBeat * BEAT < horizon) {
        const beatInLoop = nextStepBeat % 64;
        const t = loopStartTime + nextStepBeat * BEAT;

        // Trigger warm synth pad + bass on chord changes
        for (const ch of CHORDS) {
          if (Math.abs(ch.beat - beatInLoop) < 0.01) {
            playPadChord(ch.notes, t, 8.0);
            playBass(ch.bass, t, 1.8);
            playBass(ch.bass, t + 1.5 * BEAT, 1.4);
            playBass(ch.bass, t + 4.0 * BEAT, 1.8);
            playBass(ch.bass, t + 5.5 * BEAT, 1.4);
          }
        }

        // Trigger melody notes falling on this 0.5-beat grid slot
        for (const [mBeat, freq, dur, vel] of MELODY) {
          if (Math.abs(mBeat - beatInLoop) < 0.01) {
            playBellLead(freq, t, dur, vel);
          }
        }

        // Gentle sleigh-bell eighth-note shimmer
        playSleighTick(t, beatInLoop % 2 === 1);

        nextStepBeat += 0.5;
      }
    }

    return {
      start() {
        if (!ensureAudio()) return;
        if (isPlaying) return;
        isPlaying = true;
        loopStartTime = ac.currentTime + 0.06;
        nextStepBeat = 0;
        scheduleWindow();
        timerId = setInterval(scheduleWindow, 90);
      },
      unlock() {
        ensureAudio();
      },
    };
  }

  const lastChristmasAudio = createLastChristmasPlayer();

  let W = window.innerWidth;
  let H = window.innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 3);

  let activeMode = 'tree1';
  let passLocked = true;
  let setupOpen = false;
  let chooserOpen = false;
  let enteredPass = '';
  let passChecking = false;
  const uploadedSlots = [null, null, null, null, null];
  let activeSlotTarget = null;

  // Orbit / Drag State (ONLY reacts when pressing & dragging)
  const orbit = {
    isDown: false,
    lastX: 0,
    lastY: 0,
    dragDist: 0,
    tree1Yaw: 0,
    targetTree1Yaw: 0,
    tree2Yaw: 0,
    targetTree2Yaw: 0,
    galYaw: 0,
    galPitch: 0,
    targetGalYaw: 0,
    targetGalPitch: 0,
  };

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // ============================================================================
  // TREE 1 DATA & RENDERING (7,200 Fine Crisp Emerald Stardust Particles)
  // ============================================================================
  const DEFAULT_PHOTO_URLS = [
    'images/lock-photo.jpg',
  ];
  let activePhotoUrls = [...DEFAULT_PHOTO_URLS];

  const WISH_TEXTS = [
    { text: 'Giáng sinh an lành', emoji: '✨' },
    { text: 'Mùa Noel thật vui', emoji: '🌟' },
    { text: 'Luôn rạng rỡ nhé', emoji: '🎄' },
    { text: 'Ấm áp mùa đông', emoji: '❄️' },
    { text: 'Kỷ niệm thật đẹp', emoji: '🎁' },
    { text: 'Bình an & yêu thương', emoji: '♡' },
    { text: 'Ước mơ thành thật', emoji: '✨' },
    { text: 'Merry Christmas!', emoji: '🎅' },
    { text: 'Mùa đông đặc biệt', emoji: '♡' },
  ];

  let t1Phase = 'tree';
  const T1_BUILD_DURATION = 4.1;
  let t1BuildStart = performance.now();
  let t1DissolveStart = 0;
  let t1GalaxyStart = 0;
  let gift2PromptTimer = null;
  let envelopeEnabled = false;

  let skyStars = [];
  let snowDots = [];
  let trunkParticles = [];
  let foliageParticles = [];
  let tree1Glints = [];
  let treeOrnaments = [];
  let spiralPoints = [];
  let giftBoxes = [];
  let butterflies = [];
  let dissolveParticles = [];
  let galaxyItems = [];

  function cubicBezier(p0, p1, p2, p3, t) {
    const u = 1 - t;
    return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
  }

  function getSnowYAt(screenX) {
    const rect = snowHillEl.getBoundingClientRect();
    const hillTop = rect.height > 0 ? rect.top : H * 0.845;
    const hillH = rect.height > 0 ? rect.height : H * 0.155;
    const sx = clamp((screenX / Math.max(1, W)) * 1440, 0, 1440);

    let seg;
    if (sx <= 600) {
      seg = { x0: 0, y0: 74, x1: 150, y1: 115, x2: 380, y2: 18, x3: 600, y3: 24 };
    } else if (sx <= 1140) {
      seg = { x0: 600, y0: 24, x1: 810, y1: 30, x2: 960, y2: 114, x3: 1140, y3: 86 };
    } else {
      seg = { x0: 1140, y0: 86, x1: 1280, y1: 64, x2: 1375, y2: 32, x3: 1440, y3: 30 };
    }

    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 12; i++) {
      const mid = (lo + hi) * 0.5;
      if (cubicBezier(seg.x0, seg.x1, seg.x2, seg.x3, mid) < sx) lo = mid;
      else hi = mid;
    }
    const svgY = cubicBezier(seg.y0, seg.y1, seg.y2, seg.y3, (lo + hi) * 0.5);
    return hillTop + (svgY / 160) * hillH;
  }

  function initSkyAndSnow() {
    const count = Math.min(240, Math.max(140, Math.floor((W * H) / 5600)));
    skyStars = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H * 0.94,
      r: rand(0.45, 1.45),
      alpha: rand(0.28, 0.92),
      speed: rand(0.7, 2.1),
      phase: rand(0, Math.PI * 2),
    }));

    const snowCount = Math.min(100, Math.max(55, Math.floor((W * H) / 13500)));
    snowDots = Array.from({ length: snowCount }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: rand(0.7, 1.75),
      vy: rand(14, 34),
      vx: rand(-7, 7),
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.25, 0.72),
    }));
  }

  function coneRadiusAt(t, maxRadius) {
    const tiers = 6;
    const local = (t * tiers) % 1;
    const tierShape = 0.87 + 0.16 * Math.pow(local, 0.75);
    return maxRadius * Math.pow(t, 0.93) * tierShape;
  }

  function initTree1() {
    trunkParticles = [];
    const trunkColors = ['#8d623f', '#a6764e', '#6f4a2e', '#bd8c60', '#593a22'];
    for (let i = 0; i < 520; i++) {
      const v = Math.random();
      const rootFlare = 1 + 1.15 * Math.pow(v, 2.8);
      const u = (Math.random() - 0.5) * 2 * rootFlare;
      trunkParticles.push({
        u,
        v,
        r: rand(0.55, 1.25),
        color: trunkColors[i % trunkColors.length],
        alpha: rand(0.48, 0.94),
      });
    }

    // 9,000 ultra-crisp micro-stardust foliage grains for richer, sharper Tree 1
    foliageParticles = [];
    const palette = [
      '#065f46',
      '#0f766e',
      '#0d9488',
      '#14b8a6',
      '#2dd4bf',
      '#5eead4',
      '#99f6e4',
      '#ccfbf1',
      '#ffffff',
    ];
    for (let i = 0; i < 9000; i++) {
      const t = Math.pow(Math.random(), 0.62);
      const angle = Math.random() * Math.PI * 2;
      const rnd = Math.random();
      const shell = rnd < 0.14 ? rand(0.98, 1.07) : 0.25 + 0.75 * Math.pow(Math.random(), 0.38);
      const isSparkle = shell > 0.9 && Math.random() < 0.44;
      const color = isSparkle
        ? palette[7 + Math.floor(Math.random() * 2)]
        : shell < 0.55
          ? palette[Math.floor(Math.random() * 3)]
          : palette[2 + Math.floor(Math.random() * 5)];

      foliageParticles.push({
        t,
        angle,
        shell,
        r: isSparkle ? rand(0.7, 1.18) : rand(0.38, 0.88),
        color,
        alpha: isSparkle ? rand(0.82, 1.0) : rand(0.38, 0.88),
        twinkleSpeed: rand(1.5, 3.8),
        twinklePhase: rand(0, Math.PI * 2),
      });
    }

    // 45 crisp 4-point diamond star glints twinkling on Tree 1's outer boughs
    tree1Glints = [];
    for (let i = 0; i < 45; i++) {
      tree1Glints.push({
        t: rand(0.08, 0.96),
        angle: i * 2.39996,
        size: rand(2.4, 4.4),
        phase: rand(0, Math.PI * 2),
        speed: rand(1.8, 3.4),
      });
    }

    treeOrnaments = [];
    const orbColors = ['#fde68a', '#f9a8d4', '#bae6fd', '#ffffff', '#fed7aa'];
    for (let i = 0; i < 46; i++) {
      treeOrnaments.push({
        kind: 'orb',
        t: rand(0.1, 0.95),
        angle: i * 2.39996 + rand(-0.25, 0.25),
        shell: rand(0.78, 1.01),
        size: rand(2.0, 3.6),
        color: orbColors[i % orbColors.length],
        phase: rand(0, Math.PI * 2),
      });
    }

    const starColors = ['#f9a8d4', '#fde68a', '#fbcfe8', '#fef08a'];
    for (let i = 0; i < 24; i++) {
      treeOrnaments.push({
        kind: 'star',
        t: rand(0.14, 0.94),
        angle: i * 2.39996 + 0.8 + rand(-0.2, 0.2),
        shell: rand(0.86, 1.02),
        size: rand(2.8, 4.1),
        color: starColors[i % starColors.length],
        phase: rand(0, Math.PI * 2),
      });
    }

    const bowColors = ['#fde68a', '#f9a8d4', '#bae6fd', '#fef3c7'];
    for (let i = 0; i < 24; i++) {
      treeOrnaments.push({
        kind: 'bow',
        t: rand(0.12, 0.95),
        angle: i * 2.39996 + 1.7 + rand(-0.2, 0.2),
        shell: rand(0.88, 1.03),
        size: rand(2.9, 4.1),
        color: bowColors[i % bowColors.length],
        phase: rand(0, Math.PI * 2),
      });
    }

    spiralPoints = [];
    const turns = 5.15;
    const steps = 360;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      spiralPoints.push({
        u,
        t: 0.985 - u * 0.955,
        angle: u * turns * Math.PI * 2 + 0.45,
        hasBead: i % 5 === 0,
        beadPhase: rand(0, Math.PI * 2),
      });
    }

    const boxDefs = [
      { dx: -0.52, w: 0.155, h: 0.135, color: '#fde68a', bow: '#fef08a' },
      { dx: -0.34, w: 0.165, h: 0.165, color: '#bae6fd', bow: '#e0f2fe' },
      { dx: -0.16, w: 0.175, h: 0.18, color: '#cbd5e1', bow: '#f1f5f9' },
      { dx: 0.14, w: 0.135, h: 0.115, color: '#fde68a', bow: '#fef3c7' },
      { dx: 0.33, w: 0.21, h: 0.205, color: '#fcd34d', bow: '#fef08a' },
      { dx: 0.6, w: 0.175, h: 0.135, color: '#bae6fd', bow: '#e0f2fe' },
    ];

    giftBoxes = boxDefs.map((b) => {
      const dots = [];
      const addLineDots = (x0, y0, x1, y1, n, spread = 0.014) => {
        for (let i = 0; i <= n; i++) {
          const p = i / n;
          dots.push({
            nx: x0 + (x1 - x0) * p + rand(-spread, spread),
            ny: y0 + (y1 - y0) * p + rand(-spread, spread),
            r: rand(0.55, 1.1),
            a: rand(0.6, 0.98),
          });
        }
      };
      addLineDots(-0.5, -1, 0.5, -1, 24);
      addLineDots(-0.5, -0.82, 0.5, -0.82, 18);
      addLineDots(-0.5, 0, 0.5, 0, 18);
      addLineDots(-0.5, -1, -0.5, 0, 22);
      addLineDots(0.5, -1, 0.5, 0, 22);
      addLineDots(-0.07, -1, -0.07, 0, 18, 0.01);
      addLineDots(0.07, -1, 0.07, 0, 18, 0.01);
      for (let k = 0; k < 36; k++) {
        dots.push({
          nx: rand(-0.46, 0.46),
          ny: rand(-0.96, -0.04),
          r: rand(0.45, 0.9),
          a: rand(0.2, 0.48),
        });
      }
      return { ...b, dots };
    });
  }

  function initButterflies() {
    const anchors = [
      { ax: 0.16, ay: 0.18, color: '#dbeafe', tilt: -0.22, scale: 0.86 },
      { ax: 0.23, ay: 0.62, color: '#e0f2fe', tilt: 0.15, scale: 1.02 },
      { ax: 0.39, ay: 0.22, color: '#f5d0fe', tilt: -0.18, scale: 1.05 },
      { ax: 0.36, ay: 0.77, color: '#fbcfe8', tilt: -0.26, scale: 0.94 },
      { ax: 0.57, ay: 0.34, color: '#fef08a', tilt: 0.24, scale: 1.0 },
      { ax: 0.59, ay: 0.61, color: '#fde68a', tilt: -0.16, scale: 0.92 },
      { ax: 0.81, ay: 0.38, color: '#f5d0fe', tilt: 0.2, scale: 1.04 },
      { ax: 0.85, ay: 0.71, color: '#fbcfe8', tilt: -0.14, scale: 0.98 },
    ];
    butterflies = anchors.map((a, idx) => ({
      ...a,
      phase: idx * 1.15 + rand(0, 1),
      flapPhase: rand(0, Math.PI * 2),
      driftRx: rand(18, 36),
      driftRy: rand(14, 28),
      driftSpeed: rand(0.28, 0.48),
      vxOut: (a.ax - 0.5) * 260,
      vyOut: (a.ay - 0.55) * 220 - 60,
    }));
  }

  function drawButterfly(x, y, scale, tilt, flap, color, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 4;
    ctx.lineWidth = 0.95;

    for (const side of [-1, 1]) {
      const wf = side * (0.48 + 0.52 * flap);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(3 * wf, -16, 17 * wf, -19, 15 * wf, -4);
      ctx.bezierCurveTo(13 * wf, 1, 5 * wf, 1, 0, 0);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 1);
      ctx.bezierCurveTo(6 * wf, 2, 14 * wf, 8, 11 * wf, 15);
      ctx.bezierCurveTo(7 * wf, 18, 2 * wf, 10, 0, 1);
      ctx.stroke();

      for (const [dx, dy] of [
        [10 * wf, -13],
        [14 * wf, -7],
        [11 * wf, 9],
        [8 * wf, 14],
      ]) {
        ctx.beginPath();
        ctx.arc(dx, dy, 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawTinyBow(x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 4;
    ctx.lineWidth = 1.05;

    ctx.beginPath();
    ctx.ellipse(-size * 0.58, 0, size * 0.52, size * 0.36, -0.18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(size * 0.58, 0, size * 0.52, size * 0.36, 0.18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.17, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawTinyStar(x, y, radius, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 5;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? radius : radius * 0.42;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawTopStar(x, y, radius, time, popProgress) {
    if (popProgress <= 0) return;
    const pulse = 1 + 0.06 * Math.sin(time * 3.0);
    const r = radius * popProgress * pulse;

    ctx.save();
    ctx.translate(x, y);

    const halo = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r * 2.4);
    halo.addColorStop(0, 'rgba(255, 250, 205, 0.88)');
    halo.addColorStop(0.35, 'rgba(253, 224, 71, 0.34)');
    halo.addColorStop(0.7, 'rgba(250, 204, 21, 0.10)');
    halo.addColorStop(1, 'rgba(250, 204, 21, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fef08a';
    ctx.shadowColor = '#fde047';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const sr = i % 2 === 0 ? r : r * 0.44;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      const px = Math.cos(a) * sr;
      const py = Math.sin(a) * sr;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function projectTree1Point(x, y, z, centerX, foliageTopY, rotY, foliageHeight = 320) {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const rx = x * cosY - z * sinY;
    const rz = x * sinY + z * cosY;
    const fov = 1800;
    const scale = fov / (fov + rz);
    const midY = foliageHeight * 0.52;
    return {
      sx: centerX + rx * scale,
      sy: foliageTopY + midY + (y - midY) * scale,
      z: rz,
      scale,
    };
  }

  function getTree1Metrics() {
    const isPortrait = W < H * 0.85;
    const centerX = W * 0.5;
    const groundY = getSnowYAt(centerX);
    const trunkGap = isPortrait ? Math.min(H * 0.048, W * 0.105) : H * 0.052;
    const foliageBottomY = groundY - trunkGap;
    const foliageHeight = isPortrait ? Math.min(H * 0.54, W * 1.12) : H * 0.548;
    const foliageTopY = foliageBottomY - foliageHeight;
    const maxRadius = isPortrait
      ? Math.min(W * 0.37, foliageHeight * 0.45)
      : Math.min(W * 0.172, foliageHeight * 0.445);
    return { centerX, groundY, trunkGap, foliageBottomY, foliageHeight, foliageTopY, maxRadius };
  }

  function drawSkyAndSnow(time, dt, starTint = '#e2f1f8', snowOpacity = 1) {
    ctx.save();
    for (const s of skyStars) {
      const tw = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(time * s.speed + s.phase));
      ctx.globalAlpha = s.alpha * tw;
      ctx.fillStyle = starTint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (snowOpacity > 0.01) {
      for (const f of snowDots) {
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(time * 0.9 + f.phase) * 8) * dt;
        if (f.y > H) {
          f.y = -6;
          f.x = Math.random() * W;
        }
        if (f.x < -6) f.x = W + 6;
        if (f.x > W + 6) f.x = -6;

        ctx.globalAlpha = f.alpha * snowOpacity;
        ctx.fillStyle = starTint;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function drawTree1Scene(time, buildProg) {
    const { centerX, groundY, foliageBottomY, foliageHeight, foliageTopY, maxRadius } = getTree1Metrics();
    const rotY = time * 0.13 + orbit.tree1Yaw;

    const trunkProg = Math.min(1, buildProg / 0.16);
    if (trunkProg > 0) {
      const trunkTop = foliageBottomY - foliageHeight * 0.04;
      const trunkBot = groundY + 4;
      const trunkH = trunkBot - trunkTop;
      const halfW = Math.max(5.5, maxRadius * 0.048);

      ctx.save();
      for (const tp of trunkParticles) {
        if (1 - tp.v > trunkProg) continue;
        ctx.globalAlpha = tp.alpha;
        ctx.fillStyle = tp.color;
        ctx.beginPath();
        ctx.arc(centerX + tp.u * halfW, trunkTop + tp.v * trunkH, tp.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const riseProg = clamp((buildProg - 0.05) / 0.83, 0, 1);

    // Subtle emerald-teal volumetric glow behind Tree 1 + soft reflection on the snow crest
    if (riseProg > 0.05) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const treeAura = ctx.createRadialGradient(
        centerX,
        foliageTopY + foliageHeight * 0.56,
        10,
        centerX,
        foliageTopY + foliageHeight * 0.56,
        maxRadius * 1.45
      );
      treeAura.addColorStop(0, `rgba(45, 212, 191, ${0.14 * riseProg})`);
      treeAura.addColorStop(0.55, `rgba(13, 148, 136, ${0.06 * riseProg})`);
      treeAura.addColorStop(1, 'rgba(13, 148, 136, 0)');
      ctx.fillStyle = treeAura;
      ctx.beginPath();
      ctx.arc(centerX, foliageTopY + foliageHeight * 0.56, maxRadius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      const snowGlow = ctx.createRadialGradient(centerX, groundY + 4, 6, centerX, groundY + 4, maxRadius * 1.2);
      snowGlow.addColorStop(0, `rgba(253, 230, 138, ${0.22 * riseProg})`);
      snowGlow.addColorStop(0.5, `rgba(94, 234, 212, ${0.1 * riseProg})`);
      snowGlow.addColorStop(1, 'rgba(94, 234, 212, 0)');
      ctx.fillStyle = snowGlow;
      ctx.beginPath();
      ctx.ellipse(centerX, groundY + 4, maxRadius * 1.2, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    if (riseProg > 0) {
      ctx.save();
      for (const p of foliageParticles) {
        const u = 1 - p.t;
        if (u > riseProg) continue;
        const fadeIn = Math.min(1, (riseProg - u) * 9);
        const r = coneRadiusAt(p.t, maxRadius) * p.shell;
        const proj = projectTree1Point(
          Math.cos(p.angle) * r,
          p.t * foliageHeight,
          Math.sin(p.angle) * r,
          centerX,
          foliageTopY,
          rotY,
          foliageHeight
        );
        const tw = 0.68 + 0.32 * Math.sin(time * p.twinkleSpeed + p.twinklePhase);
        ctx.globalAlpha = p.alpha * tw * (proj.z > 0 ? 0.62 : 1.0) * fadeIn;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(proj.sx, proj.sy, p.r * proj.scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (riseProg > 0.04) {
      for (const o of treeOrnaments) {
        const u = 1 - o.t;
        if (u > riseProg - 0.02) continue;
        const pop = Math.min(1, (riseProg - 0.02 - u) * 8);
        const r = coneRadiusAt(o.t, maxRadius) * o.shell;
        const proj = projectTree1Point(
          Math.cos(o.angle) * r,
          o.t * foliageHeight,
          Math.sin(o.angle) * r,
          centerX,
          foliageTopY,
          rotY,
          foliageHeight
        );
        const depthAlpha = (proj.z > 0 ? 0.42 : 0.95) * pop;
        const pulse = 0.82 + 0.18 * Math.sin(time * 2.6 + o.phase);
        const sz = o.size * proj.scale * pop;

        if (o.kind === 'orb') {
          ctx.save();
          ctx.globalAlpha = depthAlpha * pulse;
          const g = ctx.createRadialGradient(proj.sx, proj.sy, 0.3, proj.sx, proj.sy, sz * 1.5);
          g.addColorStop(0, '#ffffff');
          g.addColorStop(0.35, o.color);
          g.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, sz * 1.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (o.kind === 'star') {
          drawTinyStar(proj.sx, proj.sy, sz, o.color, depthAlpha * pulse);
        } else if (o.kind === 'bow') {
          drawTinyBow(proj.sx, proj.sy, sz, o.color, depthAlpha * pulse);
        }
      }
    }

    const spiralProg = clamp((buildProg - 0.02) / 0.86, 0, 1);
    if (spiralProg > 0) {
      ctx.save();
      let prev = null;
      for (const sp of spiralPoints) {
        if (sp.u > spiralProg) break;
        const r = coneRadiusAt(sp.t, maxRadius) * 1.045;
        const proj = projectTree1Point(
          Math.cos(sp.angle) * r,
          sp.t * foliageHeight,
          Math.sin(sp.angle) * r,
          centerX,
          foliageTopY,
          rotY,
          foliageHeight
        );
        const front = proj.z <= 0;

        if (prev) {
          ctx.strokeStyle = '#fde68a';
          ctx.shadowColor = '#fbbf24';
          ctx.shadowBlur = front ? 6 : 0;
          ctx.globalAlpha = front ? 0.9 : 0.2;
          ctx.lineWidth = (front ? 1.4 : 0.9) * proj.scale;
          ctx.beginPath();
          ctx.moveTo(prev.sx, prev.sy);
          ctx.lineTo(proj.sx, proj.sy);
          ctx.stroke();
        }

        if (sp.hasBead && front) {
          const tw = 0.65 + 0.35 * Math.sin(time * 3.4 + sp.beadPhase);
          ctx.globalAlpha = 0.95 * tw;
          ctx.fillStyle = '#fffbeb';
          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, 1.5 * proj.scale, 0, Math.PI * 2);
          ctx.fill();
        }
        prev = proj;
      }

      if (spiralProg < 0.99 && prev) {
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#fef08a';
        ctx.shadowColor = '#fde047';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(prev.sx, prev.sy, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const giftProg = clamp((buildProg - 0.84) / 0.14, 0, 1);
    if (giftProg > 0) {
      ctx.save();
      for (const box of giftBoxes) {
        const bx = centerX + box.dx * maxRadius;
        const by = getSnowYAt(bx) + 3;
        const bw = box.w * maxRadius;
        const bh = box.h * maxRadius * giftProg;

        ctx.fillStyle = box.color;
        for (const d of box.dots) {
          ctx.globalAlpha = d.a * giftProg;
          ctx.beginPath();
          ctx.arc(bx + d.nx * bw, by + d.ny * bh, d.r, 0, Math.PI * 2);
          ctx.fill();
        }
        drawTinyBow(bx, by - bh - 3.2, Math.max(4.5, bw * 0.22), box.bow, 0.9 * giftProg);
      }
      ctx.restore();
    }

    const finaleProg = clamp((buildProg - 0.88) / 0.12, 0, 1);
    if (finaleProg > 0) {
      // Crisp twinkling 4-point diamond glints on Tree 1 boughs
      for (const g of tree1Glints) {
        const r = coneRadiusAt(g.t, maxRadius) * 0.99;
        const proj = projectTree1Point(
          Math.cos(g.angle) * r,
          g.t * foliageHeight,
          Math.sin(g.angle) * r,
          centerX,
          foliageTopY,
          rotY,
          foliageHeight
        );
        if (proj.z > 10) continue;
        const tw = Math.pow(0.5 + 0.5 * Math.sin(time * g.speed + g.phase), 2.8);
        draw4PointGlint(proj.sx, proj.sy, g.size * proj.scale, tw * 0.88 * finaleProg);
      }

      drawTopStar(centerX, foliageTopY - 8, Math.max(13, maxRadius * 0.115), time, finaleProg);
      for (const b of butterflies) {
        const bx = b.ax * W + Math.sin(time * b.driftSpeed + b.phase) * b.driftRx;
        const by = b.ay * H + Math.cos(time * b.driftSpeed * 0.85 + b.phase) * b.driftRy;
        const flap = Math.abs(Math.cos(time * 3.8 + b.flapPhase));
        drawButterfly(bx, by, b.scale, b.tilt, flap, b.color, 0.84 * finaleProg);
      }
    }
  }

  function startDissolveTransition() {
    const now = performance.now();
    const time = now / 1000;
    const { centerX, groundY, foliageHeight, foliageTopY, maxRadius } = getTree1Metrics();
    const rotY = time * 0.13 + orbit.tree1Yaw;

    dissolveParticles = [];
    foliageParticles.forEach((p, idx) => {
      if (idx % 2 !== 0) return;
      const r = coneRadiusAt(p.t, maxRadius) * p.shell;
      const proj = projectTree1Point(
        Math.cos(p.angle) * r,
        p.t * foliageHeight,
        Math.sin(p.angle) * r,
        centerX,
        foliageTopY,
        rotY,
        foliageHeight
      );
      const dx = proj.sx - centerX;
      const dy = proj.sy - (foliageTopY + foliageHeight * 0.55);
      const dist = Math.hypot(dx, dy) || 1;
      const speed = rand(65, 240);
      dissolveParticles.push({
        kind: 'dot',
        x: proj.sx,
        y: proj.sy,
        vx: (dx / dist) * speed + rand(-45, 45),
        vy: (dy / dist) * speed - rand(25, 95),
        r: rand(0.8, 1.9),
        color: idx % 5 === 0 ? '#fef08a' : p.color,
        alpha: rand(0.65, 1.0),
      });
    });

    for (const o of treeOrnaments) {
      const r = coneRadiusAt(o.t, maxRadius) * o.shell;
      const proj = projectTree1Point(
        Math.cos(o.angle) * r,
        o.t * foliageHeight,
        Math.sin(o.angle) * r,
        centerX,
        foliageTopY,
        rotY,
        foliageHeight
      );
      dissolveParticles.push({
        kind: o.kind,
        x: proj.sx,
        y: proj.sy,
        vx: (proj.sx - centerX) * rand(0.8, 1.7) + rand(-40, 40),
        vy: (proj.sy - groundY * 0.55) * rand(0.7, 1.4) - rand(30, 80),
        r: o.size,
        color: o.color,
        alpha: 0.95,
      });
    }

    t1Phase = 'dissolve';
    t1DissolveStart = now;
    envelopeBtn.classList.add('hidden');
  }

  function drawDissolveScene(now, time, dt) {
    const elapsed = (now - t1DissolveStart) / 1000;
    const prog = Math.min(1, elapsed / 1.65);
    const fade = 1 - Math.pow(prog, 1.5);

    ctx.save();
    for (const p of dissolveParticles) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= 0.985;
      p.vy *= 0.985;
      const a = p.alpha * fade;
      if (a <= 0.01) continue;

      if (p.kind === 'bow') drawTinyBow(p.x, p.y, p.r, p.color, a);
      else if (p.kind === 'star') drawTinyStar(p.x, p.y, p.r, p.color, a);
      else {
        ctx.globalAlpha = a;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (const b of butterflies) {
      const bx = b.ax * W + Math.sin(time * b.driftSpeed + b.phase) * b.driftRx + b.vxOut * elapsed * 0.35;
      const by = b.ay * H + Math.cos(time * b.driftSpeed * 0.85 + b.phase) * b.driftRy + b.vyOut * elapsed * 0.35;
      const flap = Math.abs(Math.cos(time * 4.8 + b.flapPhase));
      drawButterfly(bx, by, b.scale, b.tilt, flap, b.color, 0.82 * fade);
    }
    ctx.restore();

    if (prog >= 1) {
      initGalaxyScene();
      clearTimeout(gift2PromptTimer);
      gift2PromptTimer = setTimeout(() => {
        if (activeMode === 'tree1' && t1Phase === 'galaxy') {
          gift2Prompt.classList.remove('hidden');
        }
      }, 4200);
    }
  }

  function initGalaxyScene() {
    t1Phase = 'galaxy';
    t1GalaxyStart = performance.now();
    galaxyLayer.innerHTML = '';
    galaxyLayer.classList.remove('hidden');
    galaxyItems = [];

    const spreadX = Math.min(W * 0.44, 460);
    const spreadY = Math.min(H * 0.4, 250);
    const spreadZ = 340;

    const photoCount = 16;
    for (let i = 0; i < photoCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / photoCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const rf = rand(0.45, 1.05);
      const url = activePhotoUrls[i % activePhotoUrls.length];

      const el = document.createElement('div');
      el.className = 'galaxy-photo';
      el.innerHTML = `<img src="${url}" alt="Memory" loading="eager" />`;
      el.addEventListener('pointerup', (e) => {
        if (orbit.dragDist < 8) {
          e.stopPropagation();
          openPhotoZoom(url);
        }
      });

      galaxyLayer.appendChild(el);
      galaxyItems.push({
        el,
        x: Math.sin(phi) * Math.cos(theta) * spreadX * rf,
        y: Math.cos(phi) * spreadY * rf,
        z: Math.sin(phi) * Math.sin(theta) * spreadZ * rf,
        tilt: rand(-7, 7),
        bobPhase: rand(0, Math.PI * 2),
        bobSpeed: rand(0.6, 1.2),
      });
    }

    const wishCount = 14;
    for (let i = 0; i < wishCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / wishCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * (i + 7);
      const rf = rand(0.65, 1.18);
      const wObj = WISH_TEXTS[i % WISH_TEXTS.length];

      const el = document.createElement('div');
      el.className = 'galaxy-wish';
      el.innerHTML = `${wObj.text} <span class="emoji">${wObj.emoji}</span>`;

      galaxyLayer.appendChild(el);
      galaxyItems.push({
        el,
        x: Math.sin(phi) * Math.cos(theta) * (spreadX * 1.1) * rf,
        y: Math.cos(phi) * (spreadY * 1.08) * rf,
        z: Math.sin(phi) * Math.sin(theta) * spreadZ * rf,
        tilt: rand(-6, 6),
        bobPhase: rand(0, Math.PI * 2),
        bobSpeed: rand(0.5, 1.1),
      });
    }
  }

  function updateGalaxyScene(now, time) {
    const introProg = Math.min(1, (now - t1GalaxyStart) / 1400);
    const expand = easeOutCubic(introProg);
    const centerX = W * 0.5;
    const centerY = H * 0.47;

    const yaw = orbit.galYaw + time * 0.035;
    const pitch = orbit.galPitch;
    const cosY = Math.cos(yaw);
    const sinY = Math.sin(yaw);
    const cosX = Math.cos(pitch);
    const sinX = Math.sin(pitch);
    const fov = 760;

    for (const item of galaxyItems) {
      const bx = item.x * expand;
      const by = item.y * expand + Math.sin(time * item.bobSpeed + item.bobPhase) * 8;
      const bz = item.z * expand;

      const rx = bx * cosY - bz * sinY;
      const rz1 = bx * sinY + bz * cosY;
      const ry = by * cosX - rz1 * sinX;
      const rz = by * sinX + rz1 * cosX;

      const scale = Math.max(0.25, fov / (fov + rz + 120));
      const sx = centerX + rx * scale;
      const sy = centerY + ry * scale;
      const depthAlpha = clamp(1.15 - (rz + 340) / 850, 0.28, 1) * introProg;

      item.el.style.zIndex = String(Math.round(500 - rz));
      item.el.style.opacity = depthAlpha.toFixed(3);
      item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${item.tilt.toFixed(2)}deg)`;
    }
  }

  // ============================================================================
  // TREE 2: 44,500-PARTICLE RAZOR-SHARP GPU WEBGL ENGINE (noel.js)
  // ============================================================================
  let t2Start = performance.now();
  let recipientName = 'Quynh Anh';
  let lastCodeSignature = '';
  let pinkGlints = [];
  let glEngine = null;

  // Tree 2 Gift Reveal: 5 Orbiting Photos + Rose-Gold Firework Burst + Sakura Petals & Hearts
  let t2GiftOpened = false;
  let t2GiftOpenTime = 0;
  let t2OrbitCards = [];
  let t2BurstSparks = [];
  let t2Petals = [];
  let t2Shockwaves = [];

  function getNoelScriptLines() {
    return [
      { start: 0.05, end: 0.48, text: '// Christmas Eve', comment: true },
      { start: 0.48, end: 1.05, text: 'const tree = new Pine();' },
      { start: 1.05, end: 1.06, text: '' },
      { start: 1.08, end: 1.72, text: 'const light = gift.open();' },
      { start: 1.75, end: 2.50, text: 'await light.spiral();' },
      { start: 3.10, end: 3.85, text: 'const dust = light.scatter();' },
      { start: 3.90, end: 4.60, text: 'await dust.gather();' },
      { start: 4.62, end: 4.63, text: '' },
      { start: 4.75, end: 5.55, text: 'tree.formFrom(dust);' },
      { start: 7.20, end: 7.21, text: '' },
      { start: 7.25, end: 8.20, text: 'await dust.trace(ribbon);' },
      { start: 9.85, end: 10.70, text: 'tree.tip = heart(dust);' },
      { start: 11.30, end: 12.20, text: 'write("Merry Christmas");' },
      { start: 12.50, end: 13.35, text: `send("${recipientName}");` },
    ];
  }

  function updateNoelCodePanel(elapsed) {
    const lines = getNoelScriptLines();
    let maxVisibleIdx = -1;
    for (let i = 0; i < lines.length; i++) {
      if (elapsed >= lines[i].start) maxVisibleIdx = i;
    }
    if (maxVisibleIdx < 0) return;

    const states = [];
    for (let i = 0; i <= maxVisibleIdx; i++) {
      const ln = lines[i];
      if (!ln.text) {
        states.push({ num: i + 1, str: '', active: false, comment: false });
        continue;
      }
      const p = clamp((elapsed - ln.start) / Math.max(0.05, ln.end - ln.start), 0, 1);
      const chars = Math.floor(p * ln.text.length);
      const isLast = i === maxVisibleIdx;
      states.push({
        num: i + 1,
        str: ln.text.slice(0, chars),
        active: isLast,
        comment: Boolean(ln.comment),
      });
    }

    const sig = states.map((s) => `${s.num}:${s.str}:${s.active ? 1 : 0}`).join('|');
    if (sig === lastCodeSignature) return;
    lastCodeSignature = sig;

    codeLinesEl.innerHTML = states
      .map(
        (s) =>
          `<div class="code-line${s.active ? ' active' : ''}">` +
          `<span class="code-num">${s.num}</span>` +
          `<span class="code-text${s.comment ? ' comment' : ''}">${s.str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')}${s.active ? '<span class="code-cursor"></span>' : ''}</span>` +
          `</div>`
      )
      .join('');
  }

  // Sculpted 8-Tier Umbrella Pine Canopy Geometry (deep tier notches + radial bough fronds)
  function sculptedPinePoint(tierIdx, localT, angle, shell) {
    const totalTiers = 8;
    if (tierIdx < 0) {
      const yNorm = 0.004 + localT * 0.138;
      const frondWave = 0.5 + 0.5 * Math.cos(angle * 5.0);
      const frondLobe = 0.78 + 0.24 * frondWave;
      const r = 0.098 * Math.pow(localT, 0.84) * frondLobe * shell;
      return { r, yNorm, frondWave };
    }

    const tierTop = 0.055 + (tierIdx / totalTiers) * 0.89;
    const tierSpan = 0.118;
    const baseT = tierTop + localT * tierSpan;

    // Distinct radial pine boughs jutting out around each tier
    const frondCount = 6 + tierIdx;
    const frondWave = 0.5 + 0.5 * Math.cos(angle * frondCount + tierIdx * 1.618);
    const frondLobe = 0.68 + 0.36 * Math.pow(frondWave, 1.35);

    const tierMaxR = 0.45 * (0.16 + 0.84 * Math.pow((tierIdx + 1) / totalTiers, 0.88));
    // Sharp inward tuck at top of tier (0.28) flaring out dramatically to 1.05 at bough lip
    const boughCurve = 0.28 + 0.76 * Math.pow(localT, 0.82);
    const r = tierMaxR * boughCurve * frondLobe * shell;

    // Bough tips droop gracefully toward outer frond tips
    const droop = Math.pow(localT, 1.25) * frondLobe * shell * 0.036;
    const yNorm = clamp(baseT + droop, 0.004, 1.01);

    return { r, yNorm, frondWave };
  }

  function initWebGLTree2() {
    const gl =
      glCanvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true }) ||
      glCanvas.getContext('experimental-webgl', { alpha: true, antialias: true, premultipliedAlpha: true });

    if (!gl) return null;

    const vsSource = `
      precision highp float;
      attribute vec3 aTreePos;
      attribute vec3 aSpiral;    // x: sRad, y: sTheta, z: curtainH
      attribute vec3 aScatter;   // scatter/ring target
      attribute vec4 aColor;     // rgb + baseAlpha
      attribute vec4 aMeta;      // x: sizePx, y: phase, z: paramU, w: kind (0=tree, 1=floor, 2=ribbon, 3=heart, 4=stars)

      uniform vec2 uRes;
      uniform float uDPR;
      uniform float uTime;
      uniform float uElapsed;
      uniform float uRotY;
      uniform float uApexY;
      uniform float uTreeH;

      varying vec3 vColor;
      varying float vAlpha;

      float easeInOut(float t) {
        t = clamp(t, 0.0, 1.0);
        return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) * 0.5;
      }

      void main() {
        float kind = aMeta.w;
        float sizePx = aMeta.x;
        float phase = aMeta.y;
        float paramU = aMeta.z;

        vColor = aColor.rgb;
        float alpha = aColor.a;

        // Kind 4: Crisp Cosmic Background Stars
        if (kind > 3.5) {
          float starFade = clamp((uElapsed - 4.0) / 2.2, 0.06, 0.92);
          float tw = 0.45 + 0.55 * (0.5 + 0.5 * sin(uTime * (1.1 + paramU * 1.6) + phase));
          vAlpha = alpha * starFade * tw;
          vec2 clip = vec2(aTreePos.x * 2.0 - 1.0, 1.0 - aTreePos.y * 2.0);
          gl_Position = vec4(clip, 0.0, 1.0);
          gl_PointSize = sizePx * uDPR;
          return;
        }

        vec3 pos = aTreePos;
        float rotAngle = uRotY;
        float tiltX = 0.065;
        float vis = 1.0;

        // Kind 0: 34,000 Morphing Vortex -> Scatter -> Gather -> 8-Tier Pine Grains
        if (kind < 0.5) {
          // Appears at ~2.65s as spiral galaxy erupts on the floor (matches v2_02 & d_02.7)
          float appear = easeInOut((uElapsed - 2.45 - paramU * 0.28) / 0.65);
          float pScatter = easeInOut((uElapsed - 3.45) / 0.75);
          float pGather = easeInOut((uElapsed - 4.25) / 0.75);
          float pTree = easeInOut((uElapsed - 4.90 - paramU * 0.18 - (1.0 - aTreePos.y) * 0.42) / 1.15);

          // Wide shallow-angle spiral galaxy vortex (spans ~75% of screen width!)
          float swirl = -uElapsed * 1.85 * (1.28 - aSpiral.x * 0.55);
          float th = aSpiral.y + swirl;
          float spR = aSpiral.x * 1.02;
          vec3 spPos = vec3(cos(th) * spR, 0.93 - aSpiral.z, sin(th) * spR * 0.92);

          // Scatter glowing shockwave ring (matches d_03.8.png)
          vec3 scPos = vec3(cos(th * 0.95) * aScatter.x, aScatter.y, sin(th * 0.95) * aScatter.z);

          // Gather stacked horizontal tiered rings (matches d_05.3.png)
          vec3 gaPos = vec3(aTreePos.x * 0.55, 0.22 + aTreePos.y * 0.74, aTreePos.z * 0.55);

          pos = mix(spPos, scPos, pScatter);
          pos = mix(pos, gaPos, pGather);
          pos = mix(pos, aTreePos, pTree);

          // Bottom-to-top incandescent ignition wave across formed tree (matches d_06.0.png!)
          float wavePos = (uElapsed - 5.55) / 1.25; // 0 (bottom) -> 1 (top)
          float heightFromBot = 1.0 - aTreePos.y;
          float lit = smoothstep(heightFromBot - 0.18, heightFromBot + 0.08, wavePos);
          float preLit = mix(0.42, 1.0, lit);
          // Brief extra flash right as the ignition wave passes each tier
          float waveCrest = exp(-pow((wavePos - heightFromBot) * 5.5, 2.0)) * step(0.01, pTree);
          vColor = min(vec3(1.0), vColor * (1.0 + waveCrest * 0.55));

          rotAngle = uRotY * pTree;
          tiltX = mix(0.21, 0.065, pTree);
          float tw = 0.70 + 0.30 * sin(uTime * 2.6 + phase);
          vis = appear * mix(1.0, preLit, pTree) * tw;
        }
        // Kind 1: Concentric Ground Stardust Floor Rings
        else if (kind < 1.5) {
          float ringIn = easeInOut((uElapsed - 4.7) / 1.4);
          float ang = aSpiral.y - uTime * 0.20;
          pos = vec3(cos(ang) * aSpiral.x, 1.015, sin(ang) * aSpiral.x);
          rotAngle = 0.0;
          tiltX = 0.15;
          float tw = 0.65 + 0.35 * sin(uTime * 2.4 + phase);
          vis = ringIn * tw;
        }
        // Kind 2: 3D-Occluded Razor-Sharp Pink-White Ribbon (7.35s -> 9.95s)
        else if (kind < 2.5) {
          float ribProg = easeInOut((uElapsed - 7.35) / 2.45);
          float traceReveal = smoothstep(paramU - 0.02, paramU + 0.015, ribProg);
          //Bright leading head spark as ribbon traces upward
          float headGlow = exp(-pow((ribProg - paramU) * 28.0, 2.0)) * step(ribProg, 0.995);
          vColor = min(vec3(1.0), vColor + vec3(0.35, 0.25, 0.3) * headGlow);
          sizePx *= (1.0 + headGlow * 0.75);
          float tw = 0.72 + 0.28 * sin(uTime * 4.5 + phase);
          vis = traceReveal * tw * step(0.001, ribProg);
        }
        // Kind 3: Halo Ring -> Folding 3D Volumetric Heart Topper (9.95s+)
        else if (kind < 3.5) {
          float haloIn = easeInOut((uElapsed - 9.95) / 0.48);
          float fold = easeInOut((uElapsed - 10.35) / 0.90);
          float pulse = 1.0 + 0.028 * sin(uTime * 3.1);
          float hCenterY = -0.048;

          // Ring swirls horizontally before folding into 3D heart (matches d_10.7.png!)
          float rAng = aSpiral.y + uTime * 1.4 * (1.0 - fold);
          vec3 ringPos = vec3(cos(rAng) * aSpiral.x, hCenterY + 0.022, sin(rAng) * aSpiral.x * 0.65);
          vec3 heartPos = vec3(aTreePos.x * pulse, hCenterY + aTreePos.y * pulse, aTreePos.z * pulse);
          pos = mix(ringPos, heartPos, fold);
          float tw = 0.76 + 0.24 * sin(uTime * 3.6 + phase);
          vis = haloIn * tw;
        }

        // 3D Projection to Screen Coordinates
        vec3 p = pos * uTreeH;
        float cy = cos(rotAngle);
        float sy = sin(rotAngle);
        float rx = p.x * cy - p.z * sy;
        float rz1 = p.x * sy + p.z * cy;

        // 3D Back-Face Occlusion for Ribbon (Kind 2) & Back-Dimming for Tree (Kind 0)
        if (kind > 1.5 && kind < 2.5) {
          // Dense pine tree completely occludes back side of the ribbon (matches d_08.6.png!)
          float frontMask = smoothstep(0.045 * uTreeH, -0.035 * uTreeH, rz1);
          vis *= frontMask;
        } else if (kind < 0.5) {
          float pTreeNow = clamp((uElapsed - 5.2) / 1.0, 0.0, 1.0);
          float depthShade = mix(1.0, rz1 > 0.0 ? 0.50 : 1.0, pTreeNow);
          vis *= depthShade;
        }

        float midY = uTreeH * 0.54;
        float dy = p.y - midY;
        float cx = cos(tiltX);
        float sx = sin(tiltX);
        float ry = dy * cx - rz1 * sx;
        float rz = dy * sx + rz1 * cx;

        float fov = 1350.0;
        float scale = fov / max(120.0, fov + rz);
        float screenX = uRes.x * 0.5 + rx * scale;
        float screenY = uApexY + midY + ry * scale;

        vec2 clipPos = vec2((screenX / uRes.x) * 2.0 - 1.0, 1.0 - (screenY / uRes.y) * 2.0);
        gl_Position = vec4(clipPos, 0.0, 1.0);
        gl_PointSize = max(1.0, sizePx * scale * uDPR);
        vAlpha = alpha * vis;
      }
    `;

    const fsSource = `
      precision highp float;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        if (vAlpha <= 0.003) discard;
        vec2 uv = gl_PointCoord * 2.0 - 1.0;
        float r2 = dot(uv, uv);
        if (r2 > 1.0) discard;

        // Crisp anti-aliased Gaussian pinpoint grain core + soft luminous halo
        float core = exp(-r2 * 5.2);
        float aura = 0.30 * exp(-r2 * 1.45);
        float a = min(1.0, (core + aura) * vAlpha);
        gl_FragColor = vec4(vColor * a, a);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(sh));
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error(gl.getProgramInfoLog(prog));
      return null;
    }

    // Build 48,500 Particles in a Single Interleaved Float32Array (17 floats / particle)
    const TREE_COUNT = 36000;
    const FLOOR_COUNT = 3400;
    const RIBBON_COUNT = 6000;
    const HEART_COUNT = 2600;
    const STAR_COUNT = 500;
    const TOTAL = TREE_COUNT + FLOOR_COUNT + RIBBON_COUNT + HEART_COUNT + STAR_COUNT;
    const STRIDE = 17;
    const data = new Float32Array(TOTAL * STRIDE);
    let ptr = 0;

    const pushParticle = (tx, ty, tz, s0, s1, s2, sc0, sc1, sc2, r, g, b, a, sz, ph, u, kind) => {
      data[ptr++] = tx;
      data[ptr++] = ty;
      data[ptr++] = tz;
      data[ptr++] = s0;
      data[ptr++] = s1;
      data[ptr++] = s2;
      data[ptr++] = sc0;
      data[ptr++] = sc1;
      data[ptr++] = sc2;
      data[ptr++] = r;
      data[ptr++] = g;
      data[ptr++] = b;
      data[ptr++] = a;
      data[ptr++] = sz;
      data[ptr++] = ph;
      data[ptr++] = u;
      data[ptr++] = kind;
    };

    // 1. 36,000 Sculpted 8-Tier Pine Canopy & Galaxy Vortex Grains (Kind 0)
    for (let i = 0; i < TREE_COUNT; i++) {
      const isCrown = i < TREE_COUNT * 0.055;
      const tierIdx = isCrown ? -1 : Math.min(7, Math.floor(Math.pow(Math.random(), 0.6) * 8));
      // Bias localT strongly toward lower flared bough skirts (0.45..1.0) so all 8 pine tiers pop sharply!
      const localT = isCrown ? Math.pow(Math.random(), 0.75) : 1.0 - Math.pow(Math.random(), 1.85);
      const angle = Math.random() * Math.PI * 2;

      // 10% soft volumetric rose-bloom carrier grains inside boughs, 90% razor-sharp pinpoint needles
      const isBloomCarrier = i % 10 === 0;
      const isCanopySurface = !isBloomCarrier && Math.random() < 0.82;
      const shell = isBloomCarrier
        ? rand(0.55, 0.94)
        : isCanopySurface
          ? rand(0.82, 1.02)
          : rand(0.25, 0.81);

      const pt = sculptedPinePoint(tierIdx, localT, angle, shell);
      const tx = Math.cos(angle) * pt.r;
      const tz = Math.sin(angle) * pt.r;
      const ty = pt.yNorm;

      // Wide 3-arm logarithmic spiral galaxy with sharp shockwave ridges
      const arm = i % 3;
      const sRad = Math.pow(Math.random(), 0.66);
      const isRidge = Math.random() < 0.58;
      const spread = (isRidge ? rand(-0.13, 0.13) : rand(-0.52, 0.52)) * (0.3 + 0.7 * sRad);
      const sTheta = sRad * 7.4 + (arm * Math.PI * 2) / 3 + spread;
      const curtainH = i % 7 === 0 ? Math.pow(Math.random(), 1.6) * 0.44 : rand(0, 0.022);

      const scR = (0.18 + 0.86 * Math.pow(sRad, 0.78)) * (isRidge ? 1.0 : rand(0.88, 1.12));
      const scY = 0.93 - rand(0, 0.085) * (1.1 - sRad * 0.6);

      const ridgeLight =
        (isCanopySurface ? 1.0 : 0.4) *
        (0.28 + 0.72 * localT) *
        (0.42 + 0.58 * pt.frondWave);

      let cr, cg, cb, ca, sz;
      if (isBloomCarrier) {
        // Subtle soft volumetric inner bough glow (keeps tree luminous like v2_09 without blurring sharp grains!)
        cr = 0.98;
        cg = 0.58;
        cb = 0.76;
        ca = rand(0.08, 0.16);
        sz = rand(8.0, 14.0);
      } else if (ridgeLight > 0.66 || (isCanopySurface && localT > 0.78 && Math.random() < 0.52)) {
        // Razor-sharp incandescent pearl-white / sakura-blush grain
        cr = 1.0;
        cg = rand(0.90, 0.98);
        cb = rand(0.94, 1.0);
        ca = rand(0.68, 1.0);
        sz = rand(1.6, 2.8);
      } else if (ridgeLight > 0.36) {
        // Crisp luminous sakura pink grain
        cr = 0.99;
        cg = rand(0.66, 0.82);
        cb = rand(0.80, 0.91);
        ca = rand(0.48, 0.85);
        sz = rand(1.4, 2.4);
      } else {
        // Deep rose shadow under tier overhangs (carves sharp separation between tiers)
        cr = 0.78;
        cg = rand(0.22, 0.38);
        cb = rand(0.44, 0.58);
        ca = rand(0.16, 0.36);
        sz = rand(1.2, 2.0);
      }

      pushParticle(
        tx, ty, tz,
        sRad, sTheta, curtainH,
        scR, scY, scR * 0.92,
        cr, cg, cb, ca,
        sz, rand(0, Math.PI * 2), Math.random(), 0.0
      );
    }

    // 2. 3,400 Concentric Floor Stardust Ring Grains (Kind 1)
    const ringBands = [0.13, 0.22, 0.33, 0.46, 0.60, 0.76];
    for (let i = 0; i < FLOOR_COUNT; i++) {
      const rBase = ringBands[i % ringBands.length] + rand(-0.028, 0.028);
      const ang = Math.random() * Math.PI * 2;
      const bright = i % 3 === 0;
      const falloff = clamp(1.1 - rBase * 0.78, 0.22, 1.0);
      pushParticle(
        0, 1.015, 0,
        Math.max(0.06, rBase), ang, 0,
        0, 0, 0,
        1.0, bright ? 0.9 : 0.64, bright ? 0.95 : 0.80,
        rand(0.32, 0.74) * falloff,
        rand(1.4, 2.5), rand(0, Math.PI * 2), Math.random(), 1.0
      );
    }

    // 3. 6,000 3D-Occluded Razor-Sharp Pink-White Ribbon Grains + Tight Neon-Pink Aura (Kind 2)
    const rTurns = 4.25;
    for (let i = 0; i < RIBBON_COUNT; i++) {
      const u = i / RIBBON_COUNT;
      const roll = Math.random();
      let yOff = 0;
      let rOff = 0;
      let aOff = 0;
      let cr, cg, cb, ca, sz;

      if (roll < 0.50) {
        // Razor-sharp incandescent white core stream
        yOff = rand(-0.003, 0.003);
        rOff = rand(-0.003, 0.003);
        aOff = rand(-0.012, 0.012);
        cr = 1.0;
        cg = 0.95;
        cb = 0.98;
        ca = rand(0.78, 1.0);
        sz = rand(1.9, 3.1);
      } else if (roll < 0.72) {
        // Soft hot-pink neon ribbon bloom halo (matches d_08.6.png!)
        yOff = rand(-0.007, 0.007);
        rOff = rand(-0.007, 0.007);
        aOff = rand(-0.025, 0.025);
        cr = 1.0;
        cg = 0.28;
        cb = 0.58;
        ca = rand(0.18, 0.34);
        sz = rand(7.0, 12.5);
      } else {
        // Crisp pinpoint fairy-dust sparks trailing slightly below the ribbon
        yOff = rand(0.003, 0.026);
        rOff = rand(-0.013, 0.015);
        aOff = rand(-0.05, 0.05);
        cr = 1.0;
        cg = 0.80;
        cb = 0.90;
        ca = rand(0.50, 0.90);
        sz = rand(1.3, 2.2);
      }

      const yNorm = 0.915 - u * 0.835 + yOff;
      const envR = 0.395 * Math.pow(Math.max(0.02, yNorm), 0.88) + 0.01 + rOff;
      const ang = u * rTurns * Math.PI * 2 + 0.78 + aOff;

      pushParticle(
        Math.cos(ang) * envR, yNorm, Math.sin(ang) * envR,
        0, 0, 0,
        0, 0, 0,
        cr, cg, cb, ca,
        sz, rand(0, Math.PI * 2), u, 2.0
      );
    }

    // 4. 2,600 Fine-Grained 3D Volumetric Heart Topper Particles (Kind 3)
    for (let i = 0; i < HEART_COUNT; i++) {
      const isBloom = i >= HEART_COUNT * 0.92;
      const isRim = !isBloom && i < HEART_COUNT * 0.55;
      const s = isRim ? (i / (HEART_COUNT * 0.55)) * Math.PI * 2 + rand(-0.01, 0.01) : Math.random() * Math.PI * 2;
      const shell = isRim ? rand(0.95, 1.02) : Math.pow(Math.random(), 0.55) * 0.92;

      const hx = 16 * Math.pow(Math.sin(s), 3);
      const hy = -(13 * Math.cos(s) - 5 * Math.cos(2 * s) - 2 * Math.cos(3 * s) - Math.cos(4 * s));
      const thickness = (1 - shell * shell * 0.78) * 4.6;
      const hz = isRim ? rand(-0.9, 0.9) : rand(-thickness, thickness);

      pushParticle(
        (hx / 16.2) * 0.068 * shell,
        ((hy - 2.0) / 16.2) * 0.055 * shell,
        (hz / 16.2) * 0.056,
        0.072 + rand(-0.003, 0.003), s, 0,
        0, 0, 0,
        1.0,
        isBloom ? 0.35 : isRim ? rand(0.86, 0.98) : rand(0.48, 0.74),
        isBloom ? 0.62 : isRim ? rand(0.92, 1.0) : rand(0.68, 0.86),
        isBloom ? 0.14 : isRim ? rand(0.75, 1.0) : rand(0.36, 0.68),
        isBloom ? rand(7.0, 11.0) : isRim ? rand(1.6, 2.6) : rand(1.3, 2.1),
        rand(0, Math.PI * 2), Math.random(), 3.0
      );
    }

    // 5. 500 Crisp Background Cosmic Pinpoint Stars (Kind 4)
    for (let i = 0; i < STAR_COUNT; i++) {
      pushParticle(
        Math.random(), Math.random(), 0,
        0, 0, 0,
        0, 0, 0,
        1.0, rand(0.88, 0.97), rand(0.93, 1.0),
        rand(0.25, 0.88),
        rand(1.1, 2.4), rand(0, Math.PI * 2), Math.random(), 4.0
      );
    }

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);

    const FSIZE = Float32Array.BYTES_PER_ELEMENT;
    const bindAttr = (name, size, offset) => {
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * FSIZE, offset * FSIZE);
    };

    gl.useProgram(prog);
    bindAttr('aTreePos', 3, 0);
    bindAttr('aSpiral', 3, 3);
    bindAttr('aScatter', 3, 6);
    bindAttr('aColor', 4, 9);
    bindAttr('aMeta', 4, 13);

    // Also precompute 75 crisp 4-point diamond glints drawn on 2D overlay canvas
    pinkGlints = [];
    for (let i = 0; i < 75; i++) {
      const tierIdx = Math.min(7, Math.floor(Math.pow(Math.random(), 0.65) * 8));
      const localT = rand(0.45, 0.98);
      const angle = i * 2.39996;
      const pt = sculptedPinePoint(tierIdx, localT, angle, 0.98);
      pinkGlints.push({
        tx: Math.cos(angle) * pt.r,
        ty: pt.yNorm,
        tz: Math.sin(angle) * pt.r,
        size: rand(2.5, 4.8),
        phase: rand(0, Math.PI * 2),
        speed: rand(1.8, 3.5),
      });
    }

    return {
      gl,
      prog,
      vbo,
      count: TOTAL,
      uRes: gl.getUniformLocation(prog, 'uRes'),
      uDPR: gl.getUniformLocation(prog, 'uDPR'),
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uElapsed: gl.getUniformLocation(prog, 'uElapsed'),
      uRotY: gl.getUniformLocation(prog, 'uRotY'),
      uApexY: gl.getUniformLocation(prog, 'uApexY'),
      uTreeH: gl.getUniformLocation(prog, 'uTreeH'),
    };
  }

  function clearWebGL() {
    if (!glEngine) return;
    const { gl } = glEngine;
    gl.viewport(0, 0, glCanvas.width, glCanvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  }

  // Crisp Isometric 3D White & Blush-Pink Gift Box (matches d_01.1.png & miniature base gift)
  function drawPink3DGiftBox(cx, cy, radius, lidOffset = 0, lidTilt = 0, innerGlow = 0, alpha = 1) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalAlpha = alpha;

    const w = radius;
    const h = radius * 0.86;
    const isoY = radius * 0.34;

    // Soft rose floor spotlight
    const spot = ctx.createRadialGradient(0, h * 0.48, 1, 0, h * 0.48, w * 2.5);
    spot.addColorStop(0, `rgba(255, 196, 224, ${0.38 + innerGlow * 0.42})`);
    spot.addColorStop(0.5, 'rgba(236, 72, 153, 0.14)');
    spot.addColorStop(1, 'rgba(236, 72, 153, 0)');
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.ellipse(0, h * 0.5, w * 2.5, isoY * 1.45, 0, 0, Math.PI * 2);
    ctx.fill();

    // Left face
    ctx.fillStyle = '#ddd0d7';
    ctx.beginPath();
    ctx.moveTo(-w, -h * 0.32);
    ctx.lineTo(0, -h * 0.32 + isoY);
    ctx.lineTo(0, h * 0.52 + isoY);
    ctx.lineTo(-w, h * 0.52);
    ctx.closePath();
    ctx.fill();

    // Right face
    ctx.fillStyle = '#faf0f5';
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.32 + isoY);
    ctx.lineTo(w, -h * 0.32);
    ctx.lineTo(w, h * 0.52);
    ctx.lineTo(0, h * 0.52 + isoY);
    ctx.closePath();
    ctx.fill();

    // Vertical blush satin ribbons
    const rw = w * 0.18;
    ctx.fillStyle = '#e3a1b8';
    ctx.beginPath();
    ctx.moveTo(-w * 0.5 - rw * 0.5, -h * 0.32 + isoY * 0.5 - rw * 0.17);
    ctx.lineTo(-w * 0.5 + rw * 0.5, -h * 0.32 + isoY * 0.5 + rw * 0.17);
    ctx.lineTo(-w * 0.5 + rw * 0.5, h * 0.52 + isoY * 0.5 + rw * 0.17);
    ctx.lineTo(-w * 0.5 - rw * 0.5, h * 0.52 + isoY * 0.5 - rw * 0.17);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f3bcd0';
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - rw * 0.5, -h * 0.32 + isoY * 0.5 + rw * 0.17);
    ctx.lineTo(w * 0.5 + rw * 0.5, -h * 0.32 + isoY * 0.5 - rw * 0.17);
    ctx.lineTo(w * 0.5 + rw * 0.5, h * 0.52 + isoY * 0.5 - rw * 0.17);
    ctx.lineTo(w * 0.5 - rw * 0.5, h * 0.52 + isoY * 0.5 + rw * 0.17);
    ctx.closePath();
    ctx.fill();

    // Top rim inside dark interior when lid lifts (matches d_01.1.png!)
    if (lidOffset > 0.5) {
      ctx.fillStyle = '#4a3540';
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.32 - isoY);
      ctx.lineTo(w, -h * 0.32);
      ctx.lineTo(0, -h * 0.32 + isoY);
      ctx.lineTo(-w, -h * 0.32);
      ctx.closePath();
      ctx.fill();
    }

    if (innerGlow > 0.01) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const burst = ctx.createRadialGradient(0, -h * 0.3, 1, 0, -h * 0.3, w * 2.6);
      burst.addColorStop(0, `rgba(255, 255, 255, ${innerGlow * 0.85})`);
      burst.addColorStop(0.35, `rgba(255, 192, 224, ${innerGlow * 0.55})`);
      burst.addColorStop(1, 'rgba(244, 114, 182, 0)');
      ctx.fillStyle = burst;
      ctx.beginPath();
      ctx.arc(0, -h * 0.3, w * 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Top Lid (lifts & tilts gently right like d_01.1.png)
    ctx.save();
    ctx.translate(lidOffset * 0.12, -lidOffset);
    ctx.rotate(lidTilt);

    const lw = w * 1.07;
    const lIso = isoY * 1.07;
    const lidH = h * 0.21;
    const topY = -h * 0.36;

    ctx.fillStyle = '#d4c1ca';
    ctx.beginPath();
    ctx.moveTo(-lw, topY);
    ctx.lineTo(0, topY + lIso);
    ctx.lineTo(0, topY + lIso + lidH);
    ctx.lineTo(-lw, topY + lidH);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f3e5ec';
    ctx.beginPath();
    ctx.moveTo(0, topY + lIso);
    ctx.lineTo(lw, topY);
    ctx.lineTo(lw, topY + lidH);
    ctx.lineTo(0, topY + lIso + lidH);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#fff9fb';
    ctx.beginPath();
    ctx.moveTo(0, topY - lIso);
    ctx.lineTo(lw, topY);
    ctx.lineTo(0, topY + lIso);
    ctx.lineTo(-lw, topY);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#f0b0c6';
    ctx.lineWidth = Math.max(1.4, rw * 0.85);
    ctx.beginPath();
    ctx.moveTo(-lw * 0.5, topY - lIso * 0.5);
    ctx.lineTo(lw * 0.5, topY + lIso * 0.5);
    ctx.moveTo(lw * 0.5, topY - lIso * 0.5);
    ctx.lineTo(-lw * 0.5, topY + lIso * 0.5);
    ctx.stroke();

    // Sculpted 2-loop bow + ribbon tails on lid center
    ctx.strokeStyle = '#f2afc6';
    ctx.lineWidth = Math.max(1.5, radius * 0.105);
    ctx.lineCap = 'round';
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(0, topY);
      ctx.bezierCurveTo(dir * w * 0.28, topY - h * 0.58, dir * w * 0.84, topY - h * 0.24, 0, topY + 1);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, topY + 1);
      ctx.quadraticCurveTo(dir * w * 0.22, topY + h * 0.14, dir * w * 0.36, topY + h * 0.22);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  function draw4PointGlint(x, y, size, alpha) {
    if (alpha <= 0.02) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.12, -size * 0.12, size, 0);
    ctx.quadraticCurveTo(size * 0.12, size * 0.12, 0, size);
    ctx.quadraticCurveTo(-size * 0.12, size * 0.12, -size, 0);
    ctx.quadraticCurveTo(-size * 0.12, -size * 0.12, 0, -size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function projectTree2Point(nx, ny, nz, centerX, apexY, treeH, rotY, tiltX = 0.065) {
    const x = nx * treeH;
    const y = ny * treeH;
    const z = nz * treeH;

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const rx = x * cosY - z * sinY;
    const rz1 = x * sinY + z * cosY;

    const midY = treeH * 0.54;
    const dy = y - midY;
    const cosX = Math.cos(tiltX);
    const sinX = Math.sin(tiltX);
    const ry = dy * cosX - rz1 * sinX;
    const rz = dy * sinX + rz1 * cosX;

    const fov = 1350;
    const scale = fov / (fov + rz);
    return {
      sx: centerX + rx * scale,
      sy: apexY + midY + ry * scale,
      z: rz,
      scale,
    };
  }

  function drawMiniHeart(x, y, size, rot, color, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 7;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size * 0.9, -size * 0.3, -size * 0.55, -size * 1.05, 0, -size * 0.42);
    ctx.bezierCurveTo(size * 0.55, -size * 1.05, size * 0.9, -size * 0.3, 0, size * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function spawnTree2GiftCelebration(originX, originY) {
    const sparkPalette = ['#ffffff', '#ffe4f0', '#f9a8d4', '#f472b6', '#fde68a', '#fbcfe8'];

    // Expanding luminous rose-gold shockwave rings from the gift box
    t2Shockwaves.push({ x: originX, y: originY, r: 8, maxR: Math.min(W, H) * 0.46, life: 0, dur: 1.05 });
    t2Shockwaves.push({ x: originX, y: originY, r: 4, maxR: Math.min(W, H) * 0.32, life: -0.14, dur: 0.95 });

    // 115 firework / fairy-dust sparks erupting upward & outward in a fountain + radial burst
    for (let i = 0; i < 115; i++) {
      const isFountain = i < 55;
      const ang = isFountain ? rand(-Math.PI * 0.88, -Math.PI * 0.12) : rand(0, Math.PI * 2);
      const speed = isFountain ? rand(170, 440) : rand(80, 290);
      t2BurstSparks.push({
        x: originX + rand(-10, 10),
        y: originY + rand(-6, 6),
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed - (isFountain ? 55 : 25),
        r: rand(1.4, 3.6),
        color: sparkPalette[i % sparkPalette.length],
        life: 0,
        maxLife: rand(1.1, 2.3),
        isHeart: i % 9 === 0,
        isGlint: i % 6 === 0,
        rot: rand(0, Math.PI * 2),
        vRot: rand(-3.5, 3.5),
      });
    }

    // Ensure 42 continuously fluttering glowing sakura petals & mini hearts fill the sky
    if (t2Petals.length < 42) {
      const petalColors = ['#fbcfe8', '#f9a8d4', '#ffe4f0', '#fde68a', '#f472b6'];
      for (let i = t2Petals.length; i < 42; i++) {
        t2Petals.push({
          x: rand(0, W),
          y: rand(-H * 0.25, H),
          vx: rand(-14, 18),
          vy: rand(18, 42),
          size: rand(3.2, 6.2),
          rot: rand(0, Math.PI * 2),
          vRot: rand(-1.6, 1.6),
          swayPhase: rand(0, Math.PI * 2),
          swaySpeed: rand(1.1, 2.3),
          color: petalColors[i % petalColors.length],
          alpha: rand(0.45, 0.88),
          isHeart: i % 3 === 0,
        });
      }
    }
  }

  function openTree2GiftPhotos() {
    const isPortrait = W < H * 0.85;
    const centerX = W * 0.5;
    const baseY = isPortrait ? H * 0.765 : H * 0.905;
    const boxY = baseY + (isPortrait ? 14 : 10);

    spawnTree2GiftCelebration(centerX, boxY);

    if (t2GiftOpened) return;

    t2GiftOpened = true;
    t2GiftOpenTime = performance.now();

    const hintEl = tree2GiftHotspot.querySelector('.t2-gift-hint');
    const ringEl = tree2GiftHotspot.querySelector('.t2-gift-ring');
    if (hintEl) hintEl.textContent = '✨ Bắn thêm pháo hoa';
    if (ringEl) ringEl.style.opacity = '0.45';

    tree2PhotosLayer.innerHTML = '';
    tree2PhotosLayer.classList.remove('hidden');
    t2OrbitCards = [];

    for (let i = 0; i < 5; i++) {
      const url = activePhotoUrls[i % activePhotoUrls.length];
      const el = document.createElement('div');
      el.className = 't2-orbit-card';
      el.innerHTML = `<img src="${url}" alt="Kỷ niệm ${i + 1}" loading="eager" />`;
      el.addEventListener('pointerup', (e) => {
        if (orbit.dragDist < 8) {
          e.stopPropagation();
          openPhotoZoom(url);
        }
      });
      tree2PhotosLayer.appendChild(el);
      t2OrbitCards.push({
        el,
        idx: i,
        bobPhase: i * 1.35,
        yStagger: ((i % 2 === 0 ? -1 : 1) * (18 + (i % 3) * 10)),
      });
    }
  }

  function drawTree2Scene(now, time, dt) {
    const elapsed = (now - t2Start) / 1000;
    updateNoelCodePanel(elapsed);

    if (elapsed >= 11.45) {
      pgTitle.classList.add('visible');
      pgDivider.classList.add('visible');
    }
    if (elapsed >= 12.65) {
      pgTo.classList.add('visible');
    }
    if (elapsed >= 13.4 && tree2GiftHotspot.classList.contains('hidden')) {
      tree2GiftHotspot.classList.remove('hidden');
    }

    const isPortrait = W < H * 0.85;
    const centerX = W * 0.5;
    // On mobile portrait, reserve clean vertical zones:
    // Top (2%..25%) code panel | Middle (30%..77%) pink tree + heart + gift box | Bottom (83%..97%) Merry Christmas + To:
    const baseY = isPortrait ? H * 0.765 : H * 0.905;
    const treeH = isPortrait ? Math.min(H * 0.44, W * 0.94) : H * 0.725;
    const apexY = baseY - treeH;
    const rotY = time * 0.16 + orbit.tree2Yaw;

    // Render 48,500 razor-sharp GPU particles on #gl-scene
    if (glEngine) {
      const { gl, prog, vbo, count } = glEngine;
      gl.viewport(0, 0, glCanvas.width, glCanvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE); // Premultiplied additive blending for crisp non-muddy pinpoint glow

      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.uniform2f(glEngine.uRes, W, H);
      gl.uniform1f(glEngine.uDPR, DPR);
      gl.uniform1f(glEngine.uTime, time);
      gl.uniform1f(glEngine.uElapsed, elapsed);
      gl.uniform1f(glEngine.uRotY, rotY);
      gl.uniform1f(glEngine.uApexY, apexY);
      gl.uniform1f(glEngine.uTreeH, treeH);

      gl.drawArrays(gl.POINTS, 0, count);
    }

    // Crisp 2D Overlay: Opening Gift Box Intro (0.0s -> 1.85s, fades into dark pause like d_01.5 -> d_02.7)
    const boxY = baseY + (isPortrait ? 14 : 10);
    if (elapsed < 1.95) {
      const openP = easeOutCubic(clamp((elapsed - 0.95) / 0.55, 0, 1));
      const fadeOut = 1 - easeInOutCubic(clamp((elapsed - 1.38) / 0.52, 0, 1));
      const shrink = 1 - 0.25 * clamp((elapsed - 1.25) / 0.65, 0, 1);
      const lidLift = openP * 20;
      const lidTilt = -openP * 0.10;
      const glow = Math.sin(openP * Math.PI) * 0.45;
      drawPink3DGiftBox(centerX, H * (isPortrait ? 0.56 : 0.535) + openP * 14, 30 * shrink, lidLift, lidTilt, glow, fadeOut);
    } else if (elapsed > 4.9) {
      // Miniature glowing gift box resting under the formed tree (pops open when clicked!)
      const baseBoxAlpha = clamp((elapsed - 4.9) / 1.1, 0, 1);
      const isInteractive = elapsed >= 13.4;
      const hoverBoost = isInteractive && tree2GiftHotspot.matches(':hover') ? 1.18 : 1.0;
      const bob = isInteractive ? Math.sin(time * 3.8) * 2.0 : 0;
      const curBoxY = boxY + bob;
      const openElapsed = t2GiftOpened ? (now - t2GiftOpenTime) / 1000 : 0;
      const lidPop = t2GiftOpened ? easeOutCubic(clamp(openElapsed / 0.55, 0, 1)) : 0;
      const lidLift = lidPop * 9;
      const lidTilt = -lidPop * 0.26;
      const boxGlow = t2GiftOpened ? 0.85 + 0.15 * Math.sin(time * 4.5) : isInteractive ? 0.55 : 0.35;
      drawPink3DGiftBox(centerX, curBoxY, Math.max(11, treeH * 0.032) * hoverBoost, lidLift, lidTilt, boxGlow, baseBoxAlpha);
      if (isInteractive) {
        tree2GiftHotspot.style.top = `${curBoxY}px`;
      }
    }

    // Razor-sharp 4-point diamond star glints across the pine boughs
    if (elapsed > 6.1) {
      const glintProg = clamp((elapsed - 6.1) / 1.1, 0, 1);
      for (const g of pinkGlints) {
        const proj = projectTree2Point(g.tx, g.ty, g.tz, centerX, apexY, treeH, rotY, 0.065);
        if (proj.z > 15) continue;
        const tw = Math.pow(0.5 + 0.5 * Math.sin(time * g.speed + g.phase), 2.8);
        draw4PointGlint(proj.sx, proj.sy, g.size * proj.scale, tw * 0.92 * glintProg);
      }
    }

    // Luminous Expanding Shockwave Rings from Gift Box
    if (t2Shockwaves.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = t2Shockwaves.length - 1; i >= 0; i--) {
        const sw = t2Shockwaves[i];
        sw.life += dt;
        if (sw.life < 0) continue;
        const p = sw.life / sw.dur;
        if (p >= 1) {
          t2Shockwaves.splice(i, 1);
          continue;
        }
        const radius = sw.r + easeOutCubic(p) * sw.maxR;
        const alpha = (1 - p) * 0.65;
        ctx.strokeStyle = `rgba(255, 198, 228, ${alpha})`;
        ctx.lineWidth = Math.max(1, (1 - p) * 3.2);
        ctx.beginPath();
        ctx.ellipse(sw.x, sw.y, radius, radius * 0.48, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Firework & Stardust Burst Sparks
    if (t2BurstSparks.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = t2BurstSparks.length - 1; i >= 0; i--) {
        const sp = t2BurstSparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          t2BurstSparks.splice(i, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= 0.975;
        sp.vy = sp.vy * 0.975 + 150 * dt;
        sp.rot += sp.vRot * dt;

        const fade = Math.pow(1 - sp.life / sp.maxLife, 1.35);
        if (sp.isHeart) {
          drawMiniHeart(sp.x, sp.y, sp.r * 2.2, sp.rot, sp.color, fade);
        } else if (sp.isGlint) {
          draw4PointGlint(sp.x, sp.y, sp.r * 2.4, fade);
        } else {
          ctx.globalAlpha = fade;
          ctx.fillStyle = sp.color;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    // Continuously Fluttering Glowing Sakura Petals & Mini Hearts
    if (t2Petals.length > 0) {
      for (const pt of t2Petals) {
        pt.y += pt.vy * dt;
        pt.x += (pt.vx + Math.sin(time * pt.swaySpeed + pt.swayPhase) * 20) * dt;
        pt.rot += pt.vRot * dt;
        if (pt.y > H + 16) {
          pt.y = -14;
          pt.x = rand(0, W);
        }
        if (pt.x < -16) pt.x = W + 16;
        if (pt.x > W + 16) pt.x = -16;

        const shimmer = 0.72 + 0.28 * Math.sin(time * 2.4 + pt.swayPhase);
        if (pt.isHeart) {
          drawMiniHeart(pt.x, pt.y, pt.size * 0.95, Math.sin(pt.rot) * 0.45, pt.color, pt.alpha * shimmer);
        } else {
          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.globalAlpha = pt.alpha * shimmer;
          ctx.fillStyle = pt.color;
          ctx.shadowColor = '#f472b6';
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.size, pt.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 5 Luminous Framed Photos Blooming & Orbiting in 3D Around Tree 2
    if (t2GiftOpened && t2OrbitCards.length > 0) {
      const openSec = (now - t2GiftOpenTime) / 1000;
      const rx = isPortrait ? Math.min(W * 0.365, 168) : Math.min(W * 0.195, treeH * 0.47);
      const ry = isPortrait ? treeH * 0.14 : treeH * 0.135;
      const orbitCenterY = apexY + treeH * 0.51;

      for (const card of t2OrbitCards) {
        const bloom = easeOutCubic(clamp((openSec - card.idx * 0.08) / 1.05, 0, 1));
        const ang = (card.idx / 5) * Math.PI * 2 + time * 0.34 + orbit.tree2Yaw;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang); // +1 = front of tree, -1 = behind tree

        const targetX = centerX + cosA * rx;
        const bob = Math.sin(time * 1.45 + card.bobPhase) * (isPortrait ? 7 : 10);
        const targetY = orbitCenterY + sinA * ry + card.yStagger * (isPortrait ? 0.55 : 1) + bob;

        const sx = centerX + (targetX - centerX) * bloom;
        const sy = boxY + (targetY - boxY) * bloom;

        const frontFactor = 0.5 + 0.5 * sinA; // 0 (back) -> 1 (front)
        const scale = (0.2 + 0.8 * bloom) * (0.68 + 0.38 * frontFactor);
        const opacity = bloom * (0.42 + 0.58 * frontFactor);
        const tiltDeg = cosA * 7.5 + Math.sin(time * 1.2 + card.bobPhase) * 2.2;

        card.el.style.zIndex = String(14 + Math.round(frontFactor * 10));
        card.el.style.opacity = opacity.toFixed(3);
        card.el.style.filter = `brightness(${(0.74 + 0.3 * frontFactor).toFixed(2)})`;
        card.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${tiltDeg.toFixed(2)}deg)`;
      }
    }
  }

  // ============================================================================
  // PASSCODE LOCK SCREEN LOGIC
  // ============================================================================
  function renderPassDots() {
    passFlakes.forEach((flake, idx) => {
      flake.classList.toggle('filled', idx < enteredPass.length);
    });
  }

  function handlePassDigit(digit) {
    lastChristmasAudio.unlock();
    if (!passLocked || passChecking || enteredPass.length >= 4) return;
    enteredPass += digit;
    renderPassDots();

    if (enteredPass.length === 4) {
      passChecking = true;
      if (enteredPass === PASSCODE) {
        setTimeout(() => {
          passLocked = false;
          setupOpen = true;
          passcodeOverlay.classList.add('hidden');
          setupOverlay.classList.remove('hidden');
          passChecking = false;
          setupNameInput.focus();
        }, 260);
      } else {
        passDotsEl.classList.add('error');
        passcodeCard.classList.remove('shake');
        void passcodeCard.offsetWidth;
        passcodeCard.classList.add('shake');
        setTimeout(() => {
          enteredPass = '';
          passDotsEl.classList.remove('error');
          renderPassDots();
          passChecking = false;
        }, 520);
      }
    }
  }

  function handlePassDelete() {
    if (!passLocked || passChecking || enteredPass.length === 0) return;
    enteredPass = enteredPass.slice(0, -1);
    renderPassDots();
  }

  passKeys.forEach((btn) => {
    btn.addEventListener('click', () => handlePassDigit(btn.dataset.digit));
  });
  passDelBtn.addEventListener('click', handlePassDelete);

  window.addEventListener('keydown', (e) => {
    if (!passLocked) return;
    if (e.key >= '0' && e.key <= '9') {
      handlePassDigit(e.key);
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      handlePassDelete();
    }
  });

  // ============================================================================
  // PERSONALIZATION SETUP LOGIC (NAME + UP TO 5 UPLOADED PHOTOS FOR TREE 1)
  // ============================================================================
  function renderUploadSlots() {
    let filledCount = 0;
    setupSlots.forEach((slotEl, idx) => {
      const url = uploadedSlots[idx];
      if (url) {
        filledCount++;
        slotEl.classList.add('filled');
        slotEl.innerHTML = `<img src="${url}" alt="Ảnh ${idx + 1}" /><button type="button" class="slot-remove" data-remove="${idx}" aria-label="Xóa ảnh">&times;</button>`;
      } else {
        slotEl.classList.remove('filled');
        slotEl.innerHTML = `<span class="slot-plus">+</span>`;
      }
    });
    setupPhotoCount.textContent = `${filledCount} / 5 ảnh`;
  }

  function applyPersonalization() {
    const customName = setupNameInput.value.trim();
    recipientName = customName || 'Quynh Anh';
    pgRecipient.textContent = recipientName;
    lastCodeSignature = '';

    const customPhotos = uploadedSlots.filter(Boolean);
    activePhotoUrls = customPhotos.length > 0 ? customPhotos : [...DEFAULT_PHOTO_URLS];
  }

  setupUploadBtn.addEventListener('click', () => {
    activeSlotTarget = null;
    setupPhotoInput.value = '';
    setupPhotoInput.click();
  });

  setupSlots.forEach((slotEl, idx) => {
    slotEl.addEventListener('click', (e) => {
      const remBtn = e.target.closest('[data-remove]');
      if (remBtn) {
        e.stopPropagation();
        const rIdx = Number(remBtn.dataset.remove);
        if (uploadedSlots[rIdx]) {
          URL.revokeObjectURL(uploadedSlots[rIdx]);
          uploadedSlots[rIdx] = null;
          renderUploadSlots();
        }
        return;
      }
      activeSlotTarget = idx;
      setupPhotoInput.value = '';
      setupPhotoInput.click();
    });
  });

  setupPhotoInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith('image/'));
    if (files.length === 0) return;

    if (activeSlotTarget !== null && files.length === 1) {
      if (uploadedSlots[activeSlotTarget]) URL.revokeObjectURL(uploadedSlots[activeSlotTarget]);
      uploadedSlots[activeSlotTarget] = URL.createObjectURL(files[0]);
      activeSlotTarget = null;
    } else {
      let fileIdx = 0;
      // Fill empty slots first
      for (let i = 0; i < 5 && fileIdx < files.length; i++) {
        if (!uploadedSlots[i]) {
          uploadedSlots[i] = URL.createObjectURL(files[fileIdx++]);
        }
      }
      // If user selected more files than remaining empty slots, overwrite from slot 0
      for (let i = 0; i < 5 && fileIdx < files.length; i++) {
        if (uploadedSlots[i]) URL.revokeObjectURL(uploadedSlots[i]);
        uploadedSlots[i] = URL.createObjectURL(files[fileIdx++]);
      }
    }
    renderUploadSlots();
  });

  // ============================================================================
  // SETUP START, TREE TRANSITION & TREE 2 GIFT BOX CLICK
  // ============================================================================
  setupStartTree1Btn.addEventListener('click', () => {
    lastChristmasAudio.unlock();
    applyPersonalization();
    setupOpen = false;
    setupOverlay.classList.add('hidden');
    activateTreeMode('tree1');
  });

  gift2AcceptBtn.addEventListener('click', () => {
    gift2Prompt.classList.add('hidden');
    nextTree2Btn.classList.add('hidden');
    activateTreeMode('tree2');
  });

  gift2LaterBtn.addEventListener('click', () => {
    gift2Prompt.classList.add('hidden');
    nextTree2Btn.classList.remove('hidden');
  });

  nextTree2Btn.addEventListener('click', () => {
    gift2Prompt.classList.add('hidden');
    nextTree2Btn.classList.add('hidden');
    activateTreeMode('tree2');
  });

  tree2GiftHotspot.addEventListener('click', (e) => {
    e.stopPropagation();
    lastChristmasAudio.start();
    openTree2GiftPhotos();
  });

  // ============================================================================
  // MODE SWITCHING, AUDIO & INTERACTION CONTROLS
  // ============================================================================
  function syncAudioForMode() {
    if (passLocked || setupOpen || chooserOpen) return;
    lastChristmasAudio.start();
  }

  function activateTreeMode(mode) {
    activeMode = mode;
    setupOpen = false;
    chooserOpen = false;
    clearTimeout(gift2PromptTimer);
    setupOverlay.classList.add('hidden');
    chooserOverlay.classList.add('hidden');
    gift2Prompt.classList.add('hidden');
    nextTree2Btn.classList.add('hidden');
    tree2GiftHotspot.classList.add('hidden');
    tree2PhotosLayer.classList.add('hidden');
    tree2PhotosLayer.innerHTML = '';
    t2GiftOpened = false;
    t2OrbitCards = [];
    t2BurstSparks = [];
    t2Petals = [];
    t2Shockwaves = [];
    const hintEl = tree2GiftHotspot.querySelector('.t2-gift-hint');
    const ringEl = tree2GiftHotspot.querySelector('.t2-gift-ring');
    if (hintEl) hintEl.textContent = '✨ Bấm mở hộp quà';
    if (ringEl) ringEl.style.opacity = '';

    document.body.dataset.mode = mode;
    document.body.classList.remove('blurred');

    cardModal.classList.add('hidden');
    zoomModal.classList.add('hidden');

    if (mode === 'tree1') {
      clearWebGL();
      glCanvas.classList.add('hidden');
      noelCodePanel.classList.add('hidden');
      pinkGreeting.classList.add('hidden');

      snowHillEl.classList.remove('hidden');
      galaxyLayer.classList.add('hidden');
      galaxyLayer.innerHTML = '';
      envelopeBtn.classList.remove('hidden');
      envelopeBtn.classList.add('disabled');
      envelopeEnabled = false;
      t1Phase = 'tree';
      t1BuildStart = performance.now();
      orbit.tree1Yaw = 0;
      orbit.targetTree1Yaw = 0;
      document.body.classList.remove('can-orbit');
    } else {
      snowHillEl.classList.add('hidden');
      envelopeBtn.classList.add('hidden');
      galaxyLayer.classList.add('hidden');

      glCanvas.classList.remove('hidden');
      noelCodePanel.classList.remove('hidden');
      pinkGreeting.classList.remove('hidden');
      pgTitle.classList.remove('visible');
      pgDivider.classList.remove('visible');
      pgTo.classList.remove('visible');
      codeLinesEl.innerHTML = '';
      lastCodeSignature = '';
      t2Start = performance.now();
      orbit.tree2Yaw = 0;
      orbit.targetTree2Yaw = 0;
      document.body.classList.add('can-orbit');
    }

    syncAudioForMode(mode);
  }

  choiceCards.forEach((card) => {
    card.addEventListener('click', () => {
      activateTreeMode(card.dataset.pick);
    });
  });

  pgTo.addEventListener('click', (e) => {
    e.stopPropagation();
    const next = window.prompt('Nhập tên người nhận lời chúc Giáng Sinh:', recipientName);
    if (next && next.trim()) {
      recipientName = next.trim();
      pgRecipient.textContent = recipientName;
      lastCodeSignature = '';
    }
  });

  function openGreetingCard() {
    if (!envelopeEnabled || activeMode !== 'tree1' || t1Phase !== 'tree') return;
    syncAudioForMode('tree1');
    cardModal.classList.remove('hidden');
    document.body.classList.add('blurred');
  }

  function closeGreetingCard() {
    cardModal.classList.add('hidden');
    document.body.classList.remove('blurred');
  }

  function openPhotoZoom(url) {
    zoomImg.src = url;
    zoomModal.classList.remove('hidden');
    document.body.classList.add('blurred');
  }

  function closePhotoZoom() {
    zoomModal.classList.add('hidden');
    document.body.classList.remove('blurred');
  }

  envelopeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    openGreetingCard();
  });
  closeCardBtn.addEventListener('click', closeGreetingCard);
  cardBackdrop.addEventListener('click', closeGreetingCard);

  openGiftBtn.addEventListener('click', () => {
    syncAudioForMode('tree1');
    closeGreetingCard();
    startDissolveTransition();
  });

  zoomModal.addEventListener('click', closePhotoZoom);

  function onPointerDown(e) {
    if (passLocked || setupOpen || chooserOpen) return;
    syncAudioForMode();
    if (!cardModal.classList.contains('hidden') || !zoomModal.classList.contains('hidden')) return;
    if (e.target.closest('button') || e.target.closest('#pg-to') || e.target.closest('.mode-switcher')) return;

    orbit.isDown = true;
    orbit.lastX = e.clientX;
    orbit.lastY = e.clientY;
    orbit.dragDist = 0;
    document.body.classList.add('is-dragging');
  }

  function onPointerMove(e) {
    if (!orbit.isDown) return;
    const dx = e.clientX - orbit.lastX;
    const dy = e.clientY - orbit.lastY;
    orbit.dragDist += Math.hypot(dx, dy);
    orbit.lastX = e.clientX;
    orbit.lastY = e.clientY;

    if (activeMode === 'tree1') {
      if (t1Phase === 'tree') {
        orbit.targetTree1Yaw += (dx / Math.max(300, W)) * 3.4;
      } else if (t1Phase === 'galaxy') {
        orbit.targetGalYaw += (dx / Math.max(300, W)) * 3.2;
        orbit.targetGalPitch = clamp(orbit.targetGalPitch - (dy / Math.max(300, H)) * 2.4, -1.05, 1.05);
      }
    } else if (activeMode === 'tree2') {
      orbit.targetTree2Yaw += (dx / Math.max(300, W)) * 3.4;
    }
  }

  function onPointerUp() {
    if (!orbit.isDown) return;
    orbit.isDown = false;
    document.body.classList.remove('is-dragging');
  }

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 3);
    W = window.innerWidth;
    H = window.innerHeight;

    canvas.width = Math.floor(W * DPR);
    canvas.height = Math.floor(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    glCanvas.width = Math.floor(W * DPR);
    glCanvas.height = Math.floor(H * DPR);

    initSkyAndSnow();
    initButterflies();
  }

  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('resize', resize);

  // Main Render Loop
  let lastNow = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    const time = now / 1000;

    orbit.tree1Yaw += (orbit.targetTree1Yaw - orbit.tree1Yaw) * 0.12;
    orbit.tree2Yaw += (orbit.targetTree2Yaw - orbit.tree2Yaw) * 0.12;
    orbit.galYaw += (orbit.targetGalYaw - orbit.galYaw) * 0.1;
    orbit.galPitch += (orbit.targetGalPitch - orbit.galPitch) * 0.1;

    ctx.clearRect(0, 0, W, H);

    if (passLocked || setupOpen || chooserOpen) {
      drawSkyAndSnow(time, dt, '#e2f1f8', 0.85);
    } else if (activeMode === 'tree1') {
      drawSkyAndSnow(time, dt, '#e2f1f8', 1.0);
      if (t1Phase === 'tree') {
        const buildProg = Math.min(1, (now - t1BuildStart) / (T1_BUILD_DURATION * 1000));
        if (buildProg >= 0.96 && !envelopeEnabled) {
          envelopeEnabled = true;
          envelopeBtn.classList.remove('disabled');
          document.body.classList.add('can-orbit');
        }
        drawTree1Scene(time, buildProg);
      } else if (t1Phase === 'dissolve') {
        drawDissolveScene(now, time, dt);
      } else if (t1Phase === 'galaxy') {
        updateGalaxyScene(now, time);
      }
    } else if (activeMode === 'tree2') {
      drawTree2Scene(now, time, dt);
    }

    requestAnimationFrame(tick);
  }

  // Boot
  resize();
  initTree1();
  glEngine = initWebGLTree2();
  glCanvas.classList.add('hidden');
  requestAnimationFrame(tick);
})();

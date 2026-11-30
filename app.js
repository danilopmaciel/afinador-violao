(() => {
  const NOTE_NAMES_PT = {
    C: 'Dó', 'C#': 'Dó♯', Db: 'Ré♭',
    D: 'Ré', 'D#': 'Ré♯', Eb: 'Mi♭',
    E: 'Mi',
    F: 'Fá', 'F#': 'Fá♯', Gb: 'Sol♭',
    G: 'Sol', 'G#': 'Sol♯', Ab: 'Lá♭',
    A: 'Lá', 'A#': 'Lá♯', Bb: 'Si♭',
    B: 'Si'
  };

  const CHROMATIC_NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

  const TUNINGS = {
    standard: {
      name: 'Padrão',
      strings: [
        { num: 6, note: 'E2', label: 'E', pt: 'Mi', freq: 82.41, thickness: 3.4 },
        { num: 5, note: 'A2', label: 'A', pt: 'Lá', freq: 110.00, thickness: 2.9 },
        { num: 4, note: 'D3', label: 'D', pt: 'Ré', freq: 146.83, thickness: 2.4 },
        { num: 3, note: 'G3', label: 'G', pt: 'Sol', freq: 196.00, thickness: 2.0 },
        { num: 2, note: 'B3', label: 'B', pt: 'Si', freq: 246.94, thickness: 1.6 },
        { num: 1, note: 'E4', label: 'E', pt: 'Mi', freq: 329.63, thickness: 1.3 }
      ]
    },
    dropD: {
      name: 'Drop D',
      strings: [
        { num: 6, note: 'D2', label: 'D', pt: 'Ré', freq: 73.42, thickness: 3.4 },
        { num: 5, note: 'A2', label: 'A', pt: 'Lá', freq: 110.00, thickness: 2.9 },
        { num: 4, note: 'D3', label: 'D', pt: 'Ré', freq: 146.83, thickness: 2.4 },
        { num: 3, note: 'G3', label: 'G', pt: 'Sol', freq: 196.00, thickness: 2.0 },
        { num: 2, note: 'B3', label: 'B', pt: 'Si', freq: 246.94, thickness: 1.6 },
        { num: 1, note: 'E4', label: 'E', pt: 'Mi', freq: 329.63, thickness: 1.3 }
      ]
    },
    halfStepDown: {
      name: 'Meio Tom Abaixo',
      strings: [
        { num: 6, note: 'Eb2', label: 'Eb', pt: 'Mi♭', freq: 77.78, thickness: 3.4 },
        { num: 5, note: 'Ab2', label: 'Ab', pt: 'Lá♭', freq: 103.83, thickness: 2.9 },
        { num: 4, note: 'Db3', label: 'Db', pt: 'Ré♭', freq: 138.59, thickness: 2.4 },
        { num: 3, note: 'Gb3', label: 'Gb', pt: 'Sol♭', freq: 185.00, thickness: 2.0 },
        { num: 2, note: 'Bb3', label: 'Bb', pt: 'Si♭', freq: 233.08, thickness: 1.6 },
        { num: 1, note: 'Eb4', label: 'Eb', pt: 'Mi♭', freq: 311.13, thickness: 1.3 }
      ]
    },
    openG: {
      name: 'Open G',
      strings: [
        { num: 6, note: 'D2', label: 'D', pt: 'Ré', freq: 73.42, thickness: 3.4 },
        { num: 5, note: 'G2', label: 'G', pt: 'Sol', freq: 98.00, thickness: 2.9 },
        { num: 4, note: 'D3', label: 'D', pt: 'Ré', freq: 146.83, thickness: 2.4 },
        { num: 3, note: 'G3', label: 'G', pt: 'Sol', freq: 196.00, thickness: 2.0 },
        { num: 2, note: 'B3', label: 'B', pt: 'Si', freq: 246.94, thickness: 1.6 },
        { num: 1, note: 'D4', label: 'D', pt: 'Ré', freq: 293.66, thickness: 1.3 }
      ]
    },
    dadgad: {
      name: 'DADGAD',
      strings: [
        { num: 6, note: 'D2', label: 'D', pt: 'Ré', freq: 73.42, thickness: 3.4 },
        { num: 5, note: 'A2', label: 'A', pt: 'Lá', freq: 110.00, thickness: 2.9 },
        { num: 4, note: 'D3', label: 'D', pt: 'Ré', freq: 146.83, thickness: 2.4 },
        { num: 3, note: 'G3', label: 'G', pt: 'Sol', freq: 196.00, thickness: 2.0 },
        { num: 2, note: 'A3', label: 'A', pt: 'Lá', freq: 220.00, thickness: 1.6 },
        { num: 1, note: 'D4', label: 'D', pt: 'Ré', freq: 293.66, thickness: 1.3 }
      ]
    }
  };

  // Coordenadas das cordas e tarraxas no SVG focado no braço do violão (viewBox 420x650)
  const STRING_GEOMETRY = [
    { num: 6, bottomX: 128, nutX: 140, postX: 142, postY: 142, pegX: 84, pegY: 142, side: 'left' },
    { num: 5, bottomX: 161, nutX: 168, postX: 146, postY: 102, pegX: 88, pegY: 102, side: 'left' },
    { num: 4, bottomX: 194, nutX: 196, postX: 150, postY: 62, pegX: 92, pegY: 62, side: 'left' },
    { num: 3, bottomX: 226, nutX: 224, postX: 270, postY: 62, pegX: 328, pegY: 62, side: 'right' },
    { num: 2, bottomX: 259, nutX: 252, postX: 274, postY: 102, pegX: 332, pegY: 102, side: 'right' },
    { num: 1, bottomX: 292, nutX: 280, postX: 278, postY: 142, pegX: 336, pegY: 142, side: 'right' }
  ];

  // Estado
  let currentTuningKey = 'standard';
  let mode = 'manual'; // 'manual' (corda fixa) | 'auto'
  let activeStringIndex = 0; // 0..5 (6ª corda até 1ª corda)
  let tuningState = 'idle'; // 'idle' | 'flat' | 'in-tune' | 'sharp'
  let lastCents = 0;
  let smoothedFreq = null;
  let lastDetectionTime = 0;
  let noiseFloor = 0.012;
  let lastCandidateFreq = null;
  let stableFrames = 0;

  // Áudio
  let audioCtx = null;
  let micStream = null;
  let analyser = null;
  let micSource = null;
  let rafId = null;
  let isListening = false;
  let timeBuffer = null;

  // Elementos DOM
  const tuningSelect = document.getElementById('tuningSelect');
  const modeAutoBtn = document.getElementById('modeAutoBtn');
  const modeManualBtn = document.getElementById('modeManualBtn');
  const modeBadge = document.getElementById('modeBadge');
  const micToggleBtn = document.getElementById('micToggleBtn');
  const micStatus = document.getElementById('micStatus');
  const micStatusText = document.getElementById('micStatusText');
  const playRefBtn = document.getElementById('playRefBtn');
  const targetPill = document.getElementById('targetPill');
  const targetPillText = document.getElementById('targetPillText');
  const gaugeNeedle = document.getElementById('gaugeNeedle');
  const detectedNoteEl = document.getElementById('detectedNote');
  const detectedNotePtEl = document.getElementById('detectedNotePt');
  const tuningFeedbackEl = document.getElementById('tuningFeedback');
  const detectedFreqEl = document.getElementById('detectedFreq');
  const centsDisplayEl = document.getElementById('centsDisplay');
  const stringsGridEl = document.getElementById('stringsGrid');
  const guitarStringsGroup = document.getElementById('guitarStrings');
  const tuningPegsGroup = document.getElementById('tuningPegs');
  const visualCalloutGroup = document.getElementById('visualCallout');

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function createSvgEl(tag, attrs = {}) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function getStrings() {
    return TUNINGS[currentTuningKey].strings;
  }

  function getActiveString() {
    return getStrings()[activeStringIndex];
  }

  function ensureAudioContext() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  // Síntese de corda dedilhada (Karplus-Strong simplificado + harmônicos)
  function playReferenceNote(freq) {
    const ctx = ensureAudioContext();
    const now = ctx.currentTime;
    const duration = 2.0;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.32, now + 0.015);
    masterGain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(freq * 9, 4500), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.8, 220), now + duration);

    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(freq, now);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.35, now);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration);
    osc2.stop(now + duration);
  }

  // Renderiza o SVG do violão (cordas, tarraxas e indicador visual)
  function renderGuitarSvg() {
    const strings = getStrings();
    guitarStringsGroup.innerHTML = '';
    tuningPegsGroup.innerHTML = '';

    strings.forEach((s, idx) => {
      const g = STRING_GEOMETRY[idx];
      const isActive = idx === activeStringIndex;

      // Cor da corda ativa de acordo com o estado da afinação
      let activeClass = '';
      if (isActive) {
        if (tuningState === 'in-tune') activeClass = 'active-green';
        else if (tuningState === 'sharp') activeClass = 'active-red';
        else activeClass = 'active-amber';
      }

      // Base color: cordas graves (6,5,4) bronze, agudas (3,2,1) prata/nylon
      const baseColor = idx < 3 ? '#d6a36b' : '#e2e8f0';

      // Caminho da corda: base do braço -> pestana -> pino da tarraxa
      const d = `M ${g.bottomX} 616 L ${g.nutX} 187 L ${g.postX} ${g.postY}`;

      // Linha visível da corda
      const stringLine = createSvgEl('path', {
        d,
        fill: 'none',
        stroke: isActive ? '#fbbf24' : baseColor,
        'stroke-width': isActive ? s.thickness + 2.2 : s.thickness + 0.5,
        'stroke-linecap': 'round',
        opacity: isActive ? '1' : '0.48',
        class: `guitar-string-line ${activeClass}`
      });

      // Área invisível mais larga para clique/toque fácil
      const hitArea = createSvgEl('path', {
        d,
        fill: 'none',
        stroke: 'transparent',
        'stroke-width': 22,
        class: 'guitar-string-hit'
      });
      hitArea.addEventListener('click', () => selectString(idx, true));

      // Rótulo com número da corda e nota na base do braço
      const bottomBadge = createSvgEl('text', {
        x: g.bottomX,
        y: 636,
        'text-anchor': 'middle',
        fill: isActive ? '#fbbf24' : '#94a3b8',
        'font-size': isActive ? '13' : '11.5',
        'font-weight': isActive ? '800' : '600'
      });
      bottomBadge.textContent = `${s.num}ª`;

      guitarStringsGroup.appendChild(stringLine);
      guitarStringsGroup.appendChild(hitArea);
      guitarStringsGroup.appendChild(bottomBadge);

      // Tarraxa (Tuning Peg)
      const pegGroup = createSvgEl('g', {
        class: `peg-group ${isActive ? 'active' : ''}`
      });
      pegGroup.addEventListener('click', () => selectString(idx, true));

      // Haste metálica da tarraxa
      const shaft = createSvgEl('line', {
        x1: g.postX,
        y1: g.postY,
        x2: g.pegX,
        y2: g.pegY,
        stroke: '#94a3b8',
        'stroke-width': 5,
        'stroke-linecap': 'round'
      });

      // Pino onde a corda enrola
      const post = createSvgEl('circle', {
        cx: g.postX,
        cy: g.postY,
        r: 6,
        fill: '#e2e8f0',
        stroke: '#1e293b',
        'stroke-width': 1.5
      });

      // Anel de destaque quando ativa
      const ringColor = tuningState === 'in-tune' ? '#10b981' : (tuningState === 'sharp' ? '#ef4444' : '#f59e0b');
      const pegRing = createSvgEl('circle', {
        cx: g.pegX,
        cy: g.pegY,
        r: 18,
        fill: 'none',
        stroke: ringColor,
        'stroke-width': 2.8,
        class: 'peg-ring',
        style: `transform-origin: ${g.pegX}px ${g.pegY}px`
      });

      // Botão da tarraxa
      const pegKnob = createSvgEl('ellipse', {
        cx: g.pegX,
        cy: g.pegY,
        rx: 13,
        ry: 9,
        fill: isActive ? ringColor : '#cbd5e1',
        stroke: '#0f172a',
        'stroke-width': 2
      });

      // Texto da nota ao lado da tarraxa
      const labelX = g.side === 'left' ? g.pegX - 24 : g.pegX + 24;
      const pegLabel = createSvgEl('text', {
        x: labelX,
        y: g.pegY + 4.5,
        'text-anchor': 'middle',
        fill: isActive ? '#ffffff' : '#94a3b8',
        'font-size': isActive ? '14' : '12',
        'font-weight': isActive ? '800' : '600'
      });
      pegLabel.textContent = s.label;

      pegGroup.appendChild(shaft);
      pegGroup.appendChild(post);
      pegGroup.appendChild(pegRing);
      pegGroup.appendChild(pegKnob);
      pegGroup.appendChild(pegLabel);
      tuningPegsGroup.appendChild(pegGroup);
    });

    renderVisualCallout();
  }

  // Renderiza o indicador visual diretamente no braço e na tarraxa ativa
  function renderVisualCallout() {
    visualCalloutGroup.innerHTML = '';
    const s = getActiveString();
    const g = STRING_GEOMETRY[activeStringIndex];

    const accent = tuningState === 'in-tune'
      ? '#10b981'
      : (tuningState === 'sharp' ? '#ef4444' : '#f59e0b');

    let statusShort = 'Afinar';
    if (tuningState === 'in-tune') statusShort = '✓ Afinada';
    else if (tuningState === 'flat') statusShort = '↑ Aperte';
    else if (tuningState === 'sharp') statusShort = '↓ Afrouxe';

    // Posição X da corda na altura da 4ª casa (y = 390)
    const t = (390 - 187) / (616 - 187);
    const neckX = g.nutX + (g.bottomX - g.nutX) * t;

    // Marcador brilhante direto sobre a corda no braço do violão
    const neckHalo = createSvgEl('circle', {
      cx: neckX,
      cy: 390,
      r: 22,
      fill: accent,
      opacity: '0.24'
    });
    const neckBadge = createSvgEl('circle', {
      cx: neckX,
      cy: 390,
      r: 15,
      fill: '#171a23',
      stroke: accent,
      'stroke-width': 3
    });
    const neckText = createSvgEl('text', {
      x: neckX,
      y: 394.5,
      'text-anchor': 'middle',
      fill: '#f8fafc',
      'font-size': '12',
      'font-weight': '900'
    });
    neckText.textContent = s.note;

    // Badge flutuante próximo à tarraxa indicando corda, nota e ação
    const badgeW = 126;
    const badgeH = 44;
    const badgeX = g.side === 'left' ? 8 : 286;
    const badgeY = Math.max(12, g.pegY - 62);

    const connector = createSvgEl('line', {
      x1: badgeX + badgeW / 2,
      y1: badgeY + badgeH,
      x2: g.pegX,
      y2: g.pegY - 14,
      stroke: accent,
      'stroke-width': 2,
      'stroke-dasharray': '3 3'
    });

    const rect = createSvgEl('rect', {
      x: badgeX,
      y: badgeY,
      width: badgeW,
      height: badgeH,
      rx: 10,
      fill: '#171a23',
      stroke: accent,
      'stroke-width': 2
    });

    const title = createSvgEl('text', {
      x: badgeX + badgeW / 2,
      y: badgeY + 18,
      'text-anchor': 'middle',
      fill: '#f8fafc',
      'font-size': '12',
      'font-weight': '800'
    });
    title.textContent = `${s.num}ª Corda • ${s.note}`;

    const sub = createSvgEl('text', {
      x: badgeX + badgeW / 2,
      y: badgeY + 34,
      'text-anchor': 'middle',
      fill: accent,
      'font-size': '11',
      'font-weight': '700'
    });
    sub.textContent = `${s.pt} • ${statusShort}`;

    visualCalloutGroup.appendChild(neckHalo);
    visualCalloutGroup.appendChild(neckBadge);
    visualCalloutGroup.appendChild(neckText);
    visualCalloutGroup.appendChild(connector);
    visualCalloutGroup.appendChild(rect);
    visualCalloutGroup.appendChild(title);
    visualCalloutGroup.appendChild(sub);
  }

  function renderStringsGrid() {
    const strings = getStrings();
    stringsGridEl.innerHTML = '';
    strings.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'string-btn';
      if (idx === activeStringIndex) {
        btn.classList.add('active');
        if (tuningState === 'in-tune') btn.classList.add('in-tune');
      }
      btn.innerHTML = `
        <span class="s-num">${s.num}ª Corda</span>
        <span class="s-note">${s.note}</span>
        <span class="s-pt">${s.pt}</span>
        <span class="s-freq">${s.freq.toFixed(1)} Hz</span>
      `;
      btn.addEventListener('click', () => selectString(idx, true));
      stringsGridEl.appendChild(btn);
    });
  }

  function updateTargetPill() {
    const s = getActiveString();
    const lockPrefix = mode === 'manual' ? '🔒 ' : '';
    targetPillText.textContent = `${lockPrefix}${s.num}ª Corda • ${s.pt} (${s.note}) — ${s.freq.toFixed(1)} Hz`;
    targetPill.classList.toggle('in-tune', tuningState === 'in-tune');
  }

  function selectString(index, shouldPlay = false) {
    activeStringIndex = index;
    setMode('manual');
    if (shouldPlay) {
      playReferenceNote(getActiveString().freq);
    }
    tuningState = 'idle';
    smoothedFreq = null;
    updateTargetPill();
    renderStringsGrid();
    renderGuitarSvg();
  }

  function setMode(nextMode) {
    mode = nextMode;
    modeAutoBtn.classList.toggle('active', mode === 'auto');
    modeManualBtn.classList.toggle('active', mode === 'manual');
    modeBadge.textContent = mode === 'auto' ? 'Modo Automático' : '🔒 Corda Fixa';
    updateTargetPill();
  }

  // Algoritmo YIN com gate adaptativo de ruído e foco no timbre harmônico do violão (55 Hz - 500 Hz)
  function detectPitchYIN(buffer, sampleRate) {
    const size = buffer.length;
    let rms = 0;
    for (let i = 0; i < size; i++) {
      rms += buffer[i] * buffer[i];
    }
    rms = Math.sqrt(rms / size);

    // Gate adaptativo: exige sinal claramente acima do ruído ambiente
    const gateThreshold = Math.max(0.02, noiseFloor * 2.1);
    if (rms < gateThreshold) {
      noiseFloor = noiseFloor * 0.96 + rms * 0.04;
      return null;
    }

    const halfSize = Math.floor(size / 2);
    const minTau = Math.floor(sampleRate / 500);
    const maxTau = Math.min(halfSize - 1, Math.floor(sampleRate / 55));
    if (maxTau <= minTau) return null;

    const diff = new Float32Array(maxTau + 1);
    for (let tau = 1; tau <= maxTau; tau++) {
      let sum = 0;
      for (let i = 0; i < halfSize; i++) {
        const delta = buffer[i] - buffer[i + tau];
        sum += delta * delta;
      }
      diff[tau] = sum;
    }

    const cmndf = new Float32Array(maxTau + 1);
    cmndf[0] = 1;
    let runningSum = 0;
    for (let tau = 1; tau <= maxTau; tau++) {
      runningSum += diff[tau];
      cmndf[tau] = runningSum > 0 ? (diff[tau] * tau) / runningSum : 1;
    }

    // Limiar rígido de periodicidade (timbre musical limpo vs ruído/voz)
    const threshold = 0.13;
    let tauEstimate = -1;
    for (let tau = minTau; tau <= maxTau; tau++) {
      if (cmndf[tau] < threshold) {
        while (tau + 1 <= maxTau && cmndf[tau + 1] < cmndf[tau]) {
          tau++;
        }
        tauEstimate = tau;
        break;
      }
    }

    if (tauEstimate === -1) {
      // Sinal sem periodicidade clara (ruído de fundo / fala): atualiza piso de ruído e descarta
      noiseFloor = noiseFloor * 0.94 + Math.min(rms, 0.04) * 0.06;
      return null;
    }

    // Interpolação parabólica para precisão sub-amostra
    let betterTau = tauEstimate;
    if (tauEstimate > 1 && tauEstimate < maxTau) {
      const s0 = cmndf[tauEstimate - 1];
      const s1 = cmndf[tauEstimate];
      const s2 = cmndf[tauEstimate + 1];
      const denom = 2 * (2 * s1 - s2 - s0);
      if (denom !== 0) {
        betterTau = tauEstimate + (s2 - s0) / denom;
      }
    }

    const freq = sampleRate / betterTau;
    if (!Number.isFinite(freq) || freq < 55 || freq > 500) return null;
    return freq;
  }

  function freqToNoteInfo(freq) {
    const midi = Math.round(12 * Math.log2(freq / 440) + 69);
    const name = CHROMATIC_NOTES[((midi % 12) + 12) % 12];
    const octave = Math.floor(midi / 12) - 1;
    return {
      note: `${name}${octave}`,
      pt: NOTE_NAMES_PT[name] || name
    };
  }

  function findClosestStringIndex(freq) {
    const strings = getStrings();
    let bestIdx = 0;
    let bestDist = Infinity;
    strings.forEach((s, idx) => {
      const cents = Math.abs(1200 * Math.log2(freq / s.freq));
      if (cents < bestDist) {
        bestDist = cents;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }

  function updateMeterUI(freq) {
    const strings = getStrings();
    if (mode === 'auto') {
      const closest = findClosestStringIndex(freq);
      if (closest !== activeStringIndex) {
        activeStringIndex = closest;
        updateTargetPill();
        renderStringsGrid();
      }
    }

    const target = getActiveString();
    const centsRaw = 1200 * Math.log2(freq / target.freq);
    const cents = Math.max(-50, Math.min(50, centsRaw));
    lastCents = cents;

    const noteInfo = freqToNoteInfo(freq);
    if (mode === 'manual') {
      detectedNoteEl.textContent = target.note;
      detectedNotePtEl.textContent = `${target.num}ª Corda (${target.pt})`;
      detectedFreqEl.textContent = `Ouvindo: ${noteInfo.note} (${freq.toFixed(1)} Hz)`;
    } else {
      detectedNoteEl.textContent = noteInfo.note;
      detectedNotePtEl.textContent = noteInfo.pt;
      detectedFreqEl.textContent = `${freq.toFixed(1)} Hz`;
    }
    centsDisplayEl.textContent = `${centsRaw >= 0 ? '+' : ''}${centsRaw.toFixed(0)} cents`;

    // Rotação do ponteiro (-50..+50 cents -> -78deg..+78deg)
    const angle = (cents / 50) * 78;
    gaugeNeedle.setAttribute('transform', `rotate(${angle.toFixed(1)} 160 156)`);

    let nextState = 'idle';
    tuningFeedbackEl.classList.remove('in-tune', 'flat', 'sharp');

    if (Math.abs(centsRaw) <= 5) {
      nextState = 'in-tune';
      tuningFeedbackEl.textContent = `✓ ${target.num}ª Corda (${target.note}) afinada!`;
      tuningFeedbackEl.classList.add('in-tune');
    } else if (centsRaw < -5) {
      nextState = 'flat';
      tuningFeedbackEl.textContent = '↑ Grave — Aperte a tarraxa';
      tuningFeedbackEl.classList.add('flat');
    } else {
      nextState = 'sharp';
      tuningFeedbackEl.textContent = '↓ Agudo — Afrouxe a tarraxa';
      tuningFeedbackEl.classList.add('sharp');
    }

    if (nextState !== tuningState) {
      tuningState = nextState;
      updateTargetPill();
      renderStringsGrid();
    }
    renderGuitarSvg();
  }

  function processAudioLoop() {
    if (!isListening || !analyser) return;

    analyser.getFloatTimeDomainData(timeBuffer);
    let rawFreq = detectPitchYIN(timeBuffer, audioCtx.sampleRate);

    const now = performance.now();
    if (rawFreq) {
      // No modo Corda Fixa, corrige caso o 2º harmônico do violão seja captado mais forte que a fundamental
      if (mode === 'manual') {
        const targetFreq = getActiveString().freq;
        const octaveCents = Math.abs(1200 * Math.log2((rawFreq / 2) / targetFreq));
        if (octaveCents < 120) {
          rawFreq = rawFreq / 2;
        }
      }

      // Exige 2 quadros consecutivos estáveis para ignorar estalos e ruídos curtos
      if (lastCandidateFreq && Math.abs(1200 * Math.log2(rawFreq / lastCandidateFreq)) < 45) {
        stableFrames++;
      } else {
        stableFrames = 1;
      }
      lastCandidateFreq = rawFreq;

      if (stableFrames >= 2) {
        if (!smoothedFreq || Math.abs(1200 * Math.log2(rawFreq / smoothedFreq)) > 180) {
          smoothedFreq = rawFreq;
        } else {
          smoothedFreq = smoothedFreq * 0.74 + rawFreq * 0.26;
        }
        lastDetectionTime = now;
        updateMeterUI(smoothedFreq);
      }
    } else {
      stableFrames = 0;
      lastCandidateFreq = null;
      if (now - lastDetectionTime > 1200 && tuningState !== 'idle') {
        smoothedFreq = null;
        tuningState = 'idle';
        gaugeNeedle.setAttribute('transform', 'rotate(0 160 156)');
        tuningFeedbackEl.classList.remove('in-tune', 'flat', 'sharp');
        tuningFeedbackEl.textContent = 'Toque uma corda...';
        detectedFreqEl.textContent = '-- Hz';
        centsDisplayEl.textContent = '-- cents';
        updateTargetPill();
        renderStringsGrid();
        renderGuitarSvg();
      }
    }

    rafId = requestAnimationFrame(processAudioLoop);
  }

  async function startMic() {
    try {
      ensureAudioContext();
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          autoGainControl: false,
          noiseSuppression: false
        }
      });

      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 4096;
      timeBuffer = new Float32Array(analyser.fftSize);

      // Cadeia de filtros focada no timbre do violão (corta graves <65Hz, zumbido 60Hz e chiados >1000Hz)
      const highpass = audioCtx.createBiquadFilter();
      highpass.type = 'highpass';
      highpass.frequency.value = 65;
      highpass.Q.value = 0.7;

      const notch60 = audioCtx.createBiquadFilter();
      notch60.type = 'notch';
      notch60.frequency.value = 60;
      notch60.Q.value = 4.0;

      const lowpass = audioCtx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 1000;
      lowpass.Q.value = 0.7;

      micSource = audioCtx.createMediaStreamSource(micStream);
      micSource.connect(highpass);
      highpass.connect(notch60);
      notch60.connect(lowpass);
      lowpass.connect(analyser);

      noiseFloor = 0.012;
      stableFrames = 0;
      lastCandidateFreq = null;

      isListening = true;
      micToggleBtn.textContent = '⏹️ Desativar Microfone';
      micToggleBtn.classList.add('active');
      micStatus.classList.add('listening');
      micStatusText.textContent = 'Filtro de violão ativo';
      tuningFeedbackEl.textContent = 'Toque uma corda...';

      processAudioLoop();
    } catch (err) {
      console.error('Erro ao acessar microfone:', err);
      micStatusText.textContent = 'Permissão negada ou sem microfone';
      tuningFeedbackEl.textContent = 'Permita o acesso ao microfone para afinar.';
    }
  }

  function stopMic() {
    isListening = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (micSource) {
      micSource.disconnect();
      micSource = null;
    }
    if (micStream) {
      micStream.getTracks().forEach((t) => t.stop());
      micStream = null;
    }
    smoothedFreq = null;
    tuningState = 'idle';
    micToggleBtn.textContent = '🎙️ Ativar Microfone';
    micToggleBtn.classList.remove('active');
    micStatus.classList.remove('listening');
    micStatusText.textContent = 'Microfone desligado';
    gaugeNeedle.setAttribute('transform', 'rotate(0 160 156)');
    tuningFeedbackEl.classList.remove('in-tune', 'flat', 'sharp');
    tuningFeedbackEl.textContent = 'Aguardando som...';
    detectedNoteEl.textContent = '--';
    detectedNotePtEl.textContent = 'Toque uma corda';
    detectedFreqEl.textContent = '-- Hz';
    centsDisplayEl.textContent = '-- cents';
    updateTargetPill();
    renderStringsGrid();
    renderGuitarSvg();
  }

  // Eventos
  micToggleBtn.addEventListener('click', () => {
    if (isListening) stopMic();
    else startMic();
  });

  playRefBtn.addEventListener('click', () => {
    playReferenceNote(getActiveString().freq);
  });

  modeAutoBtn.addEventListener('click', () => setMode('auto'));
  modeManualBtn.addEventListener('click', () => setMode('manual'));

  tuningSelect.addEventListener('change', (e) => {
    currentTuningKey = e.target.value;
    tuningState = 'idle';
    smoothedFreq = null;
    updateTargetPill();
    renderStringsGrid();
    renderGuitarSvg();
  });

  // Inicialização
  setMode('manual');
  renderStringsGrid();
  renderGuitarSvg();
})();

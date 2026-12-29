/**
 * Native Web Audio API Sound Synthesizer
 * Zero external audio files, zero latency, runs seamlessly on mobile (iOS Safari & Android Chrome).
 */

class SoundFX {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;

  private getContext(): AudioContext | null {
    if (this.ctx && this.ctx.state !== 'closed') return this.ctx;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    } catch {
      // AudioContext unavailable or restricted
      this.ctx = null;
    }
    return this.ctx;
  }

  private safelyResume(ctx: AudioContext): void {
    if (ctx && ctx.state === 'suspended') {
      try {
        const p = ctx.resume();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      } catch {
        // Safe fail
      }
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  /**
   * Sparkling victory arpeggio: C5 (523.25Hz), E5 (659.25Hz), G5 (783.99Hz), C6 (1046.50Hz)
   * Plays with gentle sine waves and warm reverb-like exponential decay.
   */
  public playStreakIgniteChime() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);

      const notes = [
        { f: 523.25, d: 0.00, dur: 0.7 }, // C5
        { f: 659.25, d: 0.08, dur: 0.7 }, // E5
        { f: 783.99, d: 0.16, dur: 0.75 }, // G5
        { f: 1046.50, d: 0.24, dur: 1.1 }, // C6 (sparkling high note)
        { f: 1318.51, d: 0.32, dur: 1.2 }, // E6 (crystalline top shine)
      ];

      const now = ctx.currentTime;

      notes.forEach(({ f, d, dur }) => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + d);

          gain.gain.setValueAtTime(0.0001, now + d);
          gain.gain.linearRampToValueAtTime(0.18, now + d + 0.025);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + d + dur);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + d);
          osc.stop(now + d + dur + 0.05);
        } catch {
          // Safe fail
        }
      });
    } catch {
      // Safe fail
    }
  }

  /**
   * Sparkling victory celebration sound
   */
  public playCelebrationFanfare() {
    this.playStreakIgniteChime();
  }

  /**
   * Triumphant orchestral brass fanfare for PRO celebration
   */
  public playVictoryCelebration() {
    this.playMinecraftAdvancementSound();
  }

  /**
   * Sparkling success chime for actions like PRO activation & Google Agenda sync
   */
  public playSuccessChime() {
    this.playStreakIgniteChime();
  }

  /**
   * Subtle pleasant pop for checkboxes and pill taps
   */
  public playCheckmarkPop() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.1);
    } catch {
      // Safe fail
    }
  }

  /**
   * Clic doux sur un élément interactif
   */
  public playClick() {
    this.playCheckmarkPop();
  }

  /**
   * Une note « clochette » : fondamentale + harmoniques douces, attaque rapide, extinction exponentielle.
   * `glideTo` fait glisser la hauteur pendant la note (utile pour le son d'erreur qui « retombe »).
   */
  private bellTone(
    ctx: AudioContext,
    dest: AudioNode,
    o: { freq: number; start: number; dur: number; gain: number; type?: OscillatorType; partials?: number[]; glideTo?: number },
  ) {
    const partials = o.partials ?? [1];
    partials.forEach((amp, k) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = k === 0 ? (o.type ?? 'sine') : 'sine';
      const f = o.freq * (k + 1);
      osc.frequency.setValueAtTime(f, o.start);
      if (o.glideTo) osc.frequency.exponentialRampToValueAtTime(o.glideTo * (k + 1), o.start + o.dur * 0.8);
      // Les harmoniques s'éteignent plus vite que la fondamentale : timbre de clochette
      const d = o.dur / (1 + k * 0.9);
      g.gain.setValueAtTime(0.0001, o.start);
      g.gain.linearRampToValueAtTime(o.gain * amp, o.start + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, o.start + d);
      osc.connect(g);
      g.connect(dest);
      osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch { /* déjà déconnecté */ } };
      osc.start(o.start);
      osc.stop(o.start + d + 0.05);
    });
  }

  /** Chaîne de sortie commune : filtre doux + compresseur, pour un son propre et sans saturation. */
  private outputChain(ctx: AudioContext, cutoff: number, volume: number, lifeMs = 1500): AudioNode {
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = cutoff;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14;
    comp.ratio.value = 4;
    const master = ctx.createGain();
    master.gain.value = volume;
    lowpass.connect(comp);
    comp.connect(master);
    master.connect(ctx.destination);
    window.setTimeout(() => { try { lowpass.disconnect(); comp.disconnect(); master.disconnect(); } catch { /* déjà déconnecté */ } }, lifeMs);
    return lowpass;
  }

  /** Bruit blanc filtré (claquement, souffle) : `freq` = centre du filtre, `sweepTo` = glissement du filtre. */
  private noiseBurst(ctx: AudioContext, dest: AudioNode, o: { start: number; dur: number; gain: number; freq: number; q?: number; sweepTo?: number }) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * o.dur));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = o.q ?? 1.2;
    filter.frequency.setValueAtTime(o.freq, o.start);
    if (o.sweepTo) filter.frequency.exponentialRampToValueAtTime(o.sweepTo, o.start + o.dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, o.start);
    g.gain.linearRampToValueAtTime(o.gain, o.start + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, o.start + o.dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(dest);
    src.onended = () => { try { src.disconnect(); filter.disconnect(); g.disconnect(); } catch { /* déjà déconnecté */ } };
    src.start(o.start);
    src.stop(o.start + o.dur + 0.02);
  }

  /** Grosse note grave qui tombe (« boum » du coffre qui retombe). */
  private thump(ctx: AudioContext, dest: AudioNode, start: number, from: number, to: number, gain: number) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(from, start);
    osc.frequency.exponentialRampToValueAtTime(to, start + 0.16);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.linearRampToValueAtTime(gain, start + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
    osc.connect(g);
    g.connect(dest);
    osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch { /* déjà déconnecté */ } };
    osc.start(start);
    osc.stop(start + 0.25);
  }

  /**
   * Coffre touché (1re, 2e, 3e touche) : petit « whoosh » quand il saute, puis « boum-clac » en bois quand il
   * retombe. Un peu plus aigu à chaque touche, pour faire monter la tension.
   */
  public playChestTap(tap: number) {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);
      const out = this.outputChain(ctx, 6000, 1);
      const now = ctx.currentTime + 0.01;
      const k = 1 + Math.max(0, tap - 1) * 0.18;
      this.noiseBurst(ctx, out, { start: now, dur: 0.18, gain: 0.12, freq: 500 * k, sweepTo: 2600 * k, q: 0.8 }); // whoosh qui monte
      const land = now + 0.24;
      this.thump(ctx, out, land, 190 * k, 62, 0.55); // boum
      this.noiseBurst(ctx, out, { start: land, dur: 0.07, gain: 0.32, freq: 1800 * k, q: 2.2 }); // clac du bois
      this.bellTone(ctx, out, { freq: 523.25 * k, start: land + 0.01, dur: 0.14, gain: 0.05, type: 'triangle' }); // ferrures
    } catch {
      // Safe fail
    }
  }

  /**
   * Le coffre monte de rareté : glissando scintillant qui monte + accord brillant, plus haut et plus riche
   * à chaque niveau (1 = Super Rare, 2 = Épique, 3 = Légendaire).
   */
  public playChestUpgrade(level: number) {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);
      const out = this.outputChain(ctx, 9000, 0.95, 2200);
      const now = ctx.currentTime + 0.01;
      const lv = Math.min(3, Math.max(1, level));
      this.noiseBurst(ctx, out, { start: now, dur: 0.35, gain: 0.08, freq: 1200, sweepTo: 7000, q: 3 }); // shhhing
      const chords: Record<number, number[]> = {
        1: [659.25, 830.61, 987.77], // Mi majeur
        2: [783.99, 987.77, 1174.66, 1567.98], // Sol majeur
        3: [1046.5, 1318.51, 1567.98, 2093.0, 2637.02], // Do majeur, très haut
      };
      chords[lv].forEach((f, i) => {
        this.bellTone(ctx, out, { freq: f, start: now + 0.06 + i * 0.055, dur: 0.6 + lv * 0.15, gain: 0.13, partials: [1, 0.3, 0.1] });
      });
    } catch {
      // Safe fail
    }
  }

  /**
   * Ouverture du coffre : grincement + « pop » du couvercle, puis fanfare d'autant plus grande que le coffre
   * est rare (0 = Rare … 3 = Légendaire).
   */
  public playChestOpen(rarity: number) {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);
      const out = this.outputChain(ctx, 9000, 0.95, 3200);
      const now = ctx.currentTime + 0.01;
      const r = Math.min(3, Math.max(0, rarity));
      this.noiseBurst(ctx, out, { start: now, dur: 0.22, gain: 0.1, freq: 700, sweepTo: 300, q: 6 }); // grincement
      this.thump(ctx, out, now + 0.18, 240, 80, 0.45); // pop du couvercle
      this.noiseBurst(ctx, out, { start: now + 0.18, dur: 0.6, gain: 0.07, freq: 3000, sweepTo: 9000, q: 1.5 }); // éclat de lumière
      const base = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093.0];
      const count = 3 + r; // 3 notes (Rare) → 6 notes (Légendaire)
      base.slice(0, count).forEach((f, i) => {
        this.bellTone(ctx, out, { freq: f, start: now + 0.24 + i * 0.07, dur: 0.9 + r * 0.25, gain: 0.14, partials: [1, 0.32, 0.12] });
      });
      if (r >= 2) {
        // Épique / Légendaire : accord final tenu
        [1046.5, 1318.51, 1567.98].forEach((f) => this.bellTone(ctx, out, { freq: f, start: now + 0.24 + count * 0.07 + 0.08, dur: 1.6, gain: 0.1, partials: [1, 0.25] }));
      }
    } catch {
      // Safe fail
    }
  }

  /**
   * Bonne réponse : deux notes cristallines qui montent (sol puis do aigus), comme une petite cloche joyeuse,
   * avec un léger scintillement final. Court (~0,6 s) pour ne pas ralentir l'enchaînement des questions.
   */
  public playCorrect() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);
      const out = this.outputChain(ctx, 7000, 0.9);
      const now = ctx.currentTime + 0.01;
      this.bellTone(ctx, out, { freq: 783.99, start: now, dur: 0.22, gain: 0.2, partials: [1, 0.35, 0.12] }); // sol 5
      this.bellTone(ctx, out, { freq: 1046.5, start: now + 0.1, dur: 0.55, gain: 0.22, partials: [1, 0.3, 0.1] }); // do 6
      this.bellTone(ctx, out, { freq: 1567.98, start: now + 0.14, dur: 0.3, gain: 0.05 }); // sol 6, scintillement discret
    } catch {
      // Safe fail
    }
  }

  /**
   * Notification reçue pendant que KONAN est à l'écran (fondateur, 2026-12-29) : le son d'une bonne réponse.
   * Renvoie false si le son n'a pas pu être joué (sons coupés, ou téléphone qui attend un premier toucher).
   */
  public async playNotification(): Promise<boolean> {
    if (this.isMuted) return false;
    const ctx = this.getContext();
    if (!ctx) return false;
    if (ctx.state !== 'running') {
      this.safelyResume(ctx);
      for (let i = 0; i < 5 && (ctx.state as string) !== 'running'; i++) await new Promise((r) => window.setTimeout(r, 50));
      if ((ctx.state as string) !== 'running') return false;
    }
    this.playCorrect();
    return true;
  }

  /**
   * Bonne réponse avec progression musicale selon la série (`streak`) :
   * la note monte d'un cran à chaque réussite d'affilée (gamme pentatonique sobre et cristalline).
   */
  public playCorrectCombo(streak: number) {
    if (this.isMuted) return;
    if (streak <= 1) {
      this.playCorrect();
      return;
    }
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);
      const out = this.outputChain(ctx, 7200, 0.9);
      const now = ctx.currentTime + 0.01;
      const tier = Math.min(6, Math.max(2, Math.floor(streak)));
      const pairs: Record<number, { a: number; b: number; c?: number }> = {
        2: { a: 880.0, b: 1174.66 }, // La 5 -> Ré 6
        3: { a: 987.77, b: 1318.51, c: 1975.53 }, // Si 5 -> Mi 6
        4: { a: 1046.5, b: 1567.98, c: 2093.0 }, // Do 6 -> Sol 6
        5: { a: 1046.5, b: 1318.51, c: 1567.98 }, // Accord Do 6 -> Mi 6 -> Sol 6
        6: { a: 1174.66, b: 1479.98, c: 1760.0 }, // Accord Ré 6 -> Fa# 6 -> La 6
      };
      const notes = pairs[tier];
      this.bellTone(ctx, out, { freq: notes.a, start: now, dur: 0.19, gain: 0.19, partials: [1, 0.3, 0.1] });
      this.bellTone(ctx, out, { freq: notes.b, start: now + 0.09, dur: 0.45, gain: 0.21, partials: [1, 0.28, 0.09] });
      if (notes.c) {
        this.bellTone(ctx, out, {
          freq: notes.c,
          start: tier >= 5 ? now + 0.18 : now + 0.13,
          dur: tier >= 5 ? 0.55 : 0.28,
          gain: tier >= 5 ? 0.16 : 0.05,
        });
      }
    } catch {
      // Safe fail
    }
  }

  /**
   * Mauvaise réponse : deux notes graves et feutrées qui descendent en glissant (« bonk-bonk »).
   * On comprend tout de suite que c'est raté, sans son agressif ni décourageant.
   */
  public playWrong() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);
      const out = this.outputChain(ctx, 1400, 0.95);
      const now = ctx.currentTime + 0.01;
      this.bellTone(ctx, out, { freq: 329.63, start: now, dur: 0.16, gain: 0.2, type: 'triangle', partials: [1, 0.25] }); // mi 4
      this.bellTone(ctx, out, { freq: 246.94, glideTo: 207.65, start: now + 0.13, dur: 0.38, gain: 0.22, type: 'triangle', partials: [1, 0.3] }); // si 3 qui retombe
    } catch {
      // Safe fail
    }
  }

  /**
   * Jingle de victoire sobre en fin de leçon validée à 100%
   */
  public playVictoryJingle() {
    this.playStreakIgniteChime();
  }

  /**
   * Célébration complète en fin de séance validée
   */
  public playGrandCheer() {
    this.playMinecraftAdvancementSound();
  }

  /**
   * Alert or notification ping for soft warnings (e.g. anti-cheat)
   */
  public playNotificationPing() {
    this.playCheckmarkPop();
  }

  /**
   * Punchy, energetic alarm sound for the exact study start time alert
   */
  public playStudyAlertAlarm() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);

      const beeps = [
        { f: 880, d: 0.0, dur: 0.12 },
        { f: 1174.66, d: 0.15, dur: 0.18 },
        { f: 880, d: 0.38, dur: 0.12 },
        { f: 1318.51, d: 0.52, dur: 0.35 }
      ];

      const now = ctx.currentTime;
      beeps.forEach(({ f, d, dur }) => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + d);
          gain.gain.setValueAtTime(0.0001, now + d);
          gain.gain.linearRampToValueAtTime(0.25, now + d + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + d + dur);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.start(now + d);
          osc.stop(now + d + dur + 0.05);
        } catch {
          // Safe fail
        }
      });
    } catch {
      // Safe fail
    }
  }

  /**
   * Subtle ascending tick sound during progress bar climb (0-98%)
   */
  public playTensionTick(pitchRatio = 0.5) {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;
      const freq = 320 + pitchRatio * 440; // Rises from ~320Hz to ~760Hz

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.3, now + 0.04);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // Safe fail
    }
  }

  /**
   * Low dramatic heartbeat thud when reaching 98% suspense threshold
   */
  public playSuspenseHeartbeat() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);

      const now = ctx.currentTime;
      [0, 0.22].forEach((delay) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(85, now + delay);
        osc.frequency.exponentialRampToValueAtTime(45, now + delay + 0.12);

        gain.gain.setValueAtTime(0.2, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.15);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + delay);
        osc.stop(now + delay + 0.16);
      });
    } catch {
      // Safe fail
    }
  }

  /**
   * Minecraft Challenge Complete Fanfare ("Full Netherite" Advancement Sound)
   * Exciting, polyphonic, orchestral brass progression with rising fanfare + crystalline high sparkles.
   */
  public playMinecraftAdvancementSound() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);

      const now = ctx.currentTime;

      // 1. Warm brass lead melody: C4 -> E4 -> G4 -> C5 -> sustained triumph chord
      const melody = [
        { f: 261.63, delay: 0.00, dur: 0.18 }, // C4
        { f: 329.63, delay: 0.16, dur: 0.18 }, // E4
        { f: 392.00, delay: 0.32, dur: 0.22 }, // G4
        { f: 523.25, delay: 0.48, dur: 0.28 }, // C5
        { f: 659.25, delay: 0.70, dur: 1.60 }, // E5 (triumph)
      ];

      melody.forEach(({ f, delay, dur }) => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, now + delay);

          gain.gain.setValueAtTime(0.001, now + delay);
          gain.gain.linearRampToValueAtTime(0.22, now + delay + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.onended = () => {
            try {
              osc.disconnect();
              gain.disconnect();
            } catch {}
          };

          osc.start(now + delay);
          osc.stop(now + delay + dur + 0.05);
        } catch {
          // Safe fail
        }
      });

      // 2. Triumphant harmony chord sustained at 0.70s (Root C5 + G5 + C6)
      const chord = [
        { f: 523.25, dur: 1.8 }, // C5
        { f: 783.99, dur: 1.8 }, // G5
        { f: 1046.50, dur: 1.8 }, // C6
      ];

      chord.forEach(({ f, dur }) => {
        try {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now + 0.70);

          gain.gain.setValueAtTime(0.001, now + 0.70);
          gain.gain.linearRampToValueAtTime(0.14, now + 0.75);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.70 + dur);

          osc.connect(gain);
          gain.connect(ctx.destination);

          osc.onended = () => {
            try {
              osc.disconnect();
              gain.disconnect();
            } catch {}
          };

          osc.start(now + 0.70);
          osc.stop(now + 0.70 + dur + 0.05);
        } catch {
          // Safe fail
        }
      });
    } catch {
      // Safe fail
    }
  }

  /**
   * Toucher une réponse (fondateur 2026-12-26) : un « pop » rond et discret, comme une touche qu'on enfonce.
   */
  public playTap() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);
      const out = this.outputChain(ctx, 3200, 0.9, 600);
      const now = ctx.currentTime + 0.005;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.07);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.2, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      osc.connect(g);
      g.connect(out);
      osc.onended = () => { try { osc.disconnect(); g.disconnect(); } catch { /* déjà déconnecté */ } };
      osc.start(now);
      osc.stop(now + 0.11);
    } catch {
      // Safe fail
    }
  }

  /**
   * Fin de mini-leçon (fondateur 2026-12-26 : « une vraie mini-fanfare claire ») : quatre notes qui montent
   * (do, mi, sol, do aigu) puis un accord brillant qui sonne, et un scintillement. Environ 1,4 s.
   */
  public playLessonFanfare() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      this.safelyResume(ctx);
      const out = this.outputChain(ctx, 8000, 0.85, 2400);
      const now = ctx.currentTime + 0.01;
      const run = [523.25, 659.25, 783.99, 1046.5];
      run.forEach((f, i) => this.bellTone(ctx, out, { freq: f, start: now + i * 0.09, dur: 0.24, gain: 0.17, type: 'triangle', partials: [1, 0.3, 0.1] }));
      const chordAt = now + run.length * 0.09 + 0.02;
      [1046.5, 1318.51, 1567.98].forEach((f, i) => this.bellTone(ctx, out, { freq: f, start: chordAt + i * 0.012, dur: 1.05, gain: 0.13, partials: [1, 0.35, 0.12] }));
      this.bellTone(ctx, out, { freq: 2093.0, start: chordAt + 0.12, dur: 0.5, gain: 0.05 });
      this.bellTone(ctx, out, { freq: 2637.02, start: chordAt + 0.24, dur: 0.4, gain: 0.035 });
    } catch {
      // Safe fail
    }
  }

  /**
   * Téléphones (Android Chrome, appli installée, iPhone) : le son ne démarre qu'après un geste de l'élève.
   * Au premier toucher, on réveille le moteur audio et on joue un silence d'une image (déblocage iOS) ;
   * à chaque toucher suivant, on le relance s'il s'est endormi (appel, appli en arrière-plan).
   * Avant (fondateur 2026-12-26 : « l'appli est muette »), le moteur pouvait rester endormi.
   */
  public installUnlock() {
    if (typeof window === 'undefined' || this.unlockInstalled) return;
    this.unlockInstalled = true;
    const wake = () => {
      if (this.isMuted) return;
      const ctx = this.getContext();
      if (!ctx) return;
      if (ctx.state !== 'running') this.safelyResume(ctx);
      if (!this.unlocked) {
        this.unlocked = true;
        try {
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
        } catch { /* déjà débloqué */ }
      }
    };
    for (const ev of ['pointerdown', 'touchend', 'keydown']) {
      window.addEventListener(ev, wake, { capture: true, passive: true });
    }
  }
  private unlockInstalled = false;
  private unlocked = false;
}

export const soundFX = new SoundFX();
// Le moteur audio se réveille au premier toucher de l'élève (voir installUnlock)
soundFX.installUnlock();

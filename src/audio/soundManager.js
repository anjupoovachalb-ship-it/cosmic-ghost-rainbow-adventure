// Pure Web Audio API Sound Effects & Multi-World Adaptive Music Engine

const MUSIC_THEMES = {
  rainbow:  { bpm: 124, wave: 'triangle', bassWave: 'sine',     scale: [60, 62, 64, 67, 69, 72, 74, 76], pattern: [0,2,4,5,7,5,4,2] },
  candy:    { bpm: 132, wave: 'square',   bassWave: 'triangle', scale: [64, 66, 68, 71, 73, 76, 78, 80], pattern: [0,4,2,5,4,7,5,3] },
  ocean:    { bpm: 100, wave: 'sine',     bassWave: 'sine',     scale: [57, 60, 62, 64, 67, 69, 72, 74], pattern: [0,2,4,2,5,4,3,1] },
  lava:     { bpm: 138, wave: 'sawtooth', bassWave: 'sawtooth', scale: [52, 53, 56, 59, 60, 64, 65, 68], pattern: [0,0,3,2,4,1,3,0] },
  spooky:   { bpm: 108, wave: 'triangle', bassWave: 'sawtooth', scale: [57, 59, 60, 64, 65, 68, 69, 72], pattern: [0,3,2,5,4,1,2,0] },
  ice:      { bpm: 116, wave: 'sine',     bassWave: 'triangle', scale: [65, 67, 69, 72, 74, 77, 79, 81], pattern: [0,4,7,5,3,6,4,2] },
  space:    { bpm: 112, wave: 'sine',     bassWave: 'sine',     scale: [60, 63, 67, 70, 72, 75, 79, 82], pattern: [0,2,5,4,7,5,3,2] },
  jungle:   { bpm: 126, wave: 'triangle', bassWave: 'triangle', scale: [58, 60, 63, 65, 68, 70, 72, 75], pattern: [0,1,3,4,3,5,4,2] },
  island:   { bpm: 122, wave: 'triangle', bassWave: 'sine',     scale: [62, 64, 66, 69, 71, 74, 76, 78], pattern: [0,2,4,7,5,4,2,1] },
  neon:     { bpm: 140, wave: 'sawtooth', bassWave: 'square',   scale: [57, 60, 62, 64, 67, 69, 72, 76], pattern: [0,4,0,5,2,6,4,7] },
  castle:   { bpm: 120, wave: 'triangle', bassWave: 'triangle', scale: [60, 62, 64, 67, 71, 72, 74, 76], pattern: [0,2,4,6,7,4,5,2] },
  desert:   { bpm: 118, wave: 'sawtooth', bassWave: 'triangle', scale: [55, 56, 60, 62, 63, 67, 68, 72], pattern: [0,1,4,3,2,5,4,1] },
  mushroom: { bpm: 134, wave: 'square',   bassWave: 'sine',     scale: [62, 64, 67, 69, 71, 74, 76, 79], pattern: [0,2,5,3,7,4,2,6] },
  crystal:  { bpm: 114, wave: 'sine',     bassWave: 'triangle', scale: [64, 68, 71, 73, 76, 80, 83, 85], pattern: [0,4,2,6,7,5,3,1] },
  dragon:   { bpm: 144, wave: 'sawtooth', bassWave: 'sawtooth', scale: [50, 52, 53, 57, 58, 62, 64, 65], pattern: [0,3,5,4,6,3,2,0] },
  mirror:   { bpm: 115, wave: 'sine',     bassWave: 'sine',     scale: [61, 64, 66, 68, 71, 73, 76, 78], pattern: [0,7,2,5,4,3,6,1] },
  falls:    { bpm: 128, wave: 'triangle', bassWave: 'sine',     scale: [60, 64, 67, 69, 72, 76, 79, 81], pattern: [0,2,4,7,5,2,4,6] },
  shadow:   { bpm: 110, wave: 'sawtooth', bassWave: 'triangle', scale: [53, 55, 56, 60, 61, 65, 67, 68], pattern: [0,2,1,4,3,0,5,2] },
  boss:     { bpm: 156, wave: 'sawtooth', bassWave: 'square',   scale: [48, 51, 53, 54, 55, 58, 60, 63], pattern: [0,0,3,5,4,6,7,2] },
  finale:   { bpm: 148, wave: 'square',   bassWave: 'sawtooth', scale: [60, 64, 67, 71, 72, 76, 79, 83], pattern: [0,2,4,6,7,5,4,7] }
};

function midiToFreq(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

export class SoundManager {
  constructor(saveSystem) {
    this.saveSystem = saveSystem;
    this.ctx = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.currentTheme = null;
    this.musicTimer = null;
    this.stepIdx = 0;
    this.isMuted = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
      this.applySettings();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  applySettings() {
    if (!this.ctx) return;
    const s = this.saveSystem.getSettings();
    const now = this.ctx.currentTime;
    this.musicGain.gain.setTargetAtTime(s.musicEnabled ? s.musicVolume * 0.28 : 0, now, 0.05);
    this.sfxGain.gain.setTargetAtTime(s.sfxEnabled ? s.sfxVolume * 0.65 : 0, now, 0.05);
  }

  startMusic(themeName = 'rainbow') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.currentTheme === themeName && this.musicTimer) return;
    this.stopMusic();
    this.currentTheme = themeName;
    this.stepIdx = 0;

    const theme = MUSIC_THEMES[themeName] || MUSIC_THEMES.rainbow;
    const stepMs = (60 / theme.bpm / 2) * 1000;

    const tick = () => {
      if (!this.saveSystem.getSettings().musicEnabled) return;
      if (!this.ctx || this.ctx.state !== 'running') return;

      const idx = this.stepIdx % theme.pattern.length;
      const noteDegree = theme.pattern[idx];
      const melodyMidi = theme.scale[noteDegree % theme.scale.length];
      const now = this.ctx.currentTime;

      // Melody note
      this._playTone(midiToFreq(melodyMidi), theme.wave, now, 0.16, 0.22, this.musicGain);

      // Bass on beats 0, 2, 4, 6
      if (this.stepIdx % 2 === 0) {
        const bassMidi = theme.scale[0] - 12 + (this.stepIdx % 8 === 4 ? 5 : 0);
        this._playTone(midiToFreq(bassMidi), theme.bassWave, now, 0.24, 0.26, this.musicGain);
      }

      // Soft sparkle arp every 4 steps
      if (this.stepIdx % 4 === 3) {
        this._playTone(midiToFreq(melodyMidi + 12), 'sine', now, 0.12, 0.1, this.musicGain);
      }

      this.stepIdx++;
    };

    this.musicTimer = setInterval(tick, stepMs);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    this.currentTheme = null;
  }

  _playTone(freq, type, startTime, duration, peakGain, destNode, endFreq = null) {
    if (!this.ctx || !destNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
    }
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(destNode);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  _playNoise(duration, filterFreq, filterType, peakGain) {
    const ctx = this.ensureContext();
    if (!ctx || !this.saveSystem.getSettings().sfxEnabled) return;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start();
  }

  _canPlaySfx() {
    const ctx = this.ensureContext();
    return Boolean(ctx && this.saveSystem.getSettings().sfxEnabled);
  }

  playClick() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playTone(580, 'sine', t, 0.07, 0.2, this.sfxGain, 820);
  }

  playJump() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playTone(260, 'sine', t, 0.16, 0.32, this.sfxGain, 560);
  }

  playDoubleJump() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playTone(380, 'triangle', t, 0.12, 0.3, this.sfxGain, 780);
    this._playTone(620, 'sine', t + 0.06, 0.14, 0.25, this.sfxGain, 980);
  }

  playLand() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playTone(140, 'sine', t, 0.08, 0.18, this.sfxGain, 65);
  }

  playCoin() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playTone(987.77, 'sine', t, 0.08, 0.28, this.sfxGain);
    this._playTone(1318.51, 'sine', t + 0.06, 0.16, 0.28, this.sfxGain);
  }

  playStar() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this._playTone(f, 'triangle', t + i * 0.055, 0.22, 0.3, this.sfxGain);
    });
  }

  playPower(powerId) {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    if (powerId === 'dash') {
      this._playNoise(0.2, 1400, 'bandpass', 0.28);
      this._playTone(440, 'sawtooth', t, 0.18, 0.22, this.sfxGain, 980);
    } else if (powerId === 'superJump') {
      this._playTone(220, 'triangle', t, 0.3, 0.35, this.sfxGain, 1100);
    } else if (powerId === 'flight') {
      [523, 659, 784, 988, 1175].forEach((f, i) =>
        this._playTone(f, 'sine', t + i * 0.04, 0.22, 0.2, this.sfxGain)
      );
    } else if (powerId === 'shield') {
      this._playTone(392, 'sine', t, 0.25, 0.28, this.sfxGain, 523);
      this._playTone(784, 'triangle', t + 0.08, 0.25, 0.22, this.sfxGain);
    } else if (powerId === 'magnet') {
      this._playTone(300, 'sine', t, 0.3, 0.25, this.sfxGain, 660);
    }
  }

  playEnemyAlert() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playTone(480, 'sawtooth', t, 0.1, 0.2, this.sfxGain, 320);
  }

  playHit() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playNoise(0.18, 500, 'lowpass', 0.35);
    this._playTone(220, 'sawtooth', t, 0.2, 0.35, this.sfxGain, 70);
  }

  playWater() {
    if (!this._canPlaySfx()) return;
    this._playNoise(0.22, 950, 'bandpass', 0.24);
    const t = this.ctx.currentTime;
    this._playTone(320, 'sine', t, 0.15, 0.18, this.sfxGain, 540);
  }

  playFire() {
    if (!this._canPlaySfx()) return;
    this._playNoise(0.28, 380, 'lowpass', 0.3);
  }

  playIce() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playTone(1200, 'sine', t, 0.12, 0.22, this.sfxGain, 1800);
    this._playTone(1600, 'sine', t + 0.05, 0.15, 0.18, this.sfxGain, 2200);
  }

  playKey() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playTone(880, 'triangle', t, 0.1, 0.28, this.sfxGain);
    this._playTone(1174.66, 'triangle', t + 0.08, 0.2, 0.3, this.sfxGain);
  }

  playUnlock() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    [440, 554.37, 659.25, 880].forEach((f, i) =>
      this._playTone(f, 'triangle', t + i * 0.07, 0.24, 0.28, this.sfxGain)
    );
  }

  playPortal() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 6; i++) {
      this._playTone(350 + i * 130, 'sine', t + i * 0.05, 0.2, 0.22, this.sfxGain);
    }
  }

  playBossRoar() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    this._playNoise(0.45, 280, 'lowpass', 0.42);
    this._playTone(120, 'sawtooth', t, 0.45, 0.38, this.sfxGain, 55);
  }

  playExplosion() {
    if (!this._canPlaySfx()) return;
    this._playNoise(0.38, 420, 'lowpass', 0.45);
    const t = this.ctx.currentTime;
    this._playTone(160, 'sawtooth', t, 0.3, 0.35, this.sfxGain, 40);
  }

  playVictory() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.11, 0.22, 0.34, 0.52, 0.65];
    fanfare.forEach((f, i) => {
      this._playTone(f, 'triangle', t + times[i], i === 5 ? 0.45 : 0.15, 0.32, this.sfxGain);
    });
  }

  playGameOver() {
    if (!this._canPlaySfx()) return;
    const t = this.ctx.currentTime;
    const notes = [392, 349.23, 329.63, 261.63];
    notes.forEach((f, i) => {
      this._playTone(f, 'sawtooth', t + i * 0.18, 0.25, 0.22, this.sfxGain);
    });
  }

  playGhostVoiceCadence(charCount, voVol) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const syllables = Math.max(3, Math.min(8, Math.floor(charCount / 10)));
    const t = ctx.currentTime;
    for (let i = 0; i < syllables; i++) {
      const pitch = 380 + ((i * 73) % 190);
      this._playTone(pitch, 'sine', t + i * 0.08, 0.065, voVol * 0.22, ctx.destination, pitch + 45);
    }
  }
}

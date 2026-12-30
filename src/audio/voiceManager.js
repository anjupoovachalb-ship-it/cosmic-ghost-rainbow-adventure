// Bilingual Voice-Over Manager
// Priority:
// 1. Pre-generated natural MP3 assets in assets/vo/<lang>/<id>.mp3
// 2. Web Speech API (speechSynthesis) with language-matched voice (ml-IN / en-US)
// 3. Expressive Web Audio cartoon vocal synth fallback (never silently omitted)
// Also drives the on-screen animated bilingual subtitle bubble.

export class VoiceManager {
  constructor(soundManager, saveSystem) {
    this.soundManager = soundManager;
    this.saveSystem = saveSystem;
    this.currentAudio = null;
    this.subtitleEl = null;
    this.subtitleTimer = null;
    this.lastPlayedAt = {};
    this.audioCache = new Map();
    this.voices = [];
    this._initVoices();
  }

  _initVoices() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const load = () => {
        this.voices = window.speechSynthesis.getVoices() || [];
      };
      load();
      window.speechSynthesis.onvoiceschanged = load;
    }
  }

  setSubtitleCallback(cb) {
    this.onSubtitle = cb;
  }

  stop() {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  /**
   * Speak a dialogue entry { id, en, ml }
   * @param {object} lineObj
   * @param {object} opts { interrupt?: boolean, cooldownMs?: number }
   */
  speak(lineObj, opts = {}) {
    if (!lineObj) return;
    const { interrupt = false, cooldownMs = 0 } = opts;

    const now = performance.now();
    if (cooldownMs > 0 && this.lastPlayedAt[lineObj.id]) {
      if (now - this.lastPlayedAt[lineObj.id] < cooldownMs) return;
    }
    this.lastPlayedAt[lineObj.id] = now;

    const lang = this.saveSystem.getLanguage();
    const text = lang === 'ml' ? (lineObj.ml || lineObj.en) : (lineObj.en || lineObj.ml);
    const settings = this.saveSystem.getSettings();

    // Always show expressive subtitle banner
    if (this.onSubtitle) {
      this.onSubtitle(text, lang);
    }

    if (!settings.voEnabled || settings.voVolume <= 0.01) {
      return;
    }

    if (interrupt) {
      this.stop();
    }

    const mp3Path = `./assets/vo/${lang}/${lineObj.id}.mp3`;
    this._playAudioAsset(mp3Path, settings.voVolume, () => {
      // Fallback to Web Speech API -> Web Audio Ghost Vocal Synth
      this._speakFallback(text, lang, settings.voVolume);
    });
  }

  _playAudioAsset(url, volume, onFail) {
    try {
      let audio = this.audioCache.get(url);
      if (!audio) {
        audio = new Audio(url);
        audio.preload = 'auto';
        this.audioCache.set(url, audio);
      }
      audio.volume = Math.max(0, Math.min(1, volume));
      audio.currentTime = 0;
      this.currentAudio = audio;

      const failHandler = () => {
        audio.removeEventListener('error', failHandler);
        onFail();
      };
      audio.addEventListener('error', failHandler, { once: true });

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          onFail();
        });
      }
    } catch {
      onFail();
    }
  }

  _speakFallback(text, lang, volume) {
    let usedSpeech = false;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = lang === 'ml' ? 'ml-IN' : 'en-US';
        utter.volume = Math.max(0, Math.min(1, volume));
        utter.rate = 1.04;
        utter.pitch = 1.15;

        const targetPrefix = lang === 'ml' ? 'ml' : 'en';
        const match = this.voices.find((v) => v.lang.toLowerCase().startsWith(targetPrefix));
        if (match) {
          utter.voice = match;
          window.speechSynthesis.speak(utter);
          usedSpeech = true;
        } else if (lang === 'en') {
          window.speechSynthesis.speak(utter);
          usedSpeech = true;
        }
      } catch {
        usedSpeech = false;
      }
    }

    if (!usedSpeech) {
      // Expressive cartoon Ghost vocal cadence via Web Audio API so voice-over is never silent
      this.soundManager.playGhostVoiceCadence(text.length, volume);
    }
  }
}

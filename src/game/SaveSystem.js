const STORAGE_KEY = 'cosmic_ghost_rainbow_save_v1';

const DEFAULT_SAVE = {
  language: null, // 'en' or 'ml', null triggers first-time selector
  unlockedLevel: 1,
  stars: {},      // { [levelId]: 0..3 }
  bestScores: {}, // { [levelId]: number }
  totalCoins: 0,
  unlockedPowers: ['dash'], // dash unlocked at L1; others unlock progressively
  settings: {
    musicEnabled: true,
    sfxEnabled: true,
    voEnabled: true,
    musicVolume: 0.55,
    sfxVolume: 0.75,
    voVolume: 0.9,
    showMobileControls: 'auto' // 'auto' | 'on' | 'off'
  }
};

export class SaveSystem {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_SAVE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_SAVE),
        ...parsed,
        settings: {
          ...DEFAULT_SAVE.settings,
          ...(parsed.settings || {})
        },
        stars: parsed.stars || {},
        bestScores: parsed.bestScores || {},
        unlockedPowers: Array.isArray(parsed.unlockedPowers) && parsed.unlockedPowers.length
          ? parsed.unlockedPowers
          : ['dash']
      };
    } catch {
      return structuredClone(DEFAULT_SAVE);
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  getLanguage() {
    return this.data.language || 'en';
  }

  hasChosenLanguage() {
    return this.data.language === 'en' || this.data.language === 'ml';
  }

  setLanguage(lang) {
    this.data.language = lang === 'ml' ? 'ml' : 'en';
    this.save();
  }

  getSettings() {
    return this.data.settings;
  }

  updateSettings(partial) {
    Object.assign(this.data.settings, partial);
    this.save();
  }

  isLevelUnlocked(levelId) {
    return levelId <= this.data.unlockedLevel;
  }

  getLevelStars(levelId) {
    return this.data.stars[levelId] || 0;
  }

  getBestScore(levelId) {
    return this.data.bestScores[levelId] || 0;
  }

  getTotalStars() {
    return Object.values(this.data.stars).reduce((a, b) => a + b, 0);
  }

  recordLevelComplete(levelId, starsEarned, score, coinsEarned, unlockedPower) {
    const prevStars = this.data.stars[levelId] || 0;
    this.data.stars[levelId] = Math.max(prevStars, starsEarned);

    const prevBest = this.data.bestScores[levelId] || 0;
    this.data.bestScores[levelId] = Math.max(prevBest, score);

    this.data.totalCoins += coinsEarned;

    if (levelId >= this.data.unlockedLevel && levelId < 20) {
      this.data.unlockedLevel = levelId + 1;
    }

    if (unlockedPower && !this.data.unlockedPowers.includes(unlockedPower)) {
      this.data.unlockedPowers.push(unlockedPower);
    }

    this.save();
  }

  unlockPower(powerId) {
    if (powerId && !this.data.unlockedPowers.includes(powerId)) {
      this.data.unlockedPowers.push(powerId);
      this.save();
      return true;
    }
    return false;
  }

  hasPower(powerId) {
    return this.data.unlockedPowers.includes(powerId);
  }

  resetProgress() {
    const lang = this.data.language;
    const settings = { ...this.data.settings };
    this.data = structuredClone(DEFAULT_SAVE);
    this.data.language = lang;
    this.data.settings = settings;
    this.save();
  }
}

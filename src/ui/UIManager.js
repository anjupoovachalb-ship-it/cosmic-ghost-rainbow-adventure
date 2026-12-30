import { LEVELS, POWERS } from '../data/levels.js';
import { DIALOGUE } from '../data/dialogue.js';

const UI_TEXT = {
  en: {
    gameSubtitle: 'RAINBOW ADVENTURE',
    play: 'Play Adventure',
    levelSelect: 'Level Selection (20 Worlds)',
    levelSelectTitle: 'Select World (20 Levels)',
    watchStory: 'Watch Story Intro',
    language: 'Language',
    settings: 'Settings',
    howToPlay: 'How to Play',
    music: 'Background Music',
    sfx: 'Sound Effects',
    voiceOver: 'Voice-Over',
    touchControls: 'Touch Controls',
    resetProgress: 'Reset Progress',
    paused: 'Game Paused',
    resume: 'Resume',
    replay: 'Replay Level',
    mainMenu: 'Main Menu',
    levelComplete: 'Level Complete!',
    score: 'Score',
    coins: 'Coins',
    nextLevel: 'Next Level ➔',
    gameOver: 'Game Over!',
    gameOverMsg: 'Cosmic Ghost tripped, but never gives up!',
    retry: 'Retry Level',
    finaleHeadline: 'YOU SAVED THE RAINBOW GALAXY!',
    finaleSub: 'The Rainbow Crystal shines brighter than ever! Cosmic Ghost is the hero of the universe!',
    playAgain: '🎮 Play Again',
    howtoHtml: `
      <h3>Desktop Controls</h3>
      <ul>
        <li><strong>W A S D / Arrow Keys</strong>: Move Cosmic Ghost</li>
        <li><strong>Space</strong>: Jump &amp; Double Jump (Swim in Underwater World!)</li>
        <li><strong>Shift</strong>: Run faster</li>
        <li><strong>1 / E</strong>: Rainbow Dash &nbsp;|&nbsp; <strong>2 / Q</strong>: Super Jump</li>
        <li><strong>3 / R</strong>: Magical Shield &nbsp;|&nbsp; <strong>4 / F</strong>: Star Magnet &nbsp;|&nbsp; <strong>5 / G</strong>: Ghost Flight</li>
        <li><strong>P</strong>: Pause / Resume</li>
      </ul>
      <h3>Adventure Goal</h3>
      <ul>
        <li>Collect golden coins &amp; 3 Magical Stars in each of the 20 worlds!</li>
        <li>Stomp enemies from above or use Rainbow Dash &amp; Shield!</li>
        <li>In Boss levels (15, 19, 20), stomp the boss or grab glowing cyan Power Orbs to blast them!</li>
      </ul>
    `
  },
  ml: {
    gameSubtitle: 'റെയിൻബോ അഡ്വഞ്ചർ',
    play: 'യാത്ര തുടങ്ങാം',
    levelSelect: 'ലെവലുകൾ (20 ലോകങ്ങൾ)',
    levelSelectTitle: 'ലോകം തിരഞ്ഞെടുക്കുക (20 ലെവലുകൾ)',
    watchStory: 'കഥ കാണുക',
    language: 'ഭാഷ',
    settings: 'സെറ്റിംഗ്സ്',
    howToPlay: 'കളിക്കേണ്ട വിധം',
    music: 'സംഗീതം',
    sfx: 'ശബ്ദ ഇഫക്റ്റുകൾ',
    voiceOver: 'വോയിസ് ഓവർ',
    touchControls: 'ടച്ച് കൺട്രോളുകൾ',
    resetProgress: 'പ്രോഗ്രസ് റീസെറ്റ്',
    paused: 'ഗെയിം നിർത്തിവെച്ചു',
    resume: 'തുടരുക',
    replay: 'വീണ്ടും കളിക്കുക',
    mainMenu: 'മെയിൻ മെനു',
    levelComplete: 'ലെവൽ പൂർത്തിയായി!',
    score: 'സ്കോർ',
    coins: 'നാണയങ്ങൾ',
    nextLevel: 'അടുത്ത ലെവൽ ➔',
    gameOver: 'ഗെയിം ഓവർ!',
    gameOverMsg: 'കോസ്മിക് ഗോസ്റ്റ് വീണു, പക്ഷേ തോൽക്കരുത്!',
    retry: 'വീണ്ടും ശ്രമിക്കുക',
    finaleHeadline: 'നിങ്ങൾ റെയിൻബോ ഗാലക്സിയെ രക്ഷിച്ചു!',
    finaleSub: 'റെയിൻബോ ക്രിസ്റ്റൽ വീണ്ടും തിളങ്ങുന്നു! കോസ്മിക് ഗോസ്റ്റ് ഗാലക്സിയുടെ നായകനാണ്!',
    playAgain: '🎮 വീണ്ടും കളിക്കുക',
    howtoHtml: `
      <h3>കമ്പ്യൂട്ടർ കൺട്രോളുകൾ</h3>
      <ul>
        <li><strong>W A S D / Arrow Keys</strong>: ഗോസ്റ്റിനെ നീക്കുക</li>
        <li><strong>Space</strong>: ചാടുക &amp; ഡബിൾ ജമ്പ്</li>
        <li><strong>Shift</strong>: വേഗത്തിൽ ഓടുക</li>
        <li><strong>1-5 അല്ലെങ്കിൽ E, Q, R, F, G</strong>: സ്പെഷ്യൽ പവറുകൾ ഉപയോഗിക്കുക</li>
        <li><strong>P</strong>: പോസ് / തുടരുക</li>
      </ul>
      <h3>ലക്ഷ്യം</h3>
      <ul>
        <li>20 ലോകങ്ങളിലും നാണയങ്ങളും 3 മാജിക്കൽ സ്റ്റാറുകളും ശേഖരിക്കൂ!</li>
        <li>ശത്രുക്കളുടെ മുകളിൽ ചാടി അവരെ തോൽപ്പിക്കൂ!</li>
        <li>ബോസ് ലെവലുകളിൽ (15, 19, 20) ബോസിന്റെ മുകളിൽ ചാടുകയോ തിളങ്ങുന്ന പവർ ഓർബുകൾ എടുക്കുകയോ ചെയ്യുക!</li>
      </ul>
    `
  }
};

export class UIManager {
  constructor({ saveSystem, soundManager, voiceManager, engine }) {
    this.save = saveSystem;
    this.sound = soundManager;
    this.voice = voiceManager;
    this.engine = engine;

    this.screens = {
      loading: document.getElementById('loading-screen'),
      language: document.getElementById('language-screen'),
      cinematic: document.getElementById('cinematic-screen'),
      menu: document.getElementById('menu-screen'),
      levels: document.getElementById('levels-screen'),
      settings: document.getElementById('settings-screen'),
      howto: document.getElementById('howto-screen'),
      pause: document.getElementById('pause-screen'),
      complete: document.getElementById('complete-screen'),
      gameover: document.getElementById('gameover-screen'),
      finale: document.getElementById('finale-screen')
    };

    this.hud = document.getElementById('hud');
    this.cinematicStep = 0;
    this.lastCompletedLevelId = 1;
    this.subtitleTimeout = null;
    this.splashTimeout = null;
    this.powerToastTimeout = null;

    this._setupVoiceSubtitles();
    this._bindButtons();
    this._setupMobileControls();
    this._buildPowersBar();
    this.applyLanguageUI();
    this.syncSettingsUI();
  }

  _setupVoiceSubtitles() {
    const box = document.getElementById('vo-subtitle');
    const txt = document.getElementById('vo-text');
    this.voice.setSubtitleCallback((line) => {
      txt.textContent = line;
      box.classList.remove('hidden');
      clearTimeout(this.subtitleTimeout);
      this.subtitleTimeout = setTimeout(() => {
        box.classList.add('hidden');
      }, 4200);
    });
  }

  showScreen(name) {
    Object.values(this.screens).forEach((el) => el.classList.remove('active'));
    if (name && this.screens[name]) {
      this.screens[name].classList.add('active');
    }
    const inGame = !name || name === 'pause';
    this.hud.classList.toggle('hidden', !inGame);
    if (name === 'menu') {
      this.refreshMenuStats();
      this.engine.showMenuShowcase();
    }
  }

  applyLanguageUI() {
    const lang = this.save.getLanguage();
    const dict = UI_TEXT[lang] || UI_TEXT.en;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });

    document.getElementById('howto-body').innerHTML = dict.howtoHtml;
    document.getElementById('gameover-msg').textContent = dict.gameOverMsg;
    document.getElementById('finale-headline').textContent = dict.finaleHeadline;
    document.getElementById('finale-sub').textContent = dict.finaleSub;
    document.getElementById('btn-play-again').textContent = dict.playAgain;
    document.getElementById('btn-next-level').textContent = dict.nextLevel;

    this.refreshMenuStats();
    this.renderLevelsGrid();
    this._buildPowersBar();
  }

  refreshMenuStats() {
    document.getElementById('menu-total-stars').textContent = `⭐ ${this.save.getTotalStars()} / 60`;
    document.getElementById('menu-total-coins').textContent = `💰 ${this.save.data.totalCoins}`;
    document.getElementById('menu-unlocked-lv').textContent = `🌍 ${this.save.data.unlockedLevel} / 20`;
  }

  renderLevelsGrid() {
    const grid = document.getElementById('levels-grid');
    const lang = this.save.getLanguage();
    grid.innerHTML = '';

    for (const lvl of LEVELS) {
      const unlocked = this.save.isLevelUnlocked(lvl.id);
      const stars = this.save.getLevelStars(lvl.id);
      const best = this.save.getBestScore(lvl.id);

      const btn = document.createElement('button');
      btn.className = `level-tile ${unlocked ? '' : 'locked'}`;
      btn.dataset.levelId = String(lvl.id);
      btn.innerHTML = `
        <div class="level-tile-num">${unlocked ? `LVL ${lvl.id}` : `🔒 LVL ${lvl.id}`}</div>
        <div class="level-tile-name">${lvl.name[lang] || lvl.name.en}</div>
        <div class="level-tile-stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
        <div style="font-size:0.75rem;color:#cbd5ff">${best > 0 ? `Best: ${best}` : ''}</div>
      `;
      btn.addEventListener('click', () => {
        if (!unlocked) return;
        this.sound.playClick();
        this.launchLevel(lvl.id);
      });
      grid.appendChild(btn);
    }
  }

  _buildPowersBar() {
    const bar = document.getElementById('powers-bar');
    bar.innerHTML = '';
    for (const p of Object.values(POWERS)) {
      const btn = document.createElement('button');
      btn.className = 'power-btn';
      btn.id = `power-btn-${p.id}`;
      btn.title = `${p.name[this.save.getLanguage()]} (${p.key})`;
      btn.innerHTML = `
        <span class="p-icon">${p.icon}</span>
        <span class="p-key">${p.key.split('/')[0].trim()}</span>
        <span class="p-cd hidden"></span>
      `;
      btn.addEventListener('click', () => this.engine.usePower(p.id));
      bar.appendChild(btn);
    }
  }

  launchLevel(levelId) {
    this.sound.ensureContext();
    this.showScreen(null);
    this.engine.startLevel(levelId);
    this.showLevelSplash(LEVELS.find((l) => l.id === levelId));
    this._updateMobileVisibility();
  }

  showLevelSplash(level) {
    if (!level) return;
    const lang = this.save.getLanguage();
    const splash = document.getElementById('level-splash');
    document.getElementById('splash-title').textContent = `${level.id}. ${level.name[lang]}`;
    document.getElementById('splash-sub').textContent = level.subtitle[lang];
    splash.classList.remove('hidden');
    clearTimeout(this.splashTimeout);
    this.splashTimeout = setTimeout(() => splash.classList.add('hidden'), 2800);
  }

  showPowerUnlock(powerDef) {
    const lang = this.save.getLanguage();
    const toast = document.getElementById('power-toast');
    document.getElementById('power-toast-icon').textContent = powerDef.icon;
    document.getElementById('power-toast-title').textContent = powerDef.name[lang];
    document.getElementById('power-toast-desc').textContent = powerDef.desc[lang];
    toast.classList.remove('hidden');
    this.voice.speak(DIALOGUE.common.power_unlock);
    clearTimeout(this.powerToastTimeout);
    this.powerToastTimeout = setTimeout(() => toast.classList.add('hidden'), 4200);
  }

  updateHud(data) {
    if (!data.level) return;
    const lang = this.save.getLanguage();
    document.getElementById('hud-level-num').textContent = `LVL ${data.level.id}`;
    document.getElementById('hud-level-name').textContent = data.level.name[lang];
    document.getElementById('hud-objective').textContent = data.level.objective[lang];

    const hearts = '❤️'.repeat(data.hp) + '🖤'.repeat(Math.max(0, data.maxHp - data.hp));
    document.getElementById('hud-hearts').textContent = hearts;
    document.getElementById('hud-stars').textContent = `${data.stars}/3`;
    document.getElementById('hud-coins').textContent = String(data.coins);

    const extraWrap = document.getElementById('hud-extra-wrap');
    if (data.keysRequired > 0) {
      extraWrap.classList.remove('hidden');
      document.getElementById('hud-extra').textContent = `🔑 ${data.keys}/${data.keysRequired}`;
    } else if (data.switchesRequired > 0) {
      extraWrap.classList.remove('hidden');
      document.getElementById('hud-extra').textContent = `💎 ${data.switches}/${data.switchesRequired}`;
    } else {
      extraWrap.classList.add('hidden');
    }

    const mins = String(Math.floor(data.timer / 60)).padStart(2, '0');
    const secs = String(Math.floor(data.timer % 60)).padStart(2, '0');
    document.getElementById('hud-timer').textContent = `${mins}:${secs}`;

    for (const p of Object.values(POWERS)) {
      const btn = document.getElementById(`power-btn-${p.id}`);
      if (!btn) continue;
      const unlocked = this.save.hasPower(p.id);
      const cd = data.cooldowns[p.id] || 0;
      const active = data.activePowers[p.id] || 0;
      btn.classList.toggle('locked', !unlocked);
      btn.classList.toggle('active', active > 0);
      btn.classList.toggle('cooldown', cd > 0);
      const cdEl = btn.querySelector('.p-cd');
      if (cd > 0) {
        cdEl.classList.remove('hidden');
        cdEl.textContent = cd.toFixed(1);
      } else {
        cdEl.classList.add('hidden');
      }
    }
  }

  updateBossBar(bossInfo) {
    const wrap = document.getElementById('boss-bar-wrap');
    if (!bossInfo) {
      wrap.classList.add('hidden');
      return;
    }
    wrap.classList.remove('hidden');
    const lang = this.save.getLanguage();
    document.getElementById('boss-name').textContent = `${bossInfo.name[lang]} (${bossInfo.hp}/${bossInfo.maxHp})`;
    document.getElementById('boss-fill').style.width = `${(bossInfo.hp / bossInfo.maxHp) * 100}%`;
  }

  showLevelComplete({ level, stars, score, coins, isFinale }) {
    this.lastCompletedLevelId = level.id;
    if (isFinale) {
      document.getElementById('finale-stars').textContent = `${this.save.getTotalStars()} / 60`;
      document.getElementById('finale-coins').textContent = String(this.save.data.totalCoins);
      this.showScreen('finale');
      return;
    }

    document.getElementById('complete-stars').textContent = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('complete-score').textContent = String(score);
    document.getElementById('complete-coins').textContent = String(coins);
    document.getElementById('btn-next-level').classList.toggle('hidden', level.id >= 20);
    this.showScreen('complete');
  }

  showGameOver(level) {
    this.lastCompletedLevelId = level.id;
    this.showScreen('gameover');
  }

  startStoryCinematic() {
    this.cinematicStep = 0;
    this.showScreen('cinematic');
    this._renderCinematicStep();
  }

  _renderCinematicStep() {
    const line = DIALOGUE.intro[this.cinematicStep];
    const lang = this.save.getLanguage();
    document.getElementById('cinematic-caption').textContent = line[lang];
    document.getElementById('btn-cinematic-next').textContent =
      this.cinematicStep >= DIALOGUE.intro.length - 1
        ? (lang === 'ml' ? 'കളി തുടങ്ങാം! ▶' : 'Start Adventure! ▶')
        : (lang === 'ml' ? 'അടുത്തത് ➔' : 'Next ➔');
    this.voice.speak(line, { interrupt: true });
  }

  syncSettingsUI() {
    const s = this.save.getSettings();
    const setBtn = (id, on) => {
      const b = document.getElementById(id);
      b.textContent = on ? 'ON' : 'OFF';
      b.className = `btn btn-sm ${on ? 'btn-teal' : 'btn-danger'}`;
    };
    setBtn('toggle-music', s.musicEnabled);
    setBtn('toggle-sfx', s.sfxEnabled);
    setBtn('toggle-vo', s.voEnabled);

    document.getElementById('slider-music').value = Math.round(s.musicVolume * 100);
    document.getElementById('slider-sfx').value = Math.round(s.sfxVolume * 100);
    document.getElementById('slider-vo').value = Math.round(s.voVolume * 100);
    document.getElementById('select-touch').value = s.showMobileControls;
    this._updateMobileVisibility();
  }

  _updateMobileVisibility() {
    const pref = this.save.getSettings().showMobileControls;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const show = pref === 'on' || (pref === 'auto' && isTouch);
    document.getElementById('mobile-controls').classList.toggle('hidden', !show);
  }

  _bindButtons() {
    // Language selection
    const chooseLang = (lang, fromSettings = false) => {
      this.sound.ensureContext();
      this.sound.playClick();
      this.save.setLanguage(lang);
      this.applyLanguageUI();
      if (!fromSettings) {
        this.startStoryCinematic();
      }
    };
    document.getElementById('btn-lang-en').addEventListener('click', () => chooseLang('en', false));
    document.getElementById('btn-lang-ml').addEventListener('click', () => chooseLang('ml', false));
    document.getElementById('btn-set-lang-en').addEventListener('click', () => chooseLang('en', true));
    document.getElementById('btn-set-lang-ml').addEventListener('click', () => chooseLang('ml', true));

    // Cinematic
    document.getElementById('btn-cinematic-next').addEventListener('click', () => {
      this.sound.playClick();
      if (this.cinematicStep < DIALOGUE.intro.length - 1) {
        this.cinematicStep++;
        this._renderCinematicStep();
      } else {
        this.voice.stop();
        this.showScreen('menu');
        this.sound.startMusic('rainbow');
      }
    });
    document.getElementById('btn-cinematic-skip').addEventListener('click', () => {
      this.sound.playClick();
      this.voice.stop();
      this.showScreen('menu');
      this.sound.startMusic('rainbow');
    });

    // Main Menu
    document.getElementById('btn-play').addEventListener('click', () => {
      this.sound.playClick();
      this.launchLevel(this.save.data.unlockedLevel);
    });
    document.getElementById('btn-levels').addEventListener('click', () => {
      this.sound.playClick();
      this.renderLevelsGrid();
      this.showScreen('levels');
    });
    document.getElementById('btn-levels-back').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('menu');
    });
    document.getElementById('btn-story').addEventListener('click', () => {
      this.sound.playClick();
      this.startStoryCinematic();
    });
    document.getElementById('btn-language').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('language');
    });
    document.getElementById('btn-settings').addEventListener('click', () => {
      this.sound.playClick();
      this.settingsReturnScreen = 'menu';
      this.showScreen('settings');
    });
    document.getElementById('btn-howto').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('howto');
    });
    document.getElementById('btn-howto-close').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen('menu');
    });

    // Settings
    document.getElementById('btn-settings-close').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen(this.settingsReturnScreen || 'menu');
    });
    document.getElementById('toggle-music').addEventListener('click', () => {
      const s = this.save.getSettings();
      this.save.updateSettings({ musicEnabled: !s.musicEnabled });
      this.sound.applySettings();
      if (!s.musicEnabled) this.sound.startMusic(this.engine.currentLevel?.musicTheme || 'rainbow');
      this.syncSettingsUI();
    });
    document.getElementById('toggle-sfx').addEventListener('click', () => {
      const s = this.save.getSettings();
      this.save.updateSettings({ sfxEnabled: !s.sfxEnabled });
      this.sound.applySettings();
      this.syncSettingsUI();
    });
    document.getElementById('toggle-vo').addEventListener('click', () => {
      const s = this.save.getSettings();
      this.save.updateSettings({ voEnabled: !s.voEnabled });
      if (s.voEnabled) this.voice.stop();
      this.syncSettingsUI();
    });

    document.getElementById('slider-music').addEventListener('input', (e) => {
      this.save.updateSettings({ musicVolume: Number(e.target.value) / 100 });
      this.sound.applySettings();
    });
    document.getElementById('slider-sfx').addEventListener('input', (e) => {
      this.save.updateSettings({ sfxVolume: Number(e.target.value) / 100 });
      this.sound.applySettings();
    });
    document.getElementById('slider-vo').addEventListener('input', (e) => {
      this.save.updateSettings({ voVolume: Number(e.target.value) / 100 });
    });
    document.getElementById('select-touch').addEventListener('change', (e) => {
      this.save.updateSettings({ showMobileControls: e.target.value });
      this._updateMobileVisibility();
    });
    document.getElementById('btn-unlock-all').addEventListener('click', () => {
      this.save.data.unlockedLevel = 20;
      this.save.data.unlockedPowers = ['dash', 'superJump', 'shield', 'magnet', 'flight'];
      this.save.save();
      this.applyLanguageUI();
      this.sound.playUnlock();
    });
    document.getElementById('btn-reset-save').addEventListener('click', () => {
      this.save.resetProgress();
      this.applyLanguageUI();
      this.sound.playClick();
    });

    // Pause
    const togglePause = () => {
      if (this.engine.mode === 'playing') {
        this.engine.pause();
        this.showScreen('pause');
      } else if (this.engine.mode === 'paused' && this.screens.pause.classList.contains('active')) {
        this.showScreen(null);
        this.engine.resume();
      }
    };
    document.getElementById('btn-pause').addEventListener('click', togglePause);
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
    });
    document.getElementById('btn-resume').addEventListener('click', () => {
      this.sound.playClick();
      this.showScreen(null);
      this.engine.resume();
    });
    document.getElementById('btn-pause-restart').addEventListener('click', () => {
      this.sound.playClick();
      this.launchLevel(this.engine.currentLevel.id);
    });
    document.getElementById('btn-pause-settings').addEventListener('click', () => {
      this.sound.playClick();
      this.settingsReturnScreen = 'pause';
      this.showScreen('settings');
    });
    document.getElementById('btn-pause-menu').addEventListener('click', () => {
      this.sound.playClick();
      this.voice.stop();
      this.sound.startMusic('rainbow');
      this.showScreen('menu');
    });

    // Complete & Game Over & Finale
    document.getElementById('btn-next-level').addEventListener('click', () => {
      this.sound.playClick();
      const next = Math.min(20, this.lastCompletedLevelId + 1);
      this.launchLevel(next);
    });
    document.getElementById('btn-replay-level').addEventListener('click', () => {
      this.sound.playClick();
      this.launchLevel(this.lastCompletedLevelId);
    });
    document.getElementById('btn-complete-menu').addEventListener('click', () => {
      this.sound.playClick();
      this.sound.startMusic('rainbow');
      this.showScreen('menu');
    });
    document.getElementById('btn-retry').addEventListener('click', () => {
      this.sound.playClick();
      this.launchLevel(this.lastCompletedLevelId);
    });
    document.getElementById('btn-gameover-menu').addEventListener('click', () => {
      this.sound.playClick();
      this.sound.startMusic('rainbow');
      this.showScreen('menu');
    });
    document.getElementById('btn-play-again').addEventListener('click', () => {
      this.sound.playClick();
      this.launchLevel(1);
    });
    document.getElementById('btn-finale-menu').addEventListener('click', () => {
      this.sound.playClick();
      this.sound.startMusic('rainbow');
      this.showScreen('menu');
    });
  }

  _setupMobileControls() {
    const zone = document.getElementById('joystick-zone');
    const knob = document.getElementById('joystick-knob');
    let activeTouchId = null;
    const maxDist = 42;

    const updateStick = (clientX, clientY) => {
      const rect = zone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxDist) {
        dx = (dx / dist) * maxDist;
        dy = (dy / dist) * maxDist;
      }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.engine.setMobileInput(dx / maxDist, dy / maxDist);
    };

    const resetStick = () => {
      activeTouchId = null;
      knob.style.transform = 'translate(0px, 0px)';
      this.engine.setMobileInput(0, 0);
    };

    zone.addEventListener('pointerdown', (e) => {
      activeTouchId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener('pointermove', (e) => {
      if (activeTouchId === e.pointerId) updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener('pointerup', resetStick);
    zone.addEventListener('pointercancel', resetStick);

    document.getElementById('btn-mobile-jump').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.engine.triggerJump();
    });
    const runBtn = document.getElementById('btn-mobile-run');
    runBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const next = !this.engine.mobileRun;
      this.engine.setMobileRun(next);
      runBtn.classList.toggle('on', next);
    });
    document.getElementById('btn-mobile-power').addEventListener('pointerdown', (e) => {
      e.preventDefault();
      // Trigger first ready unlocked power
      const order = ['dash', 'superJump', 'flight', 'shield', 'magnet'];
      for (const id of order) {
        if (this.save.hasPower(id) && this.engine.powerCooldowns[id] <= 0) {
          this.engine.usePower(id);
          break;
        }
      }
    });
  }
}

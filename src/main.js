import { SaveSystem } from './game/SaveSystem.js';
import { SoundManager } from './audio/soundManager.js';
import { VoiceManager } from './audio/voiceManager.js';
import { GameEngine } from './game/GameEngine.js';
import { UIManager } from './ui/UIManager.js';

function boot() {
  const bar = document.getElementById('loading-bar');
  const label = document.getElementById('loading-text');

  const setProgress = (pct, msg) => {
    bar.style.width = `${pct}%`;
    label.textContent = `${msg} ${pct}%`;
  };

  setProgress(25, 'Loading Cosmic Ghost...');

  const saveSystem = new SaveSystem();
  const soundManager = new SoundManager(saveSystem);
  const voiceManager = new VoiceManager(soundManager, saveSystem);

  setProgress(55, 'Building 20 Rainbow Worlds...');

  let ui = null;
  const engine = new GameEngine(document.getElementById('game-container'), {
    soundManager,
    voiceManager,
    saveSystem,
    onHudUpdate: (data) => ui?.updateHud(data),
    onLevelComplete: (res) => ui?.showLevelComplete(res),
    onGameOver: (lvl) => ui?.showGameOver(lvl),
    onBossUpdate: (info) => ui?.updateBossBar(info),
    onPowerUnlock: (pow) => ui?.showPowerUnlock(pow)
  });

  setProgress(85, 'Tuning Bilingual Voices & Audio...');
  ui = new UIManager({ saveSystem, soundManager, voiceManager, engine });

  // Expose debug handle on window for automated verification
  window.__COSMIC_GHOST__ = { engine, ui, saveSystem, soundManager, voiceManager };

  setTimeout(() => {
    setProgress(100, 'Ready!');
    setTimeout(() => {
      if (!saveSystem.hasChosenLanguage()) {
        ui.showScreen('language');
      } else {
        ui.showScreen('menu');
      }
    }, 300);
  }, 450);
}

window.addEventListener('DOMContentLoaded', boot);

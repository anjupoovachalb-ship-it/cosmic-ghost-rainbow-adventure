import * as THREE from 'three';
import { GhostHero } from './GhostHero.js';
import { ParticleSystem } from './ParticleSystem.js';
import { WorldBuilder } from './WorldBuilder.js';
import { LEVELS, POWERS } from '../data/levels.js';
import { DIALOGUE } from '../data/dialogue.js';

export class GameEngine {
  constructor(container, { soundManager, voiceManager, saveSystem, onHudUpdate, onLevelComplete, onGameOver, onBossUpdate, onPowerUnlock }) {
    this.container = container;
    this.sound = soundManager;
    this.voice = voiceManager;
    this.save = saveSystem;
    this.onHudUpdate = onHudUpdate;
    this.onLevelComplete = onLevelComplete;
    this.onGameOver = onGameOver;
    this.onBossUpdate = onBossUpdate;
    this.onPowerUnlock = onPowerUnlock;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 400);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.container.appendChild(this.renderer.domElement);

    this.particles = new ParticleSystem(this.scene);
    this.worldBuilder = new WorldBuilder(this.scene);
    this.hero = new GhostHero();
    this.scene.add(this.hero.root);

    this.mode = 'menu'; // 'menu' | 'playing' | 'paused' | 'victory_seq' | 'defeat_seq'
    this.currentLevel = null;
    this.worldState = null;

    // Player physics & state
    this.pos = new THREE.Vector3(0, 1.5, 0);
    this.vel = new THREE.Vector3();
    this.facingYaw = Math.PI; // Facing -Z into the level
    this.onGround = false;
    this.groundPlatform = null;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.jumpsLeft = 2;
    this.hp = 5;
    this.maxHp = 5;
    this.invulnTimer = 0;
    this.respawnPos = new THREE.Vector3(0, 1.8, 0);

    // Level stats
    this.starsCollected = 0;
    this.coinsCollected = 0;
    this.keysCollected = 0;
    this.switchesActivated = 0;
    this.levelTimer = 0;
    this.score = 0;
    this.introPanTimer = 0;
    this.shakeTimer = 0;
    this.shakeIntensity = 0;
    this.seqTimer = 0;
    this.portalTriggered = false;

    // Special powers cooldowns & active timers
    this.powerCooldowns = { dash: 0, superJump: 0, shield: 0, magnet: 0, flight: 0 };
    this.powerActive = { dash: 0, superJump: 0, shield: 0, magnet: 0, flight: 0 };
    this.dashDir = new THREE.Vector3(0, 0, -1);

    // Input state
    this.keysDown = new Set();
    this.mobileMove = { x: 0, y: 0 }; // x: -1..1, y: -1..1 (up is -1)
    this.mobileRun = false;

    this._lastTime = performance.now();
    this._bindEvents();
    this.showMenuShowcase();
    this._loop();
  }

  _bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('keydown', (e) => {
      if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
        if (this.mode === 'playing') e.preventDefault();
      }
      if (!this.keysDown.has(e.code)) {
        this.keysDown.add(e.code);
        if (this.mode === 'playing') {
          if (e.code === 'Space') this.triggerJump();
          if (e.code === 'Digit1' || e.code === 'KeyE') this.usePower('dash');
          if (e.code === 'Digit2' || e.code === 'KeyQ') this.usePower('superJump');
          if (e.code === 'Digit3' || e.code === 'KeyR') this.usePower('shield');
          if (e.code === 'Digit4' || e.code === 'KeyF') this.usePower('magnet');
          if (e.code === 'Digit5' || e.code === 'KeyG') this.usePower('flight');
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keysDown.delete(e.code);
    });
  }

  setMobileInput(x, y) {
    this.mobileMove.x = x;
    this.mobileMove.y = y;
  }

  setMobileRun(running) {
    this.mobileRun = running;
  }

  showMenuShowcase() {
    this.mode = 'menu';
    this.particles.clear();
    const previewLevel = LEVELS[0];
    this.worldState = this.worldBuilder.build(previewLevel);
    this.particles.spawnAmbient('cloud', new THREE.Vector3(0, 4, -5));
    this.pos.set(0, 0.85, 0);
    this.hero.root.position.copy(this.pos);
    this.hero.root.rotation.y = 0.35;
    this.hero.setAuras({ shield: false, magnet: false, flight: false });
    this.hero.setState('idle');
    this.onBossUpdate(null);
  }

  startLevel(levelId) {
    const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];
    this.currentLevel = level;
    this.particles.clear();
    this.worldState = this.worldBuilder.build(level);
    this.particles.spawnAmbient(level.theme, new THREE.Vector3(0, 4, -24));

    // Check power unlocks for this level
    if (level.unlockPower) {
      const newlyUnlocked = this.save.unlockPower(level.unlockPower);
      if (newlyUnlocked) {
        this.onPowerUnlock(POWERS[level.unlockPower]);
      }
    }

    // Reset player state
    this.pos.set(0, 1.5, 0);
    this.vel.set(0, 0, 0);
    this.facingYaw = Math.PI;
    this.hero.root.position.copy(this.pos);
    this.hero.root.rotation.y = this.facingYaw;
    this.onGround = false;
    this.groundPlatform = null;
    this.jumpsLeft = 2;
    this.hp = this.maxHp;
    this.invulnTimer = 1.0;
    this.respawnPos.set(0, 1.8, 0);

    // Reset stats & powers
    this.starsCollected = 0;
    this.coinsCollected = 0;
    this.keysCollected = 0;
    this.switchesActivated = 0;
    this.levelTimer = 0;
    this.score = 0;
    this.introPanTimer = 1.3;
    this.shakeTimer = 0;
    this.portalTriggered = false;
    this.powerCooldowns = { dash: 0, superJump: 0, shield: 0, magnet: 0, flight: 0 };
    this.powerActive = { dash: 0, superJump: 0, shield: 0, magnet: 0, flight: 0 };
    this.hero.setAuras({ shield: false, magnet: false, flight: false });

    this.mode = 'playing';
    this.sound.startMusic(level.musicTheme);

    const lvlVoice = DIALOGUE.levels[level.id]?.intro;
    if (lvlVoice) {
      this.voice.speak(lvlVoice, { interrupt: true });
    }

    if (level.boss) {
      this.onBossUpdate({
        name: level.boss.name,
        hp: level.boss.hp,
        maxHp: level.boss.hp
      });
    } else {
      this.onBossUpdate(null);
    }

    this._emitHud();
  }

  pause() {
    if (this.mode === 'playing') this.mode = 'paused';
  }

  resume() {
    if (this.mode === 'paused') {
      this.mode = 'playing';
      this._lastTime = performance.now();
    }
  }

  triggerJump() {
    if (this.mode !== 'playing') return;
    this.jumpBufferTimer = 0.14;
  }

  usePower(powerId) {
    if (this.mode !== 'playing') return;
    if (!this.save.hasPower(powerId)) return;
    if (this.powerCooldowns[powerId] > 0) return;

    const def = POWERS[powerId];
    this.powerCooldowns[powerId] = def.cooldown;
    this.powerActive[powerId] = def.duration;
    this.sound.playPower(powerId);

    if (powerId === 'dash') {
      this.dashDir.set(Math.sin(this.facingYaw), 0, Math.cos(this.facingYaw)).normalize();
      this.invulnTimer = Math.max(this.invulnTimer, 0.45);
      this.particles.burst(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), 0xff66d9, 18, 7, 1.1, true);
    } else if (powerId === 'superJump') {
      this.vel.y = (this.currentLevel.physics.jumpForce || 13.8) * 1.65;
      this.onGround = false;
      this.jumpsLeft = 1;
      this.particles.burst(this.pos.clone(), 0xffd166, 22, 8, 1.2, true);
    } else if (powerId === 'shield') {
      this.particles.burst(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), 0x00f5d4, 16, 5, 1.0);
    } else if (powerId === 'magnet') {
      this.particles.burst(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), 0xffc300, 16, 5, 1.0);
    } else if (powerId === 'flight') {
      this.vel.y = Math.max(this.vel.y, 6);
      this.particles.burst(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), 0x9b5de5, 20, 6, 1.1, true);
    }
    this._emitHud();
  }

  _emitHud() {
    this.onHudUpdate({
      level: this.currentLevel,
      hp: this.hp,
      maxHp: this.maxHp,
      stars: this.starsCollected,
      coins: this.coinsCollected,
      keys: this.keysCollected,
      keysRequired: this.currentLevel?.keysRequired || 0,
      switches: this.switchesActivated,
      switchesRequired: this.currentLevel?.switchesRequired || 0,
      timer: this.levelTimer,
      score: this.score,
      cooldowns: { ...this.powerCooldowns },
      activePowers: { ...this.powerActive }
    });
  }

  _loop() {
    requestAnimationFrame(() => this._loop());
    const now = performance.now();
    let dt = Math.min(0.05, (now - this._lastTime) / 1000);
    this._lastTime = now;

    if (this.mode === 'menu') {
      this._updateMenu(dt);
    } else if (this.mode === 'playing') {
      this._updatePlaying(dt);
    } else if (this.mode === 'victory_seq') {
      this._updateVictorySequence(dt);
    } else if (this.mode === 'defeat_seq') {
      this._updateDefeatSequence(dt);
    }

    this.renderer.render(this.scene, this.camera);
  }

  _updateMenu(dt) {
    const t = performance.now() * 0.001;
    this.hero.update(dt, 0.15);
    this.hero.root.rotation.y = Math.sin(t * 0.6) * 0.45 - 0.25;
    this.particles.update(dt, this.pos);
    // Offset camera slightly left so the 3D Ghost Hero sits clearly on the right half next to the menu panel
    const isNarrow = window.innerWidth < 768;
    const lookX = isNarrow ? 0 : -2.0;
    this.camera.position.set(lookX + Math.sin(t * 0.25) * 1.4, 3.0, 6.4);
    this.camera.lookAt(lookX, 1.35, -1.5);
    if (this.worldState?.portal) {
      this.worldState.portal.group.rotation.y += dt * 0.9;
    }
  }

  _updatePlaying(dt) {
    this.levelTimer += dt;
    if (this.introPanTimer > 0) this.introPanTimer -= dt;
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.coyoteTimer > 0) this.coyoteTimer -= dt;
    if (this.jumpBufferTimer > 0) this.jumpBufferTimer -= dt;
    if (this.shakeTimer > 0) this.shakeTimer -= dt;

    // Power timers
    for (const k of Object.keys(this.powerCooldowns)) {
      if (this.powerCooldowns[k] > 0) this.powerCooldowns[k] = Math.max(0, this.powerCooldowns[k] - dt);
      if (this.powerActive[k] > 0) this.powerActive[k] = Math.max(0, this.powerActive[k] - dt);
    }
    this.hero.setAuras({
      shield: this.powerActive.shield > 0,
      magnet: this.powerActive.magnet > 0,
      flight: this.powerActive.flight > 0
    });

    // 1. Update platforms (moving & disappearing)
    this._updatePlatforms(dt);

    // 2. Carry player with moving ground platform
    if (this.onGround && this.groundPlatform) {
      this.pos.x += this.groundPlatform.dx;
      this.pos.y += this.groundPlatform.dy;
      this.pos.z += this.groundPlatform.dz;
    }

    // 3. Player Input & Horizontal Movement
    const phys = this.currentLevel.physics;
    let inX = this.mobileMove.x;
    let inZ = this.mobileMove.y;
    if (this.keysDown.has('KeyA') || this.keysDown.has('ArrowLeft')) inX -= 1;
    if (this.keysDown.has('KeyD') || this.keysDown.has('ArrowRight')) inX += 1;
    if (this.keysDown.has('KeyW') || this.keysDown.has('ArrowUp')) inZ -= 1;
    if (this.keysDown.has('KeyS') || this.keysDown.has('ArrowDown')) inZ += 1;

    const inputLen = Math.hypot(inX, inZ);
    if (inputLen > 1) {
      inX /= inputLen;
      inZ /= inputLen;
    }

    const isRunning = this.keysDown.has('ShiftLeft') || this.keysDown.has('ShiftRight') || this.mobileRun;
    const maxSpeed = phys.moveSpeed * (isRunning ? 1.38 : 1.0);
    const friction = this.onGround ? (phys.friction ?? 0.85) : 0.92;

    if (this.powerActive.dash > 0) {
      this.vel.x = this.dashDir.x * 23;
      this.vel.z = this.dashDir.z * 23;
      this.vel.y = Math.max(0, this.vel.y);
      this.particles.trail(this.pos.clone().add(new THREE.Vector3(0, 0.9, 0)), Math.floor(this.levelTimer * 20), 1.0);
    } else {
      if (inputLen > 0.05) {
        const accel = this.onGround ? (friction > 0.92 ? 18 : 42) : 26;
        this.vel.x += inX * accel * dt;
        this.vel.z += inZ * accel * dt;
        const hSpd = Math.hypot(this.vel.x, this.vel.z);
        if (hSpd > maxSpeed) {
          this.vel.x = (this.vel.x / hSpd) * maxSpeed;
          this.vel.z = (this.vel.z / hSpd) * maxSpeed;
        }
        const targetYaw = Math.atan2(this.vel.x, this.vel.z);
        let diff = targetYaw - this.facingYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        this.facingYaw += diff * Math.min(1, dt * 14);
      } else {
        const damp = Math.pow(friction, dt * 60);
        this.vel.x *= damp;
        this.vel.z *= damp;
      }

      if (phys.windX) {
        this.vel.x += phys.windX * dt * 2.2;
      }
    }

    // 4. Jump & Flight Physics
    const isFlying = this.powerActive.flight > 0;
    if (isFlying) {
      this.vel.y = this.keysDown.has('Space') ? 7.5 : -1.2;
      if (Math.random() < 0.45) {
        this.particles.trail(this.pos.clone().add(new THREE.Vector3(0, 0.5, 0)), Math.floor(this.levelTimer * 14), 0.7);
      }
    } else {
      if (this.jumpBufferTimer > 0) {
        if (phys.swimMode) {
          this.vel.y = phys.jumpForce;
          this.jumpBufferTimer = 0;
          this.sound.playWater();
          this.particles.burst(this.pos.clone(), 0x9bf6ff, 8, 4, 0.7);
        } else if (this.coyoteTimer > 0 || this.onGround) {
          this.vel.y = phys.jumpForce;
          this.onGround = false;
          this.coyoteTimer = 0;
          this.jumpBufferTimer = 0;
          this.jumpsLeft = 1;
          this.sound.playJump();
          this.hero.setState('jump');
        } else if (this.jumpsLeft > 0) {
          this.vel.y = phys.jumpForce * 0.92;
          this.jumpsLeft = 0;
          this.jumpBufferTimer = 0;
          this.sound.playDoubleJump();
          this.hero.setState('doubleJump');
          this.particles.burst(this.pos.clone(), 0xffeb3b, 12, 5, 0.85, true);
        }
      }
      this.vel.y -= phys.gravity * dt;
      if (phys.swimMode && this.vel.y < -4.5) this.vel.y = -4.5;
    }

    // 5. Integrate & Platform Collision (prevents falling through platforms!)
    const prevY = this.pos.y;
    this.pos.x += this.vel.x * dt;
    this.pos.y += this.vel.y * dt;
    this.pos.z += this.vel.z * dt;

    const wasOnGround = this.onGround;
    this.onGround = false;
    this.groundPlatform = null;

    const radius = 0.48;
    for (const plat of this.worldState.platforms) {
      if (!plat.active) continue;
      const halfW = plat.w * 0.5 + radius * 0.7;
      const halfD = plat.d * 0.5 + radius * 0.7;
      const topY = plat.y + plat.h * 0.5;
      const botY = plat.y - plat.h * 0.5;

      if (Math.abs(this.pos.x - plat.x) <= halfW && Math.abs(this.pos.z - plat.z) <= halfD) {
        // Landing on top of platform (swept check from prevY)
        if (this.vel.y <= 0 && prevY >= topY - 0.35 && this.pos.y <= topY + 0.05) {
          this.pos.y = topY;
          if (plat.def.type === 'bounce') {
            this.vel.y = plat.def.bounceForce || 20;
            this.jumpsLeft = 1;
            this.sound.playPower('superJump');
            this.particles.burst(this.pos.clone(), 0xff66d9, 16, 6, 1.0, true);
          } else {
            if (!wasOnGround && this.vel.y < -6) {
              this.sound.playLand();
              if (plat.def.type === 'ice') this.sound.playIce();
            }
            this.vel.y = 0;
            this.onGround = true;
            this.groundPlatform = plat;
            this.coyoteTimer = 0.13;
            this.jumpsLeft = 2;
          }
        } else if (this.vel.y > 0 && prevY + 1.8 <= botY + 0.25 && this.pos.y + 1.8 > botY) {
          // Head bump from below
          this.pos.y = botY - 1.8;
          this.vel.y = -1;
        }
      }
    }

    // Checkpoints
    for (const cp of this.worldState.checkpoints) {
      if (!cp.reached && this.pos.distanceTo(cp.pos) < 2.5) {
        cp.reached = true;
        this.respawnPos.copy(cp.pos);
        this.sound.playUnlock();
        this.particles.burst(cp.pos, 0xffbe0b, 18, 6, 1.0, true);
      }
    }

    // Fall / Lava Hazard Check
    const fallLimit = this.currentLevel.hazardFloorY !== undefined ? this.currentLevel.hazardFloorY + 0.4 : -10;
    if (this.pos.y < fallLimit) {
      if (this.currentLevel.hazardFloorY !== undefined) this.sound.playFire();
      this._damagePlayer(1, true);
    }

    // 6. Collectibles (Coins, Stars, Keys, Switches)
    this._updateCollectibles(dt);

    // 7. Enemies & Boss
    this._updateEnemies(dt);
    if (this.worldState.boss) {
      this._updateBoss(dt);
    }

    // 8. Portal / Rainbow Crystal Entry Check
    this._updatePortal(dt);

    // 9. Hero Visual State & Animations
    const hSpeed = Math.hypot(this.vel.x, this.vel.z);
    if (this.invulnTimer > 0.5 && this.hero.hitFlashTimer > 0.2) {
      this.hero.setState('hit');
    } else if (isFlying) {
      this.hero.setState('fly');
    } else if (!this.onGround) {
      if (this.hero.doubleJumpSpin > 0.1) {
        this.hero.setState('doubleJump');
      } else if (this.vel.y > 1.2) {
        this.hero.setState('jump');
      } else {
        this.hero.setState('fall');
      }
    } else if (hSpeed > 10.2) {
      this.hero.setState('run');
      if (Math.random() < 0.28) {
        this.particles.trail(this.pos.clone().add(new THREE.Vector3(0, 0.35, 0)), Math.floor(this.levelTimer * 12), 0.55);
      }
    } else if (hSpeed > 0.8) {
      this.hero.setState('walk');
    } else {
      this.hero.setState('idle');
    }

    this.hero.root.position.copy(this.pos);
    this.hero.root.rotation.y = this.facingYaw;
    this.hero.update(dt, Math.min(1, hSpeed / 12));

    // 10. Update Particles & Camera
    this.particles.update(dt, this.pos);
    this._updateCamera(dt);
    this._emitHud();
  }

  _updatePlatforms(dt) {
    const t = this.levelTimer;
    for (const p of this.worldState.platforms) {
      const oldX = p.x, oldY = p.y, oldZ = p.z;
      if (p.def.type === 'moving') {
        const offset = Math.sin(t * (p.def.moveSpeed || 2)) * (p.def.moveRange || 3);
        if (p.def.moveAxis === 'x') p.x = p.baseX + offset;
        else if (p.def.moveAxis === 'y') p.y = p.baseY + offset;
        else if (p.def.moveAxis === 'z') p.z = p.baseZ + offset;
        p.mesh.position.set(p.x, p.y, p.z);
      } else if (p.def.type === 'disappear') {
        const period = p.def.period || 4.5;
        const cycle = (t + (p.def.phase || 0)) % period;
        p.active = cycle < period * 0.65;
        p.mesh.visible = p.active;
        // Blink warning before disappearing
        if (p.active && cycle > period * 0.45) {
          p.mesh.visible = Math.sin(t * 28) > 0;
        }
      }
      p.dx = p.x - oldX;
      p.dy = p.y - oldY;
      p.dz = p.z - oldZ;
    }
  }

  _updateCollectibles(dt) {
    const t = this.levelTimer;
    const magnetOn = this.powerActive.magnet > 0;
    const playerCenter = new THREE.Vector3(this.pos.x, this.pos.y + 0.9, this.pos.z);

    // Coins
    for (const c of this.worldState.coins) {
      if (c.collected) continue;
      c.mesh.rotation.y += dt * 3.5;
      c.mesh.position.y = c.baseY + Math.sin(t * 3 + c.mesh.position.x) * 0.18;

      const dist = c.mesh.position.distanceTo(playerCenter);
      if (magnetOn && dist < 11) {
        c.mesh.position.lerp(playerCenter, dt * 8);
      }
      if (dist < 1.35) {
        c.collected = true;
        c.mesh.visible = false;
        this.coinsCollected += 1;
        this.score += 50;
        this.sound.playCoin();
        this.particles.burst(c.mesh.position, 0xffd166, 8, 4, 0.7);
      }
    }

    // Stars
    for (const s of this.worldState.stars) {
      if (s.collected) continue;
      s.mesh.rotation.y += dt * 2.4;
      s.mesh.position.y = s.baseY + Math.sin(t * 2.5 + s.mesh.position.z) * 0.25;

      const dist = s.mesh.position.distanceTo(playerCenter);
      if (magnetOn && dist < 10) {
        s.mesh.position.lerp(playerCenter, dt * 6);
      }
      if (dist < 1.65) {
        s.collected = true;
        s.mesh.visible = false;
        this.starsCollected += 1;
        this.score += 300;
        this.sound.playStar();
        this.particles.burst(s.mesh.position, 0xffe600, 22, 7, 1.1, true);
        this.voice.speak(this.starsCollected === 1 ? DIALOGUE.common.star_1 : DIALOGUE.common.star_2, { cooldownMs: 4000 });
      }
    }

    // Keys (Level 9)
    for (const k of this.worldState.keys) {
      if (k.collected) continue;
      k.mesh.rotation.y += dt * 2.5;
      k.mesh.position.y = k.baseY + Math.sin(t * 3) * 0.2;
      if (k.mesh.position.distanceTo(playerCenter) < 1.65) {
        k.collected = true;
        k.mesh.visible = false;
        this.keysCollected += 1;
        this.score += 400;
        this.sound.playKey();
        this.particles.burst(k.mesh.position, 0xffd700, 20, 6, 1.0);
        if (this.keysCollected >= (this.currentLevel.keysRequired || 0)) {
          this._unlockPortal();
        } else {
          this.voice.speak(DIALOGUE.common.key_found, { cooldownMs: 2500 });
        }
      }
    }

    // Puzzle Switches (L12, L14, L16)
    for (const sw of this.worldState.switches) {
      if (!sw.activated) {
        sw.orb.rotation.y += dt * 3;
        if (sw.mesh.position.distanceTo(this.pos) < 1.85) {
          sw.activated = true;
          sw.padMat.color.setHex(0x06d6a0);
          sw.padMat.emissive.setHex(0x06d6a0);
          sw.orb.visible = false;
          this.switchesActivated += 1;
          this.score += 350;
          this.sound.playUnlock();
          this.particles.burst(sw.mesh.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 0x06d6a0, 20, 6, 1.0);
          if (this.switchesActivated >= (this.currentLevel.switchesRequired || 0)) {
            this._unlockPortal();
          }
        }
      }
    }
  }

  _unlockPortal() {
    if (!this.worldState.portalLocked) return;
    this.worldState.portalLocked = false;
    this.worldState.portal.group.visible = true;
    this.worldState.portal.setLocked(false);
    this.sound.playPortal();
    this.voice.speak(
      this.currentLevel.switchesRequired ? DIALOGUE.common.puzzle_solved : DIALOGUE.common.portal_open,
      { interrupt: false }
    );
  }

  _updateEnemies(dt) {
    const t = this.levelTimer;
    const playerCenter = new THREE.Vector3(this.pos.x, this.pos.y + 0.85, this.pos.z);

    for (const e of this.worldState.enemies) {
      if (e.dead) continue;
      const def = e.def;

      if (def.type === 'fallingRock') {
        e.mesh.position.y -= def.speed * dt;
        e.mesh.rotation.x += dt * 3;
        e.mesh.rotation.z += dt * 2;
        if (e.mesh.position.y < -3) {
          e.mesh.position.y = def.y;
          e.mesh.position.x = e.baseX + Math.sin(t * 2 + e.phase) * def.patrolRange;
        }
      } else if (def.type === 'laser') {
        // Sweeping or pulsing laser beam
        e.mesh.position.y = e.baseY + Math.sin(t * def.speed + e.phase) * 1.15;
      } else {
        e.mesh.position.x = e.baseX + Math.sin(t * (def.speed * 0.7) + e.phase) * def.patrolRange;
        if (def.type === 'jellyfish' || def.type === 'fireDragon' || def.type === 'skyBird') {
          e.mesh.position.y = e.baseY + Math.cos(t * 2.4 + e.phase) * 0.55;
        }
      }

      const dist = e.mesh.position.distanceTo(playerCenter);
      if (!e.warned && dist < 10) {
        e.warned = true;
        this.sound.playEnemyAlert();
        this.voice.speak(DIALOGUE.common.enemy_warn, { cooldownMs: 8000 });
      }

      const hitRadius = def.type === 'laser' ? 1.15 : 1.15;
      const inLaserBox = def.type === 'laser'
        && Math.abs(playerCenter.z - e.mesh.position.z) < 0.75
        && Math.abs(playerCenter.y - e.mesh.position.y) < 0.65
        && Math.abs(playerCenter.x - e.mesh.position.x) < 2.6;

      if (inLaserBox || (def.type !== 'laser' && dist < hitRadius)) {
        // Stomp check for normal monsters (not falling rocks, lasers, hoverCars, traps)
        const canStomp = !['fallingRock', 'laser', 'hoverCar', 'candyTrap', 'asteroid'].includes(def.type);
        if (canStomp && (this.vel.y < -1.5 || this.powerActive.dash > 0) && this.pos.y > e.mesh.position.y + 0.15) {
          e.dead = true;
          e.mesh.visible = false;
          this.vel.y = 11.5;
          this.score += 200;
          this.sound.playExplosion();
          this.particles.burst(e.mesh.position, 0xffbe0b, 18, 6, 1.0, true);
        } else {
          this._damagePlayer(1, false);
        }
      }
    }
  }

  _updateBoss(dt) {
    const boss = this.worldState.boss;
    if (boss.defeated) return;

    boss.phaseTime += dt;
    if (boss.hitCooldown > 0) boss.hitCooldown -= dt;

    // Boss movement patrol
    const arenaCenterZ = boss.def.pos.z;
    boss.mesh.position.x = Math.sin(boss.phaseTime * 1.1) * 6.5;
    boss.mesh.position.z = arenaCenterZ + Math.cos(boss.phaseTime * 0.8) * 3.5;
    boss.mesh.position.y = boss.def.pos.y + Math.sin(boss.phaseTime * 2.2) * 0.4;
    boss.mesh.lookAt(this.pos.x, boss.mesh.position.y, this.pos.z);

    // Boss attacks (expanding shockwave/orb projectiles toward Ghost)
    boss.attackTimer -= dt;
    if (boss.attackTimer <= 0 && this.pos.z < arenaCenterZ + 14) {
      boss.attackTimer = boss.def.type === 'overlord' ? 2.1 : 2.6;
      this.sound.playBossRoar();
      this.triggerScreenShake(0.28, 0.25);

      const dir = new THREE.Vector3().subVectors(this.pos, boss.mesh.position);
      dir.y = 0;
      if (dir.lengthSq() > 0.01) dir.normalize();
      else dir.set(0, 0, 1);

      const projMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.6, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xff007f })
      );
      projMesh.position.set(boss.mesh.position.x, boss.mesh.position.y + 0.8, boss.mesh.position.z);
      this.worldBuilder.group.add(projMesh);
      this.worldState.bossHazards.push({ mesh: projMesh, vel: dir.multiplyScalar(9.5), life: 3.5 });
    }

    // Spawn collectible Power Attack Orbs in the arena
    boss.orbSpawnTimer -= dt;
    if (boss.orbSpawnTimer <= 0 && this.worldState.bossOrbs.length < 2 && this.pos.z < arenaCenterZ + 15) {
      boss.orbSpawnTimer = 3.2;
      const orbMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.65, 0),
        new THREE.MeshStandardMaterial({ color: 0x00f5d4, emissive: 0x00f5d4, emissiveIntensity: 0.8 })
      );
      const angle = Math.random() * Math.PI * 2;
      orbMesh.position.set(
        Math.cos(angle) * 6.5,
        boss.def.pos.y + 0.6,
        arenaCenterZ + Math.sin(angle) * 5.5
      );
      this.worldBuilder.group.add(orbMesh);
      this.worldState.bossOrbs.push({ mesh: orbMesh });
    }

    // Update boss projectiles
    const pCenter = new THREE.Vector3(this.pos.x, this.pos.y + 0.9, this.pos.z);
    for (let i = this.worldState.bossHazards.length - 1; i >= 0; i--) {
      const h = this.worldState.bossHazards[i];
      h.life -= dt;
      h.mesh.position.addScaledVector(h.vel, dt);
      if (h.mesh.position.distanceTo(pCenter) < 1.25) {
        this._damagePlayer(1, false);
        h.life = 0;
      }
      if (h.life <= 0) {
        this.worldBuilder.group.remove(h.mesh);
        this.worldState.bossHazards.splice(i, 1);
      }
    }

    // Update Power Attack Orbs (grabbing one blasts the Boss!)
    for (let i = this.worldState.bossOrbs.length - 1; i >= 0; i--) {
      const o = this.worldState.bossOrbs[i];
      o.mesh.rotation.y += dt * 4;
      if (o.mesh.position.distanceTo(pCenter) < 1.7) {
        this.worldBuilder.group.remove(o.mesh);
        this.worldState.bossOrbs.splice(i, 1);
        this._damageBoss(1);
      }
    }

    // Direct collision / stomp / Rainbow Dash strike on Boss
    const distToBoss = boss.mesh.position.distanceTo(pCenter);
    if (distToBoss < 2.6) {
      if ((this.vel.y < -1.0 && this.pos.y > boss.mesh.position.y + 1.8) || this.powerActive.dash > 0) {
        this.vel.y = 14;
        this._damageBoss(1);
      } else {
        this._damagePlayer(1, false);
      }
    }
  }

  _damageBoss(dmg) {
    const boss = this.worldState.boss;
    if (!boss || boss.defeated || boss.hitCooldown > 0) return;

    boss.hp = Math.max(0, boss.hp - dmg);
    boss.hitCooldown = 0.75;
    this.score += 500;
    this.sound.playExplosion();
    this.triggerScreenShake(0.35, 0.35);
    this.particles.burst(boss.mesh.position.clone().add(new THREE.Vector3(0, 1.5, 0)), 0xffbe0b, 28, 10, 1.3, true);

    this.onBossUpdate({
      name: boss.def.name,
      hp: boss.hp,
      maxHp: boss.maxHp
    });

    if (boss.hp <= 0) {
      boss.defeated = true;
      boss.mesh.visible = false;
      this.particles.firework(boss.mesh.position.clone().add(new THREE.Vector3(0, 2, 0)));
      this.sound.playVictory();
      // Clean hazards
      for (const h of this.worldState.bossHazards) this.worldBuilder.group.remove(h.mesh);
      for (const o of this.worldState.bossOrbs) this.worldBuilder.group.remove(o.mesh);
      this.worldState.bossHazards = [];
      this.worldState.bossOrbs = [];
      this._unlockPortal();
    }
  }

  _damagePlayer(amount, fellOff) {
    if (this.invulnTimer > 0 && !fellOff) return;
    if (this.powerActive.shield > 0 && !fellOff) {
      this.powerActive.shield = 0;
      this.invulnTimer = 1.0;
      this.sound.playIce();
      this.particles.burst(this.pos.clone().add(new THREE.Vector3(0, 1, 0)), 0x00f5d4, 18, 7, 1.1);
      return;
    }

    this.hp = Math.max(0, this.hp - amount);
    this.invulnTimer = 1.5;
    this.hero.triggerHitFlash();
    this.sound.playHit();
    this.triggerScreenShake(0.25, 0.25);

    if (this.hp <= 0) {
      this.mode = 'defeat_seq';
      this.seqTimer = 1.6;
      this.hero.setState('defeat');
      this.sound.stopMusic();
      this.sound.playGameOver();
      this.voice.speak(DIALOGUE.common.game_over, { interrupt: true });
      this._emitHud();
      return;
    }

    this.voice.speak(DIALOGUE.common.hit_ouch, { cooldownMs: 5000 });
    if (fellOff) {
      this.pos.copy(this.respawnPos);
      this.vel.set(0, 0, 0);
    } else {
      this.vel.y = 8.5;
      this.vel.z += 5.5;
    }
    this._emitHud();
  }

  _updatePortal(dt) {
    const portal = this.worldState.portal;
    if (!portal) return;
    portal.group.rotation.y += dt * (this.worldState.portalLocked ? 0.4 : 2.2);

    if (!this.worldState.portalLocked && !this.portalTriggered) {
      const dist = portal.group.position.distanceTo(new THREE.Vector3(this.pos.x, this.pos.y + 0.9, this.pos.z));
      if (dist < 2.2) {
        this.portalTriggered = true;
        this.mode = 'victory_seq';
        this.seqTimer = this.currentLevel.id === 20 ? 4.2 : 2.5;
        this.hero.setState('victory');
        this.sound.playPortal();
        this.sound.playVictory();
        this.particles.firework(portal.group.position.clone().add(new THREE.Vector3(0, 2, 0)));

        if (this.currentLevel.id === 20) {
          this.voice.speak(DIALOGUE.common.victory_final, { interrupt: true });
        } else {
          const doneVoice = DIALOGUE.levels[this.currentLevel.id]?.complete || DIALOGUE.common.level_complete;
          this.voice.speak(doneVoice, { interrupt: true });
        }
      }
    }
  }

  _updateVictorySequence(dt) {
    this.seqTimer -= dt;
    this.hero.setState('victory');
    this.hero.update(dt, 0.2);
    this.particles.update(dt, this.pos);

    if (Math.random() < (this.currentLevel.id === 20 ? 0.16 : 0.08)) {
      this.particles.firework(new THREE.Vector3(
        this.pos.x + (Math.random() - 0.5) * 14,
        this.pos.y + 3 + Math.random() * 5,
        this.pos.z + (Math.random() - 0.5) * 10
      ));
    }

    // Cinematic orbit camera around Ghost's victory dance!
    const angle = performance.now() * 0.0018;
    const targetCam = new THREE.Vector3(
      this.pos.x + Math.sin(angle) * 5.8,
      this.pos.y + 2.8,
      this.pos.z + Math.cos(angle) * 5.8
    );
    this.camera.position.lerp(targetCam, dt * 4);
    this.camera.lookAt(this.pos.x, this.pos.y + 1.1, this.pos.z);

    if (this.seqTimer <= 0) {
      this.mode = 'paused';
      const timeBonus = Math.max(0, Math.floor((120 - this.levelTimer) * 8));
      const finalScore = this.score + timeBonus + this.hp * 100;
      const earnedStars = Math.max(1, Math.min(3, this.starsCollected || 1));

      this.save.recordLevelComplete(
        this.currentLevel.id,
        earnedStars,
        finalScore,
        this.coinsCollected,
        this.currentLevel.unlockPower
      );

      this.onLevelComplete({
        level: this.currentLevel,
        stars: earnedStars,
        score: finalScore,
        coins: this.coinsCollected,
        isFinale: this.currentLevel.id === 20
      });
    }
  }

  _updateDefeatSequence(dt) {
    this.seqTimer -= dt;
    this.hero.setState('defeat');
    this.hero.update(dt, 0);
    this.particles.update(dt, this.pos);
    this.camera.lookAt(this.pos.x, this.pos.y + 0.6, this.pos.z);

    if (this.seqTimer <= 0) {
      this.mode = 'paused';
      this.onGameOver(this.currentLevel);
    }
  }

  triggerScreenShake(duration, intensity) {
    this.shakeTimer = Math.max(this.shakeTimer, duration);
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
  }

  _updateCamera(dt) {
    const camOffset = new THREE.Vector3(0, 5.2, 10.5);
    if (this.introPanTimer > 0) {
      camOffset.set(Math.sin(this.introPanTimer * 2.5) * 6, 6.8, 12);
    }
    const desired = this.pos.clone().add(camOffset);
    this.camera.position.lerp(desired, Math.min(1, dt * 6.5));

    if (this.shakeTimer > 0) {
      this.camera.position.x += (Math.random() - 0.5) * this.shakeIntensity;
      this.camera.position.y += (Math.random() - 0.5) * this.shakeIntensity;
    }

    const lookTarget = new THREE.Vector3(this.pos.x, this.pos.y + 1.25, this.pos.z - 2.5);
    this.camera.lookAt(lookTarget);
  }
}

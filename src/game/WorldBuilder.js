import * as THREE from 'three';

const RAINBOW_HEX = [0xff4b6e, 0xff9f1c, 0xffeb3b, 0x2ec4b6, 0x3a86ff, 0x9b5de5];

export class WorldBuilder {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.scene.add(this.group);
  }

  clear() {
    while (this.group.children.length > 0) {
      const child = this.group.children[0];
      this.group.remove(child);
    }
  }

  build(level) {
    this.clear();

    const state = {
      platforms: [],
      coins: [],
      stars: [],
      keys: [],
      switches: [],
      enemies: [],
      checkpoints: [],
      boss: null,
      bossOrbs: [],
      bossHazards: [],
      portal: null,
      portalLocked: Boolean(level.keysRequired || level.switchesRequired || level.boss),
      rainbowSkyArch: null,
      ambientMeshes: [],
      hazardFloor: null
    };

    // 1. Sky Dome Shader
    const skyGeo = new THREE.SphereGeometry(220, 24, 16);
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(level.skyTop) },
        bottomColor: { value: new THREE.Color(level.skyBottom) }
      },
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPosition = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition).y * 0.5 + 0.5;
          gl_FragColor = vec4(mix(bottomColor, topColor, pow(h, 0.75)), 1.0);
        }
      `
    });
    this.group.add(new THREE.Mesh(skyGeo, skyMat));

    // Fog & Lights
    this.scene.fog = new THREE.FogExp2(level.fogColor, level.fogDensity);
    const hemi = new THREE.HemisphereLight(level.ambientColor, level.skyTop, 1.05);
    const dir = new THREE.DirectionalLight(level.sunColor, 1.35);
    dir.position.set(18, 32, 16);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.near = 1;
    dir.shadow.camera.far = 140;
    const d = 45;
    dir.shadow.camera.left = -d;
    dir.shadow.camera.right = d;
    dir.shadow.camera.top = d;
    dir.shadow.camera.bottom = -d;
    this.group.add(hemi, dir);

    // Optional Lava / Water / Void Floor visual
    if (level.hazardFloorY !== undefined) {
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(240, 240),
        new THREE.MeshBasicMaterial({
          color: level.hazardFloorColor || '#ff4500',
          transparent: true,
          opacity: 0.85
        })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, level.hazardFloorY, -28);
      this.group.add(floor);
      state.hazardFloor = floor;
    } else if (level.theme === 'island' || level.theme === 'underwater' || level.theme === 'falls') {
      const sea = new THREE.Mesh(
        new THREE.PlaneGeometry(260, 260),
        new THREE.MeshStandardMaterial({
          color: level.theme === 'island' ? 0x00b4d8 : 0x0077b6,
          transparent: true,
          opacity: 0.55,
          roughness: 0.2
        })
      );
      sea.rotation.x = -Math.PI / 2;
      sea.position.set(0, -3.5, -28);
      this.group.add(sea);
    }

    // 2. Build Platforms
    for (const p of level.platforms) {
      const mesh = this._createPlatformMesh(p, level.theme);
      mesh.position.set(p.x, p.y, p.z);
      mesh.receiveShadow = true;
      this.group.add(mesh);

      state.platforms.push({
        def: p,
        mesh,
        baseX: p.x,
        baseY: p.y,
        baseZ: p.z,
        x: p.x,
        y: p.y,
        z: p.z,
        w: p.w,
        h: p.h,
        d: p.d,
        dx: 0,
        dy: 0,
        dz: 0,
        active: true
      });

      if (p.checkpoint) {
        const cp = this._createCheckpointMesh();
        cp.position.set(p.x - p.w * 0.35, p.y + p.h * 0.5, p.z);
        this.group.add(cp);
        state.checkpoints.push({
          mesh: cp,
          pos: new THREE.Vector3(p.x, p.y + p.h * 0.5 + 0.5, p.z),
          reached: false
        });
      }
    }

    // 3. Build Coins
    const coinGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.14, 16);
    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xffd166,
      emissive: 0xff9f1c,
      emissiveIntensity: 0.35,
      metalness: 0.7,
      roughness: 0.2
    });
    for (const c of level.coins || []) {
      const mesh = new THREE.Mesh(coinGeo, coinMat);
      mesh.rotation.z = Math.PI / 2;
      mesh.position.set(c.x, c.y, c.z);
      this.group.add(mesh);
      state.coins.push({ mesh, baseY: c.y, collected: false });
    }

    // 4. Build Stars (3 Big Stars)
    for (const s of level.stars || []) {
      const mesh = this._createStarMesh();
      mesh.position.set(s.x, s.y, s.z);
      this.group.add(mesh);
      state.stars.push({ mesh, baseY: s.y, collected: false });
    }

    // 5. Build Keys (Level 9 Treasure Island)
    for (const k of level.keys || []) {
      const mesh = this._createKeyMesh(k.color || '#ffd700');
      mesh.position.set(k.x, k.y, k.z);
      this.group.add(mesh);
      state.keys.push({ mesh, baseY: k.y, collected: false });
    }

    // 6. Build Puzzle Switches (L12 Desert, L14 Crystal Cave, L16 Mirror World)
    for (const sw of level.switches || []) {
      const swObj = this._createSwitchMesh(sw.color || '#00f5d4');
      swObj.group.position.set(sw.x, sw.y, sw.z);
      this.group.add(swObj.group);
      state.switches.push({
        mesh: swObj.group,
        orb: swObj.orb,
        padMat: swObj.padMat,
        activated: false
      });
    }

    // 7. Build Enemies
    for (const e of level.enemies || []) {
      const mesh = this._createEnemyMesh(e);
      mesh.position.set(e.x, e.y, e.z);
      this.group.add(mesh);
      state.enemies.push({
        def: e,
        mesh,
        baseX: e.x,
        baseY: e.y,
        baseZ: e.z,
        phase: Math.random() * Math.PI * 2,
        warned: false
      });
    }

    // 8. Build Boss (Levels 15, 19, 20)
    if (level.boss) {
      const bossObj = this._createBossMesh(level.boss);
      bossObj.group.position.set(level.boss.pos.x, level.boss.pos.y, level.boss.pos.z);
      this.group.add(bossObj.group);
      state.boss = {
        def: level.boss,
        mesh: bossObj.group,
        bodyMat: bossObj.bodyMat,
        hp: level.boss.hp,
        maxHp: level.boss.hp,
        defeated: false,
        hitCooldown: 0,
        attackTimer: 2.2,
        phaseTime: 0,
        orbSpawnTimer: 1.5
      };
    }

    // 9. Build Portal (or Final Rainbow Crystal in Level 20!)
    const isFinal = level.id === 20;
    const portal = this._createPortalMesh(isFinal);
    portal.group.position.set(level.portalPos.x, level.portalPos.y, level.portalPos.z);
    if (state.portalLocked) {
      portal.group.visible = !level.boss; // Hidden until boss falls, or dimmed until keys/switches done
      portal.setLocked(true);
    }
    this.group.add(portal.group);
    state.portal = portal;

    // 10. Decorate Scenery Props unique to this world theme
    this._decorateTheme(level, state);

    return state;
  }

  _createPlatformMesh(p, theme) {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: p.color,
      roughness: p.type === 'ice' || p.type === 'mirror' || p.type === 'crystal' ? 0.15 : 0.6,
      metalness: p.type === 'mirror' || p.type === 'neon' ? 0.45 : 0.08
    });

    const box = new THREE.Mesh(new THREE.BoxGeometry(p.w, p.h, p.d), mat);
    box.castShadow = true;
    box.receiveShadow = true;
    group.add(box);

    // Extra stylish trim depending on platform type
    if (p.type === 'cloud') {
      const puffMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 });
      for (let i = 0; i < 4; i++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(p.h * 0.7, 10, 10), puffMat);
        const angle = (i / 4) * Math.PI * 2;
        puff.position.set(Math.cos(angle) * (p.w * 0.36), 0.1, Math.sin(angle) * (p.d * 0.36));
        group.add(puff);
      }
    } else if (p.type === 'rainbow') {
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(p.w + 0.14, 0.22, p.d + 0.14),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 })
      );
      trim.position.y = p.h * 0.42;
      group.add(trim);
    } else if (p.type === 'bounce') {
      // Giant spotted mushroom cap or rainbow trampoline pad!
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(p.w * 0.46, p.w * 0.5, 0.45, 18),
        new THREE.MeshStandardMaterial({ color: p.color, emissive: p.color, emissiveIntensity: 0.35 })
      );
      cap.position.y = p.h * 0.55;
      group.add(cap);
      const spotMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      for (let i = 0; i < 4; i++) {
        const spot = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), spotMat);
        const a = (i / 4) * Math.PI * 2;
        spot.position.set(Math.cos(a) * p.w * 0.25, p.h * 0.72, Math.sin(a) * p.d * 0.25);
        spot.scale.y = 0.4;
        group.add(spot);
      }
    } else if (p.type === 'neon' || p.type === 'arena') {
      const edge = new THREE.Mesh(
        new THREE.BoxGeometry(p.w + 0.12, 0.18, p.d + 0.12),
        new THREE.MeshBasicMaterial({ color: theme === 'dragon' ? 0xff5400 : 0x00f5d4 })
      );
      edge.position.y = p.h * 0.46;
      group.add(edge);
    } else if (p.type === 'disappear') {
      mat.transparent = true;
      mat.opacity = 0.9;
      const border = new THREE.Mesh(
        new THREE.BoxGeometry(p.w + 0.1, 0.15, p.d + 0.1),
        new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true })
      );
      border.position.y = p.h * 0.45;
      group.add(border);
    }

    return group;
  }

  _createStarMesh() {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffe600,
      emissive: 0xffaa00,
      emissiveIntensity: 0.6,
      metalness: 0.5,
      roughness: 0.2
    });
    const oct1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), mat);
    const oct2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.62, 0), mat);
    oct2.rotation.y = Math.PI / 4;
    oct2.rotation.z = Math.PI / 4;
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.85, 0.05, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: 0.7 })
    );
    group.add(oct1, oct2, halo);
    return group;
  }

  _createKeyMesh(color) {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color,
      emissive: 0xff9f1c,
      emissiveIntensity: 0.55,
      metalness: 0.8,
      roughness: 0.2
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.08, 8, 16), mat);
    ring.position.y = 0.42;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.72, 10), mat);
    const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.08), mat);
    tooth.position.set(0.14, -0.25, 0);
    group.add(ring, shaft, tooth);
    return group;
  }

  _createSwitchMesh(color) {
    const group = new THREE.Group();
    const padMat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: 0.4
    });
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.1, 0.25, 16), padMat);
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.45, 0),
      new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.7 })
    );
    orb.position.y = 0.85;
    group.add(pad, orb);
    return { group, orb, padMat };
  }

  _createCheckpointMesh() {
    const group = new THREE.Group();
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.07, 2.2, 8),
      new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    pole.position.y = 1.1;
    const flag = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.55, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xffbe0b, emissive: 0xff9f1c, emissiveIntensity: 0.4 })
    );
    flag.position.set(0.45, 1.85, 0);
    group.add(pole, flag);
    return group;
  }

  _createEnemyMesh(e) {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: e.color || '#ff4b6e',
      roughness: 0.35,
      emissive: e.color || '#ff4b6e',
      emissiveIntensity: 0.2
    });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x111111 });

    if (e.type === 'laser') {
      const emitterL = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.6, 10), mat);
      emitterL.position.x = -2.4;
      const emitterR = emitterL.clone();
      emitterR.position.x = 2.4;
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.14, 4.8, 10),
        new THREE.MeshBasicMaterial({ color: 0xff007f })
      );
      beam.rotation.z = Math.PI / 2;
      group.add(emitterL, emitterR, beam);
      return group;
    }

    if (e.type === 'hoverCar') {
      const car = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.7, 1.2), mat);
      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(0.55, 12, 10),
        new THREE.MeshBasicMaterial({ color: 0x00f5d4, transparent: true, opacity: 0.7 })
      );
      dome.position.y = 0.4;
      group.add(car, dome);
      return group;
    }

    if (e.type === 'fallingRock' || e.type === 'asteroid') {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.78, 0), mat);
      group.add(rock);
      return group;
    }

    // Cute cartoon monster body (slime/jellyfish/golem/crab/dragon/shadow)
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.65, 16, 14), mat);
    body.scale.set(1.05, 0.9, 1.05);
    group.add(body);

    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), eyeMat);
      eye.position.set(side * 0.24, 0.18, 0.52);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), pupilMat);
      pupil.position.set(side * 0.24, 0.18, 0.64);
      group.add(eye, pupil);
    }

    if (e.type === 'fireDragon' || e.type === 'skyBird') {
      const wingGeo = new THREE.BoxGeometry(0.95, 0.12, 0.45);
      const wL = new THREE.Mesh(wingGeo, mat);
      wL.position.set(-0.9, 0.2, 0);
      const wR = new THREE.Mesh(wingGeo, mat);
      wR.position.set(0.9, 0.2, 0);
      group.add(wL, wR);
    } else if (e.type === 'candyTrap' || e.type === 'puffer') {
      for (let i = 0; i < 6; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.45, 6), eyeMat);
        const a = (i / 6) * Math.PI * 2;
        spike.position.set(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72);
        spike.rotation.z = -Math.cos(a) * 1.4;
        spike.rotation.x = Math.sin(a) * 1.4;
        group.add(spike);
      }
    }

    return group;
  }

  _createBossMesh(bossDef) {
    const group = new THREE.Group();
    const color = bossDef.type === 'dragon' ? 0xff4500 : bossDef.type === 'cosmic' ? 0x7209b7 : 0x240046;
    const accent = bossDef.type === 'dragon' ? 0xffbe0b : 0xff007f;

    const bodyMat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.3,
      emissive: accent,
      emissiveIntensity: 0.28
    });

    const torso = new THREE.Mesh(new THREE.DodecahedronGeometry(1.9, 1), bodyMat);
    torso.position.y = 2.0;
    group.add(torso);

    // Horns / Crown
    const hornMat = new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.5 });
    for (const s of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.35, 1.3, 8), hornMat);
      horn.position.set(s * 1.1, 3.6, 0);
      horn.rotation.z = s * -0.4;
      group.add(horn);
    }

    // Glowing menacing eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffe600 });
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), eyeMat);
      eye.position.set(s * 0.65, 2.35, 1.55);
      group.add(eye);
    }

    // Floating energy ring around Boss
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.6, 0.12, 8, 32),
      new THREE.MeshBasicMaterial({ color: accent })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.8;
    group.add(ring);

    return { group, bodyMat };
  }

  _createPortalMesh(isCrystalFinale) {
    const group = new THREE.Group();
    const ringMats = [];

    if (isCrystalFinale) {
      // The Legendary Rainbow Crystal!
      const crystalMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xff66d9,
        emissiveIntensity: 0.75,
        metalness: 0.3,
        roughness: 0.1
      });
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(1.4, 0), crystalMat);
      crystal.scale.set(0.85, 1.5, 0.85);
      crystal.position.y = 1.8;
      group.add(crystal);
      ringMats.push(crystalMat);

      RAINBOW_HEX.forEach((c, idx) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(1.7 + idx * 0.18, 0.06, 8, 32),
          new THREE.MeshBasicMaterial({ color: c })
        );
        ring.position.y = 1.8;
        ring.rotation.x = idx * 0.4;
        group.add(ring);
        ringMats.push(ring.material);
      });
    } else {
      RAINBOW_HEX.slice(0, 4).forEach((c, idx) => {
        const mat = new THREE.MeshBasicMaterial({ color: c });
        const torus = new THREE.Mesh(new THREE.TorusGeometry(1.5 - idx * 0.22, 0.1, 10, 32), mat);
        torus.position.y = 1.6;
        group.add(torus);
        ringMats.push(mat);
      });
      const coreMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.55,
        side: THREE.DoubleSide
      });
      const core = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), coreMat);
      core.position.y = 1.6;
      group.add(core);
      ringMats.push(coreMat);
    }

    const setLocked = (locked) => {
      ringMats.forEach((m) => {
        m.transparent = true;
        m.opacity = locked ? 0.22 : 0.95;
      });
    };

    return { group, setLocked };
  }

  _decorateTheme(level, state) {
    const theme = level.theme;

    // Distant Rainbow Arc for rainbow-themed worlds
    if (theme === 'cloud' || theme === 'falls' || theme === 'ultimategalaxy') {
      const archGroup = new THREE.Group();
      archGroup.position.set(0, -4, -75);
      RAINBOW_HEX.forEach((hex, idx) => {
        const arc = new THREE.Mesh(
          new THREE.TorusGeometry(28 - idx * 1.1, 0.55, 8, 48, Math.PI),
          new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.72 })
        );
        archGroup.add(arc);
      });
      this.group.add(archGroup);
      state.rainbowSkyArch = archGroup;
    }

    // Add 14 scenic props flanking the level corridor
    for (let i = 0; i < 14; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const px = side * (11 + (i % 3) * 4);
      const pz = -i * 4.6;
      const py = -1 + (i % 4) * 1.2;
      let prop = null;

      if (theme === 'candy') {
        prop = new THREE.Group();
        const stick = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.18, 5, 8),
          new THREE.MeshStandardMaterial({ color: 0xffffff })
        );
        const candy = new THREE.Mesh(
          new THREE.SphereGeometry(1.2, 12, 12),
          new THREE.MeshStandardMaterial({ color: RAINBOW_HEX[i % RAINBOW_HEX.length] })
        );
        candy.position.y = 2.8;
        candy.scale.z = 0.4;
        prop.add(stick, candy);
      } else if (theme === 'neon') {
        const h = 10 + (i % 4) * 5;
        prop = new THREE.Mesh(
          new THREE.BoxGeometry(3.2, h, 3.2),
          new THREE.MeshStandardMaterial({
            color: 0x10002b,
            emissive: i % 2 === 0 ? 0x00f5d4 : 0xff007f,
            emissiveIntensity: 0.25
          })
        );
      } else if (theme === 'desert') {
        prop = new THREE.Mesh(
          new THREE.ConeGeometry(4.5, 7, 4),
          new THREE.MeshStandardMaterial({ color: 0xe9c46a, roughness: 0.9 })
        );
      } else if (theme === 'mushroom') {
        prop = new THREE.Group();
        const stem = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.65, 3.5, 10),
          new THREE.MeshStandardMaterial({ color: 0xfff1e6 })
        );
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(1.7, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55),
          new THREE.MeshStandardMaterial({ color: RAINBOW_HEX[i % RAINBOW_HEX.length] })
        );
        cap.position.y = 1.6;
        prop.add(stem, cap);
      } else if (theme === 'crystal' || theme === 'frozen') {
        prop = new THREE.Mesh(
          new THREE.OctahedronGeometry(1.8 + (i % 3) * 0.6, 0),
          new THREE.MeshStandardMaterial({
            color: theme === 'frozen' ? 0x90e0ef : RAINBOW_HEX[i % RAINBOW_HEX.length],
            emissive: theme === 'frozen' ? 0x00b4d8 : 0x4cc9f0,
            emissiveIntensity: 0.35
          })
        );
        prop.scale.y = 2.2;
      } else if (theme === 'space' || theme === 'cosmicboss' || theme === 'ultimategalaxy') {
        prop = new THREE.Group();
        const planet = new THREE.Mesh(
          new THREE.SphereGeometry(1.5 + (i % 3) * 0.6, 14, 14),
          new THREE.MeshStandardMaterial({ color: RAINBOW_HEX[i % RAINBOW_HEX.length] })
        );
        prop.add(planet);
        if (i % 2 === 0) {
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(2.6, 0.16, 6, 24),
            new THREE.MeshBasicMaterial({ color: 0xffe5ec })
          );
          ring.rotation.x = 1.1;
          prop.add(ring);
        }
      } else if (theme === 'jungle' || theme === 'island' || theme === 'haunted') {
        prop = new THREE.Group();
        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.3, 0.45, 4.5, 8),
          new THREE.MeshStandardMaterial({ color: theme === 'haunted' ? 0x2b193d : 0x6c462b })
        );
        const top = new THREE.Mesh(
          new THREE.ConeGeometry(1.8, 3, 7),
          new THREE.MeshStandardMaterial({ color: theme === 'haunted' ? 0x5a189a : 0x2d6a4f })
        );
        top.position.y = 2.6;
        prop.add(trunk, top);
      } else {
        // Fluffy decorative spheres / pillars for clouds, lava, skycastle, mirror, shadow
        prop = new THREE.Mesh(
          theme === 'skycastle' || theme === 'shadow'
            ? new THREE.CylinderGeometry(1.1, 1.3, 8, 8)
            : new THREE.DodecahedronGeometry(1.8, 1),
          new THREE.MeshStandardMaterial({
            color: level.accentColor,
            roughness: 0.6,
            transparent: true,
            opacity: 0.75
          })
        );
      }

      if (prop) {
        prop.position.set(px, py, pz);
        this.group.add(prop);
        state.ambientMeshes.push(prop);
      }
    }
  }
}

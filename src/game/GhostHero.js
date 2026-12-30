import * as THREE from 'three';

export class GhostHero {
  constructor() {
    this.root = new THREE.Group();
    this.visual = new THREE.Group();
    this.root.add(this.visual);

    this.state = 'idle';
    this.time = 0;
    this.doubleJumpSpin = 0;
    this.hitFlashTimer = 0;

    this._buildModel();
    this._buildPowerAuras();
  }

  _buildModel() {
    const ghostMat = new THREE.MeshStandardMaterial({
      color: 0xf8f8ff,
      roughness: 0.42,
      metalness: 0.04,
      emissive: 0x20183a,
      emissiveIntensity: 0.12
    });
    this.ghostMat = ghostMat;

    // 1. Head Dome
    const headGeo = new THREE.SphereGeometry(0.56, 28, 24);
    headGeo.scale(1, 1.06, 0.96);
    const head = new THREE.Mesh(headGeo, ghostMat);
    head.position.set(0, 1.48, 0);
    head.castShadow = true;
    this.visual.add(head);

    // Cute curved back-head tuft (signature silhouette from reference image)
    const tuftGeo = new THREE.ConeGeometry(0.18, 0.44, 14);
    const tuft = new THREE.Mesh(tuftGeo, ghostMat);
    tuft.position.set(0, 1.84, -0.42);
    tuft.rotation.x = -1.15;
    tuft.rotation.z = 0.15;
    this.visual.add(tuft);

    // 2. Soft Flowing Pleated Ghost Costume (skirt/robe)
    // Open cylinder with custom wavy pleats whose bottom vertices animate in real time
    const radialSegs = 48;
    const heightSegs = 12;
    const robeGeo = new THREE.CylinderGeometry(0.52, 0.92, 1.28, radialSegs, heightSegs, true);
    const posAttr = robeGeo.attributes.position;
    this.robeBasePositions = new Float32Array(posAttr.array.length);

    for (let i = 0; i < posAttr.count; i++) {
      let x = posAttr.getX(i);
      let y = posAttr.getY(i);
      let z = posAttr.getZ(i);
      const t = (0.64 - y) / 1.28; // 0 at top, 1 at bottom hem
      const angle = Math.atan2(z, x);
      // 9 soft organic pleats expanding toward the hem
      const pleat = Math.sin(angle * 9) * 0.09 * Math.pow(t, 1.3);
      const flare = 1 + pleat + Math.sin(angle * 3 + 0.5) * 0.035 * t;
      x *= flare;
      z *= flare;
      // Gentle scalloped hem
      y += Math.cos(angle * 9) * 0.035 * Math.pow(t, 2);
      posAttr.setXYZ(i, x, y, z);
    }
    robeGeo.computeVertexNormals();
    this.robeBasePositions.set(posAttr.array);
    this.robeGeo = robeGeo;

    const robeMat = new THREE.MeshStandardMaterial({
      color: 0xfafaff,
      roughness: 0.46,
      metalness: 0.03,
      side: THREE.DoubleSide,
      emissive: 0x261e44,
      emissiveIntensity: 0.12
    });
    this.robeMat = robeMat;
    this.robe = new THREE.Mesh(robeGeo, robeMat);
    this.robe.position.set(0, 0.88, 0);
    this.robe.castShadow = true;
    this.visual.add(this.robe);

    // Subtle inner shadow underside so costume has depth
    const innerDisc = new THREE.Mesh(
      new THREE.CircleGeometry(0.76, 24),
      new THREE.MeshBasicMaterial({ color: 0x2a2344, side: THREE.DoubleSide })
    );
    innerDisc.rotation.x = Math.PI / 2;
    innerDisc.position.set(0, 0.32, 0);
    this.visual.add(innerDisc);

    // 3. Expressive Brows (above the sunglasses, matching reference image)
    const browGeo = new THREE.CapsuleGeometry(0.055, 0.16, 4, 8);
    this.leftBrow = new THREE.Mesh(browGeo, ghostMat);
    this.leftBrow.position.set(-0.2, 1.73, 0.49);
    this.leftBrow.rotation.z = Math.PI / 2 - 0.18;
    this.visual.add(this.leftBrow);

    this.rightBrow = new THREE.Mesh(browGeo, ghostMat);
    this.rightBrow.position.set(0.2, 1.73, 0.49);
    this.rightBrow.rotation.z = Math.PI / 2 + 0.18;
    this.visual.add(this.rightBrow);

    // 4. Black Stylish Sunglasses (Wayfarer style with glossy dark lenses)
    this.glassesGroup = new THREE.Group();
    this.glassesGroup.position.set(0, 1.54, 0.51);
    this.visual.add(this.glassesGroup);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x12131a,
      roughness: 0.22,
      metalness: 0.45
    });
    const lensMat = new THREE.MeshStandardMaterial({
      color: 0x06080f,
      roughness: 0.06,
      metalness: 0.85,
      emissive: 0x0c1628,
      emissiveIntensity: 0.35
    });

    // Left & Right lens frames
    for (const side of [-1, 1]) {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.25, 0.07), frameMat);
      frame.position.set(side * 0.23, 0, 0);
      frame.rotation.z = side * -0.05;
      frame.rotation.y = side * 0.12;
      this.glassesGroup.add(frame);

      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.19, 0.08), lensMat);
      lens.position.set(side * 0.23, -0.005, 0.008);
      lens.rotation.z = side * -0.05;
      lens.rotation.y = side * 0.12;
      this.glassesGroup.add(lens);

      // Glossy diagonal glint bar on sunglasses
      const glint = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.16, 0.086),
        new THREE.MeshBasicMaterial({ color: 0x8be9fd, transparent: true, opacity: 0.32 })
      );
      glint.position.set(side * 0.23 - 0.07, 0.01, 0.012);
      glint.rotation.z = 0.45;
      glint.rotation.y = side * 0.12;
      this.glassesGroup.add(glint);

      // Temple arm curving back along head
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.52), frameMat);
      arm.position.set(side * 0.44, 0.05, -0.25);
      this.glassesGroup.add(arm);
    }

    // Sunglasses Bridge
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.065), frameMat);
    bridge.position.set(0, 0.05, 0.01);
    this.glassesGroup.add(bridge);

    // 5. Cute Chubby White Arms
    const armGeo = new THREE.CapsuleGeometry(0.13, 0.36, 8, 12);
    const handGeo = new THREE.SphereGeometry(0.14, 12, 12);

    this.leftArmPivot = new THREE.Group();
    this.leftArmPivot.position.set(-0.52, 1.15, 0.04);
    const lArm = new THREE.Mesh(armGeo, ghostMat);
    lArm.position.set(-0.08, -0.22, 0);
    lArm.rotation.z = -0.35;
    const lHand = new THREE.Mesh(handGeo, ghostMat);
    lHand.position.set(-0.18, -0.44, 0.04);
    this.leftArmPivot.add(lArm, lHand);
    this.visual.add(this.leftArmPivot);

    this.rightArmPivot = new THREE.Group();
    this.rightArmPivot.position.set(0.52, 1.15, 0.04);
    const rArm = new THREE.Mesh(armGeo, ghostMat);
    rArm.position.set(0.08, -0.22, 0);
    rArm.rotation.z = 0.35;
    const rHand = new THREE.Mesh(handGeo, ghostMat);
    rHand.position.set(0.18, -0.44, 0.04);
    this.rightArmPivot.add(rArm, rHand);
    this.visual.add(this.rightArmPivot);

    // 6. Small Feet (striped socks + cute dark sneakers peeking under the robe!)
    const sockMat = new THREE.MeshStandardMaterial({ color: 0x6c758d, roughness: 0.6 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xdbe2ef, roughness: 0.6 });
    const shoeMat = new THREE.MeshStandardMaterial({ color: 0x1e2235, roughness: 0.35 });
    const soleMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });

    const createFoot = (xOffset) => {
      const footPivot = new THREE.Group();
      footPivot.position.set(xOffset, 0.34, 0);

      const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.095, 0.2, 12), sockMat);
      sock.position.y = -0.1;
      footPivot.add(sock);

      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.096, 0.096, 0.045, 12), stripeMat);
      stripe.position.y = -0.06;
      footPivot.add(stripe);

      const shoe = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.16, 8, 12), shoeMat);
      shoe.rotation.x = Math.PI / 2;
      shoe.position.set(0, -0.24, 0.07);
      footPivot.add(shoe);

      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.05, 0.34), soleMat);
      sole.position.set(0, -0.31, 0.07);
      footPivot.add(sole);

      return footPivot;
    };

    this.leftFoot = createFoot(-0.24);
    this.rightFoot = createFoot(0.24);
    this.visual.add(this.leftFoot, this.rightFoot);
  }

  _buildPowerAuras() {
    // Shield Bubble
    this.shieldMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.38, 24, 24),
      new THREE.MeshBasicMaterial({
        color: 0x00f5d4,
        transparent: true,
        opacity: 0.28,
        wireframe: false
      })
    );
    this.shieldMesh.position.y = 1.05;
    this.shieldMesh.visible = false;
    this.root.add(this.shieldMesh);

    const shieldRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.36, 0.04, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0x80ffea, transparent: true, opacity: 0.7 })
    );
    shieldRing.rotation.x = Math.PI / 2;
    this.shieldMesh.add(shieldRing);

    // Magnet Ring Aura
    this.magnetMesh = new THREE.Mesh(
      new THREE.TorusGeometry(1.55, 0.05, 8, 36),
      new THREE.MeshBasicMaterial({ color: 0xffc300, transparent: true, opacity: 0.75 })
    );
    this.magnetMesh.position.y = 0.85;
    this.magnetMesh.rotation.x = Math.PI / 2;
    this.magnetMesh.visible = false;
    this.root.add(this.magnetMesh);

    // Flight Aura Wings
    this.flightGroup = new THREE.Group();
    this.flightGroup.position.set(0, 1.15, -0.38);
    const wingGeo = new THREE.ConeGeometry(0.28, 0.95, 8);
    const lWing = new THREE.Mesh(wingGeo, new THREE.MeshBasicMaterial({ color: 0xff70d9, transparent: true, opacity: 0.75 }));
    lWing.rotation.z = 1.1;
    lWing.position.x = -0.55;
    const rWing = new THREE.Mesh(wingGeo, new THREE.MeshBasicMaterial({ color: 0x56cfe1, transparent: true, opacity: 0.75 }));
    rWing.rotation.z = -1.1;
    rWing.position.x = 0.55;
    this.flightGroup.add(lWing, rWing);
    this.flightGroup.visible = false;
    this.visual.add(this.flightGroup);
  }

  setState(newState) {
    if (newState === 'doubleJump' && this.state !== 'doubleJump') {
      this.doubleJumpSpin = Math.PI * 2;
    }
    this.state = newState;
  }

  triggerHitFlash() {
    this.hitFlashTimer = 0.8;
  }

  setAuras({ shield, magnet, flight }) {
    this.shieldMesh.visible = Boolean(shield);
    this.magnetMesh.visible = Boolean(magnet);
    this.flightGroup.visible = Boolean(flight);
  }

  update(dt, speedRatio = 0) {
    this.time += dt;
    const t = this.time;

    // Hit flash tint
    if (this.hitFlashTimer > 0) {
      this.hitFlashTimer -= dt;
      const blink = Math.sin(t * 36) > 0;
      this.ghostMat.emissive.setHex(blink ? 0xff2e63 : 0x20183a);
      this.ghostMat.emissiveIntensity = blink ? 0.85 : 0.12;
      this.robeMat.emissive.setHex(blink ? 0xff2e63 : 0x261e44);
      this.robeMat.emissiveIntensity = blink ? 0.75 : 0.12;
    } else {
      this.ghostMat.emissive.setHex(0x20183a);
      this.ghostMat.emissiveIntensity = 0.12;
      this.robeMat.emissive.setHex(0x261e44);
      this.robeMat.emissiveIntensity = 0.12;
    }

    // Aura rotations
    if (this.shieldMesh.visible) {
      this.shieldMesh.rotation.y += dt * 2.2;
      this.shieldMesh.scale.setScalar(1 + Math.sin(t * 5) * 0.04);
    }
    if (this.magnetMesh.visible) {
      this.magnetMesh.rotation.z += dt * 4.5;
      this.magnetMesh.scale.setScalar(1 + Math.sin(t * 8) * 0.08);
    }
    if (this.flightGroup.visible) {
      this.flightGroup.rotation.x = Math.sin(t * 14) * 0.25;
      this.flightGroup.scale.setScalar(1 + Math.sin(t * 10) * 0.08);
    }

    // Reset baseline transforms smoothly
    let bodyY = 0;
    let bodyPitch = 0;
    let bodyRoll = 0;
    let bodyScaleX = 1;
    let bodyScaleY = 1;
    let lFootX = 0, rFootX = 0, lFootY = 0.34, rFootY = 0.34;
    let lArmX = 0, rArmX = 0, lArmZ = 0, rArmZ = 0;
    let browTilt = 0.18;

    switch (this.state) {
      case 'idle': {
        bodyY = Math.sin(t * 2.6) * 0.06;
        bodyRoll = Math.sin(t * 1.4) * 0.04;
        // Cool confident chin-thinking arm pose inspired by Game ghost.png!
        rArmX = -1.25;
        rArmZ = -0.55;
        lArmX = Math.sin(t * 2) * 0.08;
        lArmZ = 0.08;
        browTilt = 0.18 + Math.sin(t * 2) * 0.04;
        break;
      }
      case 'walk': {
        const w = t * 9;
        bodyY = Math.abs(Math.sin(w)) * 0.11;
        bodyPitch = 0.1;
        lFootX = Math.sin(w) * 0.45;
        rFootX = -Math.sin(w) * 0.45;
        lArmX = -Math.sin(w) * 0.45;
        rArmX = Math.sin(w) * 0.45;
        break;
      }
      case 'run': {
        const w = t * 15;
        bodyY = Math.abs(Math.sin(w)) * 0.16;
        bodyPitch = 0.22;
        bodyScaleY = 0.96;
        bodyScaleX = 1.04;
        lFootX = Math.sin(w) * 0.72;
        rFootX = -Math.sin(w) * 0.72;
        lArmX = -Math.sin(w) * 0.8;
        rArmX = Math.sin(w) * 0.8;
        browTilt = 0.26;
        break;
      }
      case 'jump': {
        bodyScaleY = 1.12;
        bodyScaleX = 0.92;
        bodyPitch = -0.08;
        lFootX = 0.35;
        rFootX = -0.25;
        lFootY = 0.42;
        rFootY = 0.42;
        lArmZ = -1.1;
        rArmZ = 1.1;
        break;
      }
      case 'doubleJump': {
        bodyScaleY = 1.08;
        lArmZ = -1.3;
        rArmZ = 1.3;
        lFootY = 0.45;
        rFootY = 0.45;
        if (this.doubleJumpSpin > 0) {
          const step = Math.min(this.doubleJumpSpin, dt * 14);
          this.doubleJumpSpin -= step;
          bodyPitch = this.doubleJumpSpin;
        }
        break;
      }
      case 'fly': {
        bodyY = Math.sin(t * 6) * 0.15;
        bodyPitch = 0.35;
        lArmZ = -1.35 + Math.sin(t * 10) * 0.22;
        rArmZ = 1.35 - Math.sin(t * 10) * 0.22;
        lFootX = 0.45;
        rFootX = 0.55;
        break;
      }
      case 'fall': {
        bodyScaleY = 1.1;
        bodyScaleX = 0.92;
        lFootX = Math.sin(t * 20) * 0.55;
        rFootX = -Math.sin(t * 20) * 0.55;
        lArmZ = -1.45 + Math.sin(t * 18) * 0.25;
        rArmZ = 1.45 - Math.sin(t * 18) * 0.25;
        browTilt = -0.15;
        break;
      }
      case 'hit': {
        bodyPitch = -0.35;
        bodyRoll = Math.sin(t * 28) * 0.25;
        lArmZ = -1.2;
        rArmZ = 1.2;
        browTilt = -0.25;
        break;
      }
      case 'victory': {
        // Funky ghost victory dance!
        bodyY = Math.abs(Math.sin(t * 8)) * 0.28;
        bodyRoll = Math.sin(t * 4) * 0.22;
        this.visual.rotation.y = Math.sin(t * 2.5) * 0.65;
        lArmZ = -1.4 + Math.sin(t * 10) * 0.45;
        rArmZ = 1.4 + Math.cos(t * 10) * 0.45;
        lFootX = Math.sin(t * 12) * 0.5;
        rFootX = -Math.sin(t * 12) * 0.5;
        browTilt = 0.25;
        break;
      }
      case 'defeat': {
        bodyY = -0.24;
        bodyPitch = 1.15;
        bodyScaleY = 0.72;
        bodyScaleX = 1.2;
        lArmZ = -0.5;
        rArmZ = 0.5;
        browTilt = -0.3;
        break;
      }
    }

    if (this.state !== 'victory') {
      this.visual.rotation.y *= 0.85;
    }

    this.visual.position.y = bodyY;
    this.visual.rotation.x = bodyPitch;
    this.visual.rotation.z = bodyRoll;
    this.visual.scale.set(bodyScaleX, bodyScaleY, bodyScaleX);

    this.leftFoot.rotation.x = lFootX;
    this.rightFoot.rotation.x = rFootX;
    this.leftFoot.position.y = lFootY;
    this.rightFoot.position.y = rFootY;

    this.leftArmPivot.rotation.x = lArmX;
    this.rightArmPivot.rotation.x = rArmX;
    this.leftArmPivot.rotation.z = lArmZ;
    this.rightArmPivot.rotation.z = rArmZ;

    this.leftBrow.rotation.z = Math.PI / 2 - browTilt;
    this.rightBrow.rotation.z = Math.PI / 2 + browTilt;

    // Dynamic flowing ghost costume hem vertices!
    const pos = this.robeGeo.attributes.position;
    const base = this.robeBasePositions;
    const waveAmp = 0.045 + speedRatio * 0.08 + (this.state === 'fly' || this.state === 'fall' ? 0.09 : 0);
    const waveFreq = 3.5 + speedRatio * 5;
    for (let i = 0; i < pos.count; i++) {
      const bx = base[i * 3];
      const by = base[i * 3 + 1];
      const bz = base[i * 3 + 2];
      const factor = Math.max(0, (0.64 - by) / 1.28); // stronger near bottom edge
      const angle = Math.atan2(bz, bx);
      const ripple = Math.sin(angle * 4 + t * waveFreq) * waveAmp * factor * factor;
      const trailZ = (this.state === 'run' || this.state === 'fly') ? -0.18 * factor * factor : 0;
      pos.setXYZ(i, bx + Math.cos(angle) * ripple, by, bz + Math.sin(angle) * ripple + trailZ);
    }
    pos.needsUpdate = true;
  }
}

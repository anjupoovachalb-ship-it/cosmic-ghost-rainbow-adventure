import * as THREE from 'three';

const RAINBOW_COLORS = [
  0xff4b6e, 0xff9f1c, 0xffeb3b, 0x2ec4b6, 0x3a86ff, 0x9b5de5, 0xff66d9
];

export class ParticleSystem {
  constructor(scene) {
    this.scene = scene;
    this.particles = [];
    this.ambientParticles = [];
    this.sharedGeo = new THREE.SphereGeometry(0.14, 6, 6);
    this.starGeo = new THREE.OctahedronGeometry(0.16, 0);
  }

  clear() {
    for (const p of this.particles) this.scene.remove(p.mesh);
    for (const p of this.ambientParticles) this.scene.remove(p.mesh);
    this.particles = [];
    this.ambientParticles = [];
  }

  burst(pos, color = 0xffeb3b, count = 16, speed = 6, scale = 1, rainbow = false) {
    for (let i = 0; i < count; i++) {
      const c = rainbow ? RAINBOW_COLORS[i % RAINBOW_COLORS.length] : color;
      const mat = new THREE.MeshBasicMaterial({
        color: c,
        transparent: true,
        opacity: 1
      });
      const mesh = new THREE.Mesh(i % 2 === 0 ? this.starGeo : this.sharedGeo, mat);
      mesh.position.copy(pos);
      mesh.scale.setScalar(scale * (0.6 + Math.random() * 0.7));
      this.scene.add(mesh);

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      const spd = speed * (0.4 + Math.random() * 0.8);
      this.particles.push({
        mesh,
        vx: Math.sin(phi) * Math.cos(theta) * spd,
        vy: Math.abs(Math.cos(phi)) * spd + 1.5,
        vz: Math.sin(phi) * Math.sin(theta) * spd,
        life: 0.55 + Math.random() * 0.45,
        maxLife: 1.0,
        gravity: 8.5,
        spin: (Math.random() - 0.5) * 8
      });
    }
  }

  trail(pos, colorIdx = 0, scale = 0.8) {
    const c = RAINBOW_COLORS[colorIdx % RAINBOW_COLORS.length];
    const mat = new THREE.MeshBasicMaterial({
      color: c,
      transparent: true,
      opacity: 0.85
    });
    const mesh = new THREE.Mesh(this.sharedGeo, mat);
    mesh.position.copy(pos);
    mesh.position.x += (Math.random() - 0.5) * 0.3;
    mesh.position.y += (Math.random() - 0.5) * 0.2;
    mesh.scale.setScalar(scale);
    this.scene.add(mesh);
    this.particles.push({
      mesh,
      vx: (Math.random() - 0.5) * 0.8,
      vy: 0.5 + Math.random() * 0.7,
      vz: (Math.random() - 0.5) * 0.8,
      life: 0.42,
      maxLife: 0.42,
      gravity: 0,
      spin: 2
    });
  }

  firework(pos) {
    const c = RAINBOW_COLORS[Math.floor(Math.random() * RAINBOW_COLORS.length)];
    this.burst(pos, c, 28, 11, 1.3, true);
  }

  spawnAmbient(theme, center = new THREE.Vector3(0, 4, -20)) {
    let color = 0xffffff;
    let count = 45;
    let vy = -0.6;
    let drift = 1.2;

    if (theme === 'lava' || theme === 'dragon') { color = 0xff6b2b; vy = 1.4; }
    else if (theme === 'frozen') { color = 0xe0f7ff; vy = -2.0; drift = 2.5; }
    else if (theme === 'underwater' || theme === 'falls') { color = 0x9bf6ff; vy = 1.6; }
    else if (theme === 'desert') { color = 0xf4c977; vy = -0.3; drift = 4.0; }
    else if (theme === 'haunted' || theme === 'shadow') { color = 0xb57edc; vy = 0.3; }
    else if (theme === 'neon') { color = 0x00f5d4; vy = 0.7; }
    else if (theme === 'candy') { color = 0xff85c0; vy = -0.5; }
    else { color = 0xfff3b0; vy = 0.25; }

    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: theme === 'cloud' || theme === 'ultimategalaxy'
          ? RAINBOW_COLORS[i % RAINBOW_COLORS.length]
          : color,
        transparent: true,
        opacity: 0.7
      });
      const mesh = new THREE.Mesh(this.sharedGeo, mat);
      mesh.position.set(
        center.x + (Math.random() - 0.5) * 44,
        Math.random() * 18,
        center.z + (Math.random() - 0.5) * 70
      );
      mesh.scale.setScalar(0.35 + Math.random() * 0.65);
      this.scene.add(mesh);
      this.ambientParticles.push({
        mesh,
        baseX: mesh.position.x,
        vy,
        drift,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  update(dt, playerPos) {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        p.mesh.material.dispose();
        this.particles.splice(i, 1);
        continue;
      }
      p.vy -= p.gravity * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.y += p.spin * dt;
      const ratio = Math.max(0, p.life / p.maxLife);
      p.mesh.material.opacity = ratio;
      p.mesh.scale.multiplyScalar(0.985);
    }

    const t = performance.now() * 0.001;
    for (const a of this.ambientParticles) {
      a.mesh.position.y += a.vy * dt;
      a.mesh.position.x += Math.sin(t + a.phase) * a.drift * dt * 0.4;
      if (a.mesh.position.y > 22) a.mesh.position.y = -2;
      if (a.mesh.position.y < -3) a.mesh.position.y = 20;
      if (playerPos && Math.abs(a.mesh.position.z - playerPos.z) > 45) {
        a.mesh.position.z = playerPos.z + (Math.random() - 0.5) * 55;
      }
    }
  }
}

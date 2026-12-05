/*
 * This project, as you can see, was created by AI and of course is controlled by humans.
 * made with idea of lympuss
 */

export class Particle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 120;
    this.vy = (Math.random() - 0.5) * 120;
    this.life = 0.6 + Math.random() * 0.4;
    this.age = 0;
    this.size = 2 + Math.random() * 3;
    this.color = color;
  }

  update(delta) {
    this.age += delta;
    this.x += this.vx * delta;
    this.y += this.vy * delta;
    this.vy += 200 * delta;
    return this.age < this.life;
  }

  draw(ctx) {
    const alpha = 1 - (this.age / this.life);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

export class ParticleSystem {
  constructor() {
    this.particles = [];
  }

  spawn(x, y, color, count = 5) {
    for (let i = 0; i < count; i++) {
      this.particles.push(new Particle(x, y, color));
    }
  }

  update(delta) {
    this.particles = this.particles.filter(p => p.update(delta));
  }

  render(ctx) {
    this.particles.forEach(p => p.draw(ctx));
  }
}

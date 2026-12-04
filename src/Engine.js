import { Entity } from './Entity.js';
import { Physics } from './Physics.js';
import { Renderer } from './Renderer.js';

export class Engine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.entities = [];
    this.running = false;
    this.physics = new Physics();
    this.renderer = new Renderer(this.ctx);
    this.lastTime = 0;

    this.setupInput();
  }

  setupInput() {
    this.canvas.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      this.createEntity({
        x,
        y,
        radius: 12 + Math.random() * 16,
        color: this.randomColor(),
        velocity: { x: (Math.random() - 0.5) * 4, y: (Math.random() - 0.5) * 4 }
      });
    });
  }

  randomColor() {
    const colors = ['#a3e635', '#fb7185', '#67e8f9', '#fbbf24', '#c084fc', '#34d399'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  createEntity(options) {
    const entity = new Entity(options);
    this.entities.push(entity);
    return entity;
  }

  start() {
    this.running = true;
    this.loop(0);
  }

  stop() {
    this.running = false;
  }

  loop(timestamp) {
    if (!this.running) return;

    const delta = (timestamp - this.lastTime) / 1000;
    this.lastTime = timestamp;

    this.update(delta);
    this.render();

    requestAnimationFrame((t) => this.loop(t));
  }

  update(delta) {
    this.entities.forEach(entity => {
      this.physics.update(entity, delta, this.canvas);
    });
  }

  render() {
    this.renderer.clear(this.canvas);
    this.entities.forEach(entity => {
      this.renderer.drawEntity(entity);
    });
  }
}

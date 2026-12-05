/*
 * This project, as you can see, was created by AI and of course is controlled by humans.
 * made with idea of lympuss
 */

import { Entity } from './Entity.js';
import { Physics } from './Physics.js';
import { Renderer } from './Renderer.js';
import { ParticleSystem } from './Particle.js';
import { Input } from './Input.js';
import { Scene } from './Scene.js';
import { Camera } from './Camera.js';
import { EventEmitter } from './Events.js';
import { Time } from './Time.js';

export class Engine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.entities = [];
    this.running = false;
    this.physics = new Physics();
    this.renderer = new Renderer(this.ctx);
    this.particles = new ParticleSystem();
    this.input = new Input();
    this.camera = new Camera();
    this.events = new EventEmitter();
    this.time = new Time();
    this.scenes = new Map();
    this.currentScene = null;

    this.lastTime = 0;
    this.fps = 0;
    this.frameCount = 0;
    this.fpsTimer = 0;
    this.debug = true;

    this.setupEvents();
  }

  setupEvents() {
    this.canvas.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      this.spawnOrb(x, y);
      this.events.emit('click', { x, y });
    });

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        this.physics.gravityEnabled = !this.physics.gravityEnabled;
        this.events.emit('gravity-toggle', this.physics.gravityEnabled);
      }
      if (e.code === 'KeyC') this.clearEntities();
      if (e.code === 'KeyD') this.debug = !this.debug;
      if (e.code === 'KeyP') this.time.togglePause();
      if (e.code === 'Equal' || e.code === 'NumpadAdd') this.time.setScale(this.time.scale + 0.25);
      if (e.code === 'Minus' || e.code === 'NumpadSubtract') this.time.setScale(Math.max(0, this.time.scale - 0.25));
    });
  }

  createScene(name) {
    const scene = new Scene(name);
    this.scenes.set(name, scene);
    return scene;
  }

  loadScene(name) {
    if (this.currentScene) this.currentScene.active = false;
    this.currentScene = this.scenes.get(name);
    if (this.currentScene) this.currentScene.active = true;
    this.events.emit('scene-loaded', name);
  }

  randomColor() {
    const colors = ['#a3e635', '#fb7185', '#67e8f9', '#fbbf24', '#c084fc', '#34d399', '#f472b6'];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  spawnOrb(x, y) {
    const entity = this.createEntity({
      x, y,
      radius: 10 + Math.random() * 18,
      color: this.randomColor(),
      velocity: { x: (Math.random() - 0.5) * 180, y: (Math.random() - 0.5) * 180 },
      mass: 0.5 + Math.random() * 1.5,
      tag: 'orb'
    });
    this.events.emit('entity-spawned', entity);
    return entity;
  }

  createEntity(options) {
    const entity = new Entity(options);
    this.entities.push(entity);
    if (this.currentScene) this.currentScene.add(entity);
    return entity;
  }

  getEntitiesByTag(tag) {
    return this.entities.filter(e => e.tag === tag);
  }

  clearEntities() {
    this.entities = [];
    if (this.currentScene) this.currentScene.clear();
    this.events.emit('cleared');
  }

  start() {
    this.running = true;
    this.loop(0);
  }

  stop() { this.running = false; }

  loop(timestamp) {
    if (!this.running) return;

    const rawDelta = Math.min((timestamp - this.lastTime) / 1000, 0.05);
    this.lastTime = timestamp;
    const delta = this.time.getDelta(rawDelta);
    this.time.elapsed += delta;

    this.update(delta);
    this.render();

    this.frameCount++;
    this.fpsTimer += rawDelta;
    if (this.fpsTimer >= 0.5) {
      this.fps = Math.round(this.frameCount / this.fpsTimer);
      this.frameCount = 0;
      this.fpsTimer = 0;
    }

    requestAnimationFrame((t) => this.loop(t));
  }

  update(delta) {
    this.camera.update(this.canvas);

    this.entities.forEach(entity => {
      this.physics.update(entity, delta, this.canvas);
    });

    this.checkCollisions();
    this.particles.update(delta);
    this.entities = this.entities.filter(e => !e.dead);
  }

  checkCollisions() {
    for (let i = 0; i < this.entities.length; i++) {
      for (let j = i + 1; j < this.entities.length; j++) {
        const a = this.entities[i];
        const b = this.entities[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        const minDist = a.radius + b.radius;

        if (dist < minDist && dist > 0) {
          const overlap = minDist - dist;
          const nx = dx / dist;
          const ny = dy / dist;

          a.x -= nx * overlap * 0.5;
          a.y -= ny * overlap * 0.5;
          b.x += nx * overlap * 0.5;
          b.y += ny * overlap * 0.5;

          const relVx = b.velocity.x - a.velocity.x;
          const relVy = b.velocity.y - a.velocity.y;
          const speed = relVx * nx + relVy * ny;

          if (speed < 0) {
            const impulse = 2 * speed / (a.mass + b.mass);
            a.velocity.x += impulse * b.mass * nx * 0.8;
            a.velocity.y += impulse * b.mass * ny * 0.8;
            b.velocity.x -= impulse * a.mass * nx * 0.8;
            b.velocity.y -= impulse * a.mass * ny * 0.8;
          }

          this.particles.spawn(a.x + nx * a.radius, a.y + ny * a.radius, a.color, 6);
          this.events.emit('collision', { a, b });
        }
      }
    }
  }

  render() {
    this.renderer.clear(this.canvas);
    this.camera.apply(this.ctx);
    this.entities.forEach(entity => this.renderer.drawEntity(entity));
    this.particles.render(this.ctx);
    this.camera.reset(this.ctx);

    if (this.debug) {
      this.renderer.drawDebug(this.ctx, this.fps, this.entities.length, this.physics.gravityEnabled, this.time);
    }
  }
}

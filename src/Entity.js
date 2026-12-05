/*
 * This project, as you can see, was created by AI and of course is controlled by humans.
 * made with idea of lympuss
 */

export class Entity {
  constructor(options = {}) {
    this.x = options.x || 0;
    this.y = options.y || 0;
    this.radius = options.radius || 16;
    this.color = options.color || '#a3e635';
    this.velocity = options.velocity || { x: 0, y: 0 };
    this.mass = options.mass || 1;
    this.tag = options.tag || 'default';
    this.dead = false;
    this.lifetime = options.lifetime || Infinity;
    this.age = 0;
    this.components = {};
  }

  addComponent(name, component) {
    this.components[name] = component;
    return this;
  }

  getComponent(name) {
    return this.components[name];
  }

  updateAge(delta) {
    this.age += delta;
    if (this.age > this.lifetime) this.dead = true;
  }
}

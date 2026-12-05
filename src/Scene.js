/*
 * This project, as you can see, was created by AI and of course is controlled by humans.
 * made with idea of lympuss
 */

export class Scene {
  constructor(name) {
    this.name = name;
    this.entities = [];
    this.active = false;
  }

  add(entity) {
    this.entities.push(entity);
    return entity;
  }

  remove(entity) {
    const i = this.entities.indexOf(entity);
    if (i !== -1) this.entities.splice(i, 1);
  }

  clear() {
    this.entities = [];
  }

  update(delta, engine) {
    this.entities.forEach(e => {
      if (e.update) e.update(delta, engine);
    });
  }

  render(renderer) {
    this.entities.forEach(e => renderer.drawEntity(e));
  }
}

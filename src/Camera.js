/*
 * This project, as you can see, was created by AI and of course is controlled by humans.
 * made with idea of lympuss
 */

export class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.zoom = 1;
    this.target = null;
    this.smooth = 0.1;
  }

  follow(entity, smooth = 0.1) {
    this.target = entity;
    this.smooth = smooth;
  }

  update(canvas) {
    if (!this.target) return;
    const targetX = this.target.x - canvas.width / 2 / this.zoom;
    const targetY = this.target.y - canvas.height / 2 / this.zoom;
    this.x += (targetX - this.x) * this.smooth;
    this.y += (targetY - this.y) * this.smooth;
  }

  apply(ctx) {
    ctx.save();
    ctx.translate(-this.x, -this.y);
    ctx.scale(this.zoom, this.zoom);
  }

  reset(ctx) {
    ctx.restore();
  }
}

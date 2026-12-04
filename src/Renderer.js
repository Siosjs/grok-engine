export class Renderer {
  constructor(ctx) {
    this.ctx = ctx;
  }

  clear(canvas) {
    this.ctx.fillStyle = '#fffdf5';
    this.ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  drawEntity(entity) {
    this.ctx.beginPath();
    this.ctx.arc(entity.x, entity.y, entity.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = entity.color;
    this.ctx.fill();
    this.ctx.strokeStyle = '#1a1a1a';
    this.ctx.lineWidth = 3;
    this.ctx.stroke();
  }
}

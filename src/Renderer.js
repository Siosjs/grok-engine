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

  drawDebug(ctx, fps, count, gravity) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.6)';
    ctx.fillRect(10, 10, 180, 70);
    ctx.fillStyle = '#a3e635';
    ctx.font = '14px system-ui';
    ctx.fillText(`FPS: ${fps}`, 20, 32);
    ctx.fillText(`Entities: ${count}`, 20, 52);
    ctx.fillText(`Gravity: ${gravity ? 'ON' : 'OFF'}`, 20, 72);
    ctx.restore();
  }
}

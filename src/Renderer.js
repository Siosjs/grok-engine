export class Renderer {
  constructor(ctx) {
    this.ctx = ctx;
  }

  clear(canvas) {
    // Dark terminal-like background
    this.ctx.fillStyle = '#0d1110';
    this.ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle scanline effect
    this.ctx.fillStyle = 'rgba(51, 255, 51, 0.03)';
    for (let y = 0; y < canvas.height; y += 3) {
      this.ctx.fillRect(0, y, canvas.width, 1);
    }
  }

  drawEntity(entity) {
    this.ctx.beginPath();
    this.ctx.arc(entity.x, entity.y, entity.radius, 0, Math.PI * 2);
    this.ctx.fillStyle = entity.color;
    this.ctx.fill();
    this.ctx.strokeStyle = '#33ff33';
    this.ctx.lineWidth = 2;
    this.ctx.stroke();
  }

  drawDebug(ctx, fps, count, gravity) {
    // Keep internal debug minimal since we have external status
    // Or draw small terminal-style text
    ctx.save();
    ctx.fillStyle = '#33ff33';
    ctx.font = '12px monospace';
    ctx.fillText(`fps:${fps}  n:${count}  g:${gravity ? '1' : '0'}`, 8, 18);
    ctx.restore();
  }
}

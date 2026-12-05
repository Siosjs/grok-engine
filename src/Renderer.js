/*
 * This project, as you can see, was created by AI and of course is controlled by humans.
 * made with idea of lympuss
 */

export class Renderer {
  constructor(ctx) {
    this.ctx = ctx;
  }

  clear(canvas) {
    this.ctx.fillStyle = '#0d1110';
    this.ctx.fillRect(0, 0, canvas.width, canvas.height);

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

  drawDebug(ctx, fps, count, gravity, time) {
    ctx.save();
    ctx.fillStyle = '#33ff33';
    ctx.font = '12px monospace';
    const pause = time.paused ? ' PAUSED' : '';
    ctx.fillText(`fps:${fps}  n:${count}  g:${gravity ? '1' : '0'}  t:${time.scale.toFixed(2)}x${pause}`, 8, 18);
    ctx.restore();
  }

  drawLine(x1, y1, x2, y2, color = '#33ff33') {
    this.ctx.strokeStyle = color;
    this.ctx.beginPath();
    this.ctx.moveTo(x1, y1);
    this.ctx.lineTo(x2, y2);
    this.ctx.stroke();
  }

  drawRect(x, y, w, h, color = '#33ff33') {
    this.ctx.strokeStyle = color;
    this.ctx.strokeRect(x, y, w, h);
  }
}

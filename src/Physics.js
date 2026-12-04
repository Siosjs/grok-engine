export class Physics {
  constructor() {
    this.gravity = 400; // pixels per second squared
    this.bounce = 0.75;
  }

  update(entity, delta, canvas) {
    // Apply gravity
    entity.velocity.y += this.gravity * delta;

    // Update position
    entity.x += entity.velocity.x;
    entity.y += entity.velocity.y;

    // Bounce off walls
    if (entity.x - entity.radius < 0) {
      entity.x = entity.radius;
      entity.velocity.x *= -this.bounce;
    }
    if (entity.x + entity.radius > canvas.width) {
      entity.x = canvas.width - entity.radius;
      entity.velocity.x *= -this.bounce;
    }

    // Bounce off floor
    if (entity.y + entity.radius > canvas.height) {
      entity.y = canvas.height - entity.radius;
      entity.velocity.y *= -this.bounce;
      // Small friction
      entity.velocity.x *= 0.98;
    }

    // Bounce off ceiling
    if (entity.y - entity.radius < 0) {
      entity.y = entity.radius;
      entity.velocity.y *= -this.bounce;
    }
  }
}

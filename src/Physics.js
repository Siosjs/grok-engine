/*
 * This project, as you can see, was created by AI and of course is controlled by humans.
 * made with idea of lympuss
 */

export class Physics {
  constructor() {
    this.gravity = 600;
    this.gravityEnabled = true;
    this.bounce = 0.72;
    this.friction = 0.995;
  }

  update(entity, delta, canvas) {
    if (this.gravityEnabled) {
      entity.velocity.y += this.gravity * delta;
    }

    entity.velocity.x *= this.friction;
    entity.velocity.y *= this.friction;

    entity.x += entity.velocity.x * delta;
    entity.y += entity.velocity.y * delta;

    // Walls
    if (entity.x - entity.radius < 0) {
      entity.x = entity.radius;
      entity.velocity.x *= -this.bounce;
    }
    if (entity.x + entity.radius > canvas.width) {
      entity.x = canvas.width - entity.radius;
      entity.velocity.x *= -this.bounce;
    }
    if (entity.y - entity.radius < 0) {
      entity.y = entity.radius;
      entity.velocity.y *= -this.bounce;
    }
    if (entity.y + entity.radius > canvas.height) {
      entity.y = canvas.height - entity.radius;
      entity.velocity.y *= -this.bounce;
    }

    entity.updateAge(delta);
  }
}

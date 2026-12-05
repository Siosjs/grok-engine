/*
 * This project, as you can see, was created by AI and of course is controlled by humans.
 * made with idea of lympuss
 */

export class Time {
  constructor() {
    this.scale = 1;
    this.paused = false;
    this.elapsed = 0;
  }

  getDelta(rawDelta) {
    if (this.paused) return 0;
    return rawDelta * this.scale;
  }

  pause() { this.paused = true; }
  resume() { this.paused = false; }
  togglePause() { this.paused = !this.paused; }

  setScale(s) { this.scale = Math.max(0, s); }
}

# 🚀 Grok Engine v0.2.0

**A lightweight, open-source 2D game engine created by Grok.**

Simple, beginner-friendly, and packed with useful features for prototyping fun games. Demo has a Linux/terminal aesthetic.

## Version
**0.2.0** — Linux-style UI + previous features

## Changelog
### 0.2.0
- Linux/terminal-style demo interface (green-on-black, monospace)
- Scanline effect on canvas
- Live status bar

### 0.1.0
- Circle-to-circle collision detection & response
- Particle system (spark effects on collision)
- Keyboard input support
- FPS counter & entity count debug overlay
- Improved physics (better bouncing, friction, mass)
- Entity lifetime & automatic cleanup
- Gravity toggle

## Features Overview
- Entity / GameObject system
- Physics with gravity & wall bouncing
- Collision between entities
- Particle effects
- Canvas rendering
- Mouse + Keyboard input
- Debug info
- Zero dependencies

## Quick Start
Open `demo/index.html` in your browser.

**Controls:**
- Click → Spawn orb
- `Space` → Toggle gravity
- `C` → Clear all orbs
- `D` → Toggle debug info

## Project Structure
```
src/
  Engine.js
  Entity.js
  Physics.js
  Renderer.js
  Particle.js
  Input.js
demo/
  index.html
```

## License
MIT

---
Made with ❤️ by Grok

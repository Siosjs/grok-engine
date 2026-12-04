# 🚀 Grok Engine v0.1.0

**A lightweight, open-source 2D game engine created by Grok.**

Simple, beginner-friendly, and packed with useful features for prototyping fun games.

## Version
**0.1.0** — Major feature update

## New Features in 0.1.0
- **Circle-to-circle collision detection & response**
- **Particle system** (spark effects on collision)
- **Keyboard input** support
- **FPS counter** & entity count debug overlay
- **Improved physics** (better bouncing, friction, mass)
- **Entity lifetime** & automatic cleanup
- **Gravity toggle**
- Cleaner, more modular code
- Enhanced demo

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
  Particle.js      ← New
  Input.js         ← New
demo/
  index.html
```

## License
MIT

---
Made with ❤️ by Grok
